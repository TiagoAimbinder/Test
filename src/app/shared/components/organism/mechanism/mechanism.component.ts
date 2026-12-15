import { afterNextRender, Component, ElementRef, inject, Input, NgZone, OnDestroy, QueryList, signal, ViewChild, ViewChildren, WritableSignal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SectionHeadComponent } from '../../molecules/section-head/section-head.component';
import { TagComponent } from '../../atoms/tag/tag.component';
import { MechStep, MechView } from './mechanism.model';

/** Breakpoint mobile del sitio (ver screens.desk en tailwind.config.js) */
const MOBILE_MAX = 820;

/**
 * El recorrido de una semilla por el S1: el render cambia de vista según el punto que se lee.
 * En desktop el escenario queda fijo a la izquierda; en mobile, fijo arriba con el selector de vistas.
 */
@Component({
  selector: 'app-mechanism',
  standalone: true,
  imports: [TranslateModule, SectionHeadComponent, TagComponent],
  templateUrl: './mechanism.component.html'
})
export class MechanismComponent implements OnDestroy {

  constructor() {
    afterNextRender(() => {
      this.ZONE.runOutsideAngular(() => window.addEventListener('scroll', this.onScroll, { passive: true }));
      this.preloadWhenNear();
      this.sync();
    });
  }

  /** ============ @INJECTS ============ */
  private ZONE: NgZone = inject(NgZone);


  /** ============ @VARIABLES ============ */
  @Input({ required: true }) steps!: MechStep[];
  @Input({ required: true }) patentedLabel!: string;

  @ViewChild('section') private section?: ElementRef<HTMLElement>;
  @ViewChild('stageCol') private stageCol?: ElementRef<HTMLElement>;
  @ViewChildren('pointTitle') private titles?: QueryList<ElementRef<HTMLElement>>;
  @ViewChildren('point') private points?: QueryList<ElementRef<HTMLElement>>;

  public readonly active: WritableSignal<MechView> = signal('superior');
  /** Las vistas cargan lazy; cuando la sección se acerca pasan a eager para que el cambio sea instantáneo */
  public readonly eager: WritableSignal<boolean> = signal(false);

  private ticking = false;
  private observer?: IntersectionObserver;


  /** ============ @METHODS ============ */

  /** Elegir una vista con el selector: muestra el render y lleva el texto a la línea de lectura */
  public onPick = (index: number): void => {
    const step = this.steps[index];
    this.active.set(step.view);

    const target = this.points?.get(index)?.nativeElement;
    if (!target) return;
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 0;
    const mobile = window.innerWidth <= MOBILE_MAX;
    const offset = mobile && this.stageCol ? this.stageCol.nativeElement.offsetHeight + headerH : headerH;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset - 16, behavior: reduce ? 'auto' : 'smooth' });
  }

  private onScroll = (): void => {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(this.sync);
  }

  /** El punto activo es el que tiene su título más cerca de la línea de lectura */
  private sync = (): void => {
    this.ticking = false;
    const section = this.section?.nativeElement;
    const titles = this.titles?.toArray() ?? [];
    if (!section || !titles.length) return;

    const rect = section.getBoundingClientRect();
    if (rect.top >= window.innerHeight || rect.bottom <= 0) return;

    const line = window.innerHeight * (window.innerWidth <= MOBILE_MAX ? .62 : .45);
    let best = 0;
    let bestDist = Infinity;
    titles.forEach((title, i) => {
      const h = title.nativeElement.getBoundingClientRect();
      const dist = Math.abs(h.top + h.height / 2 - line);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });

    const view = this.steps[best].view;
    if (view !== this.active()) this.ZONE.run(() => this.active.set(view));
  }

  private preloadWhenNear = (): void => {
    const section = this.section?.nativeElement;
    if (!section || !('IntersectionObserver' in window)) return;
    this.observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      this.ZONE.run(() => this.eager.set(true));
      this.observer?.disconnect();
    }, { rootMargin: '600px 0px' });
    this.observer.observe(section);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (typeof window !== 'undefined') window.removeEventListener('scroll', this.onScroll);
  }
}
