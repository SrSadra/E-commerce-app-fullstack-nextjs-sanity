// something is prechached here
// only one serviceWorker can be active at a time


const AppShellCache = "app-shell-cache-v1";
self.addEventListener("install", (event) => { // we created a cache and put all of wanted files inside it
    console.log("service worker installed succesfully");

    (event).waitUntil(caches.open(AppShellCache).then((cache) => { // the varsion is added cuz if we update data we want to ovverride old cache data
        return cache.addAll([ // every route we want to precache them. this cacheAll function will fetch and cache all route inside array
            // if one of them is failed, all the progress is failed too
            "/",
            // "/contact",
            // "/about",
            "./manifest.json",
            "./offline.html",
            "./insta.png",
            "./shop-logo.jpg"
            // "icon-blb.jpg"
        ])
    }).then(() => {
        return self.skipWaiting();
    }).catch((err) => {
        console.log(err);
    })
    )
});

self.addEventListener("activate", (event) => { // in this stage older caches will be deleted
    console.log("service worker activating...");

    (event).waitUntil(
        caches.keys().then((cacheName) => {// cache.keys gives us all cache names
            return Promise.all(cacheName.filter((cacheName) => cacheName !== AppShellCache).map((cache) => caches.delete(cache))) // deleting cache with that specific name
        }).then(() => {
            console.log("service worker activated successfully");
            return (self).clients.claim(); // service worker gets control of all pages even old opened tabs
        })
    )
});

self.addEventListener("fetch", (event) => { // when service worker is activated we can now intercept network req and send our costumized res
    // it will fetche updated files that we wanted to cache
    console.log("service worker fetching...");

    const { request } = event;

  // Only handle GET requests
  if (request.method !== "GET") return;

  event.respondWith(
      (async () => {
          
      // Handle navigation requests (like visiting "/" or links), for / also is considered as navigate
      if (request.mode === "navigate") {
          try {
            
          const networkRes = await fetch(request);
          const cache = await caches.open(AppShellCache);
          cache.put(request, networkRes.clone());
          return networkRes;
        } catch (err) {
          console.warn("Network failed, serving offline page:", err);
          const offlinePage = await caches.match("/offline.html");
          return offlinePage || new Response("Offline page not found", { status: 404 });
        }
      }

      // 🧩 For assets (CSS, JS, images)
      const cached = await caches.match(request);
      if (cached) return cached;

      try {
        const networkRes = await fetch(request);
        if (networkRes && networkRes.status === 200) {
          const cache = await caches.open(AppShellCache);
          cache.put(request, networkRes.clone());
        }
        return networkRes;
      } catch (err) {
        // If offline and not found, optional fallback for images etc.
        if (request.destination === "image") {
          return caches.match("/shop-logo.jpg");
        }
        return new Response("Offline", { status: 503 });
      }
    })()
  );
});



async function handleNavigateReq(request) {
    alert("here")
    try {
    
        // If it's not the home page, serve cached response if available
    const cachedRes = await caches.match(request);
    if (cachedRes) return cachedRes;
    // Try fetching from network first (network-first strategy)
    const networkRes = await fetch(request);
    if (networkRes.ok) {
      const cache = await caches.open(AppShellCache);
      cache.put(request, networkRes.clone());
      return networkRes;
        }
        // Offline fallback specifically for home route
    const url = new URL(request.url);
    if (url.pathname === "/") {
    
      const offlinePage = await caches.match("/offline.html");
      if (offlinePage) return offlinePage;
    }
    throw new Error("Network response not ok");
  } catch (err) {
    console.warn("Network failed, using offline fallback for:", request.url);





    // As a last resort, fallback to offline.html
    return caches.match("/offline.html");
  }
}



