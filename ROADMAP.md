# Blockbound release map

**Current baseline:** 2.7 (fishing and aquatic loot)
**Current development release:** 2.8 (aquatic ecosystem repair, browser testing)
**Planned full-game target:** 4.0 / 1.0 Complete
**Estimated remaining milestones:** 13 (2.8 through 4.0)

This roadmap defines a practical, feature-complete voxel survival game. "100% complete" means every promised Blockbound system is implemented, tested, balanced, and stable; it does not mean a literal recreation of every Minecraft feature. Versions after 4.0 are optional post-launch expansion milestones, not requirements for the 1.0 release.

## Version map

The versions below are an ordered development plan, not a claim that these features are already implemented. Each release should be playable and regression-tested before moving on. Small fixes can ship between milestones. The target is **Blockbound 4.0 / 1.0**, with complete, connected gameplay systems rather than a collection of visual placeholders.

| Version | Release focus | Main systems and completion goals |
|---|---|---|
| **2.8** | Aquatic ecosystem repair + test foundation | Correct ocean-only aquatic spawning; fish, salmon, tropical fish, pufferfish, squid, dolphins, turtles and jellyfish; test-only diagnostics; reliable startup/Survival/Creative/aquatic browser tests. |
| **2.9** | Water and natural environments | Stable water geometry and swimming; rivers, lakes, beaches and shorelines; coral reefs, kelp, seagrass, underwater visibility and fluid regression tests. |
| **3.0** | Survival foundations | Health, hunger/saturation, armor calculations, fall/fire/drowning/lava damage, status effects, death/respawn, item drops, pickup/stacking, inventory transfers and save/continue. |
| **3.1** | Crafting, tools and progression | Full recipe book; 2x2 then 3x3 progression and trials; tool tiers/durability; crafting table, furnace, smoker, blast furnace, anvil, grindstone, smithing table and loom. |
| **3.2** | Food, farming and living creatures | Crop growth/hydration, seeds, composting, cooking, expanded food, animal breeding/drops, bees/honey/pollination, pets/taming, fishing improvements and renewable food loops. |
| **3.3** | Combat and hostile encounters | Reliable mob AI/pathfinding/line-of-sight, height limits, knockback, weapons, bows/crossbows, shields, arrows, armor balance, hostile mob variants, mini-bosses and combat loot. |
| **3.4** | Villages and inhabited world | Generated villages, villagers/professions/workstations/schedules, beds, trading/restocking, wandering traders, patrols, raids, pets and functional village protection/rewards. |
| **3.5** | Exploration, caves and archaeology | Biome expansion; lush/dripstone/deep-dark caves, aquifers, ravines, geodes, fossils, mineshafts, dungeons, ancient cities, archaeology/brushes/pottery, shipwrecks, ruins, temples, monuments, outposts, mansions, trial chambers and treasure maps. |
| **3.6** | Nether expansion | Five distinct Nether biomes; portal linking/safe travel; Nether resources; fortress and bastion interiors/loot; ghasts, piglins, zombified piglins, hoglins, zoglins, striders, blazes, wither skeletons and magma cubes; bartering, Nether wart, brewing ingredients and Netherite progression. |
| **3.7** | End dimension and endgame | Stronghold discovery and portal activation; main/outer islands and gateways; obsidian pillars/crystals; complete Ender Dragon boss phases/rewards; Endermen, shulkers, endermites; End cities/ships, chorus, purpur, Elytra, Dragon Head, Dragon Egg and reliable return progression. |
| **3.8** | Building and redstone-like automation | Full block shape families; doors/trapdoors/gates/fences/walls/stairs/slabs/glass/lighting; buckets and predictable fluid updates; switches, buttons, plates, levers, repeaters, comparators, observers, lamps, pistons, dispensers, droppers, hoppers and persistent item transport. |
| **3.9** | Transportation, tools and quality of life | Boats, minecarts, rails/powered rails, mounts/saddles/leads, Elytra polish, maps/compasses/clocks, banners/signs/item frames/paintings, storage sorting/search, tooltips, achievements, tutorial, rebindable controls, audio/video settings and accessibility. |
| **4.0 / 1.0** | Complete game, performance and release hardening | Full end-to-end progression audit; world seeds/chunk streaming; save backups/migration/recovery; performance and memory testing on lower-end PCs; balance, accessibility, bug fixing, visual/manual gameplay checks and complete automated regression suite. |

### Additional ideas to consider within those milestones

These are included in the scope and should be prioritized where they naturally fit:

