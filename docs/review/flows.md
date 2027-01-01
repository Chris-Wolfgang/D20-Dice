# Review flow map — D20-Dice

The thorough code review (`claude-sessions/standards/code-review.md`) uses this map. A **file pass** reads every file. A **flow pass** traces each flow below end to end, through every file it crosses, and checks the invariants listed against it. When a reviewer finds a flow that is missing, they add it here in the ledger PR.

D20-Dice is a small library (`Die`, `Dice`, `IDie`, `IDice`, `AverageRollExtensions`): its flows are the public-API paths below. It has no ETL stages, so the ETL count/cancel/progress invariants do not apply.

## Areas

A file belongs to the first area whose pattern it matches.

| # | Area | Paths | Files | Lines (approx.) |
|---|---|---|---|---|
| 1 | library-docs | `src/`, `tests/`, `examples/`, `benchmarks/`, `docs/`, `docfx_project/`, `changelog/`, root `*.md`, `LICENSE` | 73 | 6.9k |
| 2 | ci-build | `.github/`, `scripts/`, `.githooks/`, `.config/`, and the root build and config files (`Directory.Build.*`, `.editorconfig`, `.globalconfig`, `BannedSymbols.txt`, `global.json`, `*.sln`, `coverlet.runsettings`, `.gitleaks*`, `.gitattributes`, `.gitignore`, `.template-version`) | 65 | 15.3k |

## Invariants

| Id | Name | Meaning |
|---|---|---|
| I1 | roll-range | `Die.Roll` returns a value in `[MinValue, MaxValue]` = `[1, SideCount]` for every valid side count, including `int.MaxValue` (no `Next(1, SideCount + 1)` overflow); `Dice.Roll` returns a value in `[Dice.MinValue, Dice.MaxValue]`, modifier included. |
| I2 | overflow-checked | Sums over dice (`MinValue`, `MaxValue`, `Roll`) and parser accumulation run in a `checked` context and throw `OverflowException` (or make `TryParse` fail) instead of wrapping; modifier magnitudes are range-checked after the sign is applied. |
| I3 | validation | Constructors reject invalid input with the documented exception: `ArgumentOutOfRangeException` for a side count below 2 or a die count below 1 or above `MaxDieCount`, `ArgumentNullException` for a null sequence, `ArgumentException` for a null element or a sequence over `MaxDieCount`. `WithDie` / `Without` reject null, and `WithDie` past `MaxDieCount` throws `InvalidOperationException`, as documented. |
| I4 | immutability-equality | `Die` and `Dice` are immutable: `WithDie`, `WithModifier` and `Without` return new instances and leave the original unchanged. `Equals` / `GetHashCode` agree, compare the modifier and the multiset of side counts (order-independent), and are stable for the life of the instance, so a `Dice` is safe as a hash key. |
| I5 | notation-round-trip | `Dice.ToString` produces notation (`2d6+3`, grouped by side count, ASCII `-` sign) that `Dice.TryParse` reads back to an equal `Dice`, under any `CurrentCulture`; `Die.ToString` is consistent with it. |
| I6 | untrusted-input | `TryParse` never throws for any string (null, empty, whitespace, non-ASCII digits, huge numbers): it returns a failed `Result<Dice?>` with a clear message. The token `Regex` is anchored, accepts ASCII `[0-9]` only, has non-backtracking whitespace runs and a match timeout that comes back as a failed result, and `MaxDieCount` bounds allocation from short input. |
| I7 | thread-safety | Concurrent `Roll` calls are safe on every TFM: `Random.Shared` in the net8.0+ builds, the shared `Random` under `SharedRandomLock` in the net462 / netstandard2.0 builds (which .NET 5-7 applications also receive). |
| I8 | average-rounding | `AverageRoundedDown` / `AverageRoundedUp` on `IDie` and `IDice` match the exact mean (`(min + max) / 2`) rounded the stated way, including odd totals, negative modifiers and large values without overflow. |
| I9 | api-tfm-aot | Every public-surface change is tracked in `PublicAPI.Shipped.txt` / `Unshipped.txt` and is compatible with the package-validation baseline; behaviour is the same on net462, netstandard2.0, net8.0, net10.0 and net11.0; `IsAotCompatible` is truthful (AOT smoke apps publish and run with no warnings); builds are reproducible across OSes. |
| I10 | fail-closed | A CI or release gate that cannot evaluate fails instead of passing; coverage, mutation, benchmark and perf-regression floors read real results. |

## Flows

| Id | Flow | Path | Invariants |
|---|---|---|---|
| F1 | Roll one die | `new Die(sideCount)` → `Die.Roll` (`Random.Shared` or locked `SharedRandom`) → `MinValue` / `MaxValue` / `ToString` / `Equals` | I1 I3 I4 I7 |
| F2 | Build and roll a dice set | `new Dice(dieCount, sideCount, modifier)` or `new Dice(IEnumerable<Die>, modifier)` → `WithDie` / `WithModifier` / `Without` → `Roll` / `MinValue` / `MaxValue` / `DieCount` / `Count` / `GetEnumerator` | I1 I2 I3 I4 I7 |
| F3 | Parse notation | `Dice.TryParse(notation)` → `TokenRegex` per token → `TryParseToken` (die count, side count, modifier) → `MaxDieCount` check → `Result<Dice?>` (Wolfgang.TryPattern) | I2 I3 I6 |
| F4 | Format and round-trip | `Dice.ToString` (grouped, invariant culture) → `Dice.TryParse` → `Equals` | I4 I5 |
| F5 | Averages | `AverageRollExtensions.AverageRoundedDown` / `AverageRoundedUp` on `IDie` and `IDice` | I8 I2 |
| F6 | Packaging and release | `Directory.Build.*` → csproj → PublicAPI analyzers → package-validation baseline → SourceLink / reproducible build (`REPRODUCIBLE-BUILD.md`) → `release.yaml` | I9 I10 |
| F7 | CI gates | `pr.yaml` stages and coverage gate, `build-pr.ps1`, stryker, AOT smoke (current and legacy), benchmarks and perf regression, CodeQL / Semgrep / DevSkim / gitleaks, protected-files guard | I10 I9 |
