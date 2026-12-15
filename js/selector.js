// Pantalla de entrada: cada modelo se enciende al pasar el mouse y suelta semillas por detrás.
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover)').matches;

  // Semillas: soja (redonda, beige) y maíz (cuña amarilla)
  var KINDS = [
    { shape: 'soy', fill: '#d9c48e', shade: '#a8925c', w: 1, h: .9 },
    { shape: 'corn', fill: '#e8b845', shade: '#b9862a', w: .8, h: 1.15 }
  ];

  function Field(panel) {
    this.panel = panel;
    this.canvas = panel.querySelector('.model__seeds');
    this.ctx = this.canvas.getContext('2d');
    this.seeds = [];
    this.level = 0;   // intensidad actual (0 a 1)
    this.target = 0;  // intensidad buscada
    this.max = canHover ? 1 : .45;
    this.running = false;
    this.last = 0;
    this.carry = 0;
    this.resize();
  }

  Field.prototype.resize = function () {
    var r = this.panel.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = r.width; this.h = r.height;
    this.canvas.width = Math.round(r.width * dpr);
    this.canvas.height = Math.round(r.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  Field.prototype.set = function (on) {
    this.target = on ? this.max : 0;
    if (!this.running && !reduce) {
      this.running = true;
      this.last = performance.now();
      requestAnimationFrame(this.tick.bind(this));
    }
  };

  Field.prototype.spawn = function () {
    var k = KINDS[Math.random() < .5 ? 0 : 1];
    var size = 5 + Math.random() * 6;
    this.seeds.push({
      k: k,
      // nacen detrás del equipo, por encima del texto, y suben
      x: this.w * (.5 + (Math.random() - .5) * .7),
      y: this.h * (.4 + Math.random() * .35),
      vy: -(14 + Math.random() * 30),
      sway: 6 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - .5) * .8,
      size: size,
      age: 0,
      life: 5 + Math.random() * 4,
      depth: .5 + Math.random() * .5
    });
  };

  Field.prototype.draw = function (s, alpha) {
    var c = this.ctx;
    var w = s.size * s.k.w * s.depth, h = s.size * s.k.h * s.depth;
    c.save();
    c.globalAlpha = alpha;
    c.translate(s.x + Math.sin(s.phase + s.age * .9) * s.sway, s.y);
    c.rotate(s.rot);
    var g = c.createLinearGradient(-w, -h, w, h);
    g.addColorStop(0, s.k.fill);
    g.addColorStop(1, s.k.shade);
    c.fillStyle = g;
    c.beginPath();
    if (s.k.shape === 'soy') {
      c.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
    } else {
      // grano de maíz: ancho arriba, se afina hacia la punta
      c.moveTo(-w, -h * .7);
      c.quadraticCurveTo(0, -h * 1.15, w, -h * .7);
      c.quadraticCurveTo(w * .7, h * .6, 0, h);
      c.quadraticCurveTo(-w * .7, h * .6, -w, -h * .7);
    }
    c.fill();
    c.restore();
  };

  Field.prototype.tick = function (now) {
    var dt = Math.max(0, Math.min((now - this.last) / 1000, .1));
    this.last = now;

    this.level += (this.target - this.level) * Math.min(1, dt * 3);

    // hasta ~14 semillas por segundo con el panel encendido
    this.carry += this.level * 14 * dt;
    while (this.carry >= 1) { this.spawn(); this.carry -= 1; }

    this.ctx.clearRect(0, 0, this.w, this.h);
    for (var i = this.seeds.length - 1; i >= 0; i--) {
      var s = this.seeds[i];
      s.age += dt;
      s.y += s.vy * s.depth * dt;
      s.rot += s.spin * dt;
      var t = s.age / s.life;
      if (t >= 1 || s.y < -20) { this.seeds.splice(i, 1); continue; }
      // aparece y se apaga suave; al salir del hover se desvanecen todas
      var fade = Math.min(1, t * 5, (1 - t) * 3);
      this.draw(s, fade * s.depth * .85 * Math.min(1, this.level * 1.6));
    }

    if (this.level < .01 && this.target === 0) {
      this.seeds.length = 0;
      this.ctx.clearRect(0, 0, this.w, this.h);
      this.running = false;
      return;
    }
    requestAnimationFrame(this.tick.bind(this));
  };

  var panels = Array.prototype.slice.call(document.querySelectorAll('.model'));
  var fields = panels.map(function (p) { return new Field(p); });

  panels.forEach(function (panel, i) {
    var field = fields[i];
    var on = function () { panel.classList.add('is-on'); field.set(true); };
    var off = function () { panel.classList.remove('is-on'); field.set(false); };

    // Sigue encendido mientras el foco esté adentro (por ejemplo, escribiendo el mail en el S2)
    var hasFocus = function () { return panel.contains(document.activeElement); };

    if (canHover) {
      panel.addEventListener('mouseenter', on);
      panel.addEventListener('mouseleave', function () { if (!hasFocus()) off(); });
    } else {
      // En pantallas táctiles los dos quedan encendidos, con menos semillas
      on();
    }
    panel.addEventListener('focusin', on);
    panel.addEventListener('focusout', function (e) {
      if (canHover && !panel.contains(e.relatedTarget) && !panel.matches(':hover')) off();
    });
  });

  // "Avisame cuando salga" (S2): mail o teléfono, enviado por EmailJS al buzón del formulario de la landing
  var notify = document.querySelector('.notify');
  if (notify) {
    var en = document.documentElement.lang === 'en';
    var t = en ? {
      empty: 'Enter your email or phone.',
      bad: 'That doesn’t look like a valid email or phone.',
      sending: 'Sending…',
      ok: 'Done. We’ll let you know when the S2 launches.',
      error: 'It couldn’t be sent. Please try again in a moment.'
    } : {
      empty: 'Escribí tu mail o teléfono.',
      bad: 'Revisá el dato: no parece un mail ni un teléfono.',
      sending: 'Enviando…',
      ok: 'Listo. Te avisamos cuando salga el S2.',
      error: 'No se pudo enviar. Probá de nuevo en un rato.'
    };
    var input = notify.querySelector('input');
    var btn = notify.querySelector('.notify__send');
    var openBtn = notify.querySelector('.notify__open');
    var box = notify.querySelector('.notify__box');

    // El CTA se abre en el campo
    openBtn.addEventListener('click', function () {
      openBtn.hidden = true;
      openBtn.setAttribute('aria-expanded', 'true');
      box.hidden = false;
      input.focus();
    });
    var status = notify.querySelector('.notify__status');
    var sending = false;

    if (window.emailjs) window.emailjs.init('frSoeXKfHcCXp1_fr');

    var kind = function (v) {
      if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'email';
      if (/^[0-9+()\s-]+$/.test(v) && v.replace(/\D/g, '').length >= 8) return 'tel';
      return '';
    };
    var say = function (msg, state) {
      status.textContent = msg;
      if (state === 'invalid') notify.setAttribute('data-invalid', ''); else notify.removeAttribute('data-invalid');
      if (state === 'invalid') input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
      if (state === 'ok') notify.setAttribute('data-state', 'ok'); else notify.removeAttribute('data-state');
    };

    input.addEventListener('input', function () { if (notify.hasAttribute('data-invalid')) say('', ''); });

    notify.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      var v = input.value.trim();
      var k = kind(v);
      if (!k) { say(v ? t.bad : t.empty, 'invalid'); input.focus(); return; }
      if (!window.emailjs) { say(t.error, 'invalid'); return; }

      sending = true;
      btn.disabled = true;
      say(t.sending, '');
      // Mismos campos que el template del formulario de contacto, para no tocarlo
      window.emailjs.send('send_email_simpliseedty', 'template_lu9nxc4', {
        nombre: 'Lista de espera S2',
        email: k === 'email' ? v : '',
        telefono: k === 'tel' ? v : '',
        mensaje: 'Avisame cuando salga el Simpliseedty S2. Contacto: ' + v + (en ? ' (página en inglés)' : '')
      }).then(function () {
        sending = false;
        btn.disabled = false;
        input.value = '';
        box.hidden = true; // queda solo la confirmación
        say(t.ok, 'ok');
      }, function () {
        sending = false;
        btn.disabled = false;
        say(t.error, 'invalid');
      });
    });
  }

  var timer;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { fields.forEach(function (f) { f.resize(); }); }, 120);
  });
})();
