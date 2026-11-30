// Shared behaviour: event details page + society modal prefill
(function () {
  const params = new URLSearchParams(location.search);
  if (document.getElementById('evTitle') && typeof EVENTS !== 'undefined') {
    const e = EVENTS.find(x => x.id === Number(params.get('id'))) || EVENTS[0];
    document.title = e.title + ' | SMIU Events Portal';
    const set = (id, v) => { document.getElementById(id).textContent = v; };
    set('evTitle', e.title); set('evCat', e.cat); set('evDesc', e.desc); set('evDate', e.date);
    set('evTime', e.time); set('evVenue', e.venue); set('evOrg', e.organizer); set('evFee', e.fee);
    document.getElementById('banner').style.backgroundImage =
      'linear-gradient(rgba(8,30,40,.65),rgba(8,30,40,.65)),url(' + e.img + ')';
  }
  document.querySelectorAll('.join-btn').forEach(b => b.addEventListener('click', () => {
    document.getElementById('jSociety').value = b.dataset.society;
  }));
})();
