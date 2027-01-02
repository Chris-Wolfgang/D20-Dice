using System;
using System.Collections;
using System.Collections.Generic;
using System.Diagnostics.CodeAnalysis;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using Wolfgang.TryPattern;

namespace Wolfgang.D20;

/// <summary>
/// Represents a collection of <see cref="Die"/> rolled together, with an optional flat modifier.
/// </summary>
/// <remarks>
/// The dice need not be homogeneous; a single <see cref="Dice"/> can contain dice with differing
/// side counts, for example <c>2d6+1d4+3</c>. <see cref="Dice"/> is immutable: the "with" builders
/// (<see cref="WithDie"/>, <see cref="Without"/>, <see cref="WithModifier"/>) return a new instance
/// rather than modifying the current one, so an instance is safe to use as a dictionary key and to
/// share across threads. A pool holds at most <see cref="MaxDieCount"/> dice.
/// </remarks>
public sealed class Dice : IDice, IReadOnlyCollection<Die>, IEquatable<Dice>
{
    // One place for the number, so the limit and every message that quotes it cannot drift apart.
    private const int MaxDieCountValue = 10_000;

    // Tokeniser for TryParse: anchored at the current position (\G), one dice term (XdY, X optional,
    // d or D) or one flat modifier per match, with its optional sign. Whitespace is allowed before and
    // after the sign and after the term, never inside a number, so "2d6 3" cannot run together into
    // "2d63". [0-9] rather than \d: \d also matches non-ASCII digits, which int.TryParse with the
    // invariant culture then rejects with a misleading "out of range" message.
    // Each whitespace run is an atomic group, (?>\s*): the sign is optional, so two plain \s* loops
    // would sit next to each other and a failed match would retry every split of a whitespace run
    // between them, which is quadratic in its length. Nothing after a run can match whitespace, so
    // giving characters back could never produce a match and the atomic groups accept the same strings.
    private const string TokenPattern = @"\G(?>\s*)(?<sign>[+-]?)(?>\s*)(?:(?<dieCount>[0-9]*)[dD](?<sideCount>[0-9]+)|(?<modifier>[0-9]+))(?>\s*)";

    private readonly List<Die> _dice;



    // One cached Regex for every target. [GeneratedRegex] is deliberately not used on net8.0/net10.0:
    // the source generator writes its code with the build machine's line endings, so the Ubuntu and
    // Windows builds of those targets were not byte-identical (#378). RegexOptions.Compiled costs a
    // one-off JIT of the pattern on first parse; under Native AOT (no Reflection.Emit) the option is
    // ignored and the interpreter runs the pattern, which is fast enough for dice notation.
    private static readonly Regex TokenRegexInstance = new(TokenPattern, RegexOptions.Compiled, TimeSpan.FromSeconds(1));



    private static Regex TokenRegex()
    {
        return TokenRegexInstance;
    }



    /// <summary>
    /// The largest number of dice a <see cref="Dice"/> can hold: 10,000.
    /// </summary>
    /// <remarks>
    /// Each die in a pool is a reference in a list and is rolled individually, so an unbounded count
    /// would let <c>Dice.TryParse("2000000000d6")</c> (12 characters of untrusted input) allocate a
    /// two-billion-element list and stall every <see cref="Roll"/>. The constructors throw and
    /// <see cref="TryParse"/> fails for anything larger; see
    /// <a href="https://github.com/Chris-Wolfgang/D20-Dice/blob/main/docs/adr/0009-bounded-die-count.md">ADR-0009</a>.
    /// 10,000 is far beyond any tabletop pool (a 20th-level fireball is 20d6) while keeping the worst
    /// case to about a hundred kilobytes retained per pool and a few hundred microseconds per
    /// <see cref="Roll"/> (measured for a full pool of identical dice on a 64-bit runtime).
    /// </remarks>
    public static int MaxDieCount => MaxDieCountValue;



