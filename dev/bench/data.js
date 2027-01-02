window.BENCHMARK_DATA = {
  "lastUpdate": 1798864343724,
  "repoUrl": "https://github.com/Chris-Wolfgang/D20-Dice",
  "entries": {
    "BenchmarkDotNet": [
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "distinct": true,
          "id": "903ae116472fc24e800500b2214c8aaf8660373e",
          "message": "Protected canonical changes for v0.5.1 (admin-bypass split from PR #144)\n\nExtracted just the protected files from vNext to allow admin-bypass\nmerge of the 'Detect .NET Projects' / 'Protected File Check' guard\npaths separately from the larger v0.5.1 content. After this lands\non main, the vNext PR will only show unprotected drift and can\nmerge without bypass.\n\nProtected files (12):\n- .editorconfig (canonical sync)\n- BannedSymbols.txt (canonical baseline)\n- Directory.Build.props (analyzer set + DBP-Nullable + CI3 metadata)\n- benchmarks/.editorconfig (new — canonical placement for BDN rule carve-outs)\n- tests/.editorconfig (canonical test-rule carve-outs)\n- 7 workflow files (pr.yaml, release.yaml, docfx.yaml, codeql.yaml,\n  build-all-versions.yaml, stryker.yaml, benchmarks.yaml — the last\n  two are new; D8 verify-docs-build, P2 BDN gh-pages chart, etc.)\n\nSame protected-file-pr-split pattern documented in the\nper-repo-release-pilot skill.",
          "timestamp": "2026-06-01T21:38:09-04:00",
          "tree_id": "f4f4d10271dcd9155a371edb276f8da3b2b44335",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/903ae116472fc24e800500b2214c8aaf8660373e"
        },
        "date": 1780364386112,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 6.99952628215154,
            "unit": "ns",
            "range": "± 0.010832077725657994"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.005028009414673,
            "unit": "ns",
            "range": "± 0.0029492725530685976"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ba9158c444da778971dc0a2a7cf4a8fb032df49",
          "message": "Merge pull request #144 from Chris-Wolfgang/vNext\n\nRelease v0.5.1: canonical maintenance round + AssemblyVersion fix",
          "timestamp": "2026-06-01T21:47:34-04:00",
          "tree_id": "ef4e653c7945b518ebde9da9570df79e405aa021",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/5ba9158c444da778971dc0a2a7cf4a8fb032df49"
        },
        "date": 1780364921030,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 6.8286619037389755,
            "unit": "ns",
            "range": "± 0.1988365623448172"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 6.814373339215915,
            "unit": "ns",
            "range": "± 0.0498974994690444"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bfaeba636a941dc13e754b73089e615235e54470",
          "message": "Merge pull request #153 from Chris-Wolfgang/fix/obj-is-null-consistency\n\nfix: 'obj == null' → 'obj is null' for consistency (orphan rescue)",
          "timestamp": "2026-06-01T22:17:36-04:00",
          "tree_id": "985b282eb67f18c0708c1ebb6285770c5638bd76",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/bfaeba636a941dc13e754b73089e615235e54470"
        },
        "date": 1780366716258,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.208928768833478,
            "unit": "ns",
            "range": "± 0.049922945805450175"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.271819959084193,
            "unit": "ns",
            "range": "± 0.008257389901619179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58bb569ebde2c36bfd7d0469924260473d1944d9",
          "message": "Merge pull request #195 from Chris-Wolfgang/feature/48-dice-collection\n\nMake Dice a collection of Die for heterogeneous rolls (#48)",
          "timestamp": "2026-06-19T17:27:43-04:00",
          "tree_id": "f5ed58bedfd420542f0a5b54440a6aff1a7085c0",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/58bb569ebde2c36bfd7d0469924260473d1944d9"
        },
        "date": 1781904526351,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 27.825825442870457,
            "unit": "ns",
            "range": "± 0.13675570085161365"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 26.603730867306393,
            "unit": "ns",
            "range": "± 0.12859754339945964"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9af020d4ba1c97bbf0a9134145958cbb218038a8",
          "message": "Merge pull request #197 from Chris-Wolfgang/dependabot/github_actions/github-actions-39b8605068\n\nBump the github-actions group with 2 updates",
          "timestamp": "2026-06-27T13:59:13-04:00",
          "tree_id": "319d64e59248c2cbc7ba2fe215d62cdf0a110cff",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/9af020d4ba1c97bbf0a9134145958cbb218038a8"
        },
        "date": 1782583219382,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 33.364256183306374,
            "unit": "ns",
            "range": "± 0.14051964120484764"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 27.184293270111084,
            "unit": "ns",
            "range": "± 0.593518597173771"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee0df7895ee8e016b57c2b43e130ceacdd0bda77",
          "message": "Merge pull request #206 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-7d6ae261de\n\nBump the dotnet-dependencies group with 5 updates",
          "timestamp": "2026-07-09T21:22:08-04:00",
          "tree_id": "5bdf2aa3795461a28b523ad72c99b653f79f5ab9",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/ee0df7895ee8e016b57c2b43e130ceacdd0bda77"
        },
        "date": 1783646594792,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 29.87845532099406,
            "unit": "ns",
            "range": "± 0.10253218446654327"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 28.632192850112915,
            "unit": "ns",
            "range": "± 0.3013453169862871"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2beb2c62ab6451b611de9abb3f72ee7079a1f835",
          "message": "Merge pull request #207 from Chris-Wolfgang/chore/release-v0.6.1\n\nchore: release v0.6.1",
          "timestamp": "2026-07-11T20:11:15-04:00",
          "tree_id": "6ba964c076a8b14ce5a2caea67febebf914c4268",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/2beb2c62ab6451b611de9abb3f72ee7079a1f835"
        },
        "date": 1783815147491,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 26.990720609823864,
            "unit": "ns",
            "range": "± 0.35232385832557744"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 26.95057554046313,
            "unit": "ns",
            "range": "± 0.08726108106909931"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ba729c31a0bc91b52db2cdb1c2c3a72a2e1102b",
          "message": "Merge pull request #208 from Chris-Wolfgang/feature/49-average-roll\n\nAdd AverageRoundedUp/AverageRoundedDown extensions (#49)",
          "timestamp": "2026-07-12T14:54:52-04:00",
          "tree_id": "cb7b49606bc171483a1bfc6751eedf04292e0355",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/8ba729c31a0bc91b52db2cdb1c2c3a72a2e1102b"
        },
        "date": 1783882558008,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 29.320256461699802,
            "unit": "ns",
            "range": "± 0.05693735488579219"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 27.24166006843249,
            "unit": "ns",
            "range": "± 0.09815517401402135"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef26419ce120da8c3754df24ee83bdbaca606d68",
          "message": "Merge pull request #209 from Chris-Wolfgang/feature/177-globalization\n\nFormat dice notation with invariant culture (#177)",
          "timestamp": "2026-07-12T21:21:55-04:00",
          "tree_id": "1332cbb0c969aa8b5bf47bcf1afea14bf790ffc3",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/ef26419ce120da8c3754df24ee83bdbaca606d68"
        },
        "date": 1783905772734,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 28.417409479618073,
            "unit": "ns",
            "range": "± 0.5185851983574676"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 28.1616437236468,
            "unit": "ns",
            "range": "± 0.49632831517721787"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9fbd0020589a95bba0118ce00aa82a11ed932b6c",
          "message": "Merge pull request #210 from Chris-Wolfgang/feature/179-allocation-free\n\nMake Dice.Roll allocation-free on the hot path (#179)",
          "timestamp": "2026-07-12T21:40:57-04:00",
          "tree_id": "d7be88473e587e6dd21a93bfb5caf78a1458c827",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/9fbd0020589a95bba0118ce00aa82a11ed932b6c"
        },
        "date": 1783906922203,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.819701408346494,
            "unit": "ns",
            "range": "± 0.02286199451913676"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.443056474129359,
            "unit": "ns",
            "range": "± 0.012417709877980403"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "82a3639cb5e4624d5799c838374cd50c5d40a2f5",
          "message": "Merge pull request #212 from Chris-Wolfgang/feature/169-apicompat\n\nEnable SDK PackageValidation for API/ABI compat (#169)",
          "timestamp": "2026-07-13T13:10:59-04:00",
          "tree_id": "2f39b5beddaa5d30f90b07ae6acfad8933d40ac0",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/82a3639cb5e4624d5799c838374cd50c5d40a2f5"
        },
        "date": 1783962750850,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.558847948908806,
            "unit": "ns",
            "range": "± 0.2476727583143182"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.815252934892972,
            "unit": "ns",
            "range": "± 0.0044137984963309555"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c7c01168ff8087d9ef36d22c0bc6d26dd600024",
          "message": "Merge pull request #215 from Chris-Wolfgang/feature/inspectcode-a-src\n\nInspectCode cleanup (A): src/Dice.cs redundant usings, qualifiers, LINQ note",
          "timestamp": "2026-07-13T13:50:43-04:00",
          "tree_id": "dcdb32244943bde8663c64dc3c43561963aa4356",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/2c7c01168ff8087d9ef36d22c0bc6d26dd600024"
        },
        "date": 1783965100400,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.425962562362352,
            "unit": "ns",
            "range": "± 0.03988877470394649"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.493929862976074,
            "unit": "ns",
            "range": "± 0.02079183367605581"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c6632ea0ec1ddd803793dfb3353eb2c3ea741317",
          "message": "Merge pull request #217 from Chris-Wolfgang/feature/inspectcode-c-peripheral\n\nInspectCode cleanup (C): remove redundant usings in benchmarks/examples",
          "timestamp": "2026-07-13T16:47:57-04:00",
          "tree_id": "37ac33352cf152a4604748e97c27fbea3626a392",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/c6632ea0ec1ddd803793dfb3353eb2c3ea741317"
        },
        "date": 1783975750750,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.6945245017608,
            "unit": "ns",
            "range": "± 0.14794484230196198"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.677248453100522,
            "unit": "ns",
            "range": "± 0.21323427083315472"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "db165a4a137d87e23d208f41c81bbed97fc0b81c",
          "message": "Merge pull request #219 from Chris-Wolfgang/feature/175-aot\n\nEnable trim/AOT analyzers via IsAotCompatible (#175)",
          "timestamp": "2026-07-13T20:19:08-04:00",
          "tree_id": "5cfbc6de472517500a3fa603dcf0277683bb266a",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/db165a4a137d87e23d208f41c81bbed97fc0b81c"
        },
        "date": 1783988414614,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.475559453169505,
            "unit": "ns",
            "range": "± 0.08211567816601968"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.8417932242155075,
            "unit": "ns",
            "range": "± 0.03987448401786094"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "902e8d6762e63afc7133e4b5a9d68b793f317854",
          "message": "Merge pull request #222 from Chris-Wolfgang/release/0.7.0\n\nRelease v0.7.0",
          "timestamp": "2026-07-13T20:45:27-04:00",
          "tree_id": "be2d9b301d6563807352460bef49bf6b654d1921",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/902e8d6762e63afc7133e4b5a9d68b793f317854"
        },
        "date": 1783989984625,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.853534107406934,
            "unit": "ns",
            "range": "± 0.07522851951240127"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.841846615076065,
            "unit": "ns",
            "range": "± 0.009852678866887357"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "331951cbccb6ded42fb26ed1939c9f3cb50a1a8f",
          "message": "Merge pull request #223 from Chris-Wolfgang/chore/bump-apicompat-baseline-0.7.0\n\nBump PackageValidation baseline to 0.7.0",
          "timestamp": "2026-07-13T21:31:50-04:00",
          "tree_id": "d1549cf4e1995013c93951dc8b841b8bc8be726e",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/331951cbccb6ded42fb26ed1939c9f3cb50a1a8f"
        },
        "date": 1783992790986,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.73714804649353,
            "unit": "ns",
            "range": "± 0.11748826161622522"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.872801020741463,
            "unit": "ns",
            "range": "± 0.11523995143691033"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f92cd2b9133797d84291b502d8e4efa810eb2bf5",
          "message": "Merge pull request #225 from Chris-Wolfgang/fix/214-gethashcode-doc\n\nDocument mutable-key constraint on Dice.GetHashCode (#214)",
          "timestamp": "2026-07-14T17:27:05-04:00",
          "tree_id": "29523c27529ac3ff8f90cf1900ac2f3b05a67973",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/f92cd2b9133797d84291b502d8e4efa810eb2bf5"
        },
        "date": 1784064501580,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.820023983716965,
            "unit": "ns",
            "range": "± 0.024034977834972892"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.480858052770297,
            "unit": "ns",
            "range": "± 0.018388034365650535"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "835cdd38d377cceab57e3aec651c82223ac8033a",
          "message": "Merge pull request #242 from Chris-Wolfgang/release/0.7.1-content\n\nMerge vNext content to main for v0.7.1 (non-protected)",
          "timestamp": "2026-07-15T10:36:02-04:00",
          "tree_id": "c63ec9e289de6cb38590316b70efa328d7af75aa",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/835cdd38d377cceab57e3aec651c82223ac8033a"
        },
        "date": 1784126239187,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.161893283327421,
            "unit": "ns",
            "range": "± 0.01021509654904639"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.154978796839714,
            "unit": "ns",
            "range": "± 0.015373671931821207"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b678d5c1dc0464846f1c184b68c05bba6714577",
          "message": "Merge pull request #245 from Chris-Wolfgang/chore/bump-apicompat-baseline-0.7.1\n\nBump PackageValidation baseline to 0.7.1",
          "timestamp": "2026-07-15T16:36:41-04:00",
          "tree_id": "88983f61a8a668c4b490b6705155a56e79778dcb",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/5b678d5c1dc0464846f1c184b68c05bba6714577"
        },
        "date": 1784147881318,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.892464170853297,
            "unit": "ns",
            "range": "± 0.021867416919324242"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.4404097100098925,
            "unit": "ns",
            "range": "± 0.009037726601446939"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48f5201cb627a89e122fad3fd2270d81981aab15",
          "message": "Merge pull request #250 from Chris-Wolfgang/release/v0.7.2\n\nrelease: v0.7.2 — public-API examples + release docs",
          "timestamp": "2026-07-16T09:50:59-04:00",
          "tree_id": "2d13f63ca0df08a8de88e28899729d78bac7a6e3",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/48f5201cb627a89e122fad3fd2270d81981aab15"
        },
        "date": 1784209943643,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.12142051756382,
            "unit": "ns",
            "range": "± 0.008261646285861249"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.129675477743149,
            "unit": "ns",
            "range": "± 0.005763440961912536"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "656542476db9108051a27ec78f758b481ba8e6e5",
          "message": "Merge pull request #252 from Chris-Wolfgang/release/v0.7.2-baseline\n\nrelease: bump PackageValidation baseline to 0.7.2 (post-release) [DO NOT MERGE until 0.7.2 published]",
          "timestamp": "2026-07-16T11:17:21-04:00",
          "tree_id": "7d5c4ba5e77a3535858d161b26b2a9b79cecc59c",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/656542476db9108051a27ec78f758b481ba8e6e5"
        },
        "date": 1784215129670,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.618718355894089,
            "unit": "ns",
            "range": "± 0.12922489984695162"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.624266507724921,
            "unit": "ns",
            "range": "± 0.22165468078540404"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "961ea5611050ffececc1b1dfddf145a6c6a2dc13",
          "message": "Merge pull request #255 from Chris-Wolfgang/vNext\n\nrelease: v0.8.0 — immutable Dice value type (#239)",
          "timestamp": "2026-07-16T16:30:57-04:00",
          "tree_id": "0ea26abdf2004d9f304453f7dede2f4069c7fb53",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/961ea5611050ffececc1b1dfddf145a6c6a2dc13"
        },
        "date": 1784233936283,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.809872443477313,
            "unit": "ns",
            "range": "± 0.020022258481284704"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.32554692029953,
            "unit": "ns",
            "range": "± 0.015191304433315041"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79bb4edcd1fcde688eab8244fc8a4a088189ab0c",
          "message": "Merge pull request #257 from Chris-Wolfgang/release/v0.8.0-baseline\n\nrelease: bump PackageValidation baseline to 0.8.0 (post-release) [DO NOT MERGE until 0.8.0 on CDN]",
          "timestamp": "2026-07-17T09:21:07-04:00",
          "tree_id": "84a2eaab69d63d5d4f4dcdef6d13b6105ce5854b",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/79bb4edcd1fcde688eab8244fc8a4a088189ab0c"
        },
        "date": 1784294541572,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.650320495168368,
            "unit": "ns",
            "range": "± 0.05919777096836561"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.904096722602844,
            "unit": "ns",
            "range": "± 0.05166968029534071"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "972bdb8f34973e4fde48b55f115f1540752a8989",
          "message": "Merge pull request #270 from Chris-Wolfgang/dependabot/nuget/dotnet-dependencies-7422d86b1c\n\nBump the dotnet-dependencies group with 5 updates",
          "timestamp": "2026-08-12T12:31:21-04:00",
          "tree_id": "846d68bcdee698c95ff479eefc5c697f86cac7f4",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/972bdb8f34973e4fde48b55f115f1540752a8989"
        },
        "date": 1786552359457,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.834737782677014,
            "unit": "ns",
            "range": "± 0.039367797253288705"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.9240133464336395,
            "unit": "ns",
            "range": "± 0.07091361041261972"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97a6494cc0f36a2250cde04e22c3edc5edf4dd64",
          "message": "Merge pull request #269 from Chris-Wolfgang/dependabot/github_actions/github-actions-b9f06fdd91\n\nchore(deps): bump the github-actions group across 1 directory with 7 updates",
          "timestamp": "2026-08-13T17:26:31-04:00",
          "tree_id": "73fef78e3e4c0e323f4f9192158de4ad60bb60f0",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/97a6494cc0f36a2250cde04e22c3edc5edf4dd64"
        },
        "date": 1786656473915,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.903251841664314,
            "unit": "ns",
            "range": "± 0.07212489466061946"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.931837792197864,
            "unit": "ns",
            "range": "± 0.1369275941842274"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c2f4f87ceebedaf152744586a01287b0edc1bf32",
          "message": "Merge pull request #272 from Chris-Wolfgang/fix/publicapi-tracking-262\n\nAdd PublicAPI tracking files (closes #262)",
          "timestamp": "2026-08-15T09:39:48-04:00",
          "tree_id": "d085ad90d293c9b1eeece85ec971dca22b028e9e",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/c2f4f87ceebedaf152744586a01287b0edc1bf32"
        },
        "date": 1786801271005,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.87076635658741,
            "unit": "ns",
            "range": "± 0.06087294235062759"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.862412800391515,
            "unit": "ns",
            "range": "± 0.0374519353147809"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75884cd06c9974fe910524c70cd456170536100c",
          "message": "Merge pull request #280 from Chris-Wolfgang/vNext\n\nPromote vNext → main: #271 code-scanning cleanup + Dependabot github-actions bump",
          "timestamp": "2026-08-22T09:14:56-04:00",
          "tree_id": "06210921e0140f3a016f156b1dc9b5bc992e994b",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/75884cd06c9974fe910524c70cd456170536100c"
        },
        "date": 1787404559666,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.243982228140037,
            "unit": "ns",
            "range": "± 0.030762857560309602"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.156050170461337,
            "unit": "ns",
            "range": "± 0.0012086607033717554"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60dc42d3827d36c793b4c126369a7d4b108df699",
          "message": "Merge pull request #285 from Chris-Wolfgang/protected/lockfile-benchmark-guard\n\nRevert lock-file churn before the gh-pages switch (protected companion to #284)",
          "timestamp": "2026-08-22T20:20:20-04:00",
          "tree_id": "9ad7a4498643a2b932309c122455d497a33d3ad3",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/60dc42d3827d36c793b4c126369a7d4b108df699"
        },
        "date": 1787444482951,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.866769840319952,
            "unit": "ns",
            "range": "± 0.01636658520608423"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.163206165035566,
            "unit": "ns",
            "range": "± 0.011109858207913683"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d112817393ebbf396522689b76338561a261682a",
          "message": "Merge pull request #284 from Chris-Wolfgang/chore/pin-nuget-restore-lockfiles\n\nPin NuGet restores by content hash via committed packages.lock.json",
          "timestamp": "2026-08-23T16:57:31-04:00",
          "tree_id": "b4a1b55fc47c2e77b182099003537164a823ffa0",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/d112817393ebbf396522689b76338561a261682a"
        },
        "date": 1787518718824,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.193853452801704,
            "unit": "ns",
            "range": "± 0.04969143010863822"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.405870616436005,
            "unit": "ns",
            "range": "± 0.03447334519242263"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e3285f00896b8752020e70146aa7f4d93f8ff6c",
          "message": "Merge pull request #289 from Chris-Wolfgang/dependabot/nuget/benchmarks/Wolfgang.D20.Dice.Benchmarks/dotnet-dependencies-08f2c3ab56\n\nBump the dotnet-dependencies group with 4 updates",
          "timestamp": "2026-08-23T19:18:06-04:00",
          "tree_id": "a44b7f3cecf3420ff6cb6af539fc54c58659d4a8",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/5e3285f00896b8752020e70146aa7f4d93f8ff6c"
        },
        "date": 1787527137182,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 6.371702010432879,
            "unit": "ns",
            "range": "± 0.008880327259521774"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 6.925798490643501,
            "unit": "ns",
            "range": "± 0.005111213452902691"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2df301e43f32ce19ec69c1748a74ded2de2ebffe",
          "message": "Merge pull request #293 from Chris-Wolfgang/dependabot/nuget/benchmarks/Wolfgang.D20.Dice.Benchmarks/dotnet-dependencies-630d676a34\n\nBump the dotnet-dependencies group with 1 update",
          "timestamp": "2026-09-01T15:12:22-04:00",
          "tree_id": "03bdb3352f14c89a73b01dd8d16a7499c890d981",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/2df301e43f32ce19ec69c1748a74ded2de2ebffe"
        },
        "date": 1788290018688,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.16648235420386,
            "unit": "ns",
            "range": "± 0.017790915012460388"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.621395389238993,
            "unit": "ns",
            "range": "± 0.051199543728440065"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a4645180bd3707af3cc5519c2e0426fef566212",
          "message": "build: drop NuGet lock files and RestoreLockedMode (#309)\n\nEvery csproj pins exact versions and nuget.org is immutable, so the lock\nfiles only added a content hash — while RestoreLockedMode broke every PR on\neach SDK patch: the SDK injects Microsoft.NET.ILLink.Tasks at the version it\nbundles (8.0.30 -> 8.0.31, 10.0.11 -> 10.0.12 with SDK 10.0.401) and locked\nrestore refuses the drift (NU1004 on #299, #300, #308). Fleet decision\n2026-09-16; the Scorecard nugetCommand finding is suppressed in\nrepo-template#557.\n\nRemoved the RestorePackagesWithLockFile/RestoreLockedMode block from all six\ncsproj files and deleted the six packages.lock.json files. The\n`-p:RestoreLockedMode=false` on the AOT publish step and the \"restore tracked\nfiles\" step in benchmarks/perf-regression are now no-ops; left as-is because\nworkflow edits need the bypass.\n\nVerified: `dotnet restore -p:ContinuousIntegrationBuild=true` on src succeeds\nand creates no lock file.\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T20:04:07-04:00",
          "tree_id": "1a868c455f86c0325c681fc913ec6f70fdc37900",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/8a4645180bd3707af3cc5519c2e0426fef566212"
        },
        "date": 1789603524681,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.55753610531489,
            "unit": "ns",
            "range": "± 0.007232486676647233"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.439583450555801,
            "unit": "ns",
            "range": "± 0.016272063403509094"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "527d8d9c244d587f213fc331dc1092ab45ed55f3",
          "message": "ci: pin every workflow action to a commit SHA with an exact # vX.Y.Z comment (#308)\n\nRan repo-template's scripts/pin-actions.ps1 -PinTags: tag references become\nSHA pins and major-only comments (# v7) become the exact tag on the pinned\ncommit (# v7.0.1), so zizmor's ref-version-mismatch stops firing when the\nmajor tag moves on. Only the ref/comment text changed. Dependabot keeps the\nprecision it finds, so this stays converted.\n\n34 already exact, 40 line(s) rewritten, 0 tag reference(s), 0 pinned SHA(s) with no tag\n\nRefs Chris-Wolfgang/repo-template#447\n\nCo-authored-by: Chris Wolfgang <cwolfgan@ptd.net>\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-16T23:00:52-04:00",
          "tree_id": "6632a9766d7a5bc13b66ce6089bc4e2f2c3540c1",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/527d8d9c244d587f213fc331dc1092ab45ed55f3"
        },
        "date": 1789614130002,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.164576907952627,
            "unit": "ns",
            "range": "± 0.008680427756922099"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.188600411017736,
            "unit": "ns",
            "range": "± 0.07772748104424299"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "83c31a62e21a922d99fc4366d2bdbdbf3b7337ba",
          "message": "ci(config): Stryker restores every TFM before it runs; LangVersion latestMajor (#336)\n\nConfiguration-only, stacked on the scripts pass.\n\nstryker.yaml (repo-template#624 / #629)\n  Stryker analyses the mutated project for EVERY TargetFramework and rebuilds\n  the solution, so on a cold runner the per-TFM analysis failed without a full\n  restore and every mutant came back a compile error - a 0 % score that is\n  really a build problem. Adds the restore step. Also stops the .NET Framework\n  detection exiting 123 on a Linux-only solution (grep finds nothing, xargs\n  propagates 123) and moves the run to windows-latest whenever any project in\n  the solution targets net4x, because Stryker's initial build is the whole\n  solution.\n\nDirectory.Build.props\n  LangVersion latestMajor instead of latest: latest also picks up preview\n  language features when a preview SDK is installed, so the same source can\n  compile on one machine and fail on the next. Only this property changes -\n  package versions are Dependabot's, and nothing else in the file is touched.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T14:07:58-04:00",
          "tree_id": "e6fdd297b6ff628c14bd0f36c7373423dc9d2b3d",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/83c31a62e21a922d99fc4366d2bdbdbf3b7337ba"
        },
        "date": 1790100565614,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.8200939645369845,
            "unit": "ns",
            "range": "± 0.03159429564300101"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.875862727562587,
            "unit": "ns",
            "range": "± 0.03890379066147876"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e4c941aada9233863dbe5ac0ca3885b05b032e7",
          "message": "release: v0.9.0 — Wolfgang.TryPattern 0.5.0 (#342)\n\nMINOR: the TryPattern dependency moves 0.4.1 -> 0.5.0 (D20 0.8.0 shipped on 0.3.4). TryPattern 0.4.0 made Result.ErrorMessage null on success, which reaches consumers through Dice.TryParse, so the CHANGELOG carries a migration note. D20's public API is unchanged; AssemblyVersion stays 1.0.0.0; baseline stays 0.8.0 until after publish.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-27T16:47:31-04:00",
          "tree_id": "f7790bde7e508dff0f735b78ce9dce1cce38d4f6",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/7e4c941aada9233863dbe5ac0ca3885b05b032e7"
        },
        "date": 1790542114770,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.8717669894297915,
            "unit": "ns",
            "range": "± 0.05423583920894802"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.837109888593356,
            "unit": "ns",
            "range": "± 0.014134577043415239"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d8de8ca3b0a07a1a1ef3867dcbc02f4cbf84612",
          "message": "chore: explicit usings on every TFM (no implicit usings in multi-TFM projects) (#343)\n\nRemove <ImplicitUsings>enable</ImplicitUsings> from the two multi-target\nprojects (src: net462;netstandard2.0;net8.0;net10.0, tests: net462..net10.0)\nand add the explicit using directives each file needs. With implicit usings\non, the modern slices got System/System.Linq/etc. globally, so single-slice\nInspectCode flagged usings the older TFMs need as RedundantUsingDirective.\n\nDisabling ImplicitUsings also turns off Verify.Xunit's injected global usings\n(its props are conditioned on ImplicitUsings), so SnapshotTests now states\nXunit and static VerifyXunit.Verifier itself, and the stale ReSharper\nRedundantUsingDirective comments that worked around that are removed.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-27T17:13:07-04:00",
          "tree_id": "24fb52edc126d1bb53e53b10bb1c7cd19f447ea0",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/0d8de8ca3b0a07a1a1ef3867dcbc02f4cbf84612"
        },
        "date": 1790543647339,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 3.883064366877079,
            "unit": "ns",
            "range": "± 0.014357679463124811"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 3.965024401744207,
            "unit": "ns",
            "range": "± 0.06176524471250756"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "196db8916105bb6731ec7015265d24de71fadacc",
          "message": "test: kill the 10 Stryker survivors in #341 (#345)\n\n- Dice ctor: drop the sideCount < 2 check that duplicated Die's own\n  validation. Die throws the same ArgumentOutOfRangeException with the\n  same parameter name, and dieCount >= 1 guarantees at least one Die is\n  constructed, so the removed statement was an equivalent mutant no test\n  could kill. New tests pin ParamName and the sideCount == 2 boundary.\n- Null-die ArgumentException: assert ParamName and the message.\n- Dice.GetHashCode: pin the exact value for (2, 6, 3) so arithmetic and\n  bitwise mutations of the combination are caught.\n- TryParse: add a 1d2 case (smallest valid side count).\n- Die.GetHashCode: different SideCounts hash differently.\n\nLocal Stryker (net10.0): 142 killed, 0 survived, 100.00 % (was 93.24 %).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-27T18:18:10-04:00",
          "tree_id": "9e105d78c878ac9bac200ceaf7719f23c82b1246",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/196db8916105bb6731ec7015265d24de71fadacc"
        },
        "date": 1790547559459,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.882332473993301,
            "unit": "ns",
            "range": "± 0.033995469734369885"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.017420132954916,
            "unit": "ns",
            "range": "± 0.054218835088364274"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02fd4a9045f30fb5d14f75efee7808a958d795aa",
          "message": "chore(pack): advance PackageValidation baseline to 0.9.0 (#347)\n\nv0.9.0 is published and indexed on the NuGet flatcontainer (23:22 UTC),\nso the next release is compat-checked against it. No PublicAPI fold\nneeded: PublicAPI.Unshipped.txt has no pending entries.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-09-27T19:37:18-04:00",
          "tree_id": "339d0da549c502a502c3129c464c72363f5f226d",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/02fd4a9045f30fb5d14f75efee7808a958d795aa"
        },
        "date": 1790552310767,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 5.178788344065349,
            "unit": "ns",
            "range": "± 0.027432157901238166"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 6.0567198892434435,
            "unit": "ns",
            "range": "± 0.01906587531764033"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "666ea723ba2854edc5b17456ea9885b9914a5209",
          "message": "docs: bring workflow-security, release-setup, Copilot and DocFX articles up to the current code and CI (#401)\n\nWORKFLOW_SECURITY.md described the pre-protected-files pull_request_target\nmodel and RELEASE-WORKFLOW-SETUP.md told maintainers to create a\nNUGET_API_KEY secret the OIDC release path never reads; both are replaced\nwith repo-template's current text, adapted to this repository (its guard\nlist, its 14 required contexts, linear history on, release.yaml's 90 %\ngate and no THIRD-PARTY-NOTICES step). copilot-instructions.md regains a\nKey Types section generated from PublicAPI.Shipped.txt (IEqualityComparer\nand IDice.SideCount left in 0.6.0) and names the real #if branches. The\nDocFX introduction and getting-started articles now describe Die,\nheterogeneous immutable pools, the averages and what TryParse accepts.\nADR-0007 gets a dated amendment for stryker.yaml's pull_request trigger.\n\nFixes #385\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-03T20:45:24-05:00",
          "tree_id": "9d222eccb7870afdf30c995666ad91895751af0c",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/666ea723ba2854edc5b17456ea9885b9914a5209"
        },
        "date": 1793756862655,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.527703734735648,
            "unit": "ns",
            "range": "± 0.00626742499223352"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.511991125841935,
            "unit": "ns",
            "range": "± 0.00287995330373051"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 11.066242024302483,
            "unit": "ns",
            "range": "± 0.005726909784068835"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 992.311138788859,
            "unit": "ns",
            "range": "± 5.692547150005678"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 194.10709222157797,
            "unit": "ns",
            "range": "± 2.815407183889954"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 211.1239620844523,
            "unit": "ns",
            "range": "± 3.4623841016320207"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 2.7099336038033166,
            "unit": "ns",
            "range": "± 0.006656142816030494"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b0bcbc0b1e1a88eea72d98e203a13752ae867801",
          "message": "chore: project-file hygiene - inherit LangVersion/Nullable, stop packing the .ico, fleet xunit runner pins, real sln items, dependabot groups (#403)\n\nEvery project dropped its LangVersion=latest / Nullable overrides of\nDirectory.Build.props (latest picks up preview features on a preview\nSDK); the test and benchmark projects lose their stale Version and\nhardcoded Copyright. The library's .ico was an SDK Content item and\nshipped in the nupkg under content/ and contentFiles/ for every TFM; it\nis now None with Pack=false and ApplicationIcon is gone. The test\nproject follows the fleet runner rule (3.0.1 uncapped on net8.0+, 2.x\ncapped on the legacy slots, net5.0 below 2.5) and drops the packages the\nxunit metapackage already brings. The solution lists only files that\nexist; dependabot names the benchmarks group after what it groups and\nkeeps one pip entry per directory.\n\nFixes #391\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-03T21:43:02-05:00",
          "tree_id": "87aef520c2a4e75fd44907ebd1a815871fb058f3",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/b0bcbc0b1e1a88eea72d98e203a13752ae867801"
        },
        "date": 1793760293973,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.132792231937249,
            "unit": "ns",
            "range": "± 0.09185824421290764"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.182717010378838,
            "unit": "ns",
            "range": "± 0.08826729391757267"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 11.651257514953613,
            "unit": "ns",
            "range": "± 0.06184454745312119"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 868.1047264734904,
            "unit": "ns",
            "range": "± 24.984894904575427"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 138.52158149083456,
            "unit": "ns",
            "range": "± 0.7885095585313991"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 175.2478794256846,
            "unit": "ns",
            "range": "± 1.4653263576784958"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 1.7117093726992607,
            "unit": "ns",
            "range": "± 0.01309489405973685"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef8aefd32e131259d49768b723932fc77f40731d",
          "message": "docs: let third parties publish a 'Verification: v<version>' result (#422)\n\nThe third-party attestation part of #187: REPRODUCIBLE-BUILD.md describes how an\nindependent rebuilder records a matching rebuild as a 'Verification: v<version>'\nissue (tag, commit, SDK, OS, script output, optional link to a signed statement\nthey control), and the README's 'Verify the build' section links it.\n\nRefs #187\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-04T08:58:49-05:00",
          "tree_id": "b4cc49e63a7f34fee83f5b1acce4b227b95a5de4",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/ef8aefd32e131259d49768b723932fc77f40731d"
        },
        "date": 1793800858819,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 7.905179465810458,
            "unit": "ns",
            "range": "± 0.042784276595691305"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.186911071340242,
            "unit": "ns",
            "range": "± 0.03600082801119199"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 21.757252862056095,
            "unit": "ns",
            "range": "± 0.3823899776142282"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1562.0895894368489,
            "unit": "ns",
            "range": "± 26.928868222759743"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 261.32552035649616,
            "unit": "ns",
            "range": "± 2.2967633847885547"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 289.6490122477214,
            "unit": "ns",
            "range": "± 1.3030846097345428"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 3.8480275372664132,
            "unit": "ns",
            "range": "± 0.006087609141356017"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "154f00ea74c3ba1d42493ec7b83131c861724b08",
          "message": "ci: drop the lock-file (#284) rationale and the no-op RestoreLockedMode flag (re-land #405) (#445)\n\nRe-lands #405 (e8b521f) unchanged. #405 was merged into a stacked branch\nthat ended up under PR #434, which had already been closed unmerged, so\nthe change never reached main.\n\nLock files left with #309, but aot-smoke.yaml still explained a locked-\nmode opt-out and passed -p:RestoreLockedMode=false (inert without\nRestorePackagesWithLockFile), and benchmarks.yaml / perf-regression.yaml\njustified their pre-switch `git checkout -- .` by lock files the Linux\nrunner would rewrite. The checkout stays as a cheap defence against a\ndirty tree; the comments now say so.\n\nFixes #390\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-11-07T15:43:04-05:00",
          "tree_id": "706dbb447ef325dfeba83fca70d1f4acbf8edef6",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/154f00ea74c3ba1d42493ec7b83131c861724b08"
        },
        "date": 1794084293700,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 6.807924747467041,
            "unit": "ns",
            "range": "± 0.12878599956534303"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 6.612170000871022,
            "unit": "ns",
            "range": "± 0.004769596065227414"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 18.138375490903854,
            "unit": "ns",
            "range": "± 0.01143116334777984"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1152.9030888875325,
            "unit": "ns",
            "range": "± 9.14348912182232"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 198.04637598991394,
            "unit": "ns",
            "range": "± 3.806071824302051"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 237.12158433596292,
            "unit": "ns",
            "range": "± 2.949252590825505"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 2.8660018742084503,
            "unit": "ns",
            "range": "± 0.005511218662302609"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97875d83efa5e82e029a5a70863a402c156d045d",
          "message": "build(deps): Bump the github-actions group across 1 directory with 4 updates (#455)\n\nBumps the github-actions group with 4 updates in the / directory: [github/codeql-action/upload-sarif](https://github.com/github/codeql-action), [actions/setup-dotnet](https://github.com/actions/setup-dotnet), [github/codeql-action/init](https://github.com/github/codeql-action) and [github/codeql-action/analyze](https://github.com/github/codeql-action).\n\n\nUpdates `github/codeql-action/upload-sarif` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `actions/setup-dotnet` from 6.0.0 to 6.1.0\n- [Release notes](https://github.com/actions/setup-dotnet/releases)\n- [Commits](https://github.com/actions/setup-dotnet/compare/a98b56852c35b8e3190ac28c8c2271da59106c68...0f4a354dd5547a28c70b7853dbd95d5b67886e73)\n\nUpdates `github/codeql-action/init` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\nUpdates `github/codeql-action/analyze` from 4.39.1 to 4.39.3\n- [Release notes](https://github.com/github/codeql-action/releases)\n- [Changelog](https://github.com/github/codeql-action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/github/codeql-action/compare/9b3254085494b55a0f7c4c2b3d2d52cc712ce370...33d7b85da1a04171e211befe2c739303b9a4c066)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-dotnet\n  dependency-version: 6.1.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/analyze\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/init\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: github/codeql-action/upload-sarif\n  dependency-version: 4.39.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2026-11-12T09:45:00-05:00",
          "tree_id": "019e9eac47fc2c3b161356c5ffc7332db91be723",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/97875d83efa5e82e029a5a70863a402c156d045d"
        },
        "date": 1794495847909,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.61499681075414,
            "unit": "ns",
            "range": "± 0.03133518037151334"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.593126152952513,
            "unit": "ns",
            "range": "± 0.008375747727967106"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 23.4946708381176,
            "unit": "ns",
            "range": "± 0.021588639062780152"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1345.1060962677002,
            "unit": "ns",
            "range": "± 16.29359788308612"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 247.92172129948935,
            "unit": "ns",
            "range": "± 1.7569073526736794"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 280.6622694333394,
            "unit": "ns",
            "range": "± 9.637184526291948"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 3.6935270776351294,
            "unit": "ns",
            "range": "± 0.012037419769295104"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8238544c8124cb6eac272b80fc3357ffdc33d5a",
          "message": "fix(build): parse dice notation with one cached Regex on every target (#378) (#471)\n\n[GeneratedRegex] on net8.0/net10.0 made those builds differ between Ubuntu\nand Windows: the regex source generator writes its code during compilation,\nafter NormalizeGeneratedLineEndings has run, so the generated text carries\nthe build machine's line endings. One static readonly Regex\n(RegexOptions.Compiled, 1 s timeout) now serves every target, as net462 and\nnetstandard2.0 already did. Under Native AOT Compiled is ignored and the\ninterpreter runs the pattern. Dice is no longer partial (nothing is\ngenerated into it).\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-14T13:12:39-05:00",
          "tree_id": "5f08fba21666be2efd6dbd913ca695a4c66bb134",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/d8238544c8124cb6eac272b80fc3357ffdc33d5a"
        },
        "date": 1794680305617,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.124796092510223,
            "unit": "ns",
            "range": "± 0.011417290071540694"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.194749926527342,
            "unit": "ns",
            "range": "± 0.06414027945162365"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 21.39277050892512,
            "unit": "ns",
            "range": "± 0.028057597966171657"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1512.2798659006755,
            "unit": "ns",
            "range": "± 20.247899342545118"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 225.8083803653717,
            "unit": "ns",
            "range": "± 0.8681518439674734"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 325.3092152277629,
            "unit": "ns",
            "range": "± 2.0014179725498615"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 3.855520620942116,
            "unit": "ns",
            "range": "± 0.020800978865391152"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b7eb6fba4e21828668e4e9902d5b8f7824cde6f",
          "message": "build: add net11.0 to the package and the unit tests, pin SDK 11 (#458) (#485)\n\n- src: TargetFrameworks gains net11.0; the IsAotCompatible condition\n  includes it.\n- tests: net11.0 appended; it joins the net8.0-net10.0 package group\n  (Test.Sdk, xunit 2.9.3, runner 3.0.1, coverlet, CsCheck) and the\n  Verify.Xunit group, since SnapshotTests.cs is guarded NET10_0_OR_GREATER.\n- global.json: 10.0.100 -> 11.0.100 (latestFeature never crosses a major).\n- README, CONTRIBUTING, REPRODUCIBLE-BUILD.md list net11.0 / the 11 SDK.\n- changelog fragment net11-target.md (type: feature).\n\nCloses #458\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-11-21T08:15:52-05:00",
          "tree_id": "59ce7c3c846e43057607f9f4ac1e2bbb57779ed6",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/1b7eb6fba4e21828668e4e9902d5b8f7824cde6f"
        },
        "date": 1795267099595,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.35498990615209,
            "unit": "ns",
            "range": "± 0.10979518239686122"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.274342432618141,
            "unit": "ns",
            "range": "± 0.038495026460248535"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 21.37654172380765,
            "unit": "ns",
            "range": "± 0.027557035032759282"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1512.917948404948,
            "unit": "ns",
            "range": "± 9.565904838316385"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 233.9405719836553,
            "unit": "ns",
            "range": "± 2.4250164890071297"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 293.50241390864056,
            "unit": "ns",
            "range": "± 1.6983934919817687"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 3.8643121793866158,
            "unit": "ns",
            "range": "± 0.034729170552600344"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa0534ed9066e80025725e995d5b21079b4ec514",
          "message": "fix(die): roll a die with int.MaxValue sides without overflow (#533)\n\nDie.Roll used Random.Next(1, SideCount + 1); for SideCount int.MaxValue the\n+ 1 wrapped to int.MinValue and Next threw ArgumentOutOfRangeException.\nUse Next(SideCount) + 1, valid for every SideCount >= 2.\n\nCloses #516\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-06T08:03:08-05:00",
          "tree_id": "71c57b4b309de7fbd4edb03f1ccbb88d78cb29b8",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/aa0534ed9066e80025725e995d5b21079b4ec514"
        },
        "date": 1796562354976,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.14577873547872,
            "unit": "ns",
            "range": "± 0.021003009098580452"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.7450110912323,
            "unit": "ns",
            "range": "± 0.017915291954902768"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 21.232159078121185,
            "unit": "ns",
            "range": "± 0.06013289136189086"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1638.7503884633381,
            "unit": "ns",
            "range": "± 7.178034882136857"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 229.82768034934998,
            "unit": "ns",
            "range": "± 4.1209045403206535"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 304.60785722732544,
            "unit": "ns",
            "range": "± 2.480899820558168"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 3.8864883358279863,
            "unit": "ns",
            "range": "± 0.01348496842622036"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df8d1342af976bec25314d651f5da94d2836a50a",
          "message": "Release v0.10.0 — 10,000-die pool cap, net11.0, Roll fixes (#540)\n\n* release: v0.10.0\n\nMINOR bump under the 0.x policy (v0.* repos get 0.(m+1).0). Includes one\nbreaking change: Dice pools are capped at Dice.MaxDieCount (10,000) (#394).\n\n- Version 0.9.0 -> 0.10.0 (AssemblyVersion stays 1.0.0.0)\n- Fold Dice.MaxDieCount into PublicAPI.Shipped.txt\n- Assemble CHANGELOG [0.10.0] from the fragments; drop the #395 entry\n  that #471 superseded; fix the compare-link footer\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-run checks with the no-changelog label\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T12:44:40-05:00",
          "tree_id": "f500e8594312804dee8c56f9db4065bd2c029752",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/df8d1342af976bec25314d651f5da94d2836a50a"
        },
        "date": 1796665593069,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.433891775707404,
            "unit": "ns",
            "range": "± 0.00908373474704205"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.441896279652913,
            "unit": "ns",
            "range": "± 0.007786524580060206"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 10.952090486884117,
            "unit": "ns",
            "range": "± 0.012230993795564485"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1103.2668170928955,
            "unit": "ns",
            "range": "± 45.33521160177944"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 174.23728203773499,
            "unit": "ns",
            "range": "± 0.785386818660244"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 212.49359957377115,
            "unit": "ns",
            "range": "± 1.1131280822491327"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 2.696557400127252,
            "unit": "ns",
            "range": "± 0.004819018053058102"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c232b8bb5bae81a33c2d96391c93d1cda37b6a2d",
          "message": "chore(pack): advance PackageValidation baseline to 0.10.0 (#543)\n\nThe release is on nuget.org, so the next release validates its API surface\nagainst what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-07T22:21:29-05:00",
          "tree_id": "d24c504eb527afa0f4793ef1d5732bd4376767c6",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/c232b8bb5bae81a33c2d96391c93d1cda37b6a2d"
        },
        "date": 1796700200264,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.000478918353717,
            "unit": "ns",
            "range": "± 0.10619314879883555"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 3.9669533421595893,
            "unit": "ns",
            "range": "± 0.034154499073877034"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 11.203315009673437,
            "unit": "ns",
            "range": "± 0.3992498615237888"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 843.3738145828247,
            "unit": "ns",
            "range": "± 16.895843546418472"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 130.26576765378317,
            "unit": "ns",
            "range": "± 5.749321540247676"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 148.07964166005453,
            "unit": "ns",
            "range": "± 3.6802970618523845"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 1.6883070282638073,
            "unit": "ns",
            "range": "± 0.05390304010244005"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e7e3f01261a35a16939e7c972c8f12a130a1a792",
          "message": "Bump the dotnet-dependencies group with 6 updates (#547)\n\nBumps docfx from 2.81.0 to 2.82.0\nBumps dotnet-reportgenerator-globaltool from 5.6.1 to 5.6.3\nBumps jetbrains.resharper.globaltools from 2026.3.0.2 to 2026.3.1\nBumps SonarAnalyzer.CSharp from 10.37.0.15768 to 10.38.0.16364\nBumps Wolfgang.TryPattern from 0.5.0 to 0.6.0\nBumps xunit.v3.aot from 4.0.3 to 4.0.4\n\n---\nupdated-dependencies:\n- dependency-name: docfx\n  dependency-version: 2.82.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: dotnet-reportgenerator-globaltool\n  dependency-version: 5.6.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: jetbrains.resharper.globaltools\n  dependency-version: 2026.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n- dependency-name: SonarAnalyzer.CSharp\n  dependency-version: 10.38.0.16364\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: Wolfgang.TryPattern\n  dependency-version: 0.6.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: dotnet-dependencies\n- dependency-name: xunit.v3.aot\n  dependency-version: 4.0.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-08T15:47:02-05:00",
          "tree_id": "6c44e35f77c53516f35053bbc9c3b8073af7dece",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/e7e3f01261a35a16939e7c972c8f12a130a1a792"
        },
        "date": 1796762940284,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.0725318019588785,
            "unit": "ns",
            "range": "± 0.02649125873525825"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.447724306335052,
            "unit": "ns",
            "range": "± 0.33513765866144457"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 10.888186146815618,
            "unit": "ns",
            "range": "± 0.26983964465341265"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 887.3933814366659,
            "unit": "ns",
            "range": "± 31.98539539628919"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 127.4584538936615,
            "unit": "ns",
            "range": "± 1.8359819463177403"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 159.31777294476828,
            "unit": "ns",
            "range": "± 4.977792668699058"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 1.640131698300441,
            "unit": "ns",
            "range": "± 0.024582891580615003"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0a8b1085298b3e6419c9bffe73a0813fe933fdf",
          "message": "chore(ci): fix stale workflow comments and drop other repos' license-audit entries (protected part of #532) (#563)\n\n- docfx.yaml: drop issue numbers that point at unrelated D20-Dice items (#65, #283);\n  the badge colour steps are not the CI gate (CODECOV_MINIMUM is 95)\n- pr.yaml: qualify #654 as repo-template#654; Stage 4/5 ledger files are unread\n- semgrep.yaml: the step maps exit codes in a case, there is no || true\n- license-audit: drop the SQLitePCLRaw override and the K4os / Effort / NMemory /\n  Fare URL mappings; no project in this repo restores those packages\nreproducible-build.yaml's docs/REPRODUCIBLE-BUILD.md path is left: the file is a\nbyte-identical canonical copy from repo-template.\n\nCloses #532\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-08T18:34:30-05:00",
          "tree_id": "610a48d40548eced42a83d8dda30548546df3cf5",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/e0a8b1085298b3e6419c9bffe73a0813fe933fdf"
        },
        "date": 1796773015680,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.203832524518172,
            "unit": "ns",
            "range": "± 0.015128523191899897"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.18104333927234,
            "unit": "ns",
            "range": "± 0.023035800414629003"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 11.174794142444929,
            "unit": "ns",
            "range": "± 0.2751160261542476"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 875.0163691838583,
            "unit": "ns",
            "range": "± 5.581361691490016"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 130.23554142316183,
            "unit": "ns",
            "range": "± 5.914404729745369"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 166.07144260406494,
            "unit": "ns",
            "range": "± 2.037254112608718"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 2.5284446043272815,
            "unit": "ns",
            "range": "± 0.047715515589997294"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64c96d158feeb2fb6b563fb87a6ea701b4583674",
          "message": "Release v0.11.0 — stricter TryParse, TryPattern 0.6.0 (#594)\n\n* release: v0.11.0\n\nMinor bump from 0.10.0: the package now pulls in Wolfgang.TryPattern 0.6.0 (source-breaking in\nTry.RunAsync, new API), and Dice.TryParse rejects notation it used to misread. Assembles the 5\nchangelog fragments into CHANGELOG.md [0.11.0] and sets <Version> to 0.11.0. AssemblyVersion\n(1.0.0.0) and PackageValidationBaselineVersion (0.10.0) are unchanged; PublicAPI.Unshipped.txt\nis empty.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* ci: re-trigger checks so the Changelog Fragment Check reads the no-changelog label\n\nA re-run reuses the original pull_request payload, which had no labels.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T13:08:10-05:00",
          "tree_id": "be0ddc161ff075c92661f20169d7db3cc1270591",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/64c96d158feeb2fb6b563fb87a6ea701b4583674"
        },
        "date": 1797531139810,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.371438324451447,
            "unit": "ns",
            "range": "± 0.04182047444786183"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 7.1443634281555815,
            "unit": "ns",
            "range": "± 0.08110399933814122"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 19.003347545862198,
            "unit": "ns",
            "range": "± 0.06663084867539842"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1277.4337514241536,
            "unit": "ns",
            "range": "± 33.199673008062"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 196.86122941970825,
            "unit": "ns",
            "range": "± 3.4205639871881184"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 261.7610390981038,
            "unit": "ns",
            "range": "± 4.451825588217845"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 3.0159550309181213,
            "unit": "ns",
            "range": "± 0.03435465861711282"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4743989d70fc344ead8424c8e3ec6ddbce786107",
          "message": "build: PackageValidation baseline 0.10.0 -> 0.11.0 (#596)\n\n0.11.0 is on the NuGet flatcontainer index, so the next release validates its API surface against what actually shipped.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-17T16:36:42-05:00",
          "tree_id": "581b21cf077ab738a26859aef5af11d157dcfec8",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/4743989d70fc344ead8424c8e3ec6ddbce786107"
        },
        "date": 1797543521177,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.172119210163752,
            "unit": "ns",
            "range": "± 0.02075996176283725"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.520914713541666,
            "unit": "ns",
            "range": "± 0.1022682768832848"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 21.299903293450672,
            "unit": "ns",
            "range": "± 0.08851348611908243"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1575.3326396942139,
            "unit": "ns",
            "range": "± 8.197906404317512"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 238.0304218928019,
            "unit": "ns",
            "range": "± 1.4412834038027724"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 320.6249698003133,
            "unit": "ns",
            "range": "± 4.7961887031863135"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 3.841036637624105,
            "unit": "ns",
            "range": "± 0.004553885629804789"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f6ccbb2fe51000d8ae471f179f72009ec107ba4e",
          "message": "ci(release): match pr.yaml's test guards and fail on a missing SBOM (#611) (#642)\n\nvalidate-release ran its own `dotnet test` pass without\n`--settings coverlet.runsettings`, so the release coverage gate measured a\ndifferent number from the PR gate (no ExcludeByFile / ExcludeByAttribute /\nExclude), and it only checked the exit code, so a TFM whose runner found\nzero tests passed the release as long as another TFM produced coverage.\n\n- Pass `--settings coverlet.runsettings` on both coverage-collecting\n  `dotnet test` invocations, as pr.yaml does.\n- Tee each run's console output and fail a TFM (or the no-explicit-framework\n  run) that reports no non-zero test total: the zero-tests guard from\n  pr.yaml Stage 2, same pattern and wording. The log is read as a string so\n  a completely empty log fails too.\n- Generate SBOM: a per-project CycloneDX failure, or a run that exits 0\n  without writing the .bom.json, now fails the job instead of warning and\n  continuing. SECURITY.md says every release carries the SBOM, and the job\n  runs before anything is published, so nothing is left half-released.\n\nCloses #611\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-31T20:10:03-05:00",
          "tree_id": "0c5db176768530922fe377833a568ffacaec9a65",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/f6ccbb2fe51000d8ae471f179f72009ec107ba4e"
        },
        "date": 1798765941290,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.474501455823581,
            "unit": "ns",
            "range": "± 0.013290237338655943"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.439452106753985,
            "unit": "ns",
            "range": "± 0.014172394778590263"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 11.007439543803534,
            "unit": "ns",
            "range": "± 0.03580109604227307"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1160.970423380534,
            "unit": "ns",
            "range": "± 7.5413270106631"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 201.1462872425715,
            "unit": "ns",
            "range": "± 0.279136579767543"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 237.34538745880127,
            "unit": "ns",
            "range": "± 1.4375950262146724"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 2.7157565032442412,
            "unit": "ns",
            "range": "± 0.01118754568818619"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7e2ba3e3b6b454cd370b112ad6f555eca31010d2",
          "message": "ci(release): hold test assemblies to 100 % in the release coverage gate (#662) (#674)\n\nThe release gate's comment said it matched pr.yaml, but it applied the 95 %\nfloor to every module, so a test assembly at 97 % passed a release that the\nPR gate would fail. It now uses pr.yaml's rule: assemblies from projects\nunder tests/ against CODECOV_TEST_MINIMUM (100), the rest against\nCODECOV_MINIMUM (95).\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T14:53:59-05:00",
          "tree_id": "c133077f021b6bd2ed91c8198fcb122f8e510d50",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/7e2ba3e3b6b454cd370b112ad6f555eca31010d2"
        },
        "date": 1798834112774,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 9.199713379144669,
            "unit": "ns",
            "range": "± 0.0909420864481596"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 11.22789852321148,
            "unit": "ns",
            "range": "± 0.0011377208975753156"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 21.22853680451711,
            "unit": "ns",
            "range": "± 0.013446869445728997"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1601.6343072255452,
            "unit": "ns",
            "range": "± 7.213845442279887"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 239.27686866124472,
            "unit": "ns",
            "range": "± 1.5928178250978535"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 297.59670384724933,
            "unit": "ns",
            "range": "± 2.1708702169026775"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 3.8596245596806207,
            "unit": "ns",
            "range": "± 0.027092813630672175"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de9b1475d5289c94c7f7cbbdf2f98fe65651db2a",
          "message": "Bump the dotnet-dependencies group with 1 update (#649)\n\nBumps Wolfgang.TryPattern from 0.6.0 to 0.6.1\n\n---\nupdated-dependencies:\n- dependency-name: Wolfgang.TryPattern\n  dependency-version: 0.6.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: dotnet-dependencies\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Chris Wolfgang <210299580+Chris-Wolfgang@users.noreply.github.com>",
          "timestamp": "2027-01-01T16:18:37-05:00",
          "tree_id": "238a8bb813007791bfb936931c03ee320b5fe2f5",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/de9b1475d5289c94c7f7cbbdf2f98fe65651db2a"
        },
        "date": 1798838437611,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.130639796455701,
            "unit": "ns",
            "range": "± 0.03643753622410521"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.210872816542785,
            "unit": "ns",
            "range": "± 0.08636296031487276"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 10.916413312156996,
            "unit": "ns",
            "range": "± 0.10836327946003814"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 944.8455937703451,
            "unit": "ns",
            "range": "± 4.416925799175341"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 143.19683281580606,
            "unit": "ns",
            "range": "± 1.8376817961083933"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 167.44627587000528,
            "unit": "ns",
            "range": "± 0.8514777896227075"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 1.8218198505540688,
            "unit": "ns",
            "range": "± 0.05314841140082069"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "106f49a915e953a38f413a2069a96d1c18d7021f",
          "message": "fix(dice)!: a pool must hold at least one die (#598) (#685)\n\nA pool with no dice could be built from an empty sequence, produced by\nWithout, and parsed from modifier-only notation such as +3. It printed\nas an empty string or a bare modifier, and the empty string did not\nparse back. The sequence constructor now throws ArgumentException for an\nempty sequence, Without throws InvalidOperationException when it would\nremove the only die, and TryParse fails for notation with no dice term.\n\nBREAKING CHANGE: empty pools are no longer constructible or parseable.\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T21:56:55-05:00",
          "tree_id": "4271a54de88e9595893244112fa28dfc266e5c36",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/106f49a915e953a38f413a2069a96d1c18d7021f"
        },
        "date": 1798859123863,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 8.24283899863561,
            "unit": "ns",
            "range": "± 0.08907208016301563"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 8.285678873459497,
            "unit": "ns",
            "range": "± 0.018810142434645117"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 20.985982070366543,
            "unit": "ns",
            "range": "± 0.09436606267957602"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 1612.4006023406982,
            "unit": "ns",
            "range": "± 4.122342152814158"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 240.5494238535563,
            "unit": "ns",
            "range": "± 2.5222127864377084"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 303.2256242434184,
            "unit": "ns",
            "range": "± 1.6125856374537986"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 3.975403405725956,
            "unit": "ns",
            "range": "± 0.010999279428191155"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "210299580+Chris-Wolfgang@users.noreply.github.com",
            "name": "Chris Wolfgang",
            "username": "Chris-Wolfgang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "42b60fe755538ea3d71e8af2310f5aaef0d8e370",
          "message": "refactor(dice): reshape two spots so no mutant survives (#534) (#687)\n\nThe Stryker run on the code now in main scored 98.96 % with two\nsurvivors, both mutants no test can tell apart:\n\n- The sequence constructor sized its list with Math.Min; swapping it for\n  Math.Max only changes capacity. The presize is removed there (the count\n  constructor keeps its own).\n- MatchToken's catch block returned null; removing the block leaves\n  'return default', the same value. The match is now assigned inside the\n  try and returned after it.\n\nBehaviour is unchanged.\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T23:22:47-05:00",
          "tree_id": "5693b30c5c2ccec13b38811352183425210066db",
          "url": "https://github.com/Chris-Wolfgang/D20-Dice/commit/42b60fe755538ea3d71e8af2310f5aaef0d8e370"
        },
        "date": 1798864341358,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD20",
            "value": 4.059198699891567,
            "unit": "ns",
            "range": "± 0.030038519602944992"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollD6",
            "value": 4.070556245744228,
            "unit": "ns",
            "range": "± 0.00590703766507245"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.RollHeterogeneous",
            "value": 10.804260065158209,
            "unit": "ns",
            "range": "± 0.08702638582353295"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.TryParse",
            "value": 901.9941021601359,
            "unit": "ns",
            "range": "± 14.411495899071896"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.ToStringNotation",
            "value": 137.7418189048767,
            "unit": "ns",
            "range": "± 1.3462223607274495"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.EqualsHeterogeneous",
            "value": 168.76722606023154,
            "unit": "ns",
            "range": "± 2.915935748014032"
          },
          {
            "name": "Wolfgang.D20.Benchmarks.DiceBenchmarks.GetHashCodeHeterogeneous",
            "value": 1.7294974774122238,
            "unit": "ns",
            "range": "± 0.010110580491283853"
          }
        ]
      }
    ]
  }
}