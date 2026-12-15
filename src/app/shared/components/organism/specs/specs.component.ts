import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SectionHeadComponent } from '../../molecules/section-head/section-head.component';
import { ButtonPillComponent } from '../../atoms/button-pill/button-pill.component';

/**
 * Ficha técnica: encabezado con el botón a la derecha; abajo, la figura con la cota y la ficha.
 * En desktop la figura entra entera en la ventana y queda fija mientras se lee la ficha.
 */
@Component({
  selector: 'app-specs',
  standalone: true,
  imports: [TranslateModule, SectionHeadComponent, ButtonPillComponent],
  templateUrl: './specs.component.html'
})
export class SpecsComponent {
  /** Claves de S1_PAGE.SPECS.ROWS, en el orden de la ficha */
  @Input({ required: true }) rows!: string[];
}
