'use strict';
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Año del pie
  const anio = $('#anio');
  if (anio) anio.textContent = String(new Date().getFullYear());

  // Sombra de la cabecera al hacer scroll
  const cab = $('#cab');
  if (cab) addEventListener('scroll', () => cab.classList.toggle('sombra', scrollY > 8), { passive: true });

  // Comparador antes / después
  const comp = $('#comparador');
  const rango = $('#rango');
  if (comp && rango) {
    const pon = v => comp.style.setProperty('--corte', Math.min(100, Math.max(0, Number(v) || 0)) + '%');
    rango.addEventListener('input', e => pon(e.target.value));
    pon(rango.value);
  }

  // Pestañas de pasos (teclado: flechas, Inicio, Fin)
  const tabs = $$('[role="tab"]');
  const elige = (t, foco) => {
    tabs.forEach(x => {
      const sel = x === t;
      x.setAttribute('aria-selected', String(sel));
      x.tabIndex = sel ? 0 : -1;
      const p = document.getElementById(x.getAttribute('aria-controls'));
      if (p) p.hidden = !sel;
    });
    if (foco) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => elige(t, false));
    t.addEventListener('keydown', e => {
      const mapa = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
      if (!(e.key in mapa)) return;
      e.preventDefault();
      elige(tabs[(mapa[e.key] + tabs.length) % tabs.length], true);
    });
  });

  // Aparición al hacer scroll
  const rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('dentro'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => io.observe(el));
  } else {
    rv.forEach(el => el.classList.add('dentro'));
  }
})();
