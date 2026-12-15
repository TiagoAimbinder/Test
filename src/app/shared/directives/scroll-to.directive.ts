import { Directive, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ScrollService } from '../../core/services/scroll.service';

/**
 * Link a una sección de la página: <a appScrollTo="contacto">.
 * Hace scroll suave sin ensuciar la URL. El href queda armado (/es/s1#contacto)
 * para abrir en otra pestaña o copiar el link.
 */
@Directive({
  selector: 'a[appScrollTo]',
  standalone: true,
  host: {
    '[attr.href]': 'href',
    '(click)': 'onClick($event)',
  }
})
export class ScrollToDirective {

  /** ============ @INJECTS ============ */
  private ROUTER: Router = inject(Router);
  private ScrollSrv: ScrollService = inject(ScrollService);


  /** ============ @VARIABLES ============ */
  /** Id de la sección destino (producto, especificaciones, contacto, top, main) */
  @Input({ required: true }) appScrollTo!: string;

  get href(): string {
    return `${this.ROUTER.url.split('#')[0]}#${this.appScrollTo}`;
  }


  /** ============ @METHODS ============ */
  onClick(event: MouseEvent): void {
    // Ctrl/Cmd + click o click del medio: que el navegador abra la pestaña nueva
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    this.ScrollSrv.toSection(this.appScrollTo);
  }
}
