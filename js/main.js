const zap = m => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
document.querySelectorAll('a[data-wa]').forEach(a => a.href = zap(a.dataset.msg || 'Olá, Power Cell! Vim pela sua LinkPage e gostaria de mais informações 📲'));

/* revela as seções ao rolar */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('v'); io.unobserve(e.target) } }), {threshold: .08});
document.querySelectorAll('.r').forEach(el => io.observe(el));

const VIDEOS = Array.from({length: 4}, (_, i) => `v/v${i + 1}`);
/* carrossel: vídeo da vez em destaque, laterais desfocadas */
(() => {
  const flow = document.querySelector('.flow'), dots = document.querySelector('.dots');
  let cur = 0, seen = false, sound = false, x = null, swiped = false;
  const S = VIDEOS.map((src, i) => {
    const d = document.createElement('div'); d.className = 'slide';
    d.innerHTML = `<video data-src="${src}.mp4" poster="${src}.jpg" playsinline loop muted preload="none"></video><span class="snd">🔇 toque para ouvir</span>`;
    d.onclick = () => { if (swiped) return; if (i !== cur) return go(i); sound = !sound; play() };
    flow.appendChild(d); dots.appendChild(document.createElement('i')); return d;
  });
  function play() {
    S.forEach((s, i) => {
      const v = s.querySelector('video');
      if (i !== cur || !seen) return v.pause();
      if (!v.src) v.src = v.dataset.src;
      v.muted = !sound; v.play().catch(() => {});
      s.querySelector('.snd').textContent = sound ? '🔊 som ligado' : '🔇 toque para ouvir';
    });
  }
  function go(n) {
    const t = S.length; cur = (n + t) % t;
    S.forEach((s, i) => {
      s.className = 'slide' + (i === cur ? ' on' : i === (cur + 1) % t ? ' next' : i === (cur - 1 + t) % t ? ' prev' : '');
      dots.children[i].className = i === cur ? 'on' : '';
    });
    play();
  }
  document.querySelectorAll('#vitrine .nav button').forEach(b => b.onclick = () => go(cur + +b.dataset.d));
  flow.addEventListener('pointerdown', e => { x = e.clientX; swiped = false });
  flow.addEventListener('pointerup', e => { if (x !== null && Math.abs(e.clientX - x) > 40) { swiped = true; go(cur + (e.clientX < x ? 1 : -1)) } x = null });
  flow.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1) });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; play() }, {threshold: .4}).observe(flow);
  go(0);
})();

/* galeria ampliada */
(() => {
  const lb = document.getElementById('lb'), im = lb.querySelector('img'), gs = [...document.querySelectorAll('.g')];
  let i = 0;
  const show = n => { i = (n + gs.length) % gs.length; im.src = gs[i].querySelector('img').src };
  gs.forEach((g, k) => g.onclick = () => { show(k); lb.hidden = false });
  lb.querySelector('.x').onclick = () => lb.hidden = true;
  lb.querySelector('.p').onclick = e => { e.stopPropagation(); show(i - 1) };
  lb.querySelector('.n').onclick = e => { e.stopPropagation(); show(i + 1) };
  lb.onclick = e => { if (e.target === lb) lb.hidden = true };
})();

/* horário de funcionamento (Goiás = horário de Brasília) */
(() => {
  const f = new Intl.DateTimeFormat('en-US', {timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false});
  const p = Object.fromEntries(f.formatToParts(new Date()).map(x => [x.type, x.value]));
  const d = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), m = (+p.hour % 24) * 60 + +p.minute;
  const hrs = {0: null, 6: [480, 720]}; for (let i = 1; i <= 5; i++) hrs[i] = [480, 1080];
  document.querySelector(`#hrs [data-d="${d}"]`)?.classList.add('hoje');
  const h = hrs[d], on = h && m >= h[0] && m < h[1], st = document.getElementById('st');
  st.className = 'st ' + (on ? 'on' : 'off'); st.textContent = on ? 'Aberto agora' : 'Fechado agora';
})();
