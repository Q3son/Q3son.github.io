// The five featured projects. Numbers, roles and links come from build.py (site.json); only the short lines are new.
import type { Lang } from '../lib/ui';

interface Stop { key: string; anchor: string; name: string; big: string; lines: string; who: string; datum: string; unit: string; alt: string; pos: string }

const shared = {
  factory: { key: 'factory', anchor: 'factory', datum: '28', pos: '94%' },
  ciclatambo: { key: 'ciclatambo', anchor: 'ciclatambo', datum: '10', pos: '86%' },
  pain: { key: 'pain', anchor: 'pain', datum: '191', pos: '74%' },
  iris: { key: 'iris', anchor: 'iris', datum: '26/26', pos: '66%' },
  geosentry: { key: 'geosentry', anchor: 'geosentry', datum: 'US$36–68', pos: '77%' },
};

export const featured: Record<Lang, Stop[]> = {
  en: [
    { ...shared.factory, name: 'Smart Factory', big: 'Run a factory cell from your browser.', lines: 'Two raw materials, sorted by color, machined and counted. I wrote the PLC program, the control panel and the digital twin.', who: 'Design, PLC logic, simulator and interface.', unit: 'sensors in the cell', alt: 'Operator panel of the factory cell with its red emergency stop button, the robot and conveyors behind' },
    { ...shared.ciclatambo, name: 'CiclaTambo', big: 'Proof that a field was not burned.', lines: 'Rice straw is collected for free and turned into biochar. Every batch is tracked from the plot to a public seal with a QR code.', who: 'Founder of Anovum; platform and solution architecture, in a team of five. Working prototype with synthetic data.', unit: 'traced stages per batch', alt: 'A straw bale with a QR seal next to a phone showing the stages of a batch' },
    { ...shared.pain, name: 'Pain assessment app', big: 'Pain checks that don’t get forgotten.', lines: 'Nurses record pain from 0 to 10 in the emergency ward, the app reminds them to reassess and alerts the doctor. It works offline.', who: 'Sole developer. Working prototype in testing, with simulated patients.', unit: 'automated tests', alt: 'Phone with the pain scale from 0 to 10 raised as keys, 8 selected' },
    { ...shared.iris, name: 'IRIS', big: 'An AI agent a bank could audit.', lines: 'The model only reads the language. Written rules decide everything about money, identity and permissions.', who: 'Deployment, model provider integration and pitch, in a team of three.', unit: 'cases solved in simulated evaluation', alt: 'Phone with a conversation where IRIS handles a disputed card charge' },
    { ...shared.geosentry, name: 'GEOSENTRY', big: 'Ground monitoring for mines, at a fraction of the price.', lines: 'Commercial equipment costs US$1,500 or more. Winner of the Mec-Hackathon at PERUMEC 2026.', who: 'Co-founder and technical lead.', unit: 'per monitoring node', alt: 'Illustration of a mountain with monitoring rings' },
  ],
  es: [
    { ...shared.factory, name: 'Smart Factory', big: 'Opera una celda de fábrica desde el navegador.', lines: 'Dos materias primas separadas por color, mecanizadas y contadas. Hice el programa del PLC, el tablero y el gemelo digital.', who: 'Diseño, lógica del PLC, simulador e interfaz.', unit: 'sensores en la celda', alt: 'Tablero de la celda con su botón rojo de paro, con el robot y las fajas detrás' },
    { ...shared.ciclatambo, name: 'CiclaTambo', big: 'La prueba de que una parcela no se quemó.', lines: 'La pajilla de arroz se recoge gratis y se convierte en biochar. Cada lote se sigue desde la parcela hasta un sello público con QR.', who: 'Fundador de Anovum; plataforma y arquitectura de la solución, en un equipo de cinco. Prototipo funcional con datos sintéticos.', unit: 'etapas trazadas por lote', alt: 'Un fardo de pajilla con un sello QR junto a un celular con las etapas de un lote' },
    { ...shared.pain, name: 'App de valoración del dolor', big: 'Que ningún control de dolor se olvide.', lines: 'En Emergencia se registra el dolor de 0 a 10, la app recuerda reevaluar y avisa al médico. Funciona sin conexión.', who: 'Único desarrollador. Prototipo en pruebas, con pacientes simulados.', unit: 'pruebas automatizadas', alt: 'Celular con la escala de dolor de 0 a 10 en relieve, con el 8 marcado' },
    { ...shared.iris, name: 'IRIS', big: 'Un agente de IA que un banco podría auditar.', lines: 'El modelo solo interpreta el lenguaje. Lo que toca dinero, identidad y permisos lo deciden reglas escritas.', who: 'Despliegue, integración del proveedor de IA y pitch, en un equipo de tres.', unit: 'casos resueltos en evaluación simulada', alt: 'Celular con una conversación en la que IRIS atiende un cargo no reconocido' },
    { ...shared.geosentry, name: 'GEOSENTRY', big: 'Monitoreo del terreno en minas por una fracción del precio.', lines: 'Los equipos comerciales cuestan US$1,500 o más. Ganador de la Mec-Hackathon de PERUMEC 2026.', who: 'Cofundador y líder técnico.', unit: 'por nodo de monitoreo', alt: 'Ilustración de una montaña con anillos de monitoreo' },
  ],
};

export const proof: Record<Lang, string> = {
  en: 'First place at Innovathon Mollendo 2026 and Mec-Hackathon PERUMEC 2026. Rank 378 of 8,682 teams at IEEEXtreme 20.0, competing alone.',
  es: 'Primer puesto en Innovathon Mollendo 2026 y Mec-Hackathon PERUMEC 2026. Puesto 378 de 8,682 equipos en IEEEXtreme 20.0, compitiendo solo.',
};
