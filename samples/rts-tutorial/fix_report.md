# Fix report / Звіт правок: RTS Tutorial

Static audit of a PC game, on a working copy. No speed measurement: the audit player reaches only the main menu, so no numbers are claimed. / Статичний аудит ПК-гри на робочій копії. Швидкість не міряли: аудит-плеєр доходить лише до головного меню, тож цифр немає.

## What was changed / Що змінено

1. Read/Write off (isReadable 1 → 0) on 6 meshes. / Read/Write вимкнено на 6 мешах.
2. Incremental GC on (gcIncremental 0 → 1). / Інкрементальний GC увімкнено.
3. UI graphics: raycast target off and transparent-mesh culling on, by object path in prefabs. / UI-графіка: raycast target вимкнено, відсікання прозорих мешів увімкнено.
4. Three prefab groups (InputBinding, InputMapping, SelectedUnitDisplay) were not changed: objects not found. / Три групи префабів не змінювали: об'єктів не знайдено.

## Findings: before / after

Closed **15** of 90 findings; new **0**; still open **50** places.
Findings: 90 → 75. Estimated hours: 5.6 → 4.0.

## Closed (15)

- model-read-write: Assets/Resources/Imports/Units/Buildings/house-construction_00.fbx (1)
- model-read-write: Assets/Resources/Imports/Units/Buildings/house-construction_01.fbx (1)
- model-read-write: Assets/Resources/Imports/Units/Buildings/house.fbx (1)
- model-read-write: Assets/Resources/Imports/Units/Buildings/tower.fbx (1)
- model-read-write: Assets/Resources/Imports/cylinder-band.obj (1)
- model-read-write: Assets/Resources/Imports/fov.dae (1)
- raycast-noninteractive: GameSettingsMenuButton (1)
- raycast-noninteractive: GameSettingsParameter (1)
- raycast-noninteractive: MenuScenePick (1)
- raycast-noninteractive: PlayerPicker (1)
- raycast-noninteractive: ResourceCost (1)
- raycast-noninteractive: ResourceDisplay (1)
- raycast-noninteractive: UILabel (1)
- raycast-noninteractive: UnitSkillButton (1)
- set-incremental-gc-off: ProjectSettings/ProjectSettings.asset (1)

## New (0)


## Still open (50)