- **More bosses and rare encounters:** an optional ocean/abyss boss, a dangerous cave guardian, rare biome-specific mini-bosses and rematch challenges with unique rewards.
- **Weather and seasons:** rain, thunderstorms, snow accumulation in cold biomes and optional seasonal changes that affect crops and ambience without making survival tedious.
- **World events:** raids, travelling merchants, patrols, meteor-like rare events, wandering camps and rescue/defense encounters.
- **Treasure and secrets:** buried treasure clues, locked vaults, hidden rooms, secret parkour/ruin challenges, rare fossils and collectible relics.
- **Ocean depth progression:** deep trenches, underwater caves, shipwreck variants, ocean ruins, monuments, kelp forests, treasure and special aquatic loot.
- **More wildlife:** frogs, goats, camels, bats, foxes, pandas, polar bears, rabbits, bees and biome-specific ambient creatures with sensible behavior.
- **Pets and companions:** tameable animals, follow/stay/sit commands, collars or cosmetic customization, and useful but balanced companion behavior.
- **Transport networks:** boats, minecarts, rails, powered rails, stations, mounts, saddles, leads and safe long-distance travel.
- **Exploration equipment:** maps, locator tools, compasses, clocks, spyglass, recovery tools, backpacks or other balanced storage upgrades.
- **Decorative and social building:** banners, signs, bookshelves, lecterns, item frames, paintings, armor stands, pottery and furniture-like utility blocks.
- **Advanced farms:** crop automation, animal pens, bee farms, fishing setups, mob farms and item sorting, with limits to prevent performance collapse.
- **Creative and building tools:** flight, search, copy/fill-style area tools, time/weather controls, spawn controls and world editing that cannot corrupt Survival saves.
- **World customization:** world seeds, difficulty, starting options, biome/structure toggles, world backup/restore and optional challenge presets.
- **Accessibility and polish:** remappable keys, UI scaling, color-aware indicators, reduced motion, subtitles, camera sensitivity, tutorial hints and clear sound/visual feedback.


## What counts as 100% complete

The 1.0 release is ready only when all of these are true:

- [ ] No known game-breaking startup or save/load bugs.
- [ ] Survival and Creative work from a fresh save and an existing save.
- [ ] Core loops work end-to-end: gather, craft, build, explore, fight, farm and progress.
- [ ] Water and aquatic life stay in valid environments.
- [ ] All advertised mobs, recipes, trials, structures and dimensions are reachable and functional.
- [ ] Browser tests cover startup, both game modes, crafting, inventory, world saves, portals, mobs and aquatic systems.
- [ ] Failed tests produce artifacts; fixes are rerun before a change is considered complete.
- [ ] Performance is checked on lower-spec hardware and large worlds.
- [ ] No unfinished placeholder controls or decorative-only mechanics remain in advertised systems.

## Testing policy

Every feature change should run the relevant Playwright browser tests. New bugs should get a regression test where practical. A passing automated test is not a substitute for visual inspection of graphics or manual gameplay checks; those will be reported separately. Do not label a release complete while required tests are failing or unrun.

## Expanded Minecraft-like feature scope

The following are planned systems, not claims that they already exist. Add them in coherent stages instead of leaving them as decorative blocks or menu-only placeholders. Build original Blockbound code, names and assets while aiming for close functional parity with the familiar survival-sandbox experience. **Single-player is the target; do not add split-screen multiplayer.**

### Nether — required 1.0 dimension

- [ ] Distinct Nether wastes, crimson forests, warped forests, soul-sand valleys and basalt deltas, each with its own terrain, atmosphere, hazards and ambient life.
- [ ] Proper Nether travel rules, portal ignition, safe arrival/return behavior, portal linking and persistent dimension coordinates.
- [ ] Netherrack, soul sand/soil, basalt, blackstone, glowstone, quartz, Nether gold, ancient debris and other dimension-specific building/mining resources.
- [ ] Functional Nether fortresses and bastions with interiors, loot, hazards and navigation—not just distant silhouettes.
- [ ] Ghasts, piglins, zombified piglins, hoglins, zoglins, striders, blazes, wither skeletons and magma cubes with distinct AI, drops and spawning rules.
- [ ] Piglin gold-based bartering, hostility/equipment rules, hoglin behavior and strider lava traversal.
- [ ] Nether wart, brewing ingredients, blaze rods/powder, potions and a complete route from fortress exploration to brewing.
- [ ] Ancient-debris mining, smelting and a complete Netherite upgrade path for tools, weapons and armor.
- [ ] Nether-specific achievements, loot tables, sound/visual identity and survival hazards.

### End — required 1.0 dimension and endgame

