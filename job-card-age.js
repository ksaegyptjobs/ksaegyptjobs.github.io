(() => {
  const arabic = (n, units) => n < 2 ? units[0] : n === 2 ? units[1] : `${n} ${n <= 10 ? units[2] : units[3]}`;
  const aUnits = [['دقيقة','دقيقتين','دقائق','دقيقة'],['ساعة','ساعتين','ساعات','ساعة'],['يوم','يومين','أيام','يوماً']];
  const eUnits = ['minute','hour','day'];
  const formatDay = (date, en) => new Intl.DateTimeFormat(en ? 'en-GB' : 'ar-SA-u-ca-gregory', {timeZone:'Asia/Riyadh',day:'numeric',month:'short',year:'numeric'}).format(date);
  function update() {
    const now = Date.now() / 1000;
    document.querySelectorAll('.card.job [data-ago]').forEach(el => {
      const epoch = Number(el.dataset.ago);
      if (!Number.isFinite(epoch) || epoch <= 0) return;
      const en = el.dataset.l === 'en' || (!el.dataset.l && document.documentElement.lang.startsWith('en'));
      const age = Math.max(0, now - epoch);
      const date = new Date(epoch * 1000);
      const exactDayOnly = el.dataset.p === 'day' || (!el.dataset.p && epoch % 86400 === 75600);
      const unit = age < 3600 ? 0 : age < 86400 ? 1 : 2;
      const n = Math.floor(age / [60,3600,86400][unit]);
      const relative = en ? `${n} ${eUnits[unit]}${n === 1 ? '' : 's'} ago` : `منذ ${arabic(n,aUnits[unit])}`;
      const text = exactDayOnly ? `${en ? 'Posted' : 'تاريخ الإعلان:'} ${formatDay(date,en)}` : el.dataset.p === 'h' ? (age < 3600 ? (en ? 'Under an hour ago' : 'منذ أقل من ساعة') : (en ? `About ${relative}` : `حوالي ${relative.replace('منذ ','')} مضت`)) : n < 1 ? (en ? 'Just now' : 'منذ لحظات') : relative;
      if (el.textContent !== text) el.textContent = text;
      el.title = en ? 'Date on the original listing' : 'تاريخ نشر الإعلان الأصلي';
    });
  }
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', update);
})();
