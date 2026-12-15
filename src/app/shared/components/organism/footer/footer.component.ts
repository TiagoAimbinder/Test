import { Component, Input } from '@angular/core';
import { ScrollToDirective } from '../../../directives/scroll-to.directive';
import { TranslateModule } from '@ngx-translate/core';
import { LogoComponent } from '../../atoms/logo/logo.component';
import { NavLink } from '../navbar/navbar.model';
import { Lang } from '../../../../core/models/lang.model';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [ScrollToDirective, TranslateModule, LogoComponent],
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  @Input({ required: true }) lang!: Lang;
  @Input({ required: true }) links!: NavLink[];

  public readonly brands: { name: string, url: string }[] = [
    { name: 'BPB Group', url: 'https://bpbargentina.com' },
    { name: 'B&P Motion Solutions', url: 'https://bypmotionsolutions.com' },
    { name: 'B&P Agro Solutions', url: 'https://bypagrosolutions.com' },
  ];
}
