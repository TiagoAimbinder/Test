/** Campos del template de EmailJS (template_lu9nxc4) */
export interface ContactPayload {
  nombre: string;
  telefono: string;
  email: string;
  mensaje: string;
}

/** Estado de un envío, para formularios */
export type SendStatus = 'idle' | 'sending' | 'ok' | 'error';

/** Dato que deja alguien en la lista de espera del S2 */
export interface WaitlistContact {
  value: string;
  kind: 'email' | 'tel';
}
