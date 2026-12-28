# Blockbound release map

**Current baseline:** 2.7 (fishing and aquatic loot)
**Current development release:** 2.8 (aquatic ecosystem repair, browser testing)
**Planned full-game target:** 3.8 / 1.0 Complete
**Estimated remaining releases:** 11 (2.8 through 3.8)

This roadmap defines a practical, feature-complete voxel survival game. "100% complete" means every promised Blockbound system is implemented, tested, balanced, and stable; it does not mean a literal recreation of every Minecraft feature.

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
