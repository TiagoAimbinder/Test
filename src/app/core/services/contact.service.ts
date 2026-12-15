import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { environment } from '../../../env/environment';
import { ContactPayload, WaitlistContact } from '../models/contact.model';
import { Lang } from '../models/lang.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  /** ============ @VARIABLES ============ */
  private readonly CFG = environment.emailjs;


  /** ============ @METHODS ============ */

  /** Consulta del formulario de la landing */
  public send = (payload: ContactPayload): Promise<unknown> => {
    return emailjs.send(this.CFG.serviceId, this.CFG.templateId, { ...payload }, { publicKey: this.CFG.publicKey });
  }

  /**
   * Lista de espera del S2: usa el mismo template que la consulta, para no tocarlo.
   * Llega al mismo buzón con el nombre "Lista de espera S2".
   */
  public joinWaitlist = (contact: WaitlistContact, lang: Lang): Promise<unknown> => {
    return this.send({
      nombre: 'Lista de espera S2',
      email: contact.kind === 'email' ? contact.value : '',
      telefono: contact.kind === 'tel' ? contact.value : '',
      mensaje: `Avisame cuando salga el Simpliseedty S2. Contacto: ${contact.value}${lang === 'en' ? ' (página en inglés)' : ''}`,
    });
  }
}
