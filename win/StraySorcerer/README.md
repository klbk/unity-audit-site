# Stray Sorcerer: fresh audit, fixes, emulator measurement (Windows run)

Project: github.com/Ecole-des-Nouvelles-Images/2024-Mobile-Stray-Sorcerer at commit 6226b47, Unity 6000.3.14f1 (native version), Android target. Open project, public source.
Tool: Unity Audit main 9e51241 (rules abf9c1f0).

## Files
- audit-before.html, findings-before.csv: audit of the project as published.
- audit-after.html, findings-after.csv: audit after the fixes.
- compare.md: what closed, what is new (its "Closed" list groups by file; the per-rule counts below are the reliable ones).
- fix_check.md: every changed file. emulator.json: raw emulator numbers.

## Fixes applied (importer and component flags only)
- 40 uncompressed textures to ASTC 6x6 (Android, iOS blocks) with Max Size kept.
- 7 oversize textures to Max Size 2048 on Android (3 oversize findings remain: their size problem is on another platform).
- 7 sprite Mesh Type changes, 3 long audio clips to compressed in memory / streaming.
- 15 raycastTarget flags off on decorative UI graphics in 6 prefabs (the automatic plan skipped 277 other candidates as needing a manual check, so the raycast findings stay).

Findings by rule, before to after: tex-uncompressed 40 to 0, sliced-mesh-type 15 to 0, audio-long-decompressed 3 to 0, tex-oversize 7 to 4. Total 404 to 343, estimated hours 16.9 to 16.7. Models, particles, shaders and code findings are untouched.

## Measurement on an emulator (not a device)
Android 13 (API 33) x86_64 emulator, WHPX, host GPU. Both builds: release, IL2CPP x86_64, same machine and settings; the only difference is the fixes above.
Memory (PSS, 45 s after launch):
- before: 397, 397 MB (a third launch did not survive to the measurement point and is not counted)
- after: 372, 371, 372 MB, about 6% less.
APK size: 109.9 MB before, 99.1 MB after.
Start time (am start -W): 450-660 ms before, 490-960 ms after, no meaningful difference. Frame time was not measured in this run.
The memory change is small: most of the memory in this game is not in the textures that were changed.