    /// <summary>
    /// Constructs a new instance of <see cref="Dice"/> containing the specified number of identical dice
    /// and an optional modifier.
    /// </summary>
    /// <param name="dieCount">The number of dice</param>
    /// <param name="sideCount">The number of sides on each die</param>
    /// <param name="modifier">An optional modifier to add to the result</param>
    /// <exception cref="ArgumentOutOfRangeException">dieCount is less than 1 or greater than <see cref="MaxDieCount"/></exception>
    /// <exception cref="ArgumentOutOfRangeException">sideCount is less than 2</exception>
    /// <remarks>
    /// This convenience constructor builds a homogeneous collection of <paramref name="dieCount"/> dice,
    /// each with <paramref name="sideCount"/> sides. A sideCount of 2 represents a coin toss.
    /// </remarks>
    /// <example>
    /// <code>
    /// // 2d6+3: two six-sided dice plus a flat +3.
    /// var attack = new Dice(dieCount: 2, sideCount: 6, modifier: 3);
    /// int total = attack.Roll(); // a value in [5, 15]
    /// </code>
    /// </example>
    [SuppressMessage("ApiDesign", "RS0026:Do not add multiple overloads with optional parameters", Justification = "Both constructors are shipped public API: this one predates 0.6.0 and the (IEnumerable<Die>, int) overload shipped in 0.6.0 (#48). Changing either signature is a SemVer breaking change.")]
    public Dice(int dieCount = 1, int sideCount = 6, int modifier = 0)
    {
        if (dieCount < 1)
        {
            throw new ArgumentOutOfRangeException(nameof(dieCount));
        }

        if (dieCount > MaxDieCountValue)
        {
            throw new ArgumentOutOfRangeException(nameof(dieCount), dieCount, DieCountTooLargeMessage);
        }

        // sideCount is validated by the Die constructor, which throws the same
        // ArgumentOutOfRangeException with the same parameter name. It runs before the list is
        // allocated, so no invalid value escapes.
        // One Die serves the whole pool, as in TryParse: a Die is immutable and compared by
        // value, so identical dice need not be separate objects. The list is sized up front so
        // it never grows. A full pool then costs one array of references, not 10,000 objects.
        var die = new Die(sideCount);
        _dice = new List<Die>(dieCount);
        for (var i = 0; i < dieCount; i++)
        {
            _dice.Add(die);
        }
        Modifier = modifier;
    }



    /// <summary>
    /// Constructs a new instance of <see cref="Dice"/> from an existing sequence of <see cref="Die"/>
    /// and an optional modifier.
    /// </summary>
    /// <param name="dice">The dice to include in the collection</param>
    /// <param name="modifier">An optional modifier to add to the result</param>
    /// <exception cref="ArgumentNullException"><paramref name="dice"/> is null</exception>
    /// <exception cref="ArgumentException">
    /// <paramref name="dice"/> is empty, contains a null element, or contains more than
    /// <see cref="MaxDieCount"/> dice
    /// </exception>
    /// <example>
    /// <code>
    /// // 1d6+1d4+1: a heterogeneous pool built from individual dice.
    /// var dice = new Dice(new[] { new Die(6), new Die(4) }, modifier: 1);
    /// </code>
    /// </example>
    [SuppressMessage("ApiDesign", "RS0026:Do not add multiple overloads with optional parameters", Justification = "Both constructors are shipped public API: this overload shipped in 0.6.0 (#48) next to the pre-existing (int, int, int) one. Changing either signature is a SemVer breaking change.")]
    public Dice(IEnumerable<Die> dice, int modifier = 0)
    {
        if (dice is null)
        {
            throw new ArgumentNullException(nameof(dice));
        }

        // Size the list up front when the source knows its length, so it does not grow by
        // doubling. Capped at the limit: a longer collection is rejected in the loop below.
        _dice = dice is ICollection<Die> collection
            ? new List<Die>(Math.Min(collection.Count, MaxDieCountValue))
            : new List<Die>();

        foreach (var die in dice)
        {
            if (die is null)
            {
                throw new ArgumentException("Sequence cannot contain a null die.", nameof(dice));
            }

            // Checked per element rather than after the loop so an unbounded (or infinite) sequence
            // is rejected at the limit instead of being materialised first.
            if (_dice.Count == MaxDieCountValue)
            {
                throw new ArgumentException(SequenceTooLargeMessage, nameof(dice));
            }
            _dice.Add(die);
        }

        // A pool holds at least one die, like the (int, int, int) constructor's dieCount >= 1:
        // a pool with none has no notation that parses back.
        if (_dice.Count == 0)
        {
            throw new ArgumentException(EmptyPoolMessage, nameof(dice));
        }
        Modifier = modifier;
    }



