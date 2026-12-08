using System.Globalization;
using Wolfgang.D20;

namespace Example1_Console;


internal static class Program
{
    private static int Main()
    {
        Console.Write("Enter dice notation (e.g. 2d6+1d4+3), or press Enter to build the dice step by step: ");
        var notation = ReadLine();

        if (notation.Length == 0)
        {
            var sideCount = ReadInt32("Enter the number of sides (default 6): ", defaultValue: 6);
            var dieCount = sideCount is null ? null : ReadInt32("Enter the number of dice (default 1): ", defaultValue: 1);
            var modifier = dieCount is null ? null : ReadInt32("Enter a modifier (default 0): ", defaultValue: 0);
            if (modifier is null)
            {
                return 1;
            }

            // Build the notation and let TryParse validate it, rather than calling the constructor, which
            // throws on a side count below 2, a die count below 1 or above Dice.MaxDieCount. TryParse
            // reports each of those as a message instead.
            notation = string.Create(CultureInfo.InvariantCulture, $"{dieCount}d{sideCount}{modifier:+0;-0;+0}");
        }

        // TryParse never throws: a failed Result carries the reason, which is what to show the user.
        var parsed = Dice.TryParse(notation);
        if (parsed.Failed)
        {
            Console.WriteLine($"Could not parse \"{notation}\": {parsed.ErrorMessage}");
            return 1;
        }
        var dice = parsed.Value!;

        // Dice.ToString() renders standard notation ("2d6+1d4+3"), always with invariant-culture
        // digits and sign, so there is nothing to hand-format here.
        Console.WriteLine($"Rolling {dice} (range {dice.MinValue} to {dice.MaxValue}):");
        Console.WriteLine($"Result: {dice.Roll()}");
        return 0;
    }



    /// <summary>
    /// Reads a line, treating end-of-input (redirected or closed stdin, where ReadLine returns null) as
    /// an empty line rather than a crash.
    /// </summary>
    private static string ReadLine()
    {
        return (Console.ReadLine() ?? string.Empty).Trim();
    }



    /// <summary>
    /// Prompts for a whole number; an empty answer yields <paramref name="defaultValue"/>, as the prompt
    /// promises. Digits are parsed with the invariant culture, matching the notation the library emits.
    /// Anything else prints a message and returns <see langword="null"/> instead of throwing.
    /// </summary>
    private static int? ReadInt32(string prompt, int defaultValue)
    {
        Console.Write(prompt);
        var input = ReadLine();
        if (input.Length == 0)
        {
            return defaultValue;
        }

        if (int.TryParse(input, NumberStyles.Integer, CultureInfo.InvariantCulture, out var value))
        {
            return value;
        }

        Console.WriteLine($"\"{input}\" is not a whole number.");
        return null;
    }
}
