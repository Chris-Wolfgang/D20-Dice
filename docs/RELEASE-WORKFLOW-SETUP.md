# Release Workflow Setup Guide

This guide explains how to configure a repository to use the standard `release.yaml` workflow. The same checklist applies whether you are bootstrapping a new repo from `repo-template` or auditing an existing one.

## Overview

The release workflow triggers when you **push a `v*` tag** and implements a comprehensive validation and automatic deployment process that:
- ✅ Checks the release tag matches a `<Version>` (or `<PackageVersion>`) declared in `src/`
- ✅ Tests all target frameworks per test project on Windows
- ✅ Enforces the 95 % line-coverage gate (`CODECOV_MINIMUM`)
- ✅ Validates NuGet package integrity with smoke tests and generates a CycloneDX SBOM
- ✅ Builds the DocFX documentation before publishing, so a docs failure blocks the package
- ✅ Records a SLSA build-provenance attestation for every package (`gh attestation verify`)
- ✅ Publishes to NuGet.org via OIDC trusted publishing — no stored API key
- ✅ Deploys the versioned documentation to `gh-pages`
- ✅ Attaches the packages, SBOM and coverage report to the GitHub Release

## Required Configuration

Complete the following one-time setup so that the workflow can publish releases.

### Configure NuGet.org Trusted Publishing

The workflow authenticates to NuGet.org with a short-lived token minted from the GitHub Actions OIDC identity (`NuGet/login`); there is **no `NUGET_API_KEY` secret** to create or rotate. NuGet.org must be told which workflow is allowed to publish.