    /// <summary>
    /// The number of dice in the collection.
    /// </summary>
    public int DieCount => _dice.Count;



    /// <summary>
    /// The number of dice in the collection. <see cref="IReadOnlyCollection{T}"/> implementation; equal to <see cref="DieCount"/>.
    /// </summary>
    public int Count => _dice.Count;



    /// <summary>
    /// An optional modifier to add to the total of the dice rolled.
    /// </summary>
    /// <remarks>
    /// The value can be positive or negative, and can be used to adjust the result of the roll.
    /// It is fixed at construction; use <see cref="WithModifier"/> to obtain a copy with a different modifier.
    /// </remarks>
    /// <example>
    /// <code>
    /// var attack = new Dice(1, 20, 2);        // 1d20+2 — modifier set at construction
    /// var blessed = attack.WithModifier(5);   // 1d20+5 — a new pool; 'attack' is unchanged
    /// </code>
    /// </example>
    public int Modifier { get; }



    /// <summary>
    /// The minimum value that can be rolled with the dice in the collection and the modifier.
    /// </summary>
    /// <exception cref="OverflowException">
    /// The die count plus <see cref="Modifier"/> is outside the range of <see cref="int"/>.
    /// </exception>
    public int MinValue
    {
        get
        {
            checked
            {
                // Each die has a minimum of 1, so the sum of the minimums equals the die count.
                return DieCount + Modifier;
            }
        }
    }



    /// <summary>
    /// The maximum value that can be rolled with the dice in the collection and the modifier.
    /// </summary>
    /// <exception cref="OverflowException">
    /// The sum of the side counts plus <see cref="Modifier"/> is outside the range of <see cref="int"/>.
    /// </exception>
    public int MaxValue
    {
        get
        {
            checked
            {
                // foreach over the concrete List<Die> uses its struct enumerator and allocates nothing,
                // unlike Enumerable.Sum which boxes the enumerator. The checked context guards overflow.
                var sum = Modifier;
                foreach (var die in _dice)
                {
                    sum += die.SideCount;
                }
                return sum;
            }
        }
    }



    /// <summary>
    /// Rolls every die in the collection and returns the total value rolled, including any modifier.
    /// </summary>
    /// <returns>
    /// The sum of an independent roll of each die in the collection plus <see cref="Modifier"/>.
    /// Always between <see cref="MinValue"/> and <see cref="MaxValue"/> inclusive.
    /// </returns>
    /// <remarks>
    /// Safe to call concurrently from any number of threads on every target framework; see
    /// <see cref="Die.Roll"/>.
    /// </remarks>
    /// <exception cref="OverflowException">
    /// The total rolled plus <see cref="Modifier"/> is outside the range of <see cref="int"/>; only possible
    /// when <see cref="MinValue"/> or <see cref="MaxValue"/> is out of range too.
    /// </exception>
    /// <example>
    /// <code>
    /// var dice = new Dice(3, 6); // 3d6
    /// int total = dice.Roll(); // a value in [3, 18]
    /// </code>
    /// </example>
    public int Roll()
    {
        checked
        {
            // Iterate the List<Die> directly rather than via Enumerable.Sum: a foreach over the concrete
            // list uses its struct enumerator, so this hot path allocates nothing (LINQ would box the
            // enumerator on the heap). The checked context still guards the running total against overflow.
            var total = Modifier;
            foreach (var die in _dice)
            {
                total += die.Roll();
            }
            return total;
        }
    }



    /// <summary>
    /// Returns a new <see cref="Dice"/> containing every die in this instance plus <paramref name="die"/>,
    /// keeping the same <see cref="Modifier"/>. This instance is not modified.
    /// </summary>
    /// <param name="die">The die to add.</param>
    /// <returns>A new <see cref="Dice"/> with <paramref name="die"/> appended.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="die"/> is null.</exception>
    /// <exception cref="InvalidOperationException">This instance already holds <see cref="MaxDieCount"/> dice.</exception>
    /// <example>
    /// <code>
    /// var pool = new Dice(2, 6).WithDie(new Die(4)); // 2d6 -> 2d6+1d4
    /// </code>
    /// </example>
    public Dice WithDie(Die die)
    {
        if (die is null)
        {
            throw new ArgumentNullException(nameof(die));
        }

        if (_dice.Count == MaxDieCountValue)
        {
            throw new InvalidOperationException(SequenceTooLargeMessage);
        }

        // The Dice(IEnumerable<Die>, int) constructor copies the sequence, so the new instance
        // never shares this instance's backing list.
        var dice = new List<Die>(_dice) { die };
        return new Dice(dice, Modifier);
    }