- alloc-in-hot: Assets/Scripts/Units/Buildings/BuildingPlacer.cs (1 → 1)
- animator-always-animate: Assets/Resources/Prefabs/VFX/Smoke/SmokeEffect-01.prefab: Renderer (1 → 1)
- animator-always-animate: Assets/Resources/Prefabs/VFX/Smoke/SmokeEffect-02.prefab: Renderer (1 → 1)
- animator-always-animate: Assets/Resources/Prefabs/VFX/Smoke/SmokeEffect-03.prefab: Renderer (1 → 1)
- animator-always-animate: Assets/Resources/Prefabs/VFX/Smoke/SmokeEffect-04.prefab: Renderer (1 → 1)
- animator-on-ui: Assets/Scenes/GameScene.unity: Banner (1 → 1)
- camera-many: Assets/Scenes/GameScene.unity (1 → 1)
- instantiate-in-loop: Assets/Scripts/Managers/MainMenuManager.cs (3 → 3)
- instantiate-in-loop: Assets/Scripts/Managers/VFXManager.cs (1 → 1)
- instantiate-in-loop: Assets/Scripts/TechnologyTree/TechnologyTreeLayouter.cs (1 → 1)
- instantiate-in-loop: Assets/Scripts/UI/UIManager.cs (12 → 12)
- invoke-by-name: Assets/Scripts/DayAndNightCycler.cs (1 → 1)
- invoke-by-name: Assets/Scripts/Units/UnitManager.cs (1 → 1)
- listener-added-on-enable: Assets/Scripts/Core/CoreBooter.cs (1 → 1)
- main-camera-in-hot: Assets/Scripts/Units/Buildings/BuildingPlacer.cs (1 → 1)
- main-camera-in-hot: Assets/Scripts/Units/UnitsSelection.cs (1 → 1)
- not-multiple-of-4: Assets/Resources/Sprites/PlayerIndicator/0008.png (1 → 1)
- not-multiple-of-4: Assets/Resources/Textures/wood_brown_plank2.jpg (1 → 1)
- npot: Assets/Resources/Textures/wood_03.JPG (1 → 1)
- npot: Assets/Resources/Textures/wood_brown_plank-seamless.png (1 → 1)
- on-gui: Assets/Scripts/DebugConsole/DebugConsole.cs (1 → 1)
- on-gui: Assets/Scripts/Units/UnitsSelection.cs (1 → 1)
- raycast-noninteractive: InputBinding (1 → 1)
- raycast-noninteractive: InputMapping (1 → 1)
- raycast-noninteractive: SelectedUnitDisplay (1 → 1)
- resources-load: Assets/Scripts/Core/CoreBooter.cs (1 → 1)
- resources-load: Assets/Scripts/Managers/MainMenuManager.cs (2 → 2)
- resources-load: Assets/Scripts/ScriptableObjects/TechnologyNodeData.cs (1 → 1)
- resources-load: Assets/Scripts/TechnologyTree/TechnologyNodeVisualizer.cs (1 → 1)
- resources-load: Assets/Scripts/TechnologyTree/TechnologyTreeLayouter.cs (1 → 1)
- resources-load: Assets/Scripts/Tools/DataHandler.cs (4 → 4)
- resources-load: Assets/Scripts/UI/UIManager.cs (6 → 6)
- resources-load: Assets/Scripts/Units/Buildings/Building.cs (2 → 2)
- resources-load: Assets/Scripts/Units/UnitManager.cs (1 → 1)
- static-collection-grows: Assets/Scripts/TechnologyTree/TechnologyNodeActioners.cs (1 → 1)
- static-unity-reference: Assets/Scripts/FogOfWar/FogRendererToggler.cs (1 → 1)
- static-unity-reference: Assets/Scripts/Managers/MinimapManager.cs (1 → 1)
- static-unity-reference: Assets/Scripts/TechnologyTree/TechnologyNodeVisualizer.cs (1 → 1)
- static-unity-reference: Assets/Scripts/TechnologyTree/TechnologyTreeLayouter.cs (1 → 1)
- static-unity-reference: Assets/Scripts/Tools/Utils.cs (2 → 2)
- tag-compare: Assets/Scripts/Units/Buildings/BuildingManager.cs (2 → 2)
- tag-compare: Assets/Scripts/Units/UnitsSelection.cs (1 → 1)
- tex-oversize: Assets/Resources/Textures/Wood060_1K_Color.jpg (1 → 1)
- tex-uncompressed: Assets/Samples/Terrain Tools/0.1.0-preview/Terrain Assets/BrushTextures/canyon02.tif (1 → 1)
- zero-alpha-graphic: GameSettingsParameter (1 → 1)
- zero-alpha-graphic: InputBinding (1 → 1)
- zero-alpha-graphic: InputMapping (1 → 1)
- zero-alpha-graphic: MenuScenePick (1 → 1)
- zero-alpha-graphic: PlayerPicker (1 → 1)
- zero-alpha-graphic: ResourceCost (1 → 1)


## Fix check

Changed 15, added 0, deleted 0 files. Problems: **0**.

No problems found.

## Settings that changed (before → after)

- `Assets/Resources/Imports/Units/Buildings/house-construction_00.fbx.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/Resources/Imports/Units/Buildings/house-construction_01.fbx.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/Resources/Imports/Units/Buildings/house.fbx.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/Resources/Imports/Units/Buildings/tower.fbx.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/Resources/Imports/cylinder-band.obj.meta`
  - `isReadable: 1` → `isReadable: 0`
- `Assets/Resources/Imports/fov.dae.meta`
  - `isReadable: 1` → `isReadable: 0`
- `ProjectSettings/ProjectSettings.asset`
  - `gcIncremental: 0` → `gcIncremental: 1`
