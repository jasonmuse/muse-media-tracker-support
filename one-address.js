// One address for every page: https://musemedia.app, the address each page's canonical link names.
// The same pages are also served from GitHub Pages (kept for the App Store's links), the musemedia-site
// Worker's own workers.dev address and plain http, and Google counted a copy as the real page (Search
// Console, Nov 29: "Duplicate, Google chose different canonical than user"). So a visit to any copy
// moves on to the page on musemedia.app, the way a permanent redirect would, keeping the link's ?topic=…
// and #section. On musemedia.app itself, and in a local preview, it does nothing.
(function () {
  var here = window.location;
  if (here.protocol === 'https:' && here.hostname === 'musemedia.app') return;
  if (here.protocol === 'file:' || here.hostname === 'localhost' || here.hostname === '127.0.0.1') return;
  var link = document.querySelector('link[rel="canonical"]');
  var target = link && /^https:\/\/musemedia\.app\//.test(link.href) ? link.href : 'https://musemedia.app/';
  window.location.replace(target + here.search + here.hash);
})();
