import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LogoComponent } from '../../atoms/logo/logo.component';
import { LangSwitchComponent } from '../../atoms/lang-switch/lang-switch.component';
import { LangSwitchItem } from '../../atoms/lang-switch/lang-switch.model';
import { Lang } from '../../../../core/models/lang.model';

/**
 * Header de la pantalla de entrada: "Simpliseedty | una marca de BPB Group" e idiomas.
 * "una marca de" + logo van juntos: si no entran al lado del wordmark, bajan los dos de renglón.
 */
@Component({
  selector: 'app-pick-header',
  standalone: true,
  imports: [RouterLink, TranslateModule, LogoComponent, LangSwitchComponent],
  templateUrl: './pick-header.component.html',
  host: { class: 'mx-auto flex h-header w-full max-w-wrap flex-none items-center justify-between gap-2.5 px-gutter desk:gap-6' }
})
export class PickHeaderComponent {
  @Input({ required: true }) lang!: Lang;
  @Input({ required: true }) langItems!: LangSwitchItem[];
  @Input({ required: true }) homeLink!: string;
}
