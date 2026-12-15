import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ScrollToDirective } from '../../shared/directives/scroll-to.directive';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NavbarComponent } from '../../shared/components/organism/navbar/navbar.component';
import { HeroComponent } from '../../shared/components/organism/hero/hero.component';
import { MechanismComponent } from '../../shared/components/organism/mechanism/mechanism.component';
import { SpecsComponent } from '../../shared/components/organism/specs/specs.component';
import { FilmComponent } from '../../shared/components/organism/film/film.component';
import { GroupFactsComponent } from '../../shared/components/organism/group-facts/group-facts.component';
import { ContactComponent } from '../../shared/components/organism/contact/contact.component';
import { FooterComponent } from '../../shared/components/organism/footer/footer.component';
import { FeatureNoteConfig } from '../../shared/components/molecules/feature-note/feature-note.model';
import { LangService } from '../../core/services/lang.service';
import { SeoService } from '../../core/services/seo.service';
import { ContactService } from '../../core/services/contact.service';
import { ContactPayload, SendStatus } from '../../core/models/contact.model';
import { S1_FACTS, S1_FOOTER_LINKS, S1_NAV, S1_NOTES, S1_SPEC_ROWS, S1_STEPS, S1_VIDEO, S1_VIDEO_POSTER } from './s1.data';

/** Landing del Simpliseedty S1 */
@Component({
  selector: 'app-s1',
  standalone: true,
  imports: [
    ScrollToDirective, TranslateModule,
    NavbarComponent, HeroComponent, MechanismComponent, SpecsComponent,
    FilmComponent, GroupFactsComponent, ContactComponent, FooterComponent,
  ],
  templateUrl: './s1.component.html'
})
export class S1Component implements OnInit {

  /** ============ @INJECTS ============ */
  private TRANSLATE: TranslateService = inject(TranslateService);
  private SeoSrv: SeoService = inject(SeoService);
  private ContactSrv: ContactService = inject(ContactService);
  private LangSrv: LangService = inject(LangService);


  /** ============ @VARIABLES ============ */
  public readonly lang = this.LangSrv.current;
  public readonly langItems = this.LangSrv.itemsFor('S1');

  public readonly nav = S1_NAV;
  public readonly footerLinks = S1_FOOTER_LINKS;
  public readonly steps = S1_STEPS;
  public readonly specRows = S1_SPEC_ROWS;
  public readonly facts = S1_FACTS;
  public readonly video = S1_VIDEO[this.lang()];
  public readonly poster = S1_VIDEO_POSTER;

  public readonly notes: FeatureNoteConfig[] = S1_NOTES.map((n) => ({
    value: this.TRANSLATE.instant(`S1_PAGE.HERO.NOTES.${n.key}.VALUE`),
    text: this.TRANSLATE.instant(`S1_PAGE.HERO.NOTES.${n.key}.TEXT`),
    side: n.side,
    top: n.top,
    delay: n.delay,
    accent: n.accent,
  }));

  public readonly contactStatus: WritableSignal<SendStatus> = signal('idle');


  /** ============ @METHODS ============ */
  ngOnInit(): void {
    this.SeoSrv.set('S1');
  }

  /** Consulta del formulario: llega por EmailJS al buzón de Simpliseedty */
  public onContact = (payload: ContactPayload): void => {
    this.contactStatus.set('sending');
    this.ContactSrv.send(payload)
      .then(() => this.contactStatus.set('ok'))
      .catch(() => this.contactStatus.set('error'));
  }
}
