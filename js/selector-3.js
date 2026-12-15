// Pantalla de entrada, opción 3: arma los anillos de ranuras y enciende el panel con hover o foco.
(function () {
  'use strict';

  var SLOTS = 36;
  var NS = 'http://www.w3.org/2000/svg';
  var canHover = window.matchMedia('(hover: hover)').matches;

  // Anillo: una pista fina y 36 ranuras; cada ranura lleva su índice para escalonar la luz
  document.querySelectorAll('.duo__ring').forEach(function (holder) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    var track = document.createElementNS(NS, 'circle');
    track.setAttribute('class', 'track');
    track.setAttribute('cx', '50'); track.setAttribute('cy', '50'); track.setAttribute('r', '46');
    svg.appendChild(track);
    for (var i = 0; i < SLOTS; i++) {
      var a = (i / SLOTS) * Math.PI * 2 - Math.PI / 2;
      var slot = document.createElementNS(NS, 'rect');
      // ranura alargada, orientada hacia el centro del disco
      slot.setAttribute('class', 'slot');
      slot.setAttribute('x', '-.7'); slot.setAttribute('y', '-1.8');
      slot.setAttribute('width', '1.4'); slot.setAttribute('height', '3.6'); slot.setAttribute('rx', '.7');
      slot.setAttribute('transform', 'translate(' + (50 + Math.cos(a) * 46).toFixed(2) + ' ' + (50 + Math.sin(a) * 46).toFixed(2) + ') rotate(' + (i * 360 / SLOTS) + ')');
      slot.style.setProperty('--i', i);
      svg.appendChild(slot);
    }
    holder.appendChild(svg);
  });

  var duo = document.querySelector('.duo');
  var panels = Array.prototype.slice.call(document.querySelectorAll('.duo__panel'));

  function sync() { duo.classList.toggle('has-on', panels.some(function (p) { return p.classList.contains('is-on'); })); }

  panels.forEach(function (panel) {
    var on = function () { panel.classList.add('is-on'); sync(); };
    var off = function () { panel.classList.remove('is-on'); sync(); };
    if (canHover) {
      panel.addEventListener('mouseenter', on);
      panel.addEventListener('mouseleave', off);
    } else {
      on(); // en pantallas táctiles los dos quedan encendidos
    }
    panel.addEventListener('focus', on);
    panel.addEventListener('blur', function () { if (canHover && !panel.matches(':hover')) off(); });
  });
})();
