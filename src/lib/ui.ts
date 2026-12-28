// Interface words that the previous site did not have.
export const ui = {
  en: {
    work: 'Work', about: 'About', contact: 'Contact', other: 'ES', otherName: 'Español', nav: 'Main', github: 'GitHub', linkedin: 'LinkedIn',
    real: 'Real', software: 'Software', compare: 'Compare the real cell with its software view', pause: 'Pause', play: 'Play',
    coverAlt: 'A sorting cell with conveyors, a robot arm and a machining centre', softAlt: 'The same cell as the controller sees it', index: 'Featured projects', qrAlt: 'QR code made of coloured cubes that leads to the contact section, with the RIMAY mark in the centre', more: 'More detail',
  },
  es: {
    work: 'Proyectos', about: 'Sobre mí', contact: 'Contacto', other: 'EN', otherName: 'English', nav: 'Principal', github: 'GitHub', linkedin: 'LinkedIn',
    real: 'Real', software: 'Software', compare: 'Compara la celda real con su vista de software', pause: 'Pausar', play: 'Reproducir',
    coverAlt: 'Celda de clasificación con fajas, un brazo robótico y un centro de mecanizado', softAlt: 'La misma celda como la ve el controlador', index: 'Proyectos destacados', qrAlt: 'Código QR hecho de cubos de colores que lleva a la sección de contacto, con la marca de RIMAY al centro', more: 'Más detalle',
  },
} as const;
export type Lang = keyof typeof ui;