- [ ] A meaningful stronghold and portal-discovery progression, including locating and activating the End portal.
- [ ] Main island, outer islands, void hazards, gateways and persistent return routes.
- [ ] Obsidian pillars and destructible End crystals that drive a functional Ender Dragon boss encounter.
- [ ] Dragon flight/attack phases, healing, landing, damage windows, death sequence, rewards and repeatable fight rules.
- [ ] Endermen, shulkers and endermites with distinct behavior, projectiles, drops and combat counters.
- [ ] End cities with navigable rooms, loot, shulker encounters and meaningful exploration rewards.
- [ ] End ships with Elytra, Dragon Head and high-value loot; Elytra flight must have usable controls and durability.
- [ ] Chorus plants/fruit, purpur blocks, End rods and other End-specific resources and crafting uses.
- [ ] Dragon egg and experience rewards, exit portal, gateways and a reliable return to the Overworld.
- [ ] End progression must be completable from a fresh Survival world, not only reached through debug shortcuts.

### Core survival, crafting and progression

- [ ] Hunger, saturation, health, armor, fall damage, drowning, fire/lava damage, status effects, death, respawn and recoverable dropped items.
- [ ] Complete tool tiers and durability; swords, axes, pickaxes, shovels, hoes, bows, crossbows, shields, tridents and ranged ammunition.
- [ ] Armor sets, equipping, protection effects, durability, repair and upgrade paths.
- [ ] Crafting book, recipe unlocks, 2x2-to-3x3 progression, crafting stations, furnace, smoker, blast furnace, anvil, grindstone, smithing table and loom.
- [ ] Enchanting with experience and lapis, enchantment compatibility, books, anvils, repairs and meaningful trade-offs.
- [ ] Brewing stand, ingredient recipes, potion durations/strengths, splash/lingering variants where practical, and status-effect UI.
- [ ] More food variety, cooking, farming cycles, composting, bee pollination/honey, animal breeding and renewable resource loops.
- [ ] Fishing loot tables, treasure, bait/rod progression where appropriate, and water-specific catches.
- [ ] A balanced experience system, advancements/achievements, exploration rewards and a readable progression journal.

### World, structures and exploration

- [ ] Larger biome variety and transitions: plains, forests, birch/dark forests, jungles, deserts, savannas, taigas, swamps, mountains, snowy regions, beaches, rivers, oceans and mushroom/island variants.
- [ ] Surface and underground cave variety, aquifers, ravines, mineshafts, dungeons, geodes, fossils and ore distribution by depth.
- [ ] Villages with homes, farms, job sites, beds, work schedules, villagers, professions, restocking and trading.
- [ ] Functional structures: strongholds, ruined portals, shipwrecks, ocean ruins, monuments, temples, outposts, mansions, trial/dungeon rooms and treasure locations.
- [ ] Loot tables, structure-specific challenges, maps/clues and worthwhile reasons to explore.
- [ ] Weather, day/night cycle, lighting, stars, moon phases and environmental ambience; weather should affect gameplay only where it adds clarity and fun.
- [ ] Boats, minecarts, rails, powered rails, riding/mounts, saddles, leads and safe transport over long distances.
- [ ] Maps, compass, clock, recovery compass, banners, signs, item frames, paintings and useful storage organization.
- [ ] Pets and taming (such as wolves/cats), animal behavior, leash/follow/stay commands and protection/utility roles.

### Building, automation and redstone-like systems

- [ ] Functional doors, trapdoors, gates, fences, walls, stairs, slabs, glass panes, ladders, scaffolding and varied light sources.
- [ ] Water/lava flow and buckets, farms, crop hydration, fluid containment and predictable block updates.
- [ ] Redstone-like signal power with switches, buttons, pressure plates, levers, repeaters, comparators, observers and lamps.
- [ ] Functional pistons/sticky pistons, dispensers, droppers, hoppers, chests, furnaces and item transport; automation must work across saves.
- [ ] Simple logic/building circuits, clocks, traps and automated farms, with performance limits for large contraptions.
- [ ] Creative-mode flight, instant block access, inventory search, time/weather controls and safe world-building tools.

### User experience, accessibility and technical quality

- [ ] Rebindable controls, mouse sensitivity, FOV, audio sliders, render distance, graphics presets, UI scale and key prompts.
- [ ] Tutorial/onboarding that teaches mining, crafting, survival, portals and dimension progression without forcing a long unskippable sequence.
- [ ] Clear inventory sorting/search, recipe requirements, item tooltips, durability indicators, status-effect timers and contextual interaction prompts.
- [ ] Reliable pause/menu behavior, settings persistence, autosave indicators, backup/recovery and save-version migration.
- [ ] Chunk generation/streaming, world seeds, reproducible generation, sensible spawn safety and protection against void/terrain-generation traps.
- [ ] Stable performance with many chunks, entities, fluids and automation devices; graceful limits rather than runaway CPU/RAM use.
- [ ] Audio/visual feedback for mining, crafting, damage, hostile warnings, dimension transitions and boss phases.
- [ ] Accessibility options such as remappable controls, readable text, color-aware indicators, reduced motion and adjustable camera sensitivity.

