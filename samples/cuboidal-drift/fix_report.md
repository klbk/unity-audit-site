# Fix report / Звіт правок: CuboidalDrift

Sample, made with the current Unity Audit. The fixes below were applied to a working copy; the original is untouched.

## What was changed (EN)

1. **RenderScale.cs** (new script): the game is limited by how many pixels the GPU fills, so it renders at 75% of the screen resolution (`Screen.SetResolution`). Changes the picture slightly (a little softer); to be approved by the client with a before/after screenshot.
2. **raycastTarget off** on 22 text and image elements in the project's own UI prefabs that nothing interactive uses (findings `raycast-noninteractive`). The third-party Joystick Pack was left alone.
3. **Read/Write off** on 8 meshes of a third-party demo pack (finding `model-read-write`); no game script reads their data.

## Що змінено (УКР)

1. **RenderScale.cs** (новий скрипт): гра впирається в кількість пікселів, які заливає GPU, тож вона рендерить у 75% роздільності екрана. Картинка трохи м’якша; замовник погоджує за скріншотами до/після.
2. **raycastTarget вимкнено** на 22 текстах і картинках у власних UI-префабах проєкту, які не використовує нічого інтерактивного (знахідки `raycast-noninteractive`). Сторонній Joystick Pack не чіпав.
3. **Read/Write вимкнено** на 8 мешах демо-паку сторонніх авторів (знахідка `model-read-write`); жоден скрипт гри не читає їхні дані.

## Measured (emulator, 3 runs each, frame limit off)

Android emulator on a Mac (Apple M4), Android 14, 64-bit ARM build, 120 s per run, the 60 fps limit of the emulator switched off so the work per frame is visible. Compare only with each other; a real phone gives other numbers.

| | typical frame, ms | 95th percentile, ms | Unity memory, MB | draw calls |
|---|---|---|---|---|
| before (runs: 13.99, 13.97, 13.60) | 13.97 | 15.86 | 208 | 242 |
| after (runs: 9.88, 10.84, 9.60) | 9.88 | 15.21 | 208 | 240 |

## Findings: before / after

Closed **13** of 112 findings; new **0**; still open **28** places.
Findings: 112 → 99. Estimated hours: 4.1 → 4.0.

## Closed (13)

- model-read-write: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Fence A.FBX (1)
- model-read-write: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Fence B.FBX (1)
- model-read-write: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - FirTree A.FBX (1)
- model-read-write: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - FirTree B.FBX (1)
- model-read-write: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Grass A.FBX (1)
- model-read-write: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Grass B.FBX (1)
- model-read-write: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Rock A.FBX (1)
- model-read-write: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Rock B.FBX (1)
- raycast-noninteractive: AboutCanvas (1)
- raycast-noninteractive: BoostGround (1)
- raycast-noninteractive: HamburgerMenu (1)
- raycast-noninteractive: PlayGames (1)
- raycast-noninteractive: SettingsCanvas (1)

## New (0)


## Still open (28)

- android-target-sdk: ProjectSettings/ProjectSettings.asset (1 → 1)
- animator-always-animate: Assets/Prefabs/Platforms (2 → 2)
- animator-always-animate: Assets/Scenes/Levels (42 → 42)
- animator-on-ui: Assets/Prefabs/Platforms/BoostGround.prefab: Arrow1 (1 → 1)
- animator-on-ui: Assets/Prefabs/Platforms/BoostGround.prefab: Arrow2 (1 → 1)
- animator-on-ui: Assets/Prefabs/Platforms/BoostGround.prefab: Arrow3 (1 → 1)
- animator-on-ui: Assets/Scenes/Levels/Level1.unity: TutorialText1 (1 → 1)
- animator-on-ui: Assets/Scenes/Levels/Level1.unity: TutorialText2 (1 → 1)
- audio-long-decompressed: Assets/Audio/CuboidalDriftSoundTrack1.mp3 (1 → 1)
- audio-long-decompressed: Assets/Audio/CuboidalDriftSoundTrack2.mp3 (1 → 1)
- audio-stereo-short: Assets/Audio/PlayerCrashSound.wav (1 → 1)
- material-lit-mobile: Assets (1 → 1)
- model-unused-rig: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Fence A.FBX (1 → 1)
- model-unused-rig: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Fence B.FBX (1 → 1)
- model-unused-rig: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - FirTree A.FBX (1 → 1)
- model-unused-rig: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - FirTree B.FBX (1 → 1)
- model-unused-rig: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Grass A.FBX (1 → 1)
- model-unused-rig: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Grass B.FBX (1 → 1)
- model-unused-rig: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Rock A.FBX (1 → 1)
- model-unused-rig: Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Rock B.FBX (1 → 1)
- model-unused-rig: Assets/color cone (2)/Color cone.obj (1 → 1)
- raycast-noninteractive: Dynamic Joystick (1 → 1)
- raycast-noninteractive: Fixed Joystick (1 → 1)
- raycast-noninteractive: Floating Joystick (1 → 1)
- raycast-noninteractive: Variable Joystick (1 → 1)
- set-shadow-distance: Quality level Very High (1 → 1)
- string-in-hot: Assets/Scripts/TimeScore.cs (2 → 2)
- tag-compare: Assets/Scripts (29 → 29)


## Fix check

Changed 15, added 2, deleted 0 files. Problems: **0**.

No problems found.

## Settings that changed (before → after)

- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Fence A.FBX.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Fence B.FBX.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - FirTree A.FBX.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - FirTree B.FBX.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Grass A.FBX.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Grass B.FBX.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Rock A.FBX.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Rock B.FBX.meta`
  - `isReadable: 1` → `isReadable: 0`
