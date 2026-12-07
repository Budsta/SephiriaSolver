// One current build per solver path. Keep transient selection and search results in memory.
const BUILD_KEY = 'sephiria-solver:build:v1:' + location.pathname.replace(/\/(?:index\.html)?$/, '');
let autosaveReady = false;
let saveQueued = false;

function queueBuildSave() {
  if (!autosaveReady || saveQueued) return;
  saveQueued = true;
  queueMicrotask(() => {
    saveQueued = false;
    try {
      const build = {
        starterGrid, expandedSlots, gridPlacements, collection, x2Slots, slotTargets,
        mergedTablets, solverItems, rules, restMode, restTarget, solverEngine, solveMode,
        searchBudgetMs, target: document.getElementById('target-val').value,
        highValue: document.getElementById('highval-val').value,
      };
      localStorage.setItem(BUILD_KEY, JSON.stringify(build));
    } catch (error) {
      console.warn('Could not save the current build.', error);
    }
  });
}

function restoreBuild() {
  let b;
  try {
    b = JSON.parse(localStorage.getItem(BUILD_KEY));
  } catch (error) {
    console.warn('Could not read the saved build.', error);
    return;
  }
  const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);
  if (!isRecord(b) || ![b.gridPlacements, b.collection, b.x2Slots, b.slotTargets].every(isRecord)
      || ![b.rules, b.solverItems, b.mergedTablets].every(Array.isArray)) return;

  starterGrid = b.starterGrid === true;
  setBaseRows(starterGrid ? 4 : 5);
  expandedSlots = Number.isInteger(b.expandedSlots) ? Math.max(0, Math.min(b.expandedSlots, MAX_EXPAND)) : 0;
  document.getElementById('btn-starter-grid').classList.toggle('active', starterGrid);

  mergedTablets = b.mergedTablets.filter(t => t && typeof t.id === 'string' && t.id.startsWith('merged_')
    && TABLET_MAP[t.spriteA] && TABLET_MAP[t.spriteB]);
  for (const tablet of mergedTablets) TABLET_MAP[tablet.id] = tablet;
  solverItems = b.solverItems.filter(e => e && Number.isInteger(e.uid) && itemDefOf(e.itemId));
  itemNextUid = Math.max(0, ...solverItems.map(e => e.uid)) + 1;
  registerSolverItems(solverItems);
  installItemPlan(solverItems);

  collection = Object.fromEntries(Object.entries(b.collection).filter(([id, count]) =>
    Object.hasOwn(TABLET_MAP, id) && Number.isInteger(count) && count > 0));
  gridPlacements = Object.fromEntries(Object.entries(b.gridPlacements).filter(([key, p]) =>
    /^\d+,\d+$/.test(key) && isActiveCell(...key.split(',').map(Number))
    && p && Object.hasOwn(TABLET_MAP, p.tabletId) && [0, 1, 2, 3].includes(p.rotation)));
  x2Slots = b.x2Slots;
  slotTargets = b.slotTargets;
  pruneMarks();

  rules = b.rules;
  restMode = b.restMode;
  restTarget = b.restTarget;
  if (['legacy', 'ruleset'].includes(b.solverEngine)) setEngine(b.solverEngine);
  if (['maximize', 'coverage', 'target'].includes(b.solveMode)) setMode(b.solveMode);
  if (document.getElementById('btn-budget-' + b.searchBudgetMs)) setBudget(b.searchBudgetMs);
  document.getElementById('target-val').value = b.target;
  document.getElementById('highval-val').value = b.highValue;
}