## Additional 1.0 acceptance gates

The game is not dimension-complete merely because portals or landmarks exist. Nether and End acceptance requires their terrain, structures, creatures, resources, progression, boss/loot loops and return travel to work in Survival. Add automated regression coverage for portal travel, dimension persistence, representative biome/structure generation, dimension-specific mob rules, Netherite progression, stronghold-to-End access, dragon mechanics, End-city loot and Elytra flight. Where full automation is impractical, record the manual gameplay check separately.

Other required end-to-end tests should cover inventory transfers and stacking, tool durability, crafting unlocks, smelting, armor, hunger/death/respawn, villager trading, structure loot, redstone signals, fluid updates, mounts/vehicles, save/reload and Creative tools. Test fresh worlds and upgraded existing saves. A feature is not complete if it only appears in a menu, exists as an unreachable item, or has no functional gameplay loop.


## Expanded idea bank — additional systems

These ideas extend the core roadmap. Prioritize them after the underlying world, inventory, save, AI and interaction systems are stable. Keep each mechanic connected to real gameplay, recipes, world generation and persistence.

### Exploration, discovery and world storytelling

- [ ] **Landmarks and points of interest:** distant mountain peaks, giant trees, meteor craters, abandoned camps, ruined bridges, watchtowers and natural arches that help players navigate and reward exploration.
- [ ] **Procedural micro-structures:** small camps, hunter cabins, shrines, wells, roadside ruins, fishing huts and cave entrances that make travel feel less empty without overwhelming the world.
- [ ] **Environmental storytelling:** readable journals, maps, abandoned equipment, murals and clues that tell short stories about lost settlements and expeditions.
- [ ] **Treasure-hunting tools:** cartographer maps, buried-cache clues, metal detectors or compass-like relic locators, with fair hints instead of random guessing.
- [ ] **Discoverable world wonders:** rare biome formations, giant fossil skeletons, crystal caverns, petrified forests and unusual island chains.
- [ ] **Cave navigation:** placeable markers, chalk/torch trails, cave maps and clearer depth/coordinate displays to help players find their way home.
- [ ] **Exploration collections:** fossils, pottery patterns, banners, music discs or original collectible artifacts displayed in a museum room or journal.
- [ ] **Dynamic points of interest:** locations that can be revisited after events, repaired, reclaimed or used as player outposts.

### Deeper survival and simulation

- [ ] **Temperature and exposure:** hot/cold environments, insulation from armor/clothing, shelter and campfires; make it optional or forgiving enough not to become busywork.
- [ ] **Shelter and sleeping:** beds set spawn points, skip night with sensible rules, and sheltered areas protect from weather or hostile spawns.
- [ ] **Camping equipment:** tents, bedrolls, campfires, cooking pots, portable storage and temporary respawn markers with balanced limits.
- [ ] **Food quality:** meals with different saturation and short, readable buffs; avoid an excessive ingredient grind.
- [ ] **Food preservation:** drying racks, smokehouses, storage containers and spoilage only if it can be implemented clearly and optionally.
- [ ] **Injury and recovery:** status effects from hazards, bandages or healing items, and recovery through food/rest without adding frustrating random penalties.
- [ ] **Durable gear maintenance:** repair kits, material-based repairs and equipment upgrades with transparent costs.
- [ ] **Environmental hazards:** powder snow, freezing water, hot blocks, falling stalactites, cave gas pockets or unstable terrain, each with clear visual/audio warnings.
- [ ] **Wildlife ecology:** predators hunt prey, animals seek food/water, creatures flee threats, and populations recover rather than spawning endlessly.
- [ ] **Mob behavior cycles:** sleeping, shelter-seeking, group movement, territorial defense and day/night activity patterns.

### More mobs and creature behaviors

