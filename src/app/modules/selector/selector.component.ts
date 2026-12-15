import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ScrollToDirective } from '../../shared/directives/scroll-to.directive';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { PickHeaderComponent } from '../../shared/components/organism/pick-header/pick-header.component';
import { ModelPanelComponent } from '../../shared/components/organism/model-panel/model-panel.component';
import { ModelPanelConfig } from '../../shared/components/organism/model-panel/model-panel.model';
import { NotifyFormComponent } from '../../shared/components/molecules/notify-form/notify-form.component';
import { LangService } from '../../core/services/lang.service';
import { SeoService } from '../../core/services/seo.service';
import { ContactService } from '../../core/services/contact.service';
import { SendStatus, WaitlistContact } from '../../core/models/contact.model';
import { NavbarComponent } from '../../shared/components/organism/navbar/navbar.component';

/** Pantalla de entrada: elegir entre Simpliseedty S1 y S2 */
@Component({
  selector: 'app-selector',
  standalone: true,
  imports: [ScrollToDirective, TranslateModule, PickHeaderComponent, ModelPanelComponent, NotifyFormComponent, NavbarComponent],
  templateUrl: './selector.component.html',
  host: { class: 'flex min-h-svh flex-col overflow-x-hidden' }
})
export class SelectorComponent implements OnInit {

  /** ============ @INJECTS ============ */
  private TRANSLATE: TranslateService = inject(TranslateService);
  private SeoSrv: SeoService = inject(SeoService);
  private ContactSrv: ContactService = inject(ContactService);
  public LangSrv: LangService = inject(LangService);


  /** ============ @VARIABLES ============ */
  public readonly lang = this.LangSrv.current;
  public readonly langItems = this.LangSrv.itemsFor('SELECTOR');
  public readonly homeLink = this.LangSrv.pathFor(this.lang(), 'SELECTOR');

  public readonly waitlistStatus: WritableSignal<SendStatus> = signal('idle');

  public readonly s1: ModelPanelConfig = {
    model: 'S1',
    line: this.TRANSLATE.instant('SELECTOR_PAGE.S1.LINE'),
    cta: this.TRANSLATE.instant('SELECTOR_PAGE.S1.CTA'),
    link: this.LangSrv.pathFor(this.lang(), 'S1'),
    img: { src: 'assets/img/s1/s1-hero.webp', width: 893, height: 2600, alt: 'Simpliseedty S1' },
  };

  /** S2: sin landing todavía. El render es provisorio (vista del S1) hasta tener el del S2 */
  public readonly s2: ModelPanelConfig = {
    model: 'S2',
    line: this.TRANSLATE.instant('SELECTOR_PAGE.S2.LINE'),
    img: { src: 'assets/img/s1/s1-34-izquierda.webp', width: 628, height: 1800, alt: '' },
  };


  /** ============ @METHODS ============ */
  ngOnInit(): void {
    this.SeoSrv.set('SELECTOR');
  }

  /** Lista de espera del S2: llega por EmailJS al buzón del formulario de la landing */
  public onJoinWaitlist = (contact: WaitlistContact): void => {
    this.waitlistStatus.set('sending');
    this.ContactSrv.joinWaitlist(contact, this.lang())
      .then(() => this.waitlistStatus.set('ok'))
      .catch(() => this.waitlistStatus.set('error'));
  }
}
