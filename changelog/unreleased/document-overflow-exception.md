type: docs

The XML docs of `Dice.MinValue`, `Dice.MaxValue`, `Dice.Roll()`, the matching `IDice` members and the `IDice` `AverageRoundedUp` / `AverageRoundedDown` extensions now state that they throw `OverflowException` when the pool's range, modifier included, leaves the `int` range.