- [ ] **Biome-specific passive life:** deer, boars, squirrels, songbirds, penguins, seals, fireflies and other original wildlife suited to each biome.
- [ ] **More aquatic life:** whales or large peaceful sea creatures, crabs, lobsters, seahorses, eels and deep-sea glowing creatures, with safe and distinct behavior.
- [ ] **Utility creatures:** pack animals, rideable animals, pollinators and creatures that help locate resources without replacing exploration.
- [ ] **Rare variants:** naturally uncommon color/pattern variants with collection value but no unfair combat advantage.
- [ ] **Creature interactions:** feeding, breeding cooldowns, offspring growth, trust, taming and animal needs that are simple to understand.
- [ ] **Mob ecosystem rules:** prevent hostile mobs from appearing in lit/safe bases, avoid spawning inside solid blocks, and cap populations by chunk and performance budget.
- [ ] **Distinct AI roles:** ambushers, guards, ranged attackers, burrowers, swimmers, flyers and group defenders with readable telegraphs.

### Building, decoration and player-made bases

- [ ] **Roofing and trim blocks:** roof tiles, corner pieces, beams, pillars, trims and multiple wood/stone variants for richer builds.
- [ ] **Furniture with utility:** chairs/rest points, tables, cabinets, wardrobes, kitchen blocks, lamps and functional storage furniture.
- [ ] **Player-owned claims:** optional protection for a base, trusted access settings and safeguards against accidental terrain damage.
- [ ] **Blueprints and build templates:** save a structure as a blueprint and place a transparent guide for rebuilding it; keep copying/importing safe and local.
- [ ] **Paint and customization:** dyeable blocks, banners, armor trims, signs, bed colors and configurable decorative patterns.
- [ ] **Landscaping:** paths, garden beds, planters, hedges, water features, retaining walls and terrain shaping tools.
- [ ] **Functional home stations:** storage labels, crafting access, cooking stations, repair stations, map walls and organized work areas.
- [ ] **Building helpers:** grid snapping, rotate/mirror placement, undo for recent Creative edits and optional placement previews.
- [ ] **Lighting controls:** lantern chains, colored lights, switches and adjustable light levels where performance permits.

### Automation, farming and engineering

- [ ] **Logic components:** signal strength, pulse timing, delays, toggle memory, sensors, wireless-like links only if balanced, and debugging indicators.
- [ ] **Mechanical devices:** elevators, drawbridges, trapdoors, cranes, rotating display mechanisms and simple moving platforms.
- [ ] **Farm machinery:** seed planters, harvesters, irrigation channels and collection systems assembled from craftable components.
- [ ] **Resource processing chains:** ore washing/crushing, alloying or other optional machines with clear recipes and balanced outputs.
- [ ] **Power and fuel choices:** redstone-like power, wind/water wheels or other original power sources; make automation understandable and avoid opaque energy spreadsheets.
- [ ] **Storage networks:** filters, item routing, overflow protection, labels and visual indicators for full/blocked containers.
- [ ] **Contraption safety:** prevent infinite item/fluid loops, runaway entity spawning and circuits that freeze the game; expose performance limits.
- [ ] **Farm challenge progression:** unlock more advanced machines through exploration and crafting rather than granting everything immediately.

### Adventure, quests and replayability

- [ ] **Optional quest board:** villager requests, delivery tasks, rescue missions, hunting contracts and exploration goals with rewards.
- [ ] **Challenge structures:** parkour towers, combat arenas, puzzle vaults, timed chambers and treasure dungeons with multiple difficulty levels.
- [ ] **Puzzle mechanics:** keys, color/shape matching, pressure-plate sequences, movable blocks, light reflection or signal-routing rooms.
- [ ] **Boss preparation clues:** journals and structure hints teach boss weaknesses and mechanics without requiring external guides.
- [ ] **Repeatable expeditions:** rare structure resets or rotating challenge rooms, while keeping unique world loot and progression fair.
- [ ] **Achievement rewards:** cosmetic titles, banners, skins/patterns, trophies and journal entries rather than pay-to-win advantages.
- [ ] **Custom challenge worlds:** hardcore-style rules, peaceful exploration, limited-resource runs, sky-island starts and other optional presets.
- [ ] **Endgame projects:** build a portal hub, restore a ruined settlement, complete a museum, map every biome or construct a large automated base.

### Audio, visuals and immersion

- [ ] **Biome soundscapes:** distinct forest, desert, cave, ocean, Nether and End ambience with distance-aware audio.
- [ ] **Reactive music:** original ambient themes that change gently with exploration, danger, caves and boss phases.
- [ ] **Weather visuals:** clouds, rain splash, snow particles, fog and lightning with adjustable effects for low-end devices.
- [ ] **Block feedback:** different mining sounds, particles, footstep sounds and hit feedback for material types.
- [ ] **Readable effects:** clear damage direction, poison/fire/freeze warnings, boss attack telegraphs and underwater breath indicators.
- [ ] **Optional visual settings:** reduced particles, reduced camera shake, simple water, lower shadows, capped entity animations and render-distance presets.
- [ ] **Photo/replay tools:** screenshot mode, camera hide toggle and a simple in-game camera for sharing builds without adding online services.

