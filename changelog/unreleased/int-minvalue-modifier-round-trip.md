type: fix

`Dice.TryParse` accepts a modifier of `-2147483648` (`int.MinValue`), so `ToString()` of a pool with that modifier parses back, as ADR-0004 promises.
