// Entry point — loads data and wires up the app.
// Depends on: state.js, engine.js, solver.js, ui.js

async function loadJson(path) {
  // The pack list can change while its URL stays the same. Revalidate on each load.
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
  return response.json();
}

async function loadItemCatalogue() {
  const [base, folders] = await Promise.all([loadJson('items.json'), loadJson('items/index.json')]);
  if (!Array.isArray(base.items)) throw new Error('items.json: expected { items: [...] }');
  if (!Array.isArray(folders)) throw new Error('items/index.json: expected an array of folder names');

  const byId = new Map(base.items.map(item => [item.id, item]));
  const packs = await Promise.all(folders.map(async folder => {
    const directory = `items/${encodeURIComponent(folder)}/`;
    const path = directory + 'items.json';
    const pack = await loadJson(path);
    if (!Array.isArray(pack.items)) throw new Error(`${path}: expected { items: [...] }`);
    return pack.items.map(item => ({
      ...item,
      spritePath: directory + item.sprite,
      card: item.card && directory + item.card,
    }));
  }));

  for (const pack of packs) {
    for (const item of pack) {
      const existing = byId.get(item.id);
      if (existing) {
        // Keep the original solver rules and saved-build ID for overlapping items.
        existing.tags = [...new Set([...(existing.tags || []), ...(item.tags || [])])];
        if (item.sprite.startsWith('journal/')) existing.spritePath ??= item.spritePath;
        existing.card ??= item.card;
      } else {
        byId.set(item.id, item);
      }
    }
  }
  return { ...base, groups: folders, items: [...byId.values()] };
}

async function bootstrap() {
  const overlay = document.getElementById('loading-overlay');
  const msg     = document.getElementById('loading-msg');
  try {
    TABLETS_DATA = await loadJson('tablets.json');
    if (!TABLETS_DATA.items || !Array.isArray(TABLETS_DATA.items)) {
      throw new Error('tablets.json: expected { items: [...] }');
    }
    TABLETS_DATA.items.forEach(t => TABLET_MAP[t.id] = t);

    ITEMS_DATA = await loadItemCatalogue();
    overlay.style.display = 'none';
    restoreBuild();
    init();
    autosaveReady = true;
  } catch (err) {
    msg.className = 'err';
    msg.textContent = `Could not load game data. ${err.message}. Check the site files and reload.`;
  }
}

function init() {
  renderPicker();
  renderCollection();
  renderGrid();
  updateActiveBar();
  updateMarkUI();
  updateEngineUI();
  for (const id of ['target-val', 'highval-val'])
    document.getElementById(id).addEventListener('input', invalidateSolverResults);
}

bootstrap();