### Post-launch expansion map (after 4.0 / 1.0)

| Version | Expansion theme | Possible content |
|---|---|---|
| **4.1** | Skylands and aerial exploration | Floating islands, cloud ruins, gliders, wind currents, sky creatures and rare aerial resources. |
| **4.2** | Deep ocean and abyss | Vast trenches, pressure-themed exploration, underwater ruins, new aquatic creatures, rare materials and an optional ocean boss. |
| **4.3** | Frontier and settlement building | Expandable villages, player outposts, NPC roles, trade routes, settlement defense and town decoration. |
| **4.4** | Engineering and automation | Expanded machines, logic components, advanced transport, elevators, item networks and large-scale farms. |
| **4.5** | Adventure and challenge update | New challenge dungeons, puzzle vaults, optional bosses, quest chains, rare relic collections and replayable expeditions. |
| **4.6** | Weather, seasons and ecology | Optional seasonal world changes, richer weather, migrating wildlife, ecosystem balance, crop calendars and environmental events. |
| **4.7** | Magic, relics and mysteries | Original spell-like tools, ancient artifacts, rune puzzles, rare magical structures and carefully balanced exploration abilities. |
| **4.8** | Ocean, coast and naval life | Boats and ship upgrades, coastal settlements, sea caves, underwater ruins, marine life, ocean expeditions and treasure routes. |
| **4.9** | Creative, builders and community tools | Advanced world editing, blueprints, build challenges, photo mode, custom presets and shareable seed/challenge codes. |
| **5.0** | World expansion and long-term polish | New original regions, optional adventure arcs, deeper settlement systems, performance improvements and accumulated player-requested features. |
| **5.x** | Ongoing world updates | More biomes, creatures, structures, building sets, accessibility improvements, performance work and community-requested features. |

## Feature design rules

- A new item must have a reason to exist: a recipe, use, upgrade, trade, collection role or meaningful world interaction.
- A new mob must have a spawn habitat, AI behavior, drops, combat/avoidance rules and performance limits.
- A new structure must generate naturally, be enterable, contain meaningful gameplay/loot and work across saved worlds.
- A new dimension must have complete travel, terrain, resources, creatures, structures, progression and a way home.
- A new automation block must work with other blocks, persist through save/load and have safeguards against infinite loops.
- Optional realism systems (seasons, temperature, spoilage) must be configurable and must not turn ordinary play into tedious chores.
- Keep the game single-player focused; no split-screen multiplayer.
- Prefer original Blockbound art, code, names and sound rather than copying proprietary Minecraft assets.


## New brainstorming batch — world systems and long-term depth

This backlog is intentionally broad. It is a source of future features, not a promise that every idea belongs in the core 1.0 release. Prefer features that create interesting decisions and emergent play without making the game grindy.

### 1. Geology, mining and underground life

- [ ] **Distinct underground regions:** crystal caverns, fungal caves, lava tubes, flooded caverns, root caves, wind-carved tunnels and enormous open chambers.
- [ ] **Geode networks:** discoverable geodes with layered shells, crystal clusters, collectible shards and decorative/crafting uses.
- [ ] **Ore identity:** ore veins with recognizable shapes and depth ranges, occasional large deposits, and biome-specific minerals.
- [ ] **Mining hazards:** unstable gravel/rock, lava pockets, gas vents and falling formations with readable warning cues.
- [ ] **Underground water systems:** springs, underground rivers, aquifers, waterfalls and connected cave pools.
- [ ] **Cave ecosystems:** glow bugs, cave fish, bats, blind creatures, fungal growth and creatures that react to light.
- [ ] **Rare mining finds:** fossils, meteor fragments, ancient tools, buried machinery and unusual mineral formations.
- [ ] **Mining equipment:** lantern helmets, climbing gear, ropes, portable supports and improved survey tools.
- [ ] **Ore processing choices:** smelting, crushing or washing where appropriate, with recipes that add decisions rather than mandatory busywork.
- [ ] **Cave mapping:** a craftable survey map that gradually reveals explored underground areas.

### 2. Oceans, rivers and coastal play

