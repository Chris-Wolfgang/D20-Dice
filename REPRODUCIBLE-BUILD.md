# Reproducible Builds

`Wolfgang.D20.Dice` is built **deterministically**: compiling the same commit **with the
same SDK** produces byte-for-byte identical assemblies and symbols, on any operating
system and regardless of the machine or working directory. This lets anyone independently
confirm that a published package was built from the tagged source and contains no hidden
modifications.

## The guarantee

For a given commit built **with the same .NET SDK**, the following outputs are bit-for-bit
identical, **on Linux and Windows alike**:

- the compiled assembly `Wolfgang.D20.Dice.dll` (every target framework:
  `net462`, `netstandard2.0`, `net8.0`, `net10.0`, `net11.0`),
- its debug symbols `Wolfgang.D20.Dice.pdb`.

> **The package files are not byte-reproducible.** The `.nupkg` / `.snupkg` are zip
> containers, and NuGet stamps every entry with the time the package was packed and writes
> platform-specific zip attributes and newlines into its own metadata (`.nuspec`,
> `.psmdcp`, `_rels/.rels`). Packing the same commit twice, even on one machine, gives two
> different package files. What is inside them is stable: the assemblies and symbols in
> every package are identical across runs and across operating systems. Compare those,
> not the package file itself (see below).

## How it is achieved

Determinism is configured in [`Directory.Build.props`](Directory.Build.props),
[`Directory.Build.targets`](Directory.Build.targets) and the library project:

| Setting | Effect |
| --- | --- |
| `Deterministic` (SDK default `true`) | Removes timestamps and other non-deterministic metadata from the assembly. |
| `ContinuousIntegrationBuild=true` (set when `CI=true`) | Enables `DeterministicSourcePaths`, so absolute source paths are replaced with stable, machine-independent tokens. |
| SourceLink (built into the .NET SDK since 8.0; no package reference) + `EmbedUntrackedSources` | Maps source paths to their canonical repository location, which is what makes the PDB reproducible across machines. |
| `NormalizeGeneratedLineEndings` target (`Directory.Build.targets`) | The SDK writes its generated sources (`*.AssemblyInfo.cs`, `*.AssemblyAttributes.cs`) with the OS newline, CRLF on Windows and LF on Linux. The PDB records each file's hash and embeds its text, so the PDB, and through its checksum and the module version id the DLL, differed per OS. The target rewrites them to LF before compilation. |
| `Microsoft.NETFramework.ReferenceAssemblies` package reference (`Wolfgang.D20.Dice.csproj`, `net462`) | The PDB records every referenced assembly's timestamp and module version id. Windows would otherwise compile against the machine's installed targeting pack and Linux against this NuGet package, which are different builds of the same reference assemblies. Referencing the package explicitly makes every OS use it. |

`ContinuousIntegrationBuild` + SourceLink path normalization removes the machine- and
directory-specific differences. The last two rows remove the two operating-system-specific
inputs that remained.

## Continuous verification

The [`Reproducible Build`](.github/workflows/reproducible-build.yaml) workflow (the fleet's
canonical copy from repo-template) checks reproducibility on every pull request to `main`:

1. The `Reproducible build` job (a required status check) packs every packable project under
   `src/` on `ubuntu-latest` with `CI=true` and the SDK from [`global.json`](global.json),
   removes everything untracked (`git clean -xffd`), and packs again.
2. It hashes every `.dll` and `.pdb` in `bin/Release/<tfm>/` and every entry inside every
   `.nupkg` / `.snupkg`, and **fails** if any hash differs between the two packs. The package
   files themselves are not compared because they embed the pack time (see above).
3. The `Reproducible build (Windows report)` job packs the same commit on `windows-latest` and
   prints the differences against the Ubuntu hashes in the job summary. The cross-OS result is
   reported there, not gated; the guarantee above still holds because the two OS-specific
   inputs are fixed in the build.

## Verify it yourself

You can reproduce a released build locally and compare it against the published package.
Replace `<version>` with the release you are checking.

```bash
# 1. Check out the exact tagged source.
git clone https://github.com/Chris-Wolfgang/D20-Dice.git
cd D20-Dice
git checkout v<version>

# 2. Restore and render the third-party notices the release packs at the package root
#    (release.yaml runs the same script before pack; without it the rebuilt package lacks
#    THIRD-PARTY-NOTICES.md and the entry-by-entry comparison below reports it missing).
#    Releases up to v0.10.0 did not ship the file; skip this step for those.
dotnet restore
pwsh ./scripts/third-party-notices.ps1

# 3. Pack deterministically (CI=true turns on ContinuousIntegrationBuild).
CI=true dotnet pack src/Wolfgang.D20.Dice/Wolfgang.D20.Dice.csproj \
  -c Release -p:ContinuousIntegrationBuild=true -p:Deterministic=true -o artifacts

# 4. Hash your locally built assembly (any TFM shown here).
sha256sum src/Wolfgang.D20.Dice/bin/Release/net8.0/Wolfgang.D20.Dice.dll

# 5. Download the published package from nuget.org and extract the same assembly to compare.
curl -sSL -o published.nupkg \
  https://www.nuget.org/api/v2/package/Wolfgang.D20.Dice/<version>
unzip -o published.nupkg -d published
sha256sum published/lib/net8.0/Wolfgang.D20.Dice.dll
```

If the two hashes match, the published assembly was built from exactly this source. The
same holds for every other target framework, and for the `.pdb` files in the `.snupkg`. Do
not compare the `.nupkg` file's own hash: it embeds the pack time, so it differs on every
build.

