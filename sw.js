// 简单缓存壳：缓存应用外壳，GitHub API 与封面图走网络（数据新鲜优先）
const CACHE = "github-card-feed-v14"; // v1.5.0 大更新，升版清旧壳
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./assets/wallpaper.js", "./assets/seed.js", "./assets/xiyao.js", "./assets/font.css"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // API 与跨域图片不缓存，避免旧数据与限流误判
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