- [ ] **Waterfalls and rapids:** rivers that widen, bend and flow toward lakes/oceans; safe and dangerous currents in selected locations.
- [ ] **Freshwater habitats:** lakes, ponds, marshes and rivers with different fish, frogs, plants and shoreline materials.
- [ ] **Tides and storms:** optional coastal water-level variation and storm waves, designed not to destroy player builds.
- [ ] **Boating gameplay:** paddling, sail upgrades, storage boats, docks, buoys and navigation by map/compass.
- [ ] **Coastal settlements:** fishing villages, lighthouses, harbors, piers, shipyards and trade routes.
- [ ] **Underwater equipment:** diving helmet or potion alternatives, lights, air pockets, sonar-like locator and underwater building pieces.
- [ ] **Marine food chains:** small fish, larger predators, scavengers and peaceful giants with sensible population limits.
- [ ] **Ocean expeditions:** multi-room wrecks, sunken vaults, underwater caves and rare salvage.
- [ ] **Aquarium and habitat building:** tanks or contained habitats for displaying selected fish without allowing creatures to escape or multiply endlessly.
- [ ] **Water quality and biome identity:** coral-friendly warm seas, cold kelp forests, murky swamps and deep dark water zones.

### 3. Magic, artifacts and ancient technology

- [ ] **Rune system:** discover runes in structures and combine them at a special station for utility effects such as light, detection, protection or mobility.
- [ ] **Relic equipment:** rare tools with one distinctive ability and a clear drawback or cooldown.
- [ ] **Ancient mechanisms:** puzzle doors, rotating pillars, pressure sequences, hidden switches and power-routing rooms.
- [ ] **Magic progression:** unlock abilities through exploration and crafting rather than random payoffs; keep ordinary tools useful.
- [ ] **Artifact collection:** catalog discoveries in a journal, display them in cases and earn cosmetic milestones.
- [ ] **Portal lore:** optional clues explaining the world's dimensions and why their structures exist.
- [ ] **Ancient machines:** dormant devices restored with rare components to reveal maps, open shortcuts or activate challenge rooms.
- [ ] **Balanced limits:** no spell or relic should make mining, combat, travel or survival equipment obsolete.

### 4. Settlements, NPCs and player communities (single-player simulation)

- [ ] **Village reputation:** actions can improve or harm trust; reputation affects prices, access and available requests.
- [ ] **Village growth:** protect and supply a settlement to unlock new homes, job sites, decorations and trade options.
- [ ] **NPC daily routines:** villagers move between home, work, gathering places and shelter, with sensible schedules.
- [ ] **Specialist NPCs:** cartographers, builders, farmers, guards, cooks, healers and explorers with distinct services.
- [ ] **Settlement requests:** deliver materials, repair structures, clear threats, escort a trader or locate a lost supply cache.
- [ ] **Outpost management:** assign a small number of helpers to simple jobs such as tending crops or collecting nearby resources, with clear limits.
- [ ] **Trade caravans:** occasional traveling groups with guards, pack animals and region-specific goods.
- [ ] **Village festivals:** optional seasonal events, decorations, food stalls and small minigames.
- [ ] **Rescue and rebuilding:** find abandoned settlements and restore them with materials and completed tasks.
- [ ] **NPC safety:** villagers seek shelter during raids/storms and avoid walking into hazards or hostile mobs.

### 5. Player progression and customization

- [ ] **Skill journal rather than mandatory skill grind:** track activities such as mining, farming, fishing, building and exploration; rewards are mostly knowledge, cosmetics or small convenience unlocks.
- [ ] **Cosmetic customization:** clothing, capes, armor trims, banners, emotes and color palettes using earned in-world materials.
- [ ] **Loadout presets:** save equipment/hotbar arrangements for building, mining, exploration and combat.
- [ ] **Home respawn choices:** beds and later crafted waystones/recall markers with balanced costs and clear travel restrictions.
- [ ] **Personal journal:** notes, discovered recipes, maps, creature records, boss hints and a checklist of unfinished discoveries.
- [ ] **Collection museum:** display fossils, relics, rare mob drops, pottery, banners and trophies.
- [ ] **Milestone rewards:** unlock cosmetic titles, decorative trophies and new challenges without making early gear obsolete.
- [ ] **Difficulty customization:** independently tune hostile mob strength, hunger, resource abundance and environmental hazards.
- [ ] **Optional permadeath mode:** clearly separate rules and saves so it cannot accidentally overwrite a normal Survival world.
- [ ] **World goals:** player-selected objectives such as build a village, map every biome, defeat bosses or create an automated base.

### 6. Travel and navigation

