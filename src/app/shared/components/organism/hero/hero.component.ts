import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FeatureNoteComponent } from '../../molecules/feature-note/feature-note.component';
import { FeatureNoteConfig } from '../../molecules/feature-note/feature-note.model';
import { ButtonPillComponent } from '../../atoms/button-pill/button-pill.component';
import { LinkArrowComponent } from '../../atoms/link-arrow/link-arrow.component';

/**
 * Hero: el S1 en grande sobre el lote de noche, con el "S1" gigante detrás y las anotaciones de plano técnico.
 * Al cargar, el S1 se asienta, el "S1" sube desde el campo y las anotaciones se dibujan (una sola vez, solo CSS).
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [TranslateModule, FeatureNoteComponent, ButtonPillComponent, LinkArrowComponent],
  templateUrl: './hero.component.html'
})
export class HeroComponent {
  @Input({ required: true }) notes!: FeatureNoteConfig[];
}
