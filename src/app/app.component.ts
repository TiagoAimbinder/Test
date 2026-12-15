import { Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html'
})
export class AppComponent {

  /** ============ @INJECTS ============ */
  private SCROLLER: ViewportScroller = inject(ViewportScroller);

  constructor() {
    // Las secciones quedan debajo del header fijo al ir a un ancla
    this.SCROLLER.setOffset(() => {
      if (typeof window === 'undefined') return [0, 0];
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10);
      return [0, Number.isNaN(headerH) ? 0 : headerH];
    });
  }
}
