type: fix

`Dice.TryParse` no longer throws `RegexMatchTimeoutException` for a long run of whitespace followed by an invalid character; it returns a failed result straight away.
