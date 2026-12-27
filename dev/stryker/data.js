window.BENCHMARK_DATA = {
  "lastUpdate": 1798351663973,
  "repoUrl": "https://github.com/Chris-Wolfgang/D20-Dice",
  "entries": {
    "Mutation score": [
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "2cbc43b4a6d330f404e38a53f0cbde6758c4a5fb",
          "message": "security(ci): silence zizmor self-repository on the docfx call, with the reason (#340)\n\nzizmor flags `uses: ./.github/workflows/docfx.yaml` and asks for GitHub's\ndedicated `$/` self-repository syntax. We cannot switch yet: actionlint is a\nrequired check here and rejects `$/` until rhysd/actionlint#732 ships. The\nalert has therefore been sitting open with nothing to do about it.\n\nrepo-template resolved this by keeping `./` and carrying a rule-specific inline\nignore plus the reason and the exit condition. This takes the same four lines,\nso the alert closes and the next reader learns why the preferred syntax is not\nin use and when to switch.\n\nNo behaviour change: the workflow call is byte-identical apart from the comment.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-23T12:33:57Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/2cbc43b4a6d330f404e38a53f0cbde6758c4a5fb"
        },
        "date": 1790489262948,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 93.24,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "196db8916105bb6731ec7015265d24de71fadacc",
          "message": "test: kill the 10 Stryker survivors in #341 (#345)\n\n- Dice ctor: drop the sideCount < 2 check that duplicated Die's own\n  validation. Die throws the same ArgumentOutOfRangeException with the\n  same parameter name, and dieCount >= 1 guarantees at least one Die is\n  constructed, so the removed statement was an equivalent mutant no test\n  could kill. New tests pin ParamName and the sideCount == 2 boundary.\n- Null-die ArgumentException: assert ParamName and the message.\n- Dice.GetHashCode: pin the exact value for (2, 6, 3) so arithmetic and\n  bitwise mutations of the combination are caught.\n- TryParse: add a 1d2 case (smallest valid side count).\n- Die.GetHashCode: different SideCounts hash differently.\n\nLocal Stryker (net10.0): 142 killed, 0 survived, 100.00 % (was 93.24 %).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-27T22:18:10Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/196db8916105bb6731ec7015265d24de71fadacc"
        },
        "date": 1790548067951,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "02fd4a9045f30fb5d14f75efee7808a958d795aa",
          "message": "chore(pack): advance PackageValidation baseline to 0.9.0 (#347)\n\nv0.9.0 is published and indexed on the NuGet flatcontainer (23:22 UTC),\nso the next release is compat-checked against it. No PublicAPI fold\nneeded: PublicAPI.Unshipped.txt has no pending entries.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-27T23:37:18Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/02fd4a9045f30fb5d14f75efee7808a958d795aa"
        },
        "date": 1791100125719,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "805aff490384b87f7e4bf80e440253b5612030bb",
          "message": "build(deps): bump urllib3 from 2.7.0 to 2.8.0 in /.github/requirements (#360)\n\nBumps [urllib3](https://github.com/urllib3/urllib3) from 2.7.0 to 2.8.0.\n- [Release notes](https://github.com/urllib3/urllib3/releases)\n- [Changelog](https://github.com/urllib3/urllib3/blob/main/CHANGES.rst)\n- [Commits](https://github.com/urllib3/urllib3/compare/2.7.0...2.8.0)\n\n---\nupdated-dependencies:\n- dependency-name: urllib3\n  dependency-version: 2.8.0\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-10-10T22:32:16Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/805aff490384b87f7e4bf80e440253b5612030bb"
        },
        "date": 1791698828754,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "41a3a8d199c62542745bb22b0740cc91eb0a6c9e",
          "message": "fix(scripts): security-alerts updates the open summary issue instead of filing a new one (#370)\n\nGet-TrackedIssues keyed each marker to the LAST issue in the listing. The REST\nissues listing (state=all) is newest first, so with a closed old summary and an\nopen newer one the map kept the CLOSED issue, and every weekly run filed a\nduplicate summary issue. Prefer the OPEN issue for a marker, and between two of\nthe same state the higher number. Port of Chris-Wolfgang/repo-template#719.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-16T11:50:00Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/41a3a8d199c62542745bb22b0740cc91eb0a6c9e"
        },
        "date": 1792304049685,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "154f00ea74c3ba1d42493ec7b83131c861724b08",
          "message": "ci: drop the lock-file (#284) rationale and the no-op RestoreLockedMode flag (re-land #405) (#445)\n\nRe-lands #405 (e8b521f) unchanged. #405 was merged into a stacked branch\nthat ended up under PR #434, which had already been closed unmerged, so\nthe change never reached main.\n\nLock files left with #309, but aot-smoke.yaml still explained a locked-\nmode opt-out and passed -p:RestoreLockedMode=false (inert without\nRestorePackagesWithLockFile), and benchmarks.yaml / perf-regression.yaml\njustified their pre-switch `git checkout -- .` by lock files the Linux\nrunner would rewrite. The checkout stays as a cheap defence against a\ndirty tree; the comments now say so.\n\nFixes #390\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T20:43:04Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/154f00ea74c3ba1d42493ec7b83131c861724b08"
        },
        "date": 1794140574270,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "9638e8ceb25fe957baea0e5de1d25161f2150429",
          "message": "ci(reproducible-build): byte-identical .dll/.pdb across Ubuntu and Windows (re-land #406) (#446)\n\nRe-lands #406 (111ed4a) unchanged. #406 was merged into a stacked branch\nthat ended up under PR #434, which had already been closed unmerged, so\nthe change never reached main.\n\nAdds Directory.Build.targets with the NormalizeGeneratedLineEndings task\n(from ETL-Transformers#418): before CoreCompile, packable projects get\ntheir SDK-generated AssemblyInfo / AssemblyAttributes / GlobalUsings\nsources rewritten from CRLF to LF, the one OS-specific input the PDB\nembeds. The library already references the .NET Framework reference\nassemblies explicitly, the other input that differed per OS.\n\nreproducible-build.yaml now packs on ubuntu-latest and windows-latest,\nhashes every .dll / .pdb per TFM plus the packages, and hard-fails on\nany assembly or symbol difference; package files are excluded from the\ncomparison because NuGet stamps pack time into every zip entry. The\nfinal job keeps the required-check name \"Reproducible build\".\n\nFixes #378 (the REPRODUCIBLE-BUILD.md half, #407, is already on main)\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T18:34:20Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/9638e8ceb25fe957baea0e5de1d25161f2150429"
        },
        "date": 1794748084257,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.D20.Dice.Tests)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "df7434f3320de1a3f6f79982a7003af7f5010927",
          "message": "deps(semgrep): override semgrep's wcmatch pin to 11.2 (GHSA-53pm-wgxf-c6qf) (#490)\n\nsemgrep pins wcmatch 8.x; wcmatch <= 11.1 has a polynomial-time ReDoS\n(Dependabot alerts 50/51, fixed in 11.2). Lockfile regenerated with the\nheader command; only wcmatch 8.5.2 -> 11.2 and bracex 3.0.1 -> 3.2.4 change.\n\nCloses #488\nCloses #489\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T18:52:29Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/df7434f3320de1a3f6f79982a7003af7f5010927"
        },
        "date": 1795355297412,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.D20.Dice.Tests)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "1936661a970c40df76e76ed1e5056ebdb6e81ecf",
          "message": "Bump Meziantou.Analyzer and SonarAnalyzer.CSharp (#498)\n\nBumps Meziantou.Analyzer from 3.0.341 to 3.0.342\nBumps SonarAnalyzer.CSharp from 10.36.0.15337 to 10.37.0.15768\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.342\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.37.0.15768\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-28T02:00:45Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/1936661a970c40df76e76ed1e5056ebdb6e81ecf"
        },
        "date": 1795932586799,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.D20.Dice.Tests)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4a585111114d32a1b954db168a0ee7889a187ab1",
          "message": "build(deps): bump the net8.0+ xunit.runner.visualstudio ref to 4.0.2 (#515)\n\nDependabot does not offer this bump because the project also targets\n.NET Framework slots that runner 4.x does not support. The older-slot\npins ([2.8.2], [2.4.5]) are unchanged.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-05T16:09:21Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/4a585111114d32a1b954db168a0ee7889a187ab1"
        },
        "date": 1796537233566,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.D20.Dice.Tests)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "7420875d2112262753bdc3d3fdc2fd5567204ca3",
          "message": "test(alloc): use d8 dice so the allocation tests pass no redundant default (#570)\n\nnew Die(6) passes Die's default sideCount (6), which InspectCode reports as\nRedundantArgumentDefaultValue (code-scanning 222-225). The file-level ReSharper\ndisable did not keep the alerts closed: they are still open on PR refs\n(refs/pull/549, 554, 559). A d8+d8+d4 pool measures the same Roll / MaxValue\npath, so the arguments are no longer defaults and the disable comment goes.\n\nRefs #535 #536 #537 #538 #539\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-09T02:33:43Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/7420875d2112262753bdc3d3fdc2fd5567204ca3"
        },
        "date": 1797142134272,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.D20.Dice.Tests)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang",
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "4743989d70fc344ead8424c8e3ec6ddbce786107",
          "message": "build: PackageValidation baseline 0.10.0 -> 0.11.0 (#596)\n\n0.11.0 is on the NuGet flatcontainer index, so the next release validates its API surface against what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T21:36:42Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/4743989d70fc344ead8424c8e3ec6ddbce786107"
        },
        "date": 1797753656221,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.D20.Dice.Tests)",
            "value": 100,
            "unit": "%"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e3524718f48e8b456f6b0fef747b5cb8390b873f",
          "message": "Bump Meziantou.Analyzer from 3.0.359 to 3.0.362 (#625)\n\n---\nupdated-dependencies:\n- dependency-name: Meziantou.Analyzer\n  dependency-version: 3.0.362\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-24T21:58:22Z",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/e3524718f48e8b456f6b0fef747b5cb8390b873f"
        },
        "date": 1798351654752,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Mutation score (tests/Wolfgang.D20.Dice.Tests)",
            "value": 100,
            "unit": "%"
          }
        ]
      }
    ]
  }
}