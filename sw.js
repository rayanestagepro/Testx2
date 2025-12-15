
const CACHE_NAME = 'rivus-offline-v1765545536478';
const urlsToCache = ["index.html","manifest.json","images/top.jpg","images/bottom.jpg","images/cover_0.jpg","images/cover_1.jpg","images/project_0_1.jpg","images/project_0_3.jpg","images/project_0_4.jpg","images/project_0_5.jpg","images/project_0_6.jpg","images/project_0_7.jpg","images/project_0_8.jpg","images/project_0_9.jpg","images/project_0_10.jpg","images/project_0_11.jpg","images/project_0_12.jpg","images/project_0_13.jpg","images/project_0_14.jpg","images/project_0_15.jpg","images/project_0_16.jpg","images/project_0_17.jpg","images/project_0_18.jpg","images/project_0_19.jpg","images/project_0_20.jpg","images/project_0_21.jpg","images/project_0_22.jpg","images/project_0_23.jpg","images/project_0_24.jpg","images/project_0_25.jpg","images/project_0_26.jpg","images/project_0_27.jpg","images/project_0_28.jpg","images/project_0_29.jpg","images/project_0_30.jpg","images/project_0_31.jpg","images/project_0_32.jpg","images/project_0_33.jpg","images/project_0_34.jpg","images/project_0_35.jpg","images/project_0_36.jpg","images/project_0_37.jpg","images/project_0_38.jpg","images/project_0_39.jpg","images/project_0_40.jpg","images/project_0_41.jpg","images/project_0_42.jpg","images/project_0_43.jpg","images/project_0_44.jpg","images/project_0_45.jpg","images/project_0_46.jpg","images/project_0_47.jpg","images/project_0_48.jpg","images/project_0_49.jpg","images/project_0_50.jpg","images/project_0_51.jpg","images/project_0_52.jpg","images/project_0_53.jpg","images/project_0_54.jpg","images/project_0_55.jpg","images/project_0_56.jpg","images/project_0_57.jpg","images/project_0_58.jpg","images/project_0_59.jpg","images/project_0_60.jpg","images/project_0_61.jpg","images/project_0_62.jpg","images/project_0_63.jpg","images/project_0_64.jpg","images/project_0_65.jpg","images/project_0_66.jpg","images/project_0_67.jpg","images/project_0_68.jpg","images/project_0_69.jpg","images/project_0_70.jpg","images/project_0_71.jpg","images/project_0_72.jpg","images/project_0_73.jpg","images/project_0_74.jpg","images/project_0_75.jpg","images/project_0_76.jpg","images/project_0_77.jpg","images/project_0_78.jpg","images/project_0_79.jpg","images/project_0_80.jpg","images/project_0_81.jpg","images/project_0_82.jpg","images/project_0_83.jpg","images/project_0_84.jpg","images/project_0_85.jpg","images/project_0_86.jpg","images/project_0_87.jpg","images/project_0_88.jpg","images/project_0_89.jpg","images/project_0_90.jpg","images/project_0_91.jpg","images/project_0_92.jpg","images/project_0_93.jpg","images/project_0_94.jpg","images/project_0_95.jpg","images/project_0_96.jpg","images/project_0_97.jpg","images/project_0_98.jpg","images/project_0_99.jpg","images/project_0_100.jpg","images/project_0_101.jpg","images/project_0_102.jpg","images/project_0_103.jpg","images/project_0_104.jpg","images/project_0_105.jpg","images/project_0_106.jpg","images/project_0_107.jpg","images/project_0_108.jpg","images/project_0_109.jpg","images/project_0_110.jpg","images/project_0_111.jpg","images/project_0_112.jpg","images/project_0_113.jpg","images/project_0_114.jpg","images/project_0_115.jpg","images/project_0_116.jpg","images/app-icon.jpg"];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => Promise.all(
            cacheNames.map(cacheName => {
                if (cacheName !== CACHE_NAME) return caches.delete(cacheName);
            })
        ))
    );
});
