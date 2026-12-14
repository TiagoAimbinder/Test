// Simpliseedty: header, recorrido del mecanismo y formulario de contacto.
(function () {
  'use strict';

  var lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  var t = {
    es: {
      required: 'Completá este campo.',
      email: 'Revisá el e-mail: falta algo (por ejemplo, la @).',
      tel: 'Ingresá un teléfono con al menos 6 números.',
      sending: 'Enviando…',
      ok: 'Recibimos tu consulta. Te vamos a contactar a la brevedad.',
      error: 'No pudimos enviar la consulta. Tus datos siguen cargados: probá de nuevo o escribinos por WhatsApp al +54 9 353 417-9774.',
      submit: 'Enviar consulta'
    },
    en: {
      required: 'Please fill in this field.',
      email: 'Check the e-mail address: something is missing (for example, the @).',
      tel: 'Enter a phone number with at least 6 digits.',
      sending: 'Sending…',
      ok: 'We received your inquiry. We will get in touch shortly.',
      error: 'We could not send your inquiry. Your details are still here: try again or message us on WhatsApp at +54 9 353 417-9774.',
      submit: 'Send inquiry'
    }
  }[lang];

  // Header: regla inferior al scrollear
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mecanismo: el S1 cambia de vista según el punto que se lee
  var views = Array.prototype.slice.call(document.querySelectorAll('.mech__views img'));
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.mech__picker button'));
  var points = Array.prototype.slice.call(document.querySelectorAll('.mech__point'));

  function showView(name) {
    views.forEach(function (img) { img.classList.toggle('is-active', img.dataset.view === name); });
    buttons.forEach(function (b) {
      var on = b.dataset.view === name;
      b.setAttribute('aria-pressed', String(on));
      // En mobile el selector scrollea en horizontal: mantener visible la vista activa
      var bar = b.parentElement;
      if (on && bar.scrollWidth > bar.clientWidth) {
        bar.scrollLeft = b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2;
      }
    });
    points.forEach(function (p) { p.classList.toggle('is-active', p.dataset.view === name); });
  }

  // Precargar todas las vistas cuando la sección se acerca, para que el cambio sea instantáneo
  var mech = document.getElementById('producto');
  if (mech && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries, obs) {
      if (entries[0].isIntersecting) {
        views.forEach(function (img) { img.loading = 'eager'; });
        obs.disconnect();
      }
    }, { rootMargin: '600px 0px' }).observe(mech);

  }

  // El punto activo es el que tiene su título más cerca de la línea de lectura
  var current = null;
  var ticking = false;
  function syncToScroll() {
    ticking = false;
    var line = window.innerHeight * (window.innerWidth <= 820 ? 0.62 : 0.45);
    var best = null, bestDist = Infinity;
    points.forEach(function (p) {
      var h = p.querySelector('h3').getBoundingClientRect();
      var d = Math.abs(h.top + h.height / 2 - line);
      if (d < bestDist) { bestDist = d; best = p; }
    });
    var r = mech ? mech.getBoundingClientRect() : null;
    if (best && r && r.top < window.innerHeight && r.bottom > 0 && best.dataset.view !== current) {
      current = best.dataset.view;
      showView(current);
    }
  }
  if (points.length) {
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(syncToScroll); }
    }, { passive: true });
    syncToScroll();
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var target = points.filter(function (p) { return p.dataset.view === b.dataset.view; })[0];
      showView(b.dataset.view);
      if (target) {
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var stage = document.querySelector('.mech__stage');
        var offset = window.innerWidth <= 820 && stage ? stage.offsetHeight + header.offsetHeight : header.offsetHeight;
        var y = target.getBoundingClientRect().top + window.scrollY - offset - 16;
        window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  });

  // Formulario de contacto (EmailJS)
  var form = document.getElementById('form');
  if (!form) return;
  var btn = document.getElementById('button');
  var btnLabel = btn.querySelector('.btn-pill__label') || btn;
  var status = document.getElementById('form-status');

  if (window.emailjs) window.emailjs.init('frSoeXKfHcCXp1_fr');

  function fieldError(input) {
    var v = input.validity;
    if (v.valueMissing) return t.required;
    if (input.type === 'email' && v.typeMismatch) return t.email;
    if (input.type === 'tel' && v.patternMismatch) return t.tel;
    return '';
  }

  function check(input) {
    var msg = fieldError(input);
    var wrap = input.closest('.field');
    var out = document.getElementById(input.id + '-error');
    if (msg) {
      wrap.setAttribute('data-invalid', '');
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', out.id);
    } else {
      wrap.removeAttribute('data-invalid');
      input.removeAttribute('aria-invalid');
    }
    out.textContent = msg;
    return !msg;
  }

  var inputs = Array.prototype.slice.call(form.querySelectorAll('input, textarea'));
  inputs.forEach(function (input) {
    input.addEventListener('blur', function () { if (input.value) check(input); });
    input.addEventListener('input', function () { if (input.hasAttribute('aria-invalid')) check(input); });
  });

  var sending = false;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (sending) return;

    var firstBad = null;
    inputs.forEach(function (input) { if (!check(input) && !firstBad) firstBad = input; });
    if (firstBad) { firstBad.focus(); return; }

    sending = true;
    btn.disabled = true;
    btnLabel.textContent = t.sending;
    status.textContent = '';
    status.removeAttribute('data-state');

    var done = function (ok) {
      sending = false;
      btn.disabled = false;
      btnLabel.textContent = t.submit;
      status.setAttribute('data-state', ok ? 'ok' : 'error');
      status.textContent = ok ? t.ok : t.error;
      if (ok) form.reset();
    };

    if (!window.emailjs) { done(false); return; }
    window.emailjs.sendForm('send_email_simpliseedty', 'template_lu9nxc4', form)
      .then(function () { done(true); }, function () { done(false); });
  });
})();