    /// <summary>
    /// Returns a new <see cref="Dice"/> with the first die matching <paramref name="die"/> removed,
    /// keeping the same <see cref="Modifier"/>. If no die matches, an equal copy is returned. This
    /// instance is not modified.
    /// </summary>
    /// <param name="die">The die to remove.</param>
    /// <returns>A new <see cref="Dice"/> without the first matching die.</returns>
    /// <exception cref="ArgumentNullException"><paramref name="die"/> is null.</exception>
    /// <exception cref="InvalidOperationException">
    /// <paramref name="die"/> matches the only die in the pool: a pool holds at least one die.
    /// </exception>
    public Dice Without(Die die)
    {
        if (die is null)
        {
            throw new ArgumentNullException(nameof(die));
        }

        var dice = new List<Die>(_dice);
        dice.Remove(die);
        if (dice.Count == 0)
        {
            throw new InvalidOperationException(EmptyPoolMessage);
        }

        return new Dice(dice, Modifier);
    }



    /// <summary>
    /// Returns a new <see cref="Dice"/> with the same dice but the specified <paramref name="modifier"/>.
    /// This instance is not modified.
    /// </summary>
    /// <param name="modifier">The flat modifier for the new instance.</param>
    /// <returns>A new <see cref="Dice"/> whose <see cref="Modifier"/> is <paramref name="modifier"/>.</returns>
    /// <example>
    /// <code>
    /// var attack = new Dice(1, 20, 2);      // 1d20+2
    /// var buffed = attack.WithModifier(5);  // 1d20+5 — derived from attack, which is unchanged
    /// </code>
    /// </example>
    public Dice WithModifier(int modifier)
    {
        return new Dice(_dice, modifier);
    }



    /// <summary>
    /// Returns an enumerator that iterates through the dice in the collection.
    /// </summary>
    /// <returns>An enumerator over the dice.</returns>
    public IEnumerator<Die> GetEnumerator()
    {
        return _dice.GetEnumerator();
    }



    IEnumerator IEnumerable.GetEnumerator()
    {
        return GetEnumerator();
    }



    /// <summary>
    /// Returns a string representation of the dice in standard dice notation, for example <c>2d6+1d4+3</c>.
    /// </summary>
    /// <returns>
    /// The dice grouped by side count (in the order each side count first appears), followed by the
    /// modifier. Dice order is not significant. The modifier is omitted when zero, and a negative
    /// modifier renders with a leading minus sign.
    /// </returns>
    /// <example>
    /// <code>
    /// string notation = new Dice(2, 6, 3).ToString(); // "2d6+3"
    /// </code>
    /// </example>
    public override string ToString()
    {
        var builder = new StringBuilder();

        // Dice order is not significant (1d4+1d8 == 1d8+1d4); group by side count in the order each
        // side count first appears. The flat modifier, if any, always comes last.
        // ToString is deliberately exempt from the no-LINQ rule that Roll and MaxValue follow
        // (ADR-0003): it is not a hot path, and GroupBy reads better than a hand-rolled grouping.
        var groups = _dice.GroupBy(die => die.SideCount);

        var first = true;
        foreach (var group in groups)
        {
            if (!first)
            {
                builder.Append('+');
            }
            // Format counts with the invariant culture so the notation always uses ASCII digits and
            // round-trips through TryParse regardless of the current thread culture.
            builder
                .Append(group.Count().ToString(CultureInfo.InvariantCulture))
                .Append('d')
                .Append(group.Key.ToString(CultureInfo.InvariantCulture));
            first = false;
        }

        switch (Modifier)
        {
            case > 0:
                // The invariant '+' is a literal; only the magnitude needs invariant formatting.
                builder.Append('+').Append(Modifier.ToString(CultureInfo.InvariantCulture));
                break;
            case < 0:
                // Invariant formatting emits the ASCII '-' sign, matching what TryParse accepts.
                builder.Append(Modifier.ToString(CultureInfo.InvariantCulture));
                break;
        }

        return builder.ToString();
    }



