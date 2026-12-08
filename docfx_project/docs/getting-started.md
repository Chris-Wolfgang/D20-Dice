# Getting Started

This guide will help you quickly get up and running with Wolfgang.D20.Dice.

## Prerequisites

- The .NET 10.0 SDK is required to build the highest TFM.
- Building the `net462` target additionally requires the .NET Framework 4.6.2 reference assemblies / targeting pack (typically installed via Visual Studio's ".NET desktop development" workload on Windows; the SDK alone does not include them, and `net462` builds are Windows-only).
- The `netstandard2.0` and `net8.0` targets build with the .NET 10 SDK alone on any OS.

The library ships against `net462`, `netstandard2.0`, `net8.0`, and `net10.0`.

## Installation

### Via NuGet Package Manager

```bash
dotnet add package Wolfgang.D20.Dice
```

### Via Package Manager Console

```powershell
Install-Package Wolfgang.D20.Dice
```

## Quick Start

```csharp
using Wolfgang.D20;

// Roll a single d20
var d20 = new Dice(dieCount: 1, sideCount: 20);
int result = d20.Roll();
Console.WriteLine($"Rolled {d20}: {result}");  // e.g. "Rolled 1d20: 14"

// Roll 2d6 with a +3 modifier
var attackRoll = new Dice(dieCount: 2, sideCount: 6, modifier: 3);
Console.WriteLine($"Attack ({attackRoll}): {attackRoll.Roll()}");
Console.WriteLine($"Range: {attackRoll.MinValue}–{attackRoll.MaxValue}");

// Parse dice notation from a string
var parseResult = Dice.TryParse("1d20+5");
if (parseResult.Succeeded)
{
    // Value is Dice? (null only on failure), so it is safe to dereference once Succeeded is true.
    Console.WriteLine($"Parsed: {parseResult.Value} → {parseResult.Value!.Roll()}");
}
```

## Next Steps

- Explore the [API Reference](https://chris-wolfgang.github.io/D20-Dice/versions/latest/api/Wolfgang.D20.html) for detailed documentation
- Read the [Introduction](introduction.md) to learn more about Wolfgang.D20.Dice
- Check out example projects in the [GitHub repository](https://github.com/Chris-Wolfgang/D20-Dice)

## Common Issues

### Parsing fails for valid-looking notation

`Dice.TryParse` accepts any number of dice terms (`XdY`, where X is optional and defaults to 1, and `d` or `D`) and flat modifiers (`+Z` / `-Z`) in any order: `2d6+1d4+3`, `d20-1`, `2D6` and a modifier-only `+3` all parse. Every term after the first needs a `+` or `-`, and whitespace is allowed around terms and operators (`2d6 + 3`) but not inside one, so `2d6 3`, `2d6d4` and `2 d6` are rejected rather than read as something else. A negative dice term (`-1d6`) is rejected, the die count must be at least 1, the side count at least 2, and the dice in the whole notation may not exceed `Dice.MaxDieCount` (10,000). Check `result.ErrorMessage` for the reason a parse failed.

### Modifier can be negative

A negative modifier is valid — `new Dice(1, 20, -2)` creates `1d20-2`. The `MinValue` property accounts for the modifier, so it may be less than 1.

## Additional Resources

- [GitHub Repository](https://github.com/Chris-Wolfgang/D20-Dice)
- [Contributing Guidelines](https://github.com/Chris-Wolfgang/D20-Dice/blob/main/CONTRIBUTING.md)
- [Report an Issue](https://github.com/Chris-Wolfgang/D20-Dice/issues)
