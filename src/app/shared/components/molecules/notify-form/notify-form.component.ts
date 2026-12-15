import { Component, ElementRef, EventEmitter, Input, Output, ViewChild, signal, WritableSignal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { IconComponent } from '../../atoms/icon/icon.component';
import { SendStatus, WaitlistContact } from '../../../../core/models/contact.model';

/** Mensaje bajo el campo: clave de NOTIFY_COMP y si es un error */
interface NotifyMessage {
  key: string;
  invalid: boolean;
}

/**
 * "Avisarme cuando salga": arranca como un link y, al tocarlo, se abre en un campo subrayado
 * para dejar un mail o un teléfono. Valida el dato y emite el contacto; el envío lo hace el contenedor.
 */
@Component({
  selector: 'app-notify-form',
  standalone: true,
  imports: [TranslateModule, IconComponent],
  templateUrl: './notify-form.component.html',
  host: { class: 'block w-[min(19rem,100%)]' }
})
export class NotifyFormComponent {

  /** ============ @VARIABLES ============ */
  @ViewChild('field') private field?: ElementRef<HTMLInputElement>;

  public readonly open: WritableSignal<boolean> = signal(false);
  public readonly done: WritableSignal<boolean> = signal(false);
  public readonly message: WritableSignal<NotifyMessage | null> = signal(null);
  public value = '';

  private _status: SendStatus = 'idle';

  @Input() set status(value: SendStatus) {
    this._status = value;
    if (value === 'sending') this.message.set({ key: 'NOTIFY_COMP.SENDING', invalid: false });
    if (value === 'error') this.message.set({ key: 'NOTIFY_COMP.ERROR', invalid: true });
    if (value === 'ok') {
      this.value = '';
      this.done.set(true);
      this.message.set({ key: 'NOTIFY_COMP.OK', invalid: false });
    }
  }

  get status(): SendStatus {
    return this._status;
  }

  @Output() submitContact = new EventEmitter<WaitlistContact>();


  /** ============ @METHODS ============ */

  /** El link se transforma en el campo, con el cursor listo para escribir */
  public onOpen = (): void => {
    this.open.set(true);
    setTimeout(() => this.field?.nativeElement.focus());
  }

  public onInput = (value: string): void => {
    this.value = value;
    if (this.message()?.invalid) this.message.set(null);
  }

  public onSubmit = (event: Event): void => {
    event.preventDefault();
    if (this.status === 'sending') return;

    const value = this.value.trim();
    const kind = this.kindOf(value);
    if (!kind) {
      this.message.set({ key: value ? 'NOTIFY_COMP.BAD' : 'NOTIFY_COMP.EMPTY', invalid: true });
      this.field?.nativeElement.focus();
      return;
    }
    this.submitContact.emit({ value, kind });
  }

  /** Mail válido, o teléfono con al menos 8 números */
  private kindOf = (value: string): WaitlistContact['kind'] | null => {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'email';
    if (/^[0-9+()\s-]+$/.test(value) && value.replace(/\D/g, '').length >= 8) return 'tel';
    return null;
  }
}
