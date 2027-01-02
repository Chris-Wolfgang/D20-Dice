type: breaking

A `Dice` pool must hold at least one die: `new Dice(IEnumerable<Die>)` throws `ArgumentException` for an empty sequence, `Without` throws `InvalidOperationException` when it would remove the only die, and `Dice.TryParse` fails for notation with no dice term such as `+3` or `20`.
