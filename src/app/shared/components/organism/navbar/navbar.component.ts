import { afterNextRender, Component, inject, Input, NgZone, OnDestroy, signal, WritableSignal } from '@angular/core';
import { ScrollToDirective } from '../../../directives/scroll-to.directive';
import { TranslateModule } from '@ngx-translate/core';
import { LogoComponent } from '../../atoms/logo/logo.component';
import { LangSwitchComponent } from '../../atoms/lang-switch/lang-switch.component';
import { LangSwitchItem } from '../../atoms/lang-switch/lang-switch.model';
import { ButtonPillComponent } from '../../atoms/button-pill/button-pill.component';
import { Lang } from '../../../../core/models/lang.model';
import { NavLink } from './navbar.model';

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


  /** ============ @VARIABLES ============ */
  @Input({ required: true }) lang!: Lang;
  @Input({ required: true }) langItems!: LangSwitchItem[];
  @Input({ required: true }) links!: NavLink[];
  @Input({ required: true }) ctaLabel!: string;

  public readonly scrolled: WritableSignal<boolean> = signal(false);


  /** ============ @METHODS ============ */
  private onScroll = (): void => {
    const value = window.scrollY > 8;
    if (value !== this.scrolled()) this.ZONE.run(() => this.scrolled.set(value));
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') window.removeEventListener('scroll', this.onScroll);
  }
}
