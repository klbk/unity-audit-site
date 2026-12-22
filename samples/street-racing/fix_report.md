# Fix report / Звіт правок: Street Racing

Sample, made with the current Unity Audit. The fixes were applied to a working copy; the original is untouched.

## What was changed (EN)

1. **Render pipeline asset** (`UniversalRenderPipelineAsset.asset`): HDR off, additional lights off, shadow distance 75 → 30. Changes the picture (shorter shadows, no extra lights); to be approved with before/after screenshots.
2. **Rig set to None** on 17 car models that have no animation (finding `model-unused-rig`): the importer stops building a skeleton for them. Looks the same.

## Що змінено (УКР)

1. **Asset рендер-пайплайна** (`UniversalRenderPipelineAsset.asset`): HDR вимкнено, додаткові світла вимкнено, дальність тіней 75 → 30. Змінює картинку (коротші тіні, без додаткових світел); погоджується за скріншотами до/після.
2. **Риг None** на 17 моделях авто без анімації (знахідка `model-unused-rig`): імпортер більше не будує скелет. Вигляд той самий.

## Measured (emulator, 3 runs each, frame limit off)

Android emulator on a Mac (Apple M4), Android 14, 64-bit ARM build, 120 s per run, a test copy where the race starts by itself. The 60 fps limit of the emulator is switched off so the work per frame is visible. Compare only with each other; a real phone gives other numbers and is not measured here.

| | typical frame, ms | 95th percentile, ms | Unity memory, MB | draw calls | triangles |
|---|---|---|---|---|---|
| before (runs: 12.77, 13.19, 12.52) | 12.77 | 16.15 | 75 | 52 | 14180 |
| after (runs: 11.96, 12.17, 11.89) | 11.96 | 17.37 | 75 | 42 | 7694 |

The 95th percentile is slightly worse after the fixes (noise level on a desktop GPU); the typical frame, draw calls and triangles are lower.

## Findings: before / after

Closed **20** of 62 findings; new **0**; still open **25** places.
Findings: 62 → 42. Estimated hours: 11.0 → 11.0.

## Closed (20)

- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car blue.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car brown.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car gray.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car green.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car purple.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car red.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car yellow.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/candy shop.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/cute car 2.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/cute car.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/helicopter.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/monster truck.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/shark monster truck.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/taxi.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/topless car.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/wood truck.fbx (1)
- model-unused-rig: Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/work machine.fbx (1)
- set-shadow-distance: Quality level Ultra: UniversalRenderPipelineAsset (1)
- set-urp-hdr: Quality level Ultra: UniversalRenderPipelineAsset (1)
- urp-additional-lights-unused: Assets/Scenes/Render Pipeline/UniversalRenderPipelineAsset.asset (1)

## New (0)


## Still open (25)

- animator-on-ui: Assets/Scenes/Game Scene.unity: Fade in Animation (1 → 1)
- animator-on-ui: Assets/Scenes/Game Scene.unity: Formation 1 (1 → 1)
- animator-on-ui: Assets/Scenes/Game Scene.unity: Formation 2 (1 → 1)
- animator-on-ui: Assets/Scenes/Menu Scene.unity: Arrow (1 → 1)
- animator-on-ui: Assets/Scenes/Menu Scene.unity: Fade out Transition (1 → 1)
- animator-on-ui: Assets/Scenes/Menu Scene.unity: Start Animation (1 → 1)
- camera-many: Assets/Scenes/Game Scene.unity (1 → 1)
- coroutine-in-hot: Assets/Scripts/UIManager.cs (1 → 1)
- coroutine-in-hot: Assets/Scripts/Vehicles/JumpyController.cs (1 → 1)
- coroutine-in-hot: Assets/Scripts/Vehicles/SharkController.cs (1 → 1)
- dont-destroy-leak: Assets/Scripts/FtlDriver.cs (1 → 1)
- find-in-hot: Assets/Scripts/FtlDriver.cs (1 → 1)
- get-component-in-hot: Assets/Scripts/MenuController.cs (4 → 4)
- log-in-hot: Assets/Scripts/FtlDriver.cs (2 → 2)
- material-lit-mobile: Assets (1 → 1)
- mesh-collider-heavy: Assets/BrokenVector/LowPolyRoadPack/Prefabs/Highway Bridge 1.prefab: Highway Bridge 1 (1 → 1)
- mesh-collider-heavy: Assets/BrokenVector/LowPolyRoadPack/Prefabs/Highway Bridge 2.prefab: Highway Bridge 2 (1 → 1)
- mesh-collider-heavy: Assets/BrokenVector/LowPolyRoadPack/Prefabs/Highway Cross Freeway.prefab: Highway Cross Freeway (1 → 1)
- set-mono-backend: ProjectSettings/ProjectSettings.asset (1 → 1)
- set-no-arm64: ProjectSettings/ProjectSettings.asset (1 → 1)
- static-unity-reference: Assets/Scripts/LapsManager.cs (1 → 1)
- string-in-hot: Assets/Scripts/HighscoreController.cs (12 → 12)
- string-in-hot: Assets/Scripts/LapsManager.cs (3 → 3)
- string-in-hot: Assets/Scripts/UIManager.cs (1 → 1)
- urp-postprocess-unused: Assets/Scenes/Render Pipeline/UniversalRenderPipelineAsset_Renderer.asset (1 → 1)


## Fix check

Changed 18, added 0, deleted 0 files. Problems: **0**.

No problems found.

## Settings that changed (before → after)

- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car blue.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car brown.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car gray.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car green.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car purple.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car red.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/basic car yellow.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/candy shop.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/cute car 2.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/cute car.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/helicopter.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/monster truck.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/shark monster truck.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/taxi.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/topless car.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/wood truck.fbx.meta`
  - `animationType: 2` → `animationType: 0`
- `Assets/Zelalkat/Cartoon Car-Vehicle Pack/Assets/Models/work machine.fbx.meta`
  - `animationType: 2` → `animationType: 0`
