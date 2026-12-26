# Fixes protocol / Протокол правок: CuboidalDrift: Unity audit

Generated from the audit data. Unity Audit 0.6.0 (a149a5f), rules 369cb668

## EN: pull request description (template)

**What changed:** 12 finding groups (rules): Target API Level below Google Play's, Animators that never stop, Animators on UI, Long audio decompressed into memory, Stereo short effects, Full PBR shaders on mobile, Read/Write on models, Rig on models that do not animate, raycast-noninteractive, Long shadow distance on mobile, string-in-hot, tag-compare.
**Why:** each commit names the finding it fixes (ID from `findings.csv`).
**Before / after numbers:** <paste the measurements: frame time, memory, build size, with the device or emulator named>.
**How to roll back:** `git revert <commit>` for one fix, or `git reset --hard unity-audit-before` to return to the state you gave me.
**Changes the picture (needs your approval one by one, with before/after screenshots):** Long audio decompressed into memory (2), Stereo short effects (1), Full PBR shaders on mobile (1), Long shadow distance on mobile (1).

### Safe protocol

- [ ] Work only in my copy; your original is untouched.
- [ ] "Before" state fixed: `git tag unity-audit-before` (or a checksum of the Assets and ProjectSettings folders) and measurements.
- [ ] Snapshot of all per-platform settings (textures: Android, iOS, PC; Player, Quality) saved before the first change; one parameter changed at a time; compared after each change; a test build for every platform.
- [ ] List of files to be touched sent in advance (below); please keep them unchanged during the fixes (1–3 days).
- [ ] One fix = one commit or patch.
- [ ] Originals of changed binary assets kept in reserve.
- [ ] Inventory before/after matches: only the planned files changed.
- [ ] Smoke checklist: the project opens; it builds for each target platform; the game starts; main scene loads; save and load work; no new errors in the console.
- [ ] You merge the PR (or apply the patch) and sign the acceptance act; my copy is deleted 7 days after that.

### Files to be touched (34)

