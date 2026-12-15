import { Component, EventEmitter, Input, Output, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { SectionHeadComponent } from '../../molecules/section-head/section-head.component';
import { ButtonPillComponent } from '../../atoms/button-pill/button-pill.component';
import { ContactPayload, SendStatus } from '../../../../core/models/contact.model';
import { ContactField, ContactFieldConfig } from './contact.model';

/**
 * Contacto: canales directos y formulario de consulta.
 * Valida y emite la consulta; el envío lo hace el contenedor, que devuelve el estado por `status`.
 */
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, TranslateModule, SectionHeadComponent, ButtonPillComponent],
  templateUrl: './contact.component.html'
})
export class ContactComponent {

  /** ============ @VARIABLES ============ */
  private _status: SendStatus = 'idle';

  @Input() set status(value: SendStatus) {
    this._status = value;
    // Con la consulta enviada se limpia el formulario; si falla, los datos quedan cargados
    if (value === 'ok') {
      this.form.reset();
      this.shown.set(new Set());
    }
  }

  get status(): SendStatus {
    return this._status;
  }

  @Output() submitForm = new EventEmitter<ContactPayload>();

  public readonly fields: ContactFieldConfig[] = [
    { name: 'nombre', label: 'CONTACT_FORM.NAME', type: 'text', autocomplete: 'name', full: false },
    { name: 'telefono', label: 'CONTACT_FORM.PHONE', placeholder: 'CONTACT_FORM.PHONE_PH', type: 'tel', autocomplete: 'tel', full: false },
    { name: 'email', label: 'CONTACT_FORM.EMAIL', type: 'email', autocomplete: 'email', full: true },
    { name: 'mensaje', label: 'CONTACT_FORM.MESSAGE', placeholder: 'CONTACT_FORM.MESSAGE_PH', type: 'textarea', full: true },
  ];

  public readonly form = new FormGroup({
    nombre: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    telefono: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^[0-9+()\s-]{6,}$/)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    mensaje: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  /** Campos con el error a la vista: al salir del campo con algo escrito, o al enviar */
  public readonly shown: WritableSignal<Set<ContactField>> = signal(new Set());


  /** ============ @METHODS ============ */

  /** Clave del mensaje de error del campo, o null si está bien o todavía no se muestra */
  public errorOf = (name: ContactField): string | null => {
    if (!this.shown().has(name)) return null;
    const errors = this.form.controls[name].errors;
    if (!errors) return null;
    if (errors['required']) return 'CONTACT_FORM.ERRORS.REQUIRED';
    if (errors['email']) return 'CONTACT_FORM.ERRORS.EMAIL';
    if (errors['pattern']) return 'CONTACT_FORM.ERRORS.TEL';
    return null;
  }

  public onBlur = (name: ContactField): void => {
    if (this.form.controls[name].value) this.show([name]);
  }

  public onSubmit = (): void => {
    if (this.status === 'sending') return;
    this.show(this.fields.map((f) => f.name));

    const firstBad = this.fields.find((f) => this.form.controls[f.name].invalid);
    if (firstBad) {
      document.getElementById(firstBad.name)?.focus();
      return;
    }
    this.submitForm.emit(this.form.getRawValue());
  }

  private show = (names: ContactField[]): void => {
    this.shown.update((set) => new Set([...set, ...names]));
  }
}