**Location:** [NuGet.org → Account → Trusted Publishing](https://www.nuget.org/account/trustedpublishing)

1. Click **Add** (or **Create**) a trusted publishing policy.
2. **Repository owner:** the GitHub account/org that owns the repo (for example `Chris-Wolfgang`)
3. **Repository:** the repository name
4. **Workflow file:** `release.yaml`
5. **Environment:** leave blank — the canonical workflow does not use a GitHub environment
6. Save. The policy's **NuGet.org user** must match the `user:` input of the `NuGet login` step in `release.yaml`.

**What this does:** When `publish-nuget` runs, `NuGet/login` exchanges the job's OIDC token (the job requests `id-token: write`) for a temporary NuGet API key scoped to the packages the policy allows. The key never leaves the job. Full reference: [Trusted publishing on NuGet.org](https://learn.microsoft.com/nuget/nuget-org/trusted-publishing).

> **Policy scopes:** a policy says whether it may publish *new packages* and/or *new versions of existing packages*, optionally narrowed by a package-ID glob. For a repo that has never published, the policy needs the new-package scope (or push the first version by hand and let the policy handle the rest). A policy for a **private** repository starts as *temporarily active* for 7 days and becomes permanent on the first successful publish.

### Verify Branch Protection Rules

**Location:** Settings → Rules → Rulesets (or Settings → Branches → main)

> **Note:** The ruleset was created by the template's `scripts/Setup-BranchRuleset.ps1`, which deletes itself after its first successful run, so it is not in this repository. There is no per-repository repair script either: when a check name changes, edit the ruleset by hand under Settings → Rules.

Ensure the following settings are enabled:

- ✅ **Require a pull request before merging**
  - **Single developer repos:** 0 approvals (default)
  - **Multi-developer repos:** 1+ approvals (recommended)
- ✅ **Require status checks to pass before merging**, with these contexts (the `Protect main branch` ruleset as of 2026-12-31):
  - "Protected Files Guard"
  - "Detect .NET Projects"
  - "Secrets Scan (gitleaks)"
  - "ReSharper InspectCode"
  - "Stage 1: Linux Tests (.NET 5.0-10.0) + Coverage Gate"
  - "Stage 2: Windows Tests (.NET 5.0-10.0, Framework 4.6.2-4.8.1)"
  - "Stage 3: macOS Tests (.NET 6.0-10.0)"
  - "Stage 4: Linux ARM64 Tests"
  - "Stage 5: Windows ARM64 Tests"
  - "Security Scan (DevSkim)"
  - "Security Scan (CodeQL) (csharp)"
  - "License audit"
  - "Reproducible build"
  - "AOT publish + run"
  - "actionlint"
  - (`Changelog Fragment Check` runs on every PR but is not yet a required context here)
- ✅ **Require conversation resolution before merging**
- ✅ **Block force pushes** and **Restrict deletions**
- ✅ **Require linear history** — enabled here (`required_linear_history` in the ruleset), so merges are squash or rebase; stacked PRs use `scripts/restack.ps1` after each merge, see the template's [STACKED-PRS.md](https://github.com/Chris-Wolfgang/repo-template/blob/main/docs/STACKED-PRS.md).

**What this does:** Ensures all code merged to `main` has passed comprehensive validation, preventing broken releases. Keep the ruleset **active** — disable nothing to merge; a configuration-only PR passes the protected-file guard on review, and a mixed PR is split (baseline item 10).

## Cutting a Release

1. Make sure every merged PR that touched `src/` left a fragment in `changelog/unreleased/` (the `Changelog Fragment Check` enforces this).
2. On a release branch, assemble the changelog and bump the version:
   ```powershell
   pwsh ./scripts/changelog.ps1 bump                  # prints the derived next version
   pwsh ./scripts/changelog.ps1 assemble -Version X.Y.Z
   ```
   Set `<Version>X.Y.Z</Version>` in the `src/` csproj(s) to the same value — `validate-release` fails unless the tag matches a `<Version>` or `<PackageVersion>` found under `src/` — and merge that PR.
3. Push the tag. `release.yaml` triggers on `push: tags: ['v*']`, attaches the assets to a draft release, and only then publishes it, so the release is complete before it becomes immutable. Either:
   - **CLI:** `git tag vX.Y.Z origin/main` then `git push origin vX.Y.Z`. The workflow creates the draft with generated notes.
   - **UI notes first:** on the **Releases** page choose **Draft a new release**, enter the tag `vX.Y.Z` targeting `main`, write the title and notes (the new CHANGELOG section is a good body), and click **Save draft** — *not* **Publish release**. Then push the tag as above; the workflow reuses your draft and appends the generated notes.
4. Do **not** click **Publish release** in the UI. A release published (or created) from the UI fails the first step of `validate-release` by design: an immutable release cannot take assets after it is published.
5. For a test run, use a prerelease tag. The tag still has to match the csproj: set `<Version>0.0.1-test</Version>` and tag `v0.0.1-test`, or the run stops at the version check. A tag containing `-` is published as a prerelease and never marked latest.

### Expected Workflow Behavior

1. **validate-release** (3-10 minutes, Windows)
   - Refuses a tag whose commit is not on `main` (main's tip or an ancestor of it), before anything is built
   - Checks the tag against the `<Version>` / `<PackageVersion>` values found in `src/`
   - Runs every target framework of every test project with coverage
   - Enforces the coverage gate (95 % for product assemblies, 100 % for test assemblies) and uploads the report

2. **pack-and-validate** (2-5 minutes, Windows)
   - Packs NuGet packages, smoke-tests installing each one into a scratch project
   - Generates a CycloneDX SBOM (`*.bom.json`) per package
   - Uploads the packages as an artifact; sets `has-packages` for the later jobs

3. **verify-docs-build** (Windows) — skipped when there is no `docfx_project/docfx.json`
   - Builds the DocFX site without deploying, so a docs error blocks the package instead of landing after it

   **aot-smoke** runs beside jobs 2 and 3, after `validate-release`: it calls `aot-smoke.yaml` (the same native AOT publish-and-run check every pull request passes) on the tagged commit.

4. **publish-nuget** (1-2 minutes, Windows) — only when packages were produced, and only after `verify-docs-build` and `aot-smoke` pass
   - `actions/attest-build-provenance` signs a SLSA provenance attestation for each `.nupkg` (recorded under the repo's Attestations; verify with `gh attestation verify <pkg>.nupkg --repo <owner>/<repo> --signer-workflow <owner>/<repo>/.github/workflows/release.yaml`)
   - `NuGet/login` mints a short-lived key via OIDC trusted publishing
   - `dotnet nuget push --skip-duplicate` for every `.nupkg`

5. **resolve-latest** — after the NuGet publish, decides whether this tag is the newest stable version (a prerelease, or a backport such as `v0.10.2` after `v0.11.0`, is not)

6. **trigger-docs** — after `publish-nuget` and `resolve-latest`, calls `docfx.yaml` to build and deploy the versioned docs to `gh-pages`. Only the newest stable tag also replaces the site root and `versions/latest/`; any other tag is deployed under `versions/<tag>/` and added to the version picker, so an unchanged site root is expected for it

7. **update-release-artifacts** — attaches the `.nupkg` / `.snupkg` / `.bom.json` files, `SHA256SUMS.txt`, `BUILD-MANIFEST.txt`, the reproducible-build manifest and the zipped coverage report to the draft release (reusing a saved UI draft or creating one), then publishes it and reports whether it is immutable

### Monitoring the Workflow

- **Actions tab:** shows workflow progress in real time
- **Artifacts:** each job uploads artifacts (coverage report, packages)
- **Releases:** the assets are attached to the draft release by `update-release-artifacts`, which then publishes it
- **NuGet.org:** the package is visible immediately; the CDN used by `dotnet restore` can lag by minutes to half an hour
- **Docs:** run `pwsh ./scripts/Validate-DocsDeploy.ps1` after the deploy to check the `gh-pages` structure

## Troubleshooting

### `NuGet login` Fails or the Push Is Rejected With 401/403

**Problem:** `publish-nuget` fails at the login or push step.

**Solution:**
1. Confirm a trusted-publishing policy exists on NuGet.org for this owner, repository and `release.yaml` (an environment set on the policy that the workflow does not use will also fail the match)
2. Confirm the `user:` input of the `NuGet login` step is the NuGet.org account that owns the policy
3. Confirm the job still declares `id-token: write`
4. Re-run the workflow from the Actions tab (do not re-push the tag or publish the release from the UI)

### Tag Does Not Match csproj Version

**Problem:** `validate-release` fails at "Validate release tag matches csproj version".

**Solution:** The tag (`v1.2.3`, leading `v` optional) must equal a `<Version>` or `<PackageVersion>` declared in a `src/` csproj. Fix the csproj (or the tag), merge, delete the draft release and the tag, then push the tag again on the fixed commit.

### Tests Fail on a Specific Framework

**Problem:** Tests pass on some frameworks but fail on others (for example `net462`).

**Solution:**
1. Check the test logs for framework-specific issues
2. Fix compatibility issues in your code
3. Test locally: `dotnet test --framework net462`
4. Push the fix, then delete the draft release and the tag, then push the tag again on the fixed commit (re-running the workflow only rebuilds the old tagged commit)

### Coverage Below the Gate

**Problem:** The workflow fails at "Verify coverage threshold".

**Solution:**
1. Review the `CoverageReport/Summary.txt` artifact — the gate is 95 % line coverage per assembly (the PR workflow additionally holds test assemblies to 100 %)
2. Add tests for the uncovered paths, or delete unreachable test helpers
3. Ensure tests actually run on every framework — a framework with zero tests fails on its own
4. Push the fix, then delete the draft release and the tag, then push the tag again on the fixed commit (re-running the workflow only rebuilds the old tagged commit)

### Smoke Test Fails to Install a Package

**Problem:** The package packs but fails the smoke-test installation.

**Solution:**
1. Check the package dependencies in the `.csproj`
2. Verify framework compatibility in `<TargetFrameworks>`
3. Test locally: `dotnet pack`, then install the result into a scratch project
4. Fix the packaging issue and delete the draft release and the tag, then push the tag again on the fixed commit (re-running the workflow only rebuilds the old tagged commit)

### Assets Not Attached to the Release

**Problem:** `update-release-artifacts` fails uploading to the release.

**Solution:** The job only uploads to a *draft*. If it fails with "already published", the release was published before the workflow attached the assets (for example from the UI); an immutable release cannot take assets after that. Delete the release and the tag, then push the tag again. Turn on **Immutable releases** (Settings → General → Releases) so the publish step reports the release as immutable.

## Production Release Checklist

Before pushing a production release tag (for example `v1.0.0`):

- [ ] All PRs merged to `main`; `pr.yaml` green on the last one
- [ ] Every `src/` change since the last release has a changelog fragment (or the `no-changelog` label)
- [ ] `pwsh ./scripts/changelog.ps1 assemble -Version X.Y.Z` run and merged
- [ ] `<Version>X.Y.Z</Version>` set in the `src/` csproj(s) (the tag must match one of them) and merged
- [ ] Local dry run passes: `pwsh ./scripts/build-pr.ps1`
- [ ] Security tab shows no open High/Critical alerts

**After the workflow completes:**
- [ ] Verify the packages appear on NuGet.org and restore into a clean project
- [ ] Verify the docs deployed: `pwsh ./scripts/Validate-DocsDeploy.ps1`
- [ ] Verify the release is published with every asset attached and `isImmutable: true` (`gh release view vX.Y.Z --json isImmutable,assets`)
- [ ] Bump `PackageValidationBaselineVersion` in `src/Wolfgang.D20.Dice/Wolfgang.D20.Dice.csproj` to the new version in a follow-up PR once the package is on the CDN (ADR-0006)

## Workflow Architecture

```
┌──────────────────────────────────────────────────────────────┐
│  Trigger: push of a v* tag                                   │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  validate-release (Windows)                                  │
│  • Tagged commit is on main                                  │
│  • Tag == a <Version> / <PackageVersion> under src/           │
│  • Restore & Build (Release)                                 │
│  • Test every TFM of every test project, with coverage       │
│  • Coverage gate: 95 % product, 100 % test assemblies        │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼ (only if tests pass)
┌──────────────────────────────────────────────────────────────┐
│  pack-and-validate (Windows)                                 │
│  • Pack NuGet packages                                       │
│  • Smoke-test installation                                   │
│  • CycloneDX SBOM • Upload package artifact                  │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  verify-docs-build                                           │
│  DocFX build, no deploy                                      │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼ (only if docs build and aot-smoke passed;
                            │  aot-smoke runs after validate-release)
┌──────────────────────────────────────────────────────────────┐
│  publish-nuget (Windows)                                     │
│  • SLSA build-provenance attestation per .nupkg              │
│  • NuGet/login (OIDC trusted publishing)                     │
│  • dotnet nuget push --skip-duplicate                        │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  resolve-latest                                              │
│  • is this tag the newest stable version?                    │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  trigger-docs → docfx.yaml                                   │
│  • versioned deploy to gh-pages                              │
│  • site root and versions/latest/: newest stable tag only    │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼ (runs beside trigger-docs, after resolve-latest)
┌──────────────────────────────────────────────────────────────┐
│  update-release-artifacts                                    │
│  • upload to a draft release: *.nupkg, *.snupkg, *.bom.json, │
│    SHA256SUMS, BUILD-MANIFEST, release-coverage.zip          │
│  • publish the draft; marked latest only for the newest      │
│    stable tag; report isImmutable                            │
└──────────────────────────────────────────────────────────────┘
```

## Support

If you encounter issues not covered in this guide:

1. Check the Actions tab of this repository on GitHub for detailed logs
2. Review the artifacts uploaded by the failed job
3. Consult the [GitHub Actions documentation](https://docs.github.com/en/actions)
4. Open an issue in this repository with:
   - Workflow run URL
   - Error message and logs
   - Steps to reproduce
