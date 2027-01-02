# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.12.0] - 2027-01-01

### Breaking changes

- A `Dice` pool must hold at least one die: `new Dice(IEnumerable<Die>)` throws `ArgumentException` for an empty sequence, `Without` throws `InvalidOperationException` when it would remove the only die, and `Dice.TryParse` fails for notation with no dice term such as `+3` or `20`. (#598)
- `Dice.TryParse` now fails with "Result value is out of range." for notation whose largest possible total does not fit in an `int` (for example `1d6+2147483647`), where it used to succeed and return a pool whose `MaxValue` and `Roll` threw `OverflowException`. (#653)

### Fixed

- `new Dice(dieCount, sideCount)` retains about 80 KB for a full 10,000-die pool where it used to retain about 370 KB: it shares one `Die` across the pool and sizes its list up front, and the `MaxDieCount` remarks now give measured costs. (#655)
- `Dice.TryParse` accepts a modifier total that fits an `int` whatever the order of its terms: `1d6+2147483647+1-5` used to fail because the running sum left the range part-way through. (#666)
- `Dice.TryParse` no longer throws `RegexMatchTimeoutException` for a long run of whitespace followed by an invalid character; it returns a failed result straight away. (#597)

### Internal

- `PackageValidationBaselineVersion` advances to 0.11.0 now that the release is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#596)
- Two spots in `Dice` were reshaped so mutation testing can tell a broken version from a working one; behaviour is unchanged. (#534)

## [0.11.0] - 2026-12-17

### Fixed

- `Dice.TryParse` accepts a modifier of `-2147483648` (`int.MinValue`), so `ToString()` of a pool with that modifier parses back, as ADR-0004 promises. (#554)
- `Dice.TryParse` rejects notation it used to misread: terms with no operator between them (`2d6d4`, `2d6 3`, which parsed as `2d63`), whitespace inside a term or number (`2 d6`, `1 0d6`), and non-ASCII digits (now a format error instead of an "out of range" message). Whitespace around terms and operators (`2d6 + 3`) is still accepted. (#555)

### Documentation

- The XML docs of `Dice.MinValue`, `Dice.MaxValue`, `Dice.Roll()`, the matching `IDice` members and the `IDice` `AverageRoundedUp` / `AverageRoundedDown` extensions now state that they throw `OverflowException` when the pool's range, modifier included, leaves the `int` range. (#553)

### Internal

- `PackageValidationBaselineVersion` advances to 0.10.0 now that the release is on the NuGet CDN, so the next release validates its API surface against what actually shipped. (#543)
- The package now depends on `Wolfgang.TryPattern` 0.6.0 (was 0.5.0), so apps that reference this package move to TryPattern 0.6.0 too. That release has a source-level breaking change in `Try.RunAsync` (see its changelog); `Dice.TryParse`'s `Result<Dice?>` is unchanged. (#572)

## [0.10.0] - 2026-12-07

MINOR (0.x line): includes one breaking change, the 10,000-die pool cap
(`Dice.MaxDieCount`, #394). `AssemblyVersion` stays `1.0.0.0`.

### Breaking changes

- A `Dice` pool now holds at most `Dice.MaxDieCount` (10,000) dice: the constructors throw and `Dice.TryParse` fails with `"Die count must be at most 10000."` above that, counting across terms, so untrusted notation such as `"2000000000d6"` can no longer exhaust memory or stall the process. Pools above 10,000 dice were previously accepted (ADR-0009). (#394)

### Added

- The package now ships a `net11.0` build, and the unit tests run on .NET 11. (#458)

### Fixed

- `Die.Roll()` (and `Dice.Roll()` on a pool holding such a die) no longer throws `ArgumentOutOfRangeException` for a die with `int.MaxValue` sides, which `new Die(int.MaxValue)` and `Dice.TryParse("1d2147483647")` both accept. (#533)
- `Die.Roll()` and `Dice.Roll()` are now thread-safe on .NET Framework and .NET Standard 2.0: the shared `System.Random` those targets use is serialised with a lock, so concurrent rolls can no longer corrupt it and leave every later roll stuck on `MinValue`. (.NET 6+ already rolled through the thread-safe `Random.Shared`.) (#393)
- The NuGet package no longer asks you to accept its MIT licence when you install it. (#423)

### Internal

- The dice-notation parser uses one cached `Regex` on every target instead of the regex source generator on net8.0 and net10.0, so the library builds byte-identically on Linux and Windows. Parsing results are unchanged. (#378)

## [0.9.0] - 2026-09-27

MINOR, driven by a dependency: `Wolfgang.TryPattern` moves from 0.4.1 to
0.5.0, and TryPattern 0.4.0 changed a runtime behaviour that reaches
D20 consumers through `Dice.TryParse`. D20's own public API is unchanged
(no PublicAPI baseline edits), and `AssemblyVersion` stays `1.0.0.0`.

### Added

- **#262 / #272** — `PublicAPI.Shipped.txt` and `PublicAPI.Unshipped.txt` for
  `src/Wolfgang.D20.Dice`, seeded from the v0.8.0 public API surface.
  Enables `Microsoft.CodeAnalysis.PublicApiAnalyzers` to guard against
  accidental breaking-change removals (RS0017) going forward.

### Changed

- **Dependency: `Wolfgang.TryPattern` 0.4.1 → 0.5.0.** Two things reach
  D20 consumers:
  - **Runtime behaviour: `ErrorMessage` is `null` on success** (it was
    `string.Empty` up to TryPattern 0.3.x, which D20 0.8.0 shipped against).
    `Dice.TryParse` returns `Result<Dice?>`, so code that reads
    `ErrorMessage` without first checking `Failed` sees the change.
    Migration: check `Failed` before reading `ErrorMessage` (it is still
    non-null on failure), or use `result.ErrorMessage ?? string.Empty`.
    `string.IsNullOrEmpty(result.ErrorMessage)` behaves as before.
  - TryPattern's net8.0+ assemblies are now trim- and Native
    AOT-compatible (`IsAotCompatible` / `IsTrimmable`).

- **#282** — `Microsoft.CodeAnalysis.PublicApiAnalyzers` `PackageReference` in
  `Directory.Build.props` is now gated on `Exists('PublicAPI.Shipped.txt')`,
  matching the pattern already used for its `AdditionalFiles`. The analyzer
  now activates only on library projects that opt in (drop the two baseline
  files into their directory); test / benchmark / example projects no longer
  load it. Follow-up to #272 that stopped RS0016 / RS0037 from firing on
  every public test method + benchmark method (100+ false-positive Code
  Scanning alerts).
- **#277** — Bumped the github-actions dependency group (Dependabot):
  `actions/checkout`, `actions/setup-dotnet`, `github/codeql-action/*`, and
  other workflow actions moved to fresh SHA pins.

### Fixed

- **#271 / #273** — Silenced the remaining InspectCode findings on the src /
  test / benchmark / example projects. All suppressions per-site
  (`[SuppressMessage]` / per-line `// ReSharper disable once` / file-scoped
  `// ReSharper disable`); no solution-wide `.DotSettings`. Real bug in
  `examples/Net4.8/Example1-Console/Program.cs`: `int.Parse(Console.ReadLine(), …)`
  now null-coalesces `ReadLine()` to `string.Empty`, replacing an unhelpful
  `NullReferenceException` on EOF with a `FormatException` naming the invalid
  input.
- **#275** — `codeql.yaml` `Complete Security Scan` step moved
  `${{ steps.*.outcome }}` / `${{ steps.*.outputs.* }}` expansions into an
  `env:` map, read via `$env:*` in the pwsh body. Closes zizmor
  `template-injection`.
- **#279** — Expanded the `# v4` pin comments on the six `github/codeql-action/*`
  usages to the specific `# v4.37.7` matching the pinned SHA. Closes six
  zizmor `ref-version-mismatch` alerts. Comment-only; no SHA moved.

### Security

- **#284 / #309** — NuGet lock-file pinning (#284) was added and then
  removed again (#309) in favour of the fleet-wide policy. No lock files
  or `RestoreLockedMode` ship in this release.

- **#271** — Umbrella code-scanning cleanup landed. Fleet-audit baseline of
  331 open alerts (223 InspectCode / 62 Scorecard / 46 zizmor on 2026-08-13)
  reduced to under the DoD ceilings across all three tools. Remaining
  deferred-by-design alerts: zizmor `superfluous-actions` on
  `release.yaml:786` (`softprops/action-gh-release` → `gh release upload`
  is a release-critical migration deferred to its own PR) and zizmor
  `dangerous-triggers` on `pr.yaml:26` (`pull_request_target` is
  intentional, used to run trusted config from `main` against untrusted PR
  heads).

### Internal

- The `Dice` constructor no longer repeats the side-count check that `Die` already performs; the exception type, parameter name and message are unchanged. The ten surviving Stryker mutants are killed, raising the mutation score to 100%. (#345)
- Multi-target projects no longer use implicit/global usings; every source file declares the `using` directives it needs on every target framework. (#343)

## [0.8.0] - 2026-07-17

`Dice` becomes an **immutable value type** (#239) — a breaking API change, shipped as a MINOR
bump because the library is pre-1.0. See
[ADR-0008](docs/adr/0008-dice-is-an-immutable-value-type.md) (supersedes ADR-0002).

### Added

- **#239** — non-mutating "with" builders on `Dice`: `WithDie(Die)`, `Without(Die)`, and
  `WithModifier(int)`, each returning a new `Dice` (replacing the removed mutators).

### Changed

- **#239 (breaking)** — `Dice` is now an **immutable value type**. It implements
  `IReadOnlyCollection<Die>` instead of `ICollection<Die>`, and `Modifier` is get-only (set via
  the constructor or `WithModifier`). Equality/hashing are unchanged in behaviour but now stable
  for the life of an instance, so a `Dice` is safe as a dictionary key and to share across threads.
  Resolves the mutable-key hazard previously documented for #214 and the thread-safety concern #170.
  - **Migration**: replace `dice.Add(die)` → `dice = dice.WithDie(die)`; `dice.Remove(die)` →
    `dice = dice.Without(die)`; `dice.Modifier = m` / `new Dice(...) { Modifier = m }` →
    `new Dice(dieCount, sideCount, m)` or `dice.WithModifier(m)`. `RemoveAt`/`Clear` have no direct
    replacement — rebuild the pool from the constructors or `TryParse`. Enumeration (`foreach`,
    LINQ) and `Count` still work via `IReadOnlyCollection<Die>`.

### Removed

- **#239 (breaking)** — the mutating surface on `Dice`: `Add(Die)`, `Remove(Die)`, `RemoveAt(int)`,
  `Clear()`, `Contains(Die)`, `CopyTo(Die[], int)`, `IsReadOnly`, the `Modifier` setter, and
  `ICollection<Die>` membership.

## [0.7.2] - 2026-07-16

Maintenance round — public-API documentation plus supply-chain and debug-tooling
verification. **No public API or runtime behavior change vs 0.7.1.**

### Added

- **#174** — runnable `<example>` blocks on the public API XML docs (`Die`, `Dice`,
  `IDie`/`IDice`, and the `AverageRoundedUp`/`AverageRoundedDown` extensions). Every
  snippet is compile-verified against the library.
- **#171** — SLSA build-provenance attestation for the published `.nupkg`
  (`actions/attest-build-provenance`, keyless via the release workflow's OIDC identity),
  binding each package's digest to the exact commit and workflow run that built it. A new
  "Verifying a release" section in `SECURITY.md` documents `gh attestation verify` and the
  CycloneDX SBOM. (NuGet author signing remains tracked in #171 — it needs a certificate.)
- **#176** — a SourceLink verification gate (`dotnet sourcelink test`) that fetches every
  PDB source document from GitHub and checksum-matches it, so consumer debug step-into
  cannot silently regress to decompiled source on a mis-tagged or mis-uploaded release.

## [0.7.1] - 2026-07-15

Maintenance round — repo hardening, documentation, and internal tests. **No public
API or runtime behavior change vs 0.7.0.**

### Added

- **#182** — Architecture Decision Records under `docs/adr/`, capturing this line's
  load-bearing design decisions (mutability, allocation-free roll, invariant-culture
  notation, AOT posture, API-compat gate, mutation-testing bar).
- **#183** — a "Release path & compromise scope" appendix in `SECURITY.md`.
- **#173** — snapshot / approval tests (Verify) pinning the dice-notation format.
- **#220** — a native-AOT publish-and-run smoke consumer (`aot-smoke/`) and its CI
  workflow, the runtime counterpart to the #175 `IsAotCompatible` analyzer gate.
- CI hardening workflows: **#185** Actions audit (actionlint + zizmor), **#164** Semgrep
  SAST, **#178** build-reproducibility verification, **#180** transitive-license
  allow-list gate, **#171** CycloneDX SBOM, **#184** OSSF Scorecard, **#186** per-PR
  performance-regression detection.
- **#199** — ReSharper InspectCode is now a required status check.

### Changed

- **#214** — documented on `Dice.GetHashCode()` that `Dice` is mutable and must not be
  mutated while used as a key in a hashed collection (snapshot via `ToString` for a
  stable key).

### Fixed

- **#224** — the documentation version picker no longer selects the `latest` alias on
  non-versioned pages (site root / regular docs pages).

## [0.7.0] - 2026-07-13

### Added

- `AverageRoundedUp()` and `AverageRoundedDown()` extension methods on `IDie` and `IDice`,
  returning the average roll rounded to a whole number. See #49.

### Changed

- **#179** — `Dice.Roll()` and `Dice.MaxValue` now iterate the underlying dice list directly
  instead of via LINQ `Sum`, eliminating the boxed-enumerator heap allocation so the roll hot
  path is allocation-free. Added allocation guard tests (net6.0+).
- **#162 (partial)** — Internal: added property-based tests (CsCheck, net8.0+) asserting roll
  results stay within bounds and that `Dice.ToString` round-trips through `Dice.TryParse`. The
  continuous/scheduled fuzz-running harness from #162 remains a follow-up.
- **#169** — Internal: added an API/ABI compatibility gate via the SDK's ApiCompat-based
  PackageValidation, baselined against the last release (`PackageValidationBaselineVersion`), so an
  accidental breaking change fails `dotnet pack` (and therefore the release). Intentional breaks can
  be waived with an `ApiCompatSuppressionFile`.
- **#168** — Internal: the Stryker mutation-testing run now enforces a 90% break threshold — a
  change that drops the mutation score below 90% fails the run. The run is triggered manually and
  weekly (not per-PR, since mutation runs are slow).
- **#175** — Internal: enabled the trim/AOT/single-file analyzers (`IsAotCompatible`) on the
  net8.0/net10.0 builds, so an AOT-incompatible change fails the build. This is static
  analyzer validation; a `PublishAot` publish-and-run smoke consumer is tracked as a follow-up.

### Fixed

- **#177** — `Die.ToString()` and `Dice.ToString()` now format numbers with the invariant
  culture, so dice notation always uses ASCII digits and an ASCII `-` sign and round-trips
  through `Dice.TryParse` regardless of the current thread culture.

## [0.6.1] - 2026-07-11

### Changed

- Dependabot bump: dotnet-dependencies group (5 packages).

## [0.6.0] - 2026-06-19

`Dice` is now a collection of individual `Die`, enabling heterogeneous
rolls such as `2d6+1d4+3`. See #48.

### Added

- **#48** — `Die` type representing a single die (`SideCount`, `MinValue`,
  `MaxValue`, `Roll`, value equality) and its `IDie` interface. Construct a
  die directly from its side count, e.g. `new Die(20)`.
- **#48** — `Dice` is now an `ICollection<Die>`: individual dice can be
  added and removed (`Add`, `Remove`, `RemoveAt`, `Clear`, `Contains`,
  `CopyTo`, enumeration), enabling heterogeneous pools such as `2d6+1d4+3`.
- **#48** — `Dice(IEnumerable<Die>, int modifier = 0)` constructor for
  building a pool from existing dice.

### Changed

- **#48** — `Dice.TryParse` now parses heterogeneous notation
  (e.g. `2d6+1d4+3`) and ignores whitespace. `Dice.ToString` groups dice
  by side count in the order each side count first appears, with the flat
  modifier always last.
- **#48** — `Dice` equality now compares the multiset of dice plus the
  modifier (order-independent); `Dice.Modifier` is now settable.

### Removed

- **#48 (breaking)** — `Dice.SideCount` has been removed; side count now
  lives on `Die`. A pool can contain dice with differing side counts, so a
  single `SideCount` on `Dice` is no longer meaningful.
- **#48 (breaking)** — `Dice` no longer implements `IEqualityComparer<Dice>`.
- **#48 (breaking)** — `IDice.SideCount` has been removed from the interface.

## [0.5.1] - 2026-06-01

Canonical maintenance round + binding-stability fix. No public API or
runtime behavior change vs v0.5.0.

### Added

- **D8** — `verify-docs-build` job in `release.yaml` runs DocFX during
  the release pipeline before the NuGet push, so a docs build failure
  now blocks the package from shipping.
- **A1** — `PublicApiAnalyzers` scaffolding (analyzers activate when
  `PublicAPI.Shipped.txt` / `PublicAPI.Unshipped.txt` are present
  alongside the src csproj).
- **CI3** — canonical NuGet package metadata: `Authors`, `Copyright`,
  `RepositoryType`, SourceLink, snupkg symbol packages, deterministic
  CI build flag, and `EmbedUntrackedSources` hoisted to
  `Directory.Build.props`.
- **T3** — Stryker mutation-testing workflow (`stryker.yaml`).
- **T1** — coverage report published to docs site.
- **S1** — CodeQL `security-extended` query pack.
- **D6** — versions.json preservation guard on the docs deploy.
- **D7** — docs build cache hygiene.
- **P2** — BenchmarkDotNet → gh-pages chart workflow.
- `docs/DOCFX-VERSION-PICKER.md` documenting the version picker.

### Changed

- **C1** — fleet-wide template-drift sync: workflow files (`pr.yaml`,
  `release.yaml`, `docfx.yaml`, `codeql.yaml`,
  `build-all-versions.yaml`, `stryker.yaml`), `.editorconfig`,
  `BannedSymbols.txt`, `Directory.Build.props`, `tests/.editorconfig`,
  and `.gitattributes` consolidated to the canonical baseline.
- **Nullable** — `<Nullable>enable</Nullable>` consolidated into
  `Directory.Build.props` (was per-csproj); per-project opt-out via
  override still supported.
- **CI2** — Dependabot `github-actions` ecosystem added.
- **D3** — repo scripts hardened (`Setup-Labels.ps1`,
  `Fix-BranchRuleset.ps1`).
- Internal: analyzer `PackageReference`s centralized in
  `Directory.Build.props`.

### Fixed

- **C4** — restored explicit `<AssemblyVersion>1.0.0.0</AssemblyVersion>`
  (4-part form, was `1.0.0`) and added a prerelease-safe `<FileVersion>`
  (regex-strip property function). Keeps the assembly's binding identity
  stable across the 0.x line; .NET Framework consumers do not need to
  add a binding redirect to upgrade to v0.5.1 from any earlier v0.x.
  See DateTime-Extensions v1.3.1 post-mortem for what happens when this
  pin is dropped and SDK-derived AssemblyVersion changes per release.

Releases before 0.5.1 (`v0.1.0` through `v0.5.0`, July 2025 to May 2026) predate this file;
their notes are on the [GitHub Releases page](https://github.com/Chris-Wolfgang/D20-Dice/releases).

[Unreleased]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.12.0...HEAD
[0.12.0]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.9.0...v0.10.0
[0.9.0]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.7.2...v0.8.0
[0.7.2]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.7.1...v0.7.2
[0.7.1]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.6.1...v0.7.0
[0.6.1]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/Chris-Wolfgang/D20-Dice/compare/v0.5.0...v0.5.1
