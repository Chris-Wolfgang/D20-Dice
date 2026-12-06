type: fix

`Die.Roll()` (and `Dice.Roll()` on a pool holding such a die) no longer throws `ArgumentOutOfRangeException` for a die with `int.MaxValue` sides, which `new Die(int.MaxValue)` and `Dice.TryParse("1d2147483647")` both accept.