- [ ] **Wayfinding:** coordinates, compass bearings, map markers, named locations and a journal of visited structures.
- [ ] **Path networks:** craftable paths, signposts, trail markers, bridges and road decorations.
- [ ] **Gliding and climbing:** ropes, ladders, climbing anchors, gliders and safe fall-recovery equipment.
- [ ] **Transport stations:** minecart stops, boat docks, mount pens, loading platforms and route indicators.
- [ ] **Pack animals:** balanced carrying capacity, follow behavior, safe storage and recovery if an animal wanders away.
- [ ] **Exploration tools:** spyglass, survey flag, depth gauge, weather vane and structure-finding clues.
- [ ] **Portal hub building:** player-designed linked gateways with labels and safe arrival zones.
- [ ] **Journey records:** distance traveled, regions discovered, structures found and expedition notes.

### 7. Farming, cooking and crafting depth

- [ ] **More crops:** berries, root vegetables, grains, orchard trees, mushrooms and biome-specific plants.
- [ ] **Orchards and gardens:** fruit trees, pruning/harvest cycles, decorative hedges and flower breeding.
- [ ] **Cooking recipes:** stews, breads, pies, grilled fish, preserved foods and meals with simple, understandable benefits.
- [ ] **Kitchen stations:** cooking pot, oven, cutting board and storage pantry as optional craftable workstations.
- [ ] **Animal products:** milk, wool, eggs, honey, feathers and hides with ethical, renewable collection loops.
- [ ] **Seed discovery:** find rare crop varieties in villages, structures and distant biomes.
- [ ] **Crafting quality of life:** recipe pinning, ingredient substitution where safe, batch crafting and clear missing-material indicators.
- [ ] **Workshop organization:** labeled bins, tool racks, crafting station links and storage search.
- [ ] **Repair and recycling:** recover some materials from worn tools or dismantled blocks without infinite duplication exploits.

### 8. Creative mode and world authoring

- [ ] **World-edit selection tools:** select cuboids, replace/fill blocks, copy/paste structures and undo/redo with strict size limits.
- [ ] **Prefab library:** save player-made houses, farms, bridges and redstone-like circuits as reusable local templates.
- [ ] **Terrain sculpting:** raise/lower terrain, paint biome surfaces and place water with preview and undo.
- [ ] **Mob/structure testing tools:** spawn test creatures, inspect entity state and regenerate a test region without affecting Survival.
- [ ] **Time and environment controls:** freeze time, set weather, adjust daylight and toggle selected world effects.
- [ ] **Custom challenge editor:** choose seed, starting inventory, goals, difficulty and allowed dimensions.
- [ ] **Build gallery in-world:** display favorite builds and blueprints locally; no online sharing service is required.
- [ ] **Accessibility for creators:** grid snapping, rotate/mirror, placement preview, color selection and clear tooltips.

### 9. Reliability, modding and long-term support

- [ ] **World integrity checks:** detect malformed saves, missing chunks and invalid block/entity data; offer backup restore rather than silently deleting progress.
- [ ] **Crash recovery:** autosave checkpoints, last-known-good save and a clear recovery prompt.
- [ ] **World version migration:** preserve old worlds when block IDs, recipes, mobs or terrain formats change.
- [ ] **Seed reproducibility:** document generation version so a seed behaves predictably within that version.
- [ ] **Performance telemetry for tests:** record chunk generation time, entity counts, frame timing and memory estimates in test runs without collecting personal data.
- [ ] **Developer test worlds:** deterministic small worlds for testing water, mobs, portals, structures, boss encounters and automation.
- [ ] **Optional mod/plugin architecture:** only after core APIs and save compatibility are stable; isolate extensions and provide enable/disable controls.
- [ ] **Content packs:** allow original block, recipe, structure and creature definitions through validated data files.
- [ ] **Accessibility QA:** test keyboard-only navigation, scalable UI, readable contrast, captions and reduced-motion settings.
- [ ] **Release compatibility matrix:** test supported browsers, desktop sizes, graphics fallbacks and lower-end hardware.

### 10. New optional post-launch milestones

| Version | Theme | Candidate features |
|---|---|---|
| **4.6** | Weather, seasons and ecology | Seasonal ambience, wildlife migration, crop calendars, storms and ecosystem simulation. |
| **4.7** | Magic and ancient mysteries | Runes, relics, ancient mechanisms, artifact collections and optional lore quests. |
| **4.8** | Ocean and coastal life | Harbors, lighthouses, sea expeditions, underwater equipment, coastal settlements and marine ecosystems. |
| **4.9** | Creative world authoring | Terrain sculpting, prefab library, world-edit tools, challenge editor and local build gallery. |
| **5.0** | World expansion | More original regions, settlement growth, deeper simulation, adventure arcs and a major stability/performance pass. |
| **5.1+** | Long-term content | Validated content packs, optional mod support, new structures, creatures, building themes and player-requested expansions. |

