import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SectionHeadComponent } from '../../molecules/section-head/section-head.component';

/** Video institucional, con sonido y sin autoplay */
@Component({
  selector: 'app-film',
  standalone: true,
  imports: [TranslateModule, SectionHeadComponent],
  template: `
    <section class="border-t border-rule py-[clamp(80px,12vw,160px)]" id="video" aria-labelledby="film-title">
      <div class="mx-auto w-full max-w-wrap px-gutter">
        <app-section-head class="mb-[clamp(40px,6vw,72px)]" titleId="film-title"
          [title]="'S1_PAGE.FILM.TITLE' | translate" [text]="'S1_PAGE.FILM.TEXT' | translate" />
        <div class="relative aspect-video overflow-hidden rounded-xl border border-rule bg-graphite">
          <video class="size-full bg-stage object-contain" controls preload="none" playsinline
            [poster]="poster" [attr.aria-label]="'S1_PAGE.FILM.ARIA' | translate">
            <source [src]="src" type="video/mp4">
          </video>
        </div>
      </div>
    </section>
  `
})
export class FilmComponent {
  @Input({ required: true }) src!: string;
  @Input({ required: true }) poster!: string;
}
