/* Fabled Foes: the offline copy is switched off (29/11/2026). This is a self-removing service worker.
   A phone that still has the old offline worker (28/11/2026) checks this file for an update when it opens the game; it then installs this one, which
   deletes every ff-offline-* cache, unregisters itself and reloads any open game window, so the next load comes straight from the network.
   It has no fetch handler, so it never answers a request. It never touches localStorage (names, PINs, saved games, settings).
   Keep this file on the site for a few months so every old phone gets the clean-up; the game itself never registers it. */
self.addEventListener('install',()=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  try{const ks=await caches.keys();await Promise.all(ks.filter(k=>/^ff-offline-/.test(k)).map(k=>caches.delete(k)));}catch(_){}
  try{await self.registration.unregister();}catch(_){}
  try{const cs=await self.clients.matchAll({type:'window'});for(const c of cs){try{c.navigate(c.url);}catch(_){}}}catch(_){}
})());});