- `Assets/Audio/CuboidalDriftSoundTrack1.mp3`
- `Assets/Audio/CuboidalDriftSoundTrack2.mp3`
- `Assets/Audio/PlayerCrashSound.wav`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Fence A.FBX`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Fence B.FBX`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - FirTree A.FBX`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - FirTree B.FBX`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Grass A.FBX`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Grass B.FBX`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Rock A.FBX`
- `Assets/BOXOPHOBIC/Skybox Cubemap Extended/Demo/Meshes/LowPoly - Rock B.FBX`
- `Assets/color cone (2)/Color cone.obj`
- `Assets/Prefabs/Platforms/BoostGround.prefab`
- `Assets/Prefabs/Platforms/FloatingPlatform.prefab`
- `Assets/Prefabs/Platforms/WideFloatingPlatform.prefab`
- `Assets/Scenes/Levels/Level1.unity`
- `Assets/Scenes/Levels/Level2.unity`
- `Assets/Scenes/Levels/Level3.unity`
- `Assets/Scenes/Levels/Level4.unity`
- `Assets/Scenes/Levels/Level5.unity`
- `Assets/Scenes/Levels/Level6.unity`
- `Assets/Scenes/Levels/Level7.unity`
- `Assets/Scenes/Levels/Level8.unity`
- `Assets/Scenes/Levels/Level9.unity`
- `Assets/Scenes/Levels/Level10.unity`
- `Assets/Scenes/Levels/Level11.unity`
- `Assets/Scenes/Levels/Level12.unity`
- `Assets/Scenes/Levels/Level13.unity`
- `Assets/Scenes/Levels/Level14.unity`
- `Assets/Scenes/Levels/Level16.unity`
- `ProjectSettings/ProjectSettings.asset`
- `Assets/Scripts/PlayerCollisionHandler.cs`
- `Assets/Scripts/PlayerExplosion.cs`
- `Assets/Scripts/TimeScore.cs`

### Plan by day (about 8 h each; blocks that fit are grouped)

- Day 1 (4.9 h): assets 1.6 h, ui 1.5 h, code 1 h, assets 0.8 h

### Terms while the fixes are done

- **Status:** a short message (3 lines: done, next, anything blocked) every 2 days.
- **Scope change:** a finding can be added or dropped by a message; the hours of that block are recounted and confirmed before work on it; what is already done is paid.
- **Start:** within [N] working days after you confirm the list of blocks (by agreement; no calendar promise).
- **If a fix breaks something:** I roll it back and repair it at my cost. If your CI goes red because of my commit, I fix it within 2 working days at my cost; failures that were there before are not mine (the CI state is noted at the "before" tag).
- **Your files changed meanwhile:** my commits are based on the tag `unity-audit-before`. Once, free, within the 7 days my copy exists, I move them onto your latest state; conflicts in the files from the list are mine to resolve, conflicts elsewhere are yours (please keep the list frozen).
- **Scenes and prefabs (YAML), .meta and GUID, Git LFS:** after the fixes `fix_check.py` compares your state and mine: every changed file, every GUID, every file without .meta, and anything changed that was not in the list.
- **If the measured result does not improve:** the audit is always paid. Fixes are paid per finished commit. No money is returned for fixes, and the result is shown honestly, including "no improvement"; a fix that breaks something is repaired at my cost (see above).
- **Invoice:** per block after its acceptance act, or in parts if you prefer (agreed before start).
- **Branch and commit style:** tell me your convention (names, message format); I follow it.
- **Preview before changes:** `fix_plan.py` writes the exact before/after of every mass setting change (dry run) and nothing is applied until you approve the list.

## УКР: опис pull request (шаблон)

**Що змінено:** груп знахідок (правил): 12.
**Навіщо:** кожен коміт називає знахідку, яку виправляє (ID з `findings.csv`).
**Цифри до / після:** <вставити заміри: час кадру, памʼять, розмір збірки, із зазначенням пристрою чи емулятора>.
**Як відкотити:** `git revert <коміт>` для однієї правки або `git reset --hard unity-audit-before`, щоб повернутися до стану, який ви мені передали.
**Змінює картинку (погоджується по одному, зі скриншотами до/після):** Long audio decompressed into memory (2), Stereo short effects (1), Full PBR shaders on mobile (1), Long shadow distance on mobile (1).

### Безпечний протокол

- [ ] Працюю лише у своїй копії; оригінал не чіпаю.
- [ ] Стан «до» зафіксовано: `git tag unity-audit-before` (або контрольна сума папок Assets і ProjectSettings) і заміри.
- [ ] Знімок усіх платформних налаштувань (текстури: Android, iOS, PC; Player, Quality) збережено до першої зміни; змінюю по одному параметру; після кожної порівнюю; пробна збірка для кожної платформи.
- [ ] Список файлів, які зачеплю, надіслано заздалегідь; на час правок (1–3 дні) їх краще не змінювати.
- [ ] Одна правка = один коміт чи патч.
- [ ] Оригінали змінених бінарних ассетів у резерві.
- [ ] Інвентаризація до/після збігається: змінилось лише заплановане.
- [ ] Smoke-чекліст: проєкт відкривається; збирається під кожну цільову платформу; гра стартує; головна сцена вантажиться; збереження й завантаження працюють; нових помилок у консолі немає.
- [ ] Ви зливаєте PR (або застосовуєте патч) і підписуєте акт приймання; моя копія видаляється через 7 днів після цього.

### План по днях (близько 8 год на день; блоки, що вміщуються, згруповано)

- День 1 (4.9 год): assets 1.6 год, ui 1.5 год, code 1 год, assets 0.8 год

### Умови під час правок

- **Статус:** коротке повідомлення (3 рядки: зроблено, далі, що заважає) раз на 2 дні.
- **Зміна обсягу:** знахідку можна додати чи прибрати повідомленням; години блоку перераховуються й підтверджуються до початку роботи над ним; зроблене оплачується.
- **Старт:** протягом [N] робочих днів після того, як ви підтвердили перелік блоків (за домовленістю, без обіцянки календаря).
- **Якщо правка щось зламала:** відкочую й виправляю за мій рахунок. Якщо ваш CI почервонів через мій коміт, виправляю за 2 робочі дні за мій рахунок; помилки, що були раніше, не мої (стан CI записано біля тегу «до»).
- **Ваші файли тим часом змінились:** мої коміти спираються на тег `unity-audit-before`. Один раз, безкоштовно, поки існує моя копія (7 днів), переношу їх на ваш свіжий стан; конфлікти у файлах зі списку вирішую я, в інших ви (тримайте список без змін).
- **Сцени й префаби (YAML), .meta і GUID, Git LFS:** після правок `fix_check.py` порівнює ваш стан і мій: кожен змінений файл, кожен GUID, файли без .meta і все змінене поза списком.
- **Якщо виміряний результат не покращився:** аудит оплачується завжди. Правки оплачуються за виконані коміти. Гроші за правки не повертаються, а результат показую чесно, зокрема «покращення немає»; правку, що щось зламала, виправляю за свій рахунок (див. вище).
- **Рахунок:** за блок після його акта приймання або частинами, якщо вам так зручніше (узгоджується до старту).
- **Гілки й коміти:** скажіть вашу конвенцію (назви, формат повідомлень); я дотримуюсь її.
- **Перегляд до змін:** `fix_plan.py` пише точне «до/після» кожної масової зміни налаштувань (dry-run); нічого не застосовується, доки ви не погодите список.
