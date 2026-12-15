import type { SocialLink } from './types';

export const links: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/Elcio-Junior', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/elcio-juniorr', icon: 'linkedin' },
  { label: 'E-mail', url: 'mailto:elciojr15@hotmail.com', icon: 'email' },
  // +351 913 442 629 (Portugal), no formato do wa.me: só dígitos, com o código do país
  { label: 'WhatsApp', url: 'https://wa.me/351913442629', icon: 'whatsapp' },
];

/** Agendamento de conversa no Cal.com (link simples, sem script de terceiros). Botões no hero e no contato. */
export const bookingUrl = 'https://cal.com/elcio-junior-ccuu7y/15min';
