// Sections 4 and 5. Facts from build.py; the sentences are new and listed in PENDIENTES.md for review.
import type { Lang } from '../lib/ui';

export const specialities: Record<Lang, { title: string; lines: { name: string; text: string; href: string; proof: string }[]; also: string; alsoLink: string }> = {
  en: {
    title: 'What I specialize in',
    lines: [
      { name: 'Web apps and internal tools', text: 'Dashboards, booking, billing and tracking systems that replace the spreadsheet your team has outgrown.', href: '#ciclatambo', proof: 'See CiclaTambo' },
      { name: 'AI agents with rules you can audit', text: 'Assistants for WhatsApp or the web that answer, sort and act, with written rules on anything sensitive.', href: '#iris', proof: 'See IRIS' },
      { name: 'Industrial systems and IoT', text: 'Sensors, controllers and the software that turns their readings into decisions.', href: '#factory', proof: 'See Smart Factory' },
    ],
    also: 'I also build Android and cross-platform apps that keep working offline.', alsoLink: 'See the pain app',
  },
  es: {
    title: 'En qué me especializo',
    lines: [
      { name: 'Aplicaciones web y herramientas internas', text: 'Sistemas de reservas, cobros y seguimiento que reemplazan el Excel que ya les quedó chico.', href: '#ciclatambo', proof: 'Ver CiclaTambo' },
      { name: 'Agentes de IA con reglas que puedes auditar', text: 'Asistentes para WhatsApp o la web que responden, ordenan y actúan, con reglas escritas para todo lo delicado.', href: '#iris', proof: 'Ver IRIS' },
      { name: 'Sistemas industriales e IoT', text: 'Sensores, controladores y el software que convierte sus lecturas en decisiones.', href: '#factory', proof: 'Ver Smart Factory' },
    ],
    also: 'También hago apps para Android y multiplataforma que siguen funcionando sin conexión.', alsoLink: 'Ver la app del dolor',
  },
};

export const about: Record<Lang, { title: string; paragraphs: string[]; photoAlt: string }> = {
  en: {
    title: 'About me',
    paragraphs: [
      'I’m a full-stack developer in Arequipa, Peru. I study Systems Engineering at UNSA and Electronics and Industrial Automation at Tecsup.',
      'I have worked as a full-stack developer at Lambda Agencia de Contenidos and as a researcher at CiTeSoft, UNSA. I build web apps, AI agents and industrial systems, and I take freelance and remote work.',
    ],
    photoAlt: 'Edson Subia giving a talk',
  },
  es: {
    title: 'Sobre mí',
    paragraphs: [
      'Soy desarrollador full stack en Arequipa, Perú. Estudio Ingeniería de Sistemas en la UNSA y Electrónica y Automatización Industrial en Tecsup.',
      'He trabajado como desarrollador full stack en Lambda Agencia de Contenidos y como investigador en CiTeSoft, UNSA. Hago aplicaciones web, agentes de IA y sistemas industriales, y tomo trabajos freelance y remotos.',
    ],
    photoAlt: 'Edson Subia dando una charla',
  },
};