> **Note on the SDK version.** Reproducibility is guaranteed for a *fixed* .NET SDK. A
> different SDK / compiler version can legitimately emit different (but still
> deterministic) bytes. Use the SDK the release used: it is recorded in the release's
> `reproducible-build-manifest.json` asset (`toolchain.sdk`, see below). Releases made
> before that asset existed do not carry it; for those, `dotnet --version` in the
> release's workflow run log shows the exact patch.

### Compare whole packages entry by entry

The steps above check one assembly. To check everything a package ships, compare your package
with the published one entry by entry. The package *file* hashes never match (see above), but
every entry inside them should:

```bash
pwsh ./scripts/compare-package-entries.ps1 \
  -Mine ./artifacts/Wolfgang.D20.Dice.<version>.nupkg \
  -Published ./published.nupkg
```

The script exits 0 when every entry matches and 1 otherwise, listing the entries that differ. It
handles two entries specially, neither of which comes from the build:

| Entry | Handling |
| --- | --- |
| `.signature.p7s` | **Skipped.** nuget.org's repository signature, added after the build. Present in the downloaded package, absent from yours. |
| `*.psmdcp` | **Compared** under a stable key rather than by name: OPC core properties, whose *file name* is a GUID on some NuGet versions and the fixed `nuget.psmdcp` on others. |

Releases are packed on Windows. The assemblies and symbols match from any OS, but NuGet writes
OS-specific newlines into its own metadata entries (`.nuspec`, `.psmdcp`, `_rels/.rels`), so run
the whole-package comparison on Windows, or expect exactly those entries to differ.

### Or compare against SHA256SUMS.txt

Each release also carries `SHA256SUMS.txt` and `BUILD-MANIFEST.txt`, written by the release
workflow from the exact files it packed and covered by the same signed provenance attestation
as the packages. `SHA256SUMS.txt` lists the SHA-256 of every `.dll` / `.pdb` per target
framework (`<tfm>/<file>`) and of each package file; `BUILD-MANIFEST.txt` records the commit,
the SDK (`dotnet-sdk`) and the runner image the release used.

```bash
gh release download v<version> --repo Chris-Wolfgang/D20-Dice   --pattern 'SHA256SUMS.txt' --pattern 'BUILD-MANIFEST.txt'
gh attestation verify SHA256SUMS.txt --repo Chris-Wolfgang/D20-Dice
cat BUILD-MANIFEST.txt   # build with the dotnet-sdk version it names

# After step 3 above: check the assembly and symbol lines against your build.
cd src/Wolfgang.D20.Dice/bin/Release
grep -E '\.(dll|pdb)$' ../../../../SHA256SUMS.txt | sha256sum -c -
```

Every `.dll` / `.pdb` line should print `OK`. The two package-file lines are left out on
purpose: the package files embed the pack time and never match a rebuild.

### Or compare against the release manifest

Each release also carries `reproducible-build-manifest.json`, which records the toolchain
that built it and a SHA-256 for every entry inside every package it shipped. Download it and
check your rebuild against it without downloading anything from nuget.org:

```bash
gh release download v<version> --repo Chris-Wolfgang/D20-Dice \
  --pattern 'reproducible-build-manifest.json'
pwsh -c '(Get-Content reproducible-build-manifest.json | ConvertFrom-Json).toolchain'

pwsh ./scripts/compare-package-entries.ps1 \
  -Mine ./artifacts/Wolfgang.D20.Dice.<version>.nupkg \
  -Manifest ./reproducible-build-manifest.json
```

Two things to know before reading a difference as one:

- **`sha256IsReproducible` is `false` on each package's own file hash.** It is recorded for
  completeness. Do not compare it: the package file embeds the pack time.
- **The manifest does not list every entry.** The `.psmdcp` is omitted, because its entry name
  is not stable across NuGet versions, and `.signature.p7s` does not exist yet when the
  manifest is written. The manifest says both in its own `verification.entriesNotListed`.

The manifest is written by the same workflow run that produced the packages, so it is a
convenience, not independent evidence. If the question is whether *we* published what we said
we did, compare against nuget.org as above, or verify the provenance attestation, which is
signed ([SECURITY.md](SECURITY.md#verifying-a-release)).

## Publish your verification

An independent rebuild is worth more when others can see it. If you rebuilt a release and it
**matched**, you can record that publicly; this follows the
[Reproducible Builds](https://reproducible-builds.org/) convention of independent rebuilders
publishing their results rather than the project vouching for itself.

[Open an issue](https://github.com/Chris-Wolfgang/D20-Dice/issues/new) titled
`Verification: v<version>` (one issue per release and rebuilder) and include:

- the release tag and the commit it points to (`git rev-parse v<version>`),
- your `dotnet --version`, OS / architecture, and whether you compared against nuget.org
  (`-Published`) or the release manifest (`-Manifest`),
- the full output of `scripts/compare-package-entries.ps1` for the `.nupkg` and the `.snupkg`,
- optionally, a link to a signed statement of the same result that you control (a signed git
  tag or commit in your own repository, a Sigstore-signed attestation, or an entry on a
  third-party rebuilder service), so the claim does not rest on the issue alone.

The issue is the record: it is public, timestamped and attributed to your account. A
verification issue is not a request
for action; if your rebuild did **not** match, use the discrepancy procedure below instead.

## File a discrepancy

If any hash differs and you are using the same SDK version, that is a supply-chain signal
worth reporting. Please [open an issue](https://github.com/Chris-Wolfgang/D20-Dice/issues/new)
titled `Reproducible-build discrepancy: v<version>` and include:

- the release tag and your `dotnet --version`,
- your OS / architecture,
- the two hashes and which file they are for.

Discrepancies are treated as a security concern; see [SECURITY.md](SECURITY.md).
