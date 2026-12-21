// ARQTEGA: sección Contacto
// Vanilla JS, sin framework. IIFE para no ensuciar el scope global.
// 1) Dibuja las líneas del cuadro una sola vez al entrar a la vista.
// 2) Muestra "Abierto ahora" / "Fuera de horario" según el horario real
//    (lunes a viernes, 9:00 a 18:00, hora de Ciudad de México).

(() => {
  'use strict';

  const section = document.getElementById('contacto');
  if (!section) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Líneas del cuadro ---------------- */
  section.classList.add('ct-js');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    section.classList.add('is-drawn');
  } else {
    const io = new IntersectionObserver((entries, observer) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        section.classList.add('is-drawn');
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
    io.observe(section);
  }

  /* ---------------- Estado de atención ---------------- */
  const TIME_ZONE = 'America/Mexico_City';
  const OPEN_MIN = 9 * 60;    // 9:00
  const CLOSE_MIN = 18 * 60;  // 18:00
  const WEEKDAY = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

  const clockFormat = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  });

  function studioClock(date) {
    const parts = {};
    clockFormat.formatToParts(date).forEach(({ type, value }) => { parts[type] = value; });
    return {
      day: WEEKDAY[parts.weekday],
      minutes: Number(parts.hour) * 60 + Number(parts.minute),
    };
  }

  function getStatus(date) {
    const { day, minutes } = studioClock(date);
    const isWorkday = day >= 1 && day <= 5;

    if (isWorkday && minutes >= OPEN_MIN && minutes < CLOSE_MIN) {
      return { open: true, text: 'Abierto ahora' };
    }

    let when;
    if (isWorkday && minutes < OPEN_MIN) when = 'hoy';
    else if (day >= 1 && day <= 4) when = 'mañana';
    else when = 'el lunes'; // viernes después de las 18:00, sábado y domingo

    return { open: false, text: `Fuera de horario, respondemos ${when} desde las 9:00` };
  }

  const statusEl = document.getElementById('contacto-estado');
  const statusText = document.getElementById('contacto-estado-texto');
  let lastText = '';

  function paintStatus() {
    if (!statusEl || !statusText) return;
    let status;
    try {
      status = getStatus(new Date());
    } catch (err) {
      return; // Si Intl no soporta la zona horaria, se queda el horario fijo del HTML.
    }
    if (status.text === lastText) return;
    lastText = status.text;
    statusText.textContent = status.text;
    statusEl.dataset.state = status.open ? 'open' : 'closed';
  }

  paintStatus();
  setInterval(paintStatus, 60 * 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) paintStatus();
  });
})();
