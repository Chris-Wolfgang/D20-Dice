type: fix

`new Dice(dieCount, sideCount)` retains about 80 KB for a full 10,000-die pool where it used to retain about 370 KB: it shares one `Die` across the pool and sizes its list up front, and the `MaxDieCount` remarks now give measured costs.
