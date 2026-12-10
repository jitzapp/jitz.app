// On a phone, "Get Jitz" goes straight to that phone's store. Computers scroll to the download section.
(function () {
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var url = ios ? 'https://apps.apple.com/us/app/jitz-bjj-training-log/id6839185495'
    : /Android/.test(ua) ? 'https://play.google.com/store/apps/details?id=app.jitz' : null;
  if (!url) return;
  function run() { document.querySelectorAll('.get-jitz').forEach(function (a) { a.href = url; }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
