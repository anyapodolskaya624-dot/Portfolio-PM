const zoom = document.getElementById('zoom');
const full = zoom.querySelector('img');
document.querySelectorAll('.zoom').forEach(b => b.addEventListener('click', () => {
  const img = b.querySelector('img');
  full.src = img.src;
  full.alt = img.alt;
  zoom.querySelector('p').textContent = b.dataset.title;
  big = false;
  zoom.showModal();
  if (full.complete) fit(); else full.onload = fit;
}));
const view = zoom.querySelector('.view');
let big = false;
function fit() {
  const nw = full.naturalWidth || 1200, nh = full.naturalHeight || 800;
  const k = Math.min((view.clientWidth - 40) / nw, (view.clientHeight - 40) / nh);
  const w = nw * k;
  full.style.width = (big ? Math.min(Math.max(nw, w * 2), 3200) : w) + 'px';
  view.classList.toggle('big', big);
  if (!big) view.scrollTo(0, 0);
}
full.addEventListener('click', e => {
  const r = full.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
  big = !big; fit();
  if (big) { const r2 = full.getBoundingClientRect(); view.scrollTo(fx * r2.width - view.clientWidth / 2 + 20, fy * r2.height - view.clientHeight / 2 + 20); }
});
addEventListener('resize', () => { if (zoom.open) fit(); });
zoom.querySelector('button').addEventListener('click', () => zoom.close());

document.querySelectorAll('.shots .wrap>div').forEach(row => {
  const n = row.children.length, d = document.createElement('p');
  d.className = 'dots'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<i></i>'.repeat(n); row.after(d);
  const upd = () => { const max = row.scrollWidth - row.clientWidth; const i = max > 0 ? Math.round(row.scrollLeft / max * (n - 1)) : 0; [...d.children].forEach((x, k) => x.classList.toggle('on', k === i)); };
  row.addEventListener('scroll', upd, { passive: true }); upd();
});

const up = document.querySelector('.up');
addEventListener('scroll', () => up.classList.toggle('on', scrollY > innerHeight), { passive: true });
up.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

const filters = document.querySelectorAll('.filter button');
filters.forEach(b => b.addEventListener('click', () => {
  filters.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  document.querySelectorAll('.item').forEach(i => { i.hidden = b.dataset.cat !== 'all' && i.dataset.cat !== b.dataset.cat; });
}));
