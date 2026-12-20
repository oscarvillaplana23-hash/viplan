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
