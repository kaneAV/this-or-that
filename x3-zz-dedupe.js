// Loaded last: drops repeated item names inside each picture/text deck (first one wins), so no deck shows a twin pair.
for (const p in POOLS) { const seen = new Set(); POOLS[p].items = POOLS[p].items.filter((i) => !seen.has(i[0]) && seen.add(i[0])); }
