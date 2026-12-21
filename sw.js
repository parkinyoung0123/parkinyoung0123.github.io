/* 박인영 업무 포털 Service Worker (PWA 설치 조건 충족용)
   - install / activate / fetch 이벤트를 정상 처리한다.
   - 모든 요청은 캐시하지 않고 그대로 네트워크로 통과시킨다.
     (Apps Script API 등 실시간 데이터 응답을 절대 캐시하지 않음) */
self.addEventListener('install', function (event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  // respondWith를 호출하지 않으므로 브라우저 기본 네트워크 처리(항상 최신 응답)를 그대로 사용한다.
  return;
});