    /// <summary>
    /// Checks if this instance is equal to another instance of <see cref="Dice"/>.
    /// </summary>
    /// <param name="other">
    /// The other instance of <see cref="Dice"/> to compare with this instance.
    /// </param>
    /// <returns>
    /// True if both instances have the same <see cref="Modifier"/> and the same multiset of dice
    /// (matching side counts, regardless of order); otherwise, false.
    /// </returns>
    public bool Equals(Dice? other)
    {
        if (other is null)
        {
            return false;
        }
        if (ReferenceEquals(this, other))
        {
            return true;
        }
        if (Modifier != other.Modifier || DieCount != other.DieCount)
        {
            return false;
        }

        var theseSides = _dice.Select(die => die.SideCount).OrderBy(sides => sides);
        var otherSides = other._dice.Select(die => die.SideCount).OrderBy(sides => sides);
        return theseSides.SequenceEqual(otherSides);
    }



    /// <summary>
    /// Checks if this instance is equal to another object.
    /// </summary>
    /// <param name="obj">
    /// The object to compare with this instance. It can be null or of any type.
    /// </param>
    /// <returns>
    /// True if the object is a <see cref="Dice"/> instance equal to this instance; otherwise, false.
    /// </returns>
    public override bool Equals(object? obj)
    {
        if (obj is null)
        {
            return false;
        }

        if (ReferenceEquals(this, obj))
        {
            return true;
        }

        if (obj.GetType() != GetType())
        {
            return false;
        }

        return Equals((Dice)obj);
    }



    /// <summary>
    /// Generates a hash code for this instance based on its <see cref="Modifier"/> and the multiset of
    /// dice side counts (order-independent).
    /// </summary>
    /// <remarks>
    /// <see cref="Dice"/> is immutable, so this hash code is stable for the life of the instance and a
    /// <see cref="Dice"/> is safe to use as a key in a hashed collection such as
    /// <see cref="System.Collections.Generic.Dictionary{TKey,TValue}"/> or
    /// <see cref="System.Collections.Generic.HashSet{T}"/>.
    /// </remarks>
    /// <returns>A combined hash code.</returns>
    public override int GetHashCode()
    {
        unchecked
        {
            // Order-independent: sum the side counts (not the per-die hashes) so equal multisets hash
            // identically. Die.GetHashCode happens to equal SideCount today; nothing here relies on it.
            var hashCode = Modifier;
            var sideSum = 0;
            foreach (var die in _dice)
            {
                sideSum += die.SideCount;
            }
            hashCode = (hashCode * 397) ^ DieCount;
            hashCode = (hashCode * 397) ^ sideSum;
            return hashCode;
        }
    }



    /// <summary>
    /// Tries to parse a string representation of dice notation into a <see cref="Dice"/> instance.
    /// </summary>
    /// <param name="notation">
    /// The dice notation to parse, for example <c>2d6+1d4+3</c>. The notation may contain any number of
    /// dice terms (<c>XdY</c>) and flat modifiers (<c>+Z</c> / <c>-Z</c>), as long as the dice add up to no
    /// more than <see cref="MaxDieCount"/>. Every term after the first needs a <c>+</c> or <c>-</c>
    /// operator. Whitespace is allowed around terms and operators (<c>2d6 + 3</c>) but not inside a term,
    /// so <c>2d6 3</c> and <c>2 d6</c> fail. Notation with no dice term (<c>+3</c>, <c>20</c>) fails.
    /// Notation whose largest possible total does not fit in an
    /// <see cref="int"/> (for example <c>1d6+2147483647</c>) fails too, so a parsed pool never throws
    /// <see cref="OverflowException"/> from <see cref="MinValue"/>, <see cref="MaxValue"/> or <see cref="Roll"/>.
    /// </param>
    /// <returns>
    /// A <see cref="Result{T}"/> containing the parsed <see cref="Dice"/> instance if successful;
    /// otherwise, a failed result with <see cref="Wolfgang.TryPattern.Result.ErrorMessage"/> describing the failure.
    /// Accessing <see cref="Wolfgang.TryPattern.Result{T}.Value"/> on a failed result throws <see cref="InvalidOperationException"/>.
    /// </returns>
    /// <example>
    /// <code>
    /// var result = Dice.TryParse("2d6+3");
    /// if (result.Succeeded)
    /// {
    ///     Dice dice = result.Value!;
    ///     int total = dice.Roll(); // a value in [5, 15]
    /// }
    /// </code>
    /// </example>
    public static Result<Dice?> TryParse(string? notation)
    {
        return TryParseWith(notation, TokenRegex());
    }



