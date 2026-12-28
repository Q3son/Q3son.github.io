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

// The words are the author's own; each link goes to the project that shows it, one link per destination.
export const about: Record<Lang, { title: string; paragraphs: string[]; studies: string; photoAlt: string }> = {
  en: {
    title: 'I like ideas you can touch.',
    paragraphs: [
      'I bring software and hardware together so that what I imagine ends up in the hands of the people who need it. I usually start with the bare minimum: a US$36 <a href="#geosentry">sensor</a> where commercial equipment costs US$1,500, an <a href="#pain">app</a> that works with no signal, rice <a href="#ciclatambo">straw</a> that was going to be burned.',
      'I rarely do my best work alone. I’ve led student teams who discovered, by building, skills they didn’t know they had. I enjoy that moment as much as seeing the project work.',
      'I want technology to arrive first where it usually arrives last: a small <a href="#rimay">mine</a>, a <a href="#rikuy">school</a> without a lab, an emergency ward.',
    ],
    studies: 'Systems Engineering at UNSA. Electronics and Industrial Automation at TECSUP. Arequipa, Peru.',
    photoAlt: 'Edson Subia giving a talk',
  },
  es: {
    title: 'Me gustan las ideas que se pueden tocar.',
    paragraphs: [
      'Uno software y hardware para que lo que imagino termine en manos de quien lo necesita. Casi siempre empiezo con lo mínimo: un <a href="#geosentry">sensor</a> de US$36 donde los equipos comerciales cuestan US$1,500, una <a href="#pain">app</a> que funciona sin señal, <a href="#ciclatambo">pajilla</a> de arroz que se iba a quemar.',
      'Lo mejor casi nunca lo hago solo. He liderado equipos de estudiantes que descubrieron, construyendo, habilidades que no sabían que tenían. Ver ese momento me gusta tanto como ver funcionar el proyecto.',
      'Quiero que la tecnología llegue primero adonde casi siempre llega al final: una <a href="#rimay">mina</a> pequeña, un <a href="#rikuy">colegio</a> sin laboratorio, una sala de emergencia.',
    ],
    studies: 'Ingeniería de Sistemas en la UNSA. Electrónica y Automatización Industrial en TECSUP. Arequipa, Perú.',
    photoAlt: 'Edson Subia dando una charla',
  },
};
