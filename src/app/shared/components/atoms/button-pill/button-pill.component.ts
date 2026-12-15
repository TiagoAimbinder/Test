import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ScrollToDirective } from '../../../directives/scroll-to.directive';
import { IconComponent } from '../icon/icon.component';
import { ButtonPillConfig } from './button-pill.model';

/** Botón píldora con flecha: el primario de todo el sitio */
@Component({
  selector: 'app-button-pill',
  standalone: true,
  imports: [NgTemplateOutlet, ScrollToDirective, IconComponent],
  templateUrl: './button-pill.component.html',
  host: { class: 'contents' }
})
export class ButtonPillComponent {

  private readonly DEFAULT_CONFIG: ButtonPillConfig = {
    label: '',
    size: 'large',
    section: undefined,
    typebutton: 'button',
    disabled: false,
    hideIconOnMobile: false,
    stretchOnMobile: false,
  };

  private _config: ButtonPillConfig = { ...this.DEFAULT_CONFIG };

  @Input() set config(value: Partial<ButtonPillConfig> | null | undefined) {
    this._config = { ...this.DEFAULT_CONFIG, ...(value || {}) };
  }

  get config(): ButtonPillConfig {
    return this._config;
  }

  @Output() buttonClick = new EventEmitter<void>();

  onClick(): void {
    if (!this.config.disabled) this.buttonClick.emit();
  }

  get pillClasses(): string {
    const c = this.config;
    const base = [
      'group inline-flex items-center rounded-full border-0 bg-s1 font-extrabold leading-[1.2] text-white no-underline',
      'cursor-pointer transition-colors duration-200 hover:bg-s1-hover hover:text-white',
      'disabled:cursor-progress disabled:opacity-60',
    ];
    const SIZE = {
      large: 'min-h-14 gap-3.5 py-1.5 pr-[7px] pl-[26px] text-[1rem]',
      small: c.hideIconOnMobile
        ? 'min-h-[42px] gap-2.5 px-4 py-1 text-[.9375rem] desk:py-1 desk:pr-[5px] desk:pl-[18px]'
        : 'min-h-[42px] gap-2.5 py-1 pr-[5px] pl-[18px] text-[.9375rem]',
    };
    const stretch = c.stretchOnMobile ? 'justify-between desk:justify-start' : '';
    return [...base, SIZE[c.size], stretch].join(' ');
  }

  get circleClasses(): string {
    const c = this.config;
    const size = c.size === 'large' ? 'size-[42px]' : 'size-8';
    const hide = c.size === 'small' && c.hideIconOnMobile ? 'hidden desk:grid' : 'grid';
    return `${hide} ${size} flex-none place-items-center rounded-full bg-white text-s1 transition-transform duration-300 ease-out group-hover:translate-x-[2px] group-disabled:translate-x-0 motion-reduce:transition-none`;
  }

  get iconClasses(): string {
    return this.config.size === 'large' ? 'size-[18px]' : 'size-[15px]';
  }
}
