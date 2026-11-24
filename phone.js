// Phone build only: stands in for the Electron bridge (preload.cjs). Covers come from the PC's cover cache, baked into covers.js.
window.api = {
  lookup: async (pool, query) => { const hit = (window.COVERS || {})[pool + "|" + query]; return hit && hit.img ? hit : null; },
  preview: async () => null, // Deezer sends no CORS headers, so song previews stay a PC feature
};
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch {}
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
document.getElementById("saveMem").textContent = "Download report";
document.getElementById("mute").hidden = true;