    /// <summary>
    /// The implementation of <see cref="TryParse"/>, with the tokeniser passed in so a test
    /// can supply one that times out.
    /// </summary>
    [SuppressMessage("Major Code Smell", "S8969:Remove this null-forgiving operator", Justification = "`notation!` is required on net462/netstandard2.0 whose string.IsNullOrWhiteSpace lacks [NotNullWhen(false)]; the ! is redundant on modern TFMs only.")]
    internal static Result<Dice?> TryParseWith(string? notation, Regex tokenRegex)
    {
        if (string.IsNullOrWhiteSpace(notation))
        {
            return Result<Dice?>.Failure("Value cannot be null or empty.");
        }

        // notation! is required on target frameworks whose string.IsNullOrWhiteSpace lacks [NotNullWhen]
        // (net462/netstandard2.0). IsNullOrWhiteSpace above guarantees at least one non-whitespace character.
        // ReSharper disable once RedundantSuppressNullableWarningExpression
        var text = notation!;

        var dice = new List<Die>();

        // A long, so the order of the terms cannot matter: "+2147483647+1-5" is in range as a
        // total although its running sum is not. Each term fits an int and a string holds far
        // fewer than 2^31 terms, so the long itself cannot overflow.
        var modifier = 0L;
        var position = 0;

        while (position < text.Length)
        {
            var match = MatchToken(tokenRegex, text, position);
            if (match is null)
            {
                return Result<Dice?>.Failure("Dice notation is too long to parse.");
            }

            if (!match.Success || match.Index != position)
            {
                return Result<Dice?>.Failure("Invalid dice notation format. Value must be in XdY+Z format.");
            }

            // Every term after the first needs an operator: "2d6d4" or "2d6 3" is not a sum.
            if (position > 0 && match.Groups["sign"].Length == 0)
            {
                return Result<Dice?>.Failure("Invalid dice notation format. Value must be in XdY+Z format.");
            }

            // Each token contributes either dice (added to the list) or a modifier delta.
            var tokenResult = TryParseToken(match, dice);
            if (tokenResult.Failed)
            {
                return Result<Dice?>.Failure(tokenResult.ErrorMessage!);
            }

            modifier += tokenResult.Value;

            position = match.Index + match.Length;
        }

        return TryBuild(dice, modifier);
    }



    /// <summary>
    /// The last step of <see cref="TryParse"/>: checks the totals of the parsed terms and builds
    /// the pool.
    /// </summary>
    private static Result<Dice?> TryBuild(List<Die> dice, long modifier)
    {
        // Modifier-only notation ("+3", "20") names no dice, and a pool holds at least one die.
        if (dice.Count == 0)
        {
            return Result<Dice?>.Failure("Dice notation must contain at least one die term, for example 1d6.");
        }

        if (modifier < int.MinValue || modifier > int.MaxValue)
        {
            return Result<Dice?>.Failure("Modifier value is out of range.");
        }

        // A pool whose largest total does not fit in an int would parse and then throw
        // OverflowException from MaxValue and possibly Roll. Reject it here instead, so a parsed
        // pool can always be rolled. Only the upper bound can be exceeded: dice terms are never
        // negative, so the smallest total (die count + modifier) is at least int.MinValue.
        var largestTotal = modifier;
        foreach (var die in dice)
        {
            largestTotal += die.SideCount;
        }

        if (largestTotal > int.MaxValue)
        {
            return Result<Dice?>.Failure("Result value is out of range.");
        }

        return Result<Dice?>.Success(new Dice(dice, (int)modifier));
    }



    /// <summary>
    /// Matches one token at <paramref name="position"/>, or returns <see langword="null"/> when the
    /// tokeniser times out. The pattern is linear in the input, so only an enormous notation can do
    /// that, and a Try* method reports it as a failed result like any other bad input.
    /// </summary>
    private static Match? MatchToken(Regex tokenRegex, string text, int position)
    {
        try
        {
            return tokenRegex.Match(text, position);
        }
        catch (RegexMatchTimeoutException)
        {
            return null;
        }
    }



