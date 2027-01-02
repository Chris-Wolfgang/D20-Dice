type: breaking

`Dice.TryParse` now fails with "Result value is out of range." for notation whose largest possible total does not fit in an `int` (for example `1d6+2147483647`), where it used to succeed and return a pool whose `MaxValue` and `Roll` threw `OverflowException`.
