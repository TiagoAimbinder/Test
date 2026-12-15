import { afterNextRender, Component, ElementRef, Input, signal, WritableSignal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../atoms/icon/icon.component';
import { SeedFieldDirective } from '../../../directives/seed-field.directive';
import { ModelPanelConfig } from './model-panel.model';

/**
 * Un modelo de la pantalla de entrada: letra gigante de fondo, semillas que suben, render y texto.
 * Se enciende con hover o foco de teclado. En pantallas táctiles queda encendido, con menos semillas.
 * Lo que se proyecta (por ejemplo, el "Avisarme cuando salga") va debajo de la frase.
 */
@Component({
  selector: 'app-model-panel',
  standalone: true,
  imports: [NgTemplateOutlet, RouterLink, IconComponent, SeedFieldDirective],
  templateUrl: './model-panel.component.html',
  host: { class: 'block min-h-0' }
})
export class ModelPanelComponent {

  constructor(private EL: ElementRef<HTMLElement>) {
    afterNextRender(() => {
      this.canHover = window.matchMedia('(hover: hover)').matches;
      if (!this.canHover) {
        this.intensity.set(.45);
        this.on.set(true);
      }
    });
  }

  /** ============ @VARIABLES ============ */
  @Input({ required: true }) config!: ModelPanelConfig;

  public readonly on: WritableSignal<boolean> = signal(false);
  public readonly intensity: WritableSignal<number> = signal(1);
  private canHover = false;

  public readonly panelClasses: string = [
    'group relative isolate flex h-full items-center justify-center gap-5 overflow-hidden px-gutter py-5 text-inherit no-underline',
    'desk:flex-col desk:justify-end desk:gap-[clamp(16px,3svh,32px)] desk:pt-6 desk:pb-[clamp(32px,6svh,64px)]',
    'max-desk:[@media(max-height:700px)]:py-3',
  ].join(' ');


  /** ============ @METHODS ============ */
  public onEnter = (): void => {
    if (this.canHover) this.on.set(true);
  }

  /** Sigue encendido mientras el foco esté adentro (por ejemplo, escribiendo el mail en el S2) */
  public onLeave = (): void => {
    if (this.canHover && !this.EL.nativeElement.contains(document.activeElement)) this.on.set(false);
  }

  public onFocusIn = (): void => {
    this.on.set(true);
  }

  public onFocusOut = (event: FocusEvent): void => {
    const host = this.EL.nativeElement;
    if (this.canHover && !host.contains(event.relatedTarget as Node | null) && !host.matches(':hover')) this.on.set(false);
  }
}