    /// <summary>
    /// Parses a single matched token, appending any dice to <paramref name="dice"/> and returning the
    /// modifier delta the token contributes (zero for a dice term).
    /// </summary>
    private static Result<int> TryParseToken(Match match, List<Die> dice)
    {
        var negative = match.Groups["sign"].Value.Equals("-", StringComparison.Ordinal);

        if (!match.Groups["sideCount"].Success)
        {
            return TryGetModifierValue(match.Groups["modifier"].Value, negative);
        }

        if (negative)
        {
            // A negative dice term (e.g. "-2d6") is not supported.
            return Result<int>.Failure("Invalid dice notation format. Value must be in XdY+Z format.");
        }

        var dieCountResult = TryGetDieCount(match.Groups["dieCount"].Value);
        if (dieCountResult.Failed)
        {
            return Result<int>.Failure(dieCountResult.ErrorMessage!);
        }

        // The cap applies to the whole pool, so a term that is valid on its own ("5001d4") can still
        // push an accumulated "5000d6+5001d4" over it. Subtracting first cannot overflow: both operands
        // are non-negative ints.
        if (dieCountResult.Value > MaxDieCountValue - dice.Count)
        {
            return Result<int>.Failure(DieCountTooLargeMessage);
        }

        var sideCountResult = TryGetSideCount(match.Groups["sideCount"].Value);
        if (sideCountResult.Failed)
        {
            return Result<int>.Failure(sideCountResult.ErrorMessage!);
        }

        var die = new Die(sideCountResult.Value);
        for (var i = 0; i < dieCountResult.Value; i++)
        {
            dice.Add(die);
        }

        return Result<int>.Success(0);
    }



    private static Result<int> TryGetDieCount(string value)
    {
        // If not specified assume 1 i.e. "d6" is the same as "1d6".
        if (string.IsNullOrEmpty(value))
        {
            return Result<int>.Success(1);
        }

        if (!int.TryParse(value, NumberStyles.Integer, CultureInfo.InvariantCulture, out var dieCount))
        {
            return Result<int>.Failure("Die count value is out of range.");
        }

        if (dieCount < 1)
        {
            return Result<int>.Failure("Die count must be greater than 0.");
        }

        return Result<int>.Success(dieCount);
    }



    private static Result<int> TryGetSideCount(string value)
    {
        if (!int.TryParse(value, NumberStyles.Integer, CultureInfo.InvariantCulture, out var sideCount))
        {
            return Result<int>.Failure("Side count value is out of range.");
        }

        if (sideCount < 2)
        {
            return Result<int>.Failure("Side count must be greater than 1.");
        }

        return Result<int>.Success(sideCount);
    }



    private static Result<int> TryGetModifierValue(string value, bool negative)
    {
        // Parse the magnitude as a long and range-check after applying the sign: an int magnitude
        // cannot hold 2147483648, so "-2147483648" (int.MinValue, which ToString emits for a pool
        // with that modifier) would otherwise be rejected.
        if (!long.TryParse(value, NumberStyles.Integer, CultureInfo.InvariantCulture, out var magnitude))
        {
            return Result<int>.Failure("Modifier value is out of range.");
        }

        var modifierValue = negative ? -magnitude : magnitude;
        if (modifierValue < int.MinValue || modifierValue > int.MaxValue)
        {
            return Result<int>.Failure("Modifier value is out of range.");
        }

        return Result<int>.Success((int)modifierValue);
    }



    // Error texts that quote the limit, built once. MaxDieCountValue is formatted with the invariant
    // culture so the message reads the same (ASCII digits, no grouping) under every thread culture.
    private static readonly string DieCountTooLargeMessage =
        "Die count must be at most " + MaxDieCountValue.ToString(CultureInfo.InvariantCulture) + ".";

    private static readonly string SequenceTooLargeMessage =
        "Sequence cannot contain more than " + MaxDieCountValue.ToString(CultureInfo.InvariantCulture) + " dice.";



    private const string EmptyPoolMessage = "A pool must contain at least one die.";
}
