// Mohandis Jobs service worker. Jobs pages are NEVER cached: network only, offline page as fallback.
const V="mj-1796952964";const STATIC=["/offline","/icon-192.png","/icon-512.png","/favicon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(STATIC)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==="navigate"){e.respondWith(fetch(r,{cache:"no-store"}).catch(()=>caches.match("/offline")));return}
 if(STATIC.includes(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r)))}});
// Notification-ready: shows a notification when a push arrives (no sending is set up yet).
self.addEventListener("push",e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){}const t=d.title||"مهندس جوبز";e.waitUntil(self.registration.showNotification(t,{body:d.body||"",icon:"/icon-192.png",badge:"/icon-192.png",data:{url:d.url||"/"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||"/";e.waitUntil(clients.openWindow(u))});
