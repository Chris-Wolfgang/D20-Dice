type: fix

`Dice.TryParse` rejects notation it used to misread: terms with no operator between them (`2d6d4`, `2d6 3`, which parsed as `2d63`), whitespace inside a term or number (`2 d6`, `1 0d6`), and non-ASCII digits (now a format error instead of an "out of range" message). Whitespace around terms and operators (`2d6 + 3`) is still accepted.
