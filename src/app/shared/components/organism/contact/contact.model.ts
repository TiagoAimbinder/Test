import { ContactPayload } from '../../../../core/models/contact.model';

export type ContactField = keyof ContactPayload;

export interface ContactFieldConfig {
  name: ContactField;
  /** Clave de traducción del label */
  label: string;
  /** Clave de traducción del placeholder */
  placeholder?: string;
  type: 'text' | 'tel' | 'email' | 'textarea';
  autocomplete?: string;
  /** Ocupa las dos columnas en desktop */
  full: boolean;
}
