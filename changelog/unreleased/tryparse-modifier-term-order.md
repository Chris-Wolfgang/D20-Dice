type: fix

`Dice.TryParse` accepts a modifier total that fits an `int` whatever the order of its terms: `1d6+2147483647+1-5` used to fail because the running sum left the range part-way through.
