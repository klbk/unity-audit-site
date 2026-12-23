# AwesomeRunner: fresh audit, fixes, emulator measurement (Windows run)

Project: github.com/VladimirPirozhenko/AwesomeRunner at commit f28cbbc, Unity 2021.3.6f1 (native version), Android target. Open project, public source.
Tool: Unity Audit main 9e51241 (rules abf9c1f0).

## Files
- audit-before.html, findings-before.csv: audit of the project as published.
- audit-after.html, findings-after.csv: audit after the fixes.
- compare.md: what closed, what is new. fix_check.md: every changed file.
- emulator.json: raw emulator numbers.

## Fixes applied (importer settings only, 11 files)
- 6 skybox textures 4096 to 2048 on Android, ASTC 6x6.
- 5 uncompressed textures to ASTC 6x6 on Android, Max Size kept.

The automatic safe-fix plan took nothing (10 candidates skipped as needing a manual check). Other findings (models, shaders, code) are untouched.
Audit result: 278 to 266 findings, estimated hours 12.2 to 12.1. The 6 oversize and 5 uncompressed findings are closed. One more closed item (material-duplicate) is a material Unity generated during the first audit run, not a fix.

## Measurement on an emulator (not a device)
Android 11 x86_64 emulator, WHPX, host GPU. Both builds: release, IL2CPP x86_64, same machine and settings; the only difference is the 11 meta files.
One extra build-only edit in both copies: `CubemapTextureBuilder.cs` wrapped in `#if UNITY_EDITOR` (the player build fails without it).

Memory (PSS, 45 s after launch), 3 launches each:
- before: 209, 209, 180 MB (median 209)
- after: 137, 170, 142 MB (median 142), about 32% less.

The spread between launches is large; treat the figure as a direction, not a precise number.
APK size went up: 54.3 MB to 73.9 MB (installed 93 to 113 MB). ASTC 6x6 on the barrel and skybox textures is larger on disk than the earlier compression; the saving is in memory, not in size.
Start time (am start -W): 380-610 ms before, 480-500 ms after, no meaningful difference. Frame time was not measured in this run.
