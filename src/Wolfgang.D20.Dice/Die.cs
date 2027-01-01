using System;
using System.Globalization;

namespace Wolfgang.D20;

/// <summary>
/// Represents a single die with a fixed number of sides.
/// </summary>
public sealed class Die : IDie, IEquatable<Die>
{
#if !NET6_0_OR_GREATER
    // Before .NET 6 there is no Random.Shared, and System.Random is not thread-safe: concurrent
    // Next calls race on its internal index pair, and once they collide the sampler returns 0
    // forever, so every later Roll is MinValue and the die has silently stopped being random.
    // Every Roll on these targets therefore takes SharedRandomLock around the one Next call. The
    // critical section allocates nothing, so the hot path stays allocation-free (ADR-0003).
    private static readonly Random SharedRandom = new();
    private static readonly object SharedRandomLock = new();
#endif



    /// <summary>
    /// Constructs a new instance of <see cref="Die"/> with the specified number of sides.
    /// </summary>
    /// <param name="sideCount">The number of sides on the die</param>
    /// <exception cref="ArgumentOutOfRangeException">sideCount is less than 2</exception>
    /// <remarks>sideCount of 2 represents a coin toss</remarks>
    /// <example>
    /// <code>
    /// var d20 = new Die(20);
    /// int result = d20.Roll(); // a value in [1, 20]
    /// </code>
    /// </example>
    public Die(int sideCount = 6)
    {
        if (sideCount < 2)
        {
            throw new ArgumentOutOfRangeException(nameof(sideCount));
        }
        SideCount = sideCount;
    }



    /// <summary>
    /// The number of sides on the die. Must be at least 2.
    /// </summary>
    /// <remarks>
    /// A value of 2 represents a coin toss, 3 represents a three-sided die, etc.
    /// </remarks>
    public int SideCount { get; }



    /// <summary>
    /// The minimum value that can be rolled on the die. Always 1.
    /// </summary>
    public int MinValue => 1;



    /// <summary>
    /// The maximum value that can be rolled on the die. Equal to <see cref="SideCount"/>.
    /// </summary>
    public int MaxValue => SideCount;



    /// <summary>
    /// Rolls the die and returns the value rolled.
    /// </summary>
    /// <returns>
    /// A uniform random value in [<see cref="MinValue"/>, <see cref="MaxValue"/>] inclusive.
    /// </returns>
    /// <remarks>
    /// Safe to call concurrently from any number of threads on every target framework. The
    /// net8.0 and later builds of the package roll through <c>Random.Shared</c>; the .NET Framework
    /// and .NET Standard 2.0 builds share a single process-wide <see cref="Random"/> under a lock.
    /// An application on .NET 5, 6 or 7 receives the .NET Standard 2.0 build, so it takes the lock.
    /// </remarks>
    /// <example>
    /// <code>
    /// var d6 = new Die(6);
    /// int result = d6.Roll(); // a value in [1, 6]
    /// </code>
    /// </example>
    public int Roll()
    {
        // Next(SideCount) + 1 rather than Next(1, SideCount + 1): the latter overflows to
        // int.MinValue and throws when SideCount is int.MaxValue.
#if NET6_0_OR_GREATER
        return Random.Shared.Next(SideCount) + 1;
#else
        lock (SharedRandomLock)
        {
            return SharedRandom.Next(SideCount) + 1;
        }
#endif
    }



    /// <summary>
    /// Returns a string representation of the die in the format "dY" where Y is the number of sides.
    /// </summary>
    /// <returns>The die in standard <c>dY</c> notation.</returns>
    /// <example>
    /// <code>
    /// string notation = new Die(20).ToString(); // "d20"
    /// </code>
    /// </example>
    public override string ToString()
    {
        // Format the side count with the invariant culture so the notation always uses ASCII digits and
        // round-trips through TryParse regardless of the current thread culture.
        return "d" + SideCount.ToString(CultureInfo.InvariantCulture);
    }



    /// <summary>
    /// Checks if this instance is equal to another instance of <see cref="Die"/>.
    /// </summary>
    /// <param name="other">
    /// The other instance of <see cref="Die"/> to compare with this instance.
    /// </param>
    /// <returns>
    /// True if both instances have the same <see cref="SideCount"/>; otherwise, false.
    /// </returns>
    public bool Equals(Die? other)
    {
        if (other is null)
        {
            return false;
        }
        if (ReferenceEquals(this, other))
        {
            return true;
        }
        return SideCount == other.SideCount;
    }



    /// <summary>
    /// Checks if this instance is equal to another object.
    /// </summary>
    /// <param name="obj">
    /// The object to compare with this instance. It can be null or of any type.
    /// </param>
    /// <returns>
    /// True if the object is a <see cref="Die"/> instance with the same <see cref="SideCount"/>; otherwise, false.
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

        return Equals((Die)obj);
    }



    /// <summary>
    /// Generates a hash code for this instance based on its <see cref="SideCount"/>.
    /// </summary>
    /// <returns>A hash code derived from <see cref="SideCount"/>.</returns>
    public override int GetHashCode()
    {
        return SideCount.GetHashCode();
    }
}
