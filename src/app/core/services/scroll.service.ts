import { DOCUMENT, Location } from '@angular/common';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {

  /** ============ @INJECTS ============ */
  private DOC: Document = inject(DOCUMENT);
  private LOCATION: Location = inject(Location);


  /** ============ @METHODS ============ */

  /**
   * Scroll suave a una sección por id, sin tocar la URL (no agrega #seccion).
   * La sección queda justo debajo del header fijo y recibe el foco, para que el teclado siga desde ahí.
   */
  public toSection = (id: string): void => {
    this.clearHash();
    if (id === 'top') return this.toY(0);

    const section = this.DOC.getElementById(id);
    if (!section) return;
    this.toElement(section, -60);

    if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  }

  /** Scroll a un elemento, debajo del header fijo y con un margen extra opcional */
  public toElement = (element: HTMLElement, extraOffset = 0): void => {
    const top = element.getBoundingClientRect().top + window.scrollY - this.headerHeight() - extraOffset;
    this.toY(top);
  }

  /** Alto del header fijo (--header-h: 72px en desktop, 64px en mobile) */
  public headerHeight = (): number => {
    const value = parseInt(getComputedStyle(this.DOC.documentElement).getPropertyValue('--header-h'), 10);
    return Number.isNaN(value) ? 0 : value;
  }

  /** Si se entró con un link compartido (/es/s1#contacto), saca el # de la URL sin recargar */
  private clearHash = (): void => {
    const path = this.LOCATION.path(true);
    if (path.includes('#')) this.LOCATION.replaceState(path.split('#')[0]);
  }

  private toY = (top: number): void => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }
}
