/* 통영 드림펜션 홈 화면 바로가기(웹앱) 설치용 서비스워커.
   캐시는 하지 않는다 — 사이트를 고칠 때마다 바로 최신 화면이 보이도록 네트워크로 그대로 넘긴다.
   설치 요건(오프라인 처리 가능한 fetch 핸들러)만 채우는 역할이다. */
self.addEventListener('install', function (e) {
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).catch(function () {
      return caches.match(e.request);
    })
  );
});
