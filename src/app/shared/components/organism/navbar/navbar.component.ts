import { afterNextRender, Component, effect, inject, Input, NgZone, OnDestroy, signal, WritableSignal } from '@angular/core';
import { ScrollToDirective } from '../../../directives/scroll-to.directive';
import { TranslateModule } from '@ngx-translate/core';
import { LogoComponent } from '../../atoms/logo/logo.component';
import { LangSwitchComponent } from '../../atoms/lang-switch/lang-switch.component';
import { LangSwitchItem } from '../../atoms/lang-switch/lang-switch.model';
import { ButtonPillComponent } from '../../atoms/button-pill/button-pill.component';
import { Lang } from '../../../../core/models/lang.model';
import { NavLink } from './navbar.model';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

/** Header fijo de la landing: wordmark, secciones, idiomas y "Consultar". Suma una regla abajo al scrollear */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ScrollToDirective, TranslateModule, LogoComponent, LangSwitchComponent, ButtonPillComponent],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnDestroy {

  constructor() {
    afterNextRender(() => {
      this.ZONE.runOutsideAngular(() => window.addEventListener('scroll', this.onScroll, { passive: true }));
      this.onScroll();
    });
  }

  /** ============ @INJECTS ============ */
  private ZONE: NgZone = inject(NgZone);
  private readonly router = inject(Router);

  /** ============ @VARIABLES ============ */
  @Input({ required: true }) lang!: Lang;
  @Input({ required: true }) langItems!: LangSwitchItem[];
  @Input({ required: true }) links!: NavLink[];
  @Input({ required: true }) ctaLabel!: string;

  public readonly scrolled: WritableSignal<boolean> = signal(false);

  public readonly currentRoute = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(e => e.urlAfterRedirects === '/' ? null : e.urlAfterRedirects)
    ),
    { initialValue: null }
  );

  /** ============ @METHODS ============ */
  private onScroll = (): void => {
    const value = window.scrollY > 8;
    if (value !== this.scrolled()) this.ZONE.run(() => this.scrolled.set(value));
  }

  public showContBtn = () => { 
    const _cr = this.currentRoute(); 
    const hiddenRoutes = ['/es', '/en']

    if (_cr === null) return false; 
    return !hiddenRoutes.includes(_cr);
  }


  ngOnDestroy(): void {
    if (typeof window !== 'undefined') window.removeEventListener('scroll', this.onScroll);
  }
}
