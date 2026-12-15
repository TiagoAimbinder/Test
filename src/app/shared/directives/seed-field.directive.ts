import { afterNextRender, Directive, ElementRef, inject, Input, NgZone, OnDestroy } from '@angular/core';

/** Semillas: soja (redonda, beige) y maíz (cuña amarilla) */
interface SeedKind { shape: 'soy' | 'corn'; fill: string; shade: string; w: number; h: number; }

interface Seed {
  k: SeedKind;
  x: number; y: number; vy: number;
  sway: number; phase: number;
  rot: number; spin: number;
  size: number; age: number; life: number; depth: number;
}

const KINDS: SeedKind[] = [
  { shape: 'soy', fill: '#d9c48e', shade: '#a8925c', w: 1, h: .9 },
  { shape: 'corn', fill: '#e8b845', shade: '#b9862a', w: .8, h: 1.15 },
];

/**
 * Semillas que suben flotando detrás del producto en un <canvas>.
 * `active` enciende y apaga el campo con un fundido; `intensity` limita la cantidad (0 a 1).
 * Corre fuera de la zona de Angular y no hace nada en el servidor ni con movimiento reducido.
 */
@Directive({
  selector: 'canvas[appSeedField]',
  standalone: true
})
export class SeedFieldDirective implements OnDestroy {

  /** ============ @INJECTS ============ */
  private EL: ElementRef<HTMLCanvasElement> = inject(ElementRef);
  private ZONE: NgZone = inject(NgZone);


  /** ============ @VARIABLES ============ */
  @Input() set active(value: boolean) {
    this.on = value;
    this.start();
  }

  @Input() intensity = 1;

  private ctx: CanvasRenderingContext2D | null = null;
  private seeds: Seed[] = [];
  private level = 0;
  private on = false;
  private running = false;
  private last = 0;
  private carry = 0;
  private w = 0;
  private h = 0;
  private reduce = true;
  private observer?: ResizeObserver;

  constructor() {
    afterNextRender(() => {
      this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.ctx = this.EL.nativeElement.getContext('2d');
      this.resize();
      this.observer = new ResizeObserver(() => this.resize());
      this.observer.observe(this.EL.nativeElement);
      this.start();
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.running = false;
  }


  /** ============ @METHODS ============ */
  private resize = (): void => {
    const canvas = this.EL.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = rect.width;
    this.h = rect.height;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    this.ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private start = (): void => {
    if (!this.ctx || this.running || this.reduce || !this.on) return;
    this.running = true;
    this.last = performance.now();
    this.ZONE.runOutsideAngular(() => requestAnimationFrame(this.tick));
  }

  private spawn = (): void => {
    this.seeds.push({
      k: KINDS[Math.random() < .5 ? 0 : 1],
      // nacen detrás del equipo, por encima del texto, y suben
      x: this.w * (.5 + (Math.random() - .5) * .7),
      y: this.h * (.4 + Math.random() * .35),
      vy: -(14 + Math.random() * 30),
      sway: 6 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      spin: (Math.random() - .5) * .8,
      size: 5 + Math.random() * 6,
      age: 0,
      life: 5 + Math.random() * 4,
      depth: .5 + Math.random() * .5,
    });
  }

  private draw = (s: Seed, alpha: number): void => {
    const c = this.ctx!;
    const w = s.size * s.k.w * s.depth;
    const h = s.size * s.k.h * s.depth;
    c.save();
    c.globalAlpha = alpha;
    c.translate(s.x + Math.sin(s.phase + s.age * .9) * s.sway, s.y);
    c.rotate(s.rot);
    const g = c.createLinearGradient(-w, -h, w, h);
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
  }

  private tick = (now: number): void => {
    if (!this.running || !this.ctx) return;
    const dt = Math.max(0, Math.min((now - this.last) / 1000, .1));
    this.last = now;

    const target = this.on ? this.intensity : 0;
    this.level += (target - this.level) * Math.min(1, dt * 3);

    // hasta ~14 semillas por segundo con el campo encendido
    this.carry += this.level * 14 * dt;
    while (this.carry >= 1) { this.spawn(); this.carry -= 1; }

    this.ctx.clearRect(0, 0, this.w, this.h);
    for (let i = this.seeds.length - 1; i >= 0; i--) {
      const s = this.seeds[i];
      s.age += dt;
      s.y += s.vy * s.depth * dt;
      s.rot += s.spin * dt;
      const t = s.age / s.life;
      if (t >= 1 || s.y < -20) { this.seeds.splice(i, 1); continue; }
      // aparece y se apaga suave; al apagar el campo se desvanecen todas
      const fade = Math.min(1, t * 5, (1 - t) * 3);
      this.draw(s, fade * s.depth * .85 * Math.min(1, this.level * 1.6));
    }

    if (this.level < .01 && target === 0) {
      this.seeds.length = 0;
      this.ctx.clearRect(0, 0, this.w, this.h);
      this.running = false;
      return;
    }
    requestAnimationFrame(this.tick);
  }
}
