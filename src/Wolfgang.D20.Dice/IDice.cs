namespace Wolfgang.D20;

/// <summary>
/// Represents a collection of <see cref="Die"/> rolled together, with an optional flat modifier.
/// </summary>
/// <remarks>
/// The dice need not be homogeneous; a single <see cref="Dice"/> can contain dice with differing
/// side counts, for example <c>2d6+1d4+3</c>.
/// </remarks>
/// <example>
/// <code>
/// IDice dice = new Dice(2, 6, 3); // 2d6+3
/// int total = dice.Roll(); // a value in [5, 15]
/// </code>
/// </example>
public interface IDice
{
    /// <summary>
    /// The number of dice in the collection.
    /// </summary>
    int DieCount { get; }



    /// <summary>
    /// An optional modifier to add to the total of the dice rolled.
    /// </summary>
    /// <remarks>
    /// The value can be positive or negative, and can be used to adjust the result of the roll.
    /// </remarks>
    int Modifier { get; }



    /// <summary>
    /// The minimum value that can be rolled with the dice in the collection and the modifier.
    /// </summary>
    /// <exception cref="System.OverflowException">
    /// The die count plus <see cref="Modifier"/> is outside the range of <see cref="int"/>.
    /// </exception>
    int MinValue { get; }



    /// <summary>
    /// The maximum value that can be rolled with the dice in the collection and the modifier.
    /// </summary>
    /// <exception cref="System.OverflowException">
    /// The sum of the side counts plus <see cref="Modifier"/> is outside the range of <see cref="int"/>.
    /// </exception>
    int MaxValue { get; }



    /// <summary>
    /// Rolls every die in the collection and returns the total value rolled, including any modifier.
    /// </summary>
    /// <returns>
    /// The sum of an independent roll of each die in the collection plus <see cref="Modifier"/>.
    /// Always between <see cref="MinValue"/> and <see cref="MaxValue"/> inclusive.
    /// </returns>
    /// <exception cref="System.OverflowException">
    /// The total rolled plus <see cref="Modifier"/> is outside the range of <see cref="int"/>; only possible
    /// when <see cref="MinValue"/> or <see cref="MaxValue"/> is out of range too.
    /// </exception>
    int Roll();



    /// <summary>
    /// Returns a string representation of the dice in standard dice notation, for example <c>2d6+1d4+3</c>.
    /// </summary>
    /// <returns>
    /// The dice grouped by side count, followed by the modifier; dice order is not significant, and the
    /// modifier (omitted when zero, leading minus when negative) always comes last.
    /// </returns>
    /// <remarks>
    /// Declared here only so the notation contract is part of the interface's documentation; it is
    /// the same member as <see cref="object.ToString"/>. It is shipped public API
    /// (<c>PublicAPI.Shipped.txt</c>), so removing it would be a breaking change.
    /// </remarks>
    string ToString();
}
