// Interface words that the previous site did not have.
export const ui = {
  en: {
    work: 'Work', about: 'About', contact: 'Contact', other: 'ES', otherName: 'Español', nav: 'Main', github: 'GitHub', linkedin: 'LinkedIn',
  },
  es: {
    work: 'Proyectos', about: 'Sobre mí', contact: 'Contacto', other: 'EN', otherName: 'English', nav: 'Principal', github: 'GitHub', linkedin: 'LinkedIn',
  },
} as const;
export type Lang = keyof typeof ui;
