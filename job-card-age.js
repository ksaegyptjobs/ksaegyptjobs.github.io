(() => {
  'use strict';
  const cards = [...document.querySelectorAll('[data-site-job]')];
  if (!cards.length) return;
  const english = document.documentElement.lang.startsWith('en');
  const units = english ? ['minute','hour','day'] : [['دقيقة','دقيقتين','دقائق','دقيقة'],['ساعة','ساعتين','ساعات','ساعة'],['يوم','يومين','أيام','يومًا']];
  const prefix = english ? 'Added to this site: ' : 'أضيف للموقع: ';
  function age(seconds) {
    const i = seconds < 3600 ? 0 : seconds < 86400 ? 1 : 2;
    const n = Math.floor(seconds / [60,3600,86400][i]);
    if (n < 1) return english ? 'just now' : 'منذ لحظات';
    if (english) return `${n} ${units[i]}${n === 1 ? '' : 's'} ago`;
    const u = units[i];
    return `منذ ${n === 1 ? u[0] : n === 2 ? u[1] : `${n} ${n <= 10 ? u[2] : u[3]}`}`;
  }
  fetch('/job-site-publication.json', {cache:'no-cache'})
    .then(r => r.ok ? r.json() : {})
    .then(dates => {
      const display = cards.filter(el => Object.hasOwn(dates, el.dataset.siteJob) && Number.isSafeInteger(dates[el.dataset.siteJob]));
      const zone = new Intl.DateTimeFormat(english ? 'en-GB' : 'ar-SA-u-ca-gregory', {timeZone:'Asia/Riyadh',dateStyle:'medium',timeStyle:'short'});
      for (const el of display) el.title = prefix + zone.format(dates[el.dataset.siteJob] * 1000) + (english ? ' (Riyadh time)' : ' (بتوقيت السعودية)');
      function update() {
        const now = Math.floor(Date.now() / 1000);
        for (const el of display) {
          const seconds = now - dates[el.dataset.siteJob];
          if (seconds < 0) continue;
          const text = prefix + age(seconds);
          if (el.textContent !== text) el.textContent = text;
          el.hidden = false;
        }
      }
      update();setInterval(update,60000);document.addEventListener('visibilitychange',update);
    }).catch(() => {});
})();
