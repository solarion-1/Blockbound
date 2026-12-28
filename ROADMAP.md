# Blockbound release map

**Current baseline:** 2.7 (fishing and aquatic loot)
**Current development release:** 2.8 (aquatic ecosystem repair, browser testing)
**Planned full-game target:** 3.8 / 1.0 Complete
**Estimated remaining releases:** 11 (2.8 through 3.8)

This roadmap defines a practical, feature-complete voxel survival game. "100% complete" means every promised Blockbound system is implemented, tested, balanced, and stable; it does not mean a literal recreation of every Minecraft feature.

## Release sequence

| Version | Focus | Completion criteria |
|---|---|---|
| **2.8** | Aquatic ecosystems and test foundation | Water-column-validated aquatic spawns; fish, salmon, tropical fish, pufferfish, squid, dolphins, turtles and jellyfish; browser startup, Survival, Creative and aquatic regression tests. |
| **2.9** | Water, rivers and environment | Reliable water surfaces and swimming; river/lake generation; underwater visibility; aquatic plants and coral; no land-spawn or water-clipping regressions. |
| **3.0** | Survival and inventory polish | Reliable item pickup, stacking, dropping, equipment, armor effects, hunger, health, death/respawn and save/continue. |
| **3.1** | Crafting and progression | Complete recipe-book tiers and trials; consistent 2x2/3x3 progression; tools, stations, smelting and recipe unlock tests. |
| **3.2** | Farming, food and animals | Crop growth, breeding, animal drops, cooking, fishing balance and renewable food loops. |
| **3.3** | Combat and hostile mobs | Mob pathfinding, line-of-sight, height limits, damage, knockback, drops, spawning rules and boss encounters. |
| **3.4** | Structures and villages | Functional villages, villagers, trading, chests/loot, caves, mines, temples, ruins and structure generation checks. |
| **3.5** | Dimensions and endgame | Nether and End progression, portals, dimension-specific resources, bosses and a clear endgame objective. |
| **3.6** | Building and world systems | More block families, doors, fences, stairs, slabs, lighting, redstone-style mechanisms and dependable block interaction. |
| **3.7** | World generation and performance | Larger varied biomes, chunk streaming, safe world persistence, memory/CPU improvements and low-end PC testing. |
| **3.8 / 1.0** | Full-game completion and release hardening | Accessibility and settings, tutorial/onboarding, save migration, balance pass, full regression suite, bug fixing and release checklist. |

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
