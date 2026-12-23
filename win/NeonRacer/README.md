# Neon Racer: fresh audit (Windows run, audit only)

Project: github.com/pinchasVaknin/neon-racer at commit 090f15b, Unity 6000.3.11f1 (native version), mobile target. Open project, public source.
Tool: Unity Audit main 9e51241 (rules abf9c1f0).

Files: audit.html, findings.csv.

Result: 21 findings, about 4.5 hours of work. Mostly models (5 meshes of about 40,000 triangles, 5 unused rigs) and small memory issues in code (static caches holding Unity objects, DontDestroy leaks).
The automatic safe-fix plan is empty: there are no texture, audio or UI-flag findings, so no fixes were applied and no emulator measurement was made. Fixing these findings needs manual work on code and models; a measurement would not show a meaningful change from importer-level fixes.
