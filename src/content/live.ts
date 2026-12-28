// The live labels of the cover: signals of the simulated cell, and what they read after an emergency stop.
import type { Lang } from '../lib/ui';

type Label = [name: string, running: string, stopped: string];
export const live: Record<Lang, { running: string; halted: string; sim: string; stop: string; start: string; stopName: string; startName: string; labels: Record<string, Label> }> = {
  en: {
    running: 'Automatic, running', halted: 'Emergency stop', sim: 'Simulated controller and plant', stop: 'STOP', start: 'START', stopName: 'Emergency stop', startName: 'Restart the line',
    labels: {
      S7: ['Sensor', 'part detected', 'part detected'], S9: ['Sensor', 'clear', 'clear'], MC2: ['Robot cell', 'unloading', 'stopped'],
      M5: ['Belt', 'running', 'stopped'], M9: ['Belt', 'stopped', 'stopped'], M3: ['Belt', 'running', 'stopped'],
    },
  },
  es: {
    running: 'Automático, en marcha', halted: 'Paro de emergencia', sim: 'Controlador y planta simulados', stop: 'PARO', start: 'MARCHA', stopName: 'Paro de emergencia', startName: 'Volver a arrancar',
    labels: {
      S7: ['Sensor', 'pieza detectada', 'pieza detectada'], S9: ['Sensor', 'libre', 'libre'], MC2: ['Celda robot', 'descargando', 'detenida'],
      M5: ['Faja', 'en marcha', 'detenida'], M9: ['Faja', 'detenida', 'detenida'], M3: ['Faja', 'en marcha', 'detenida'],
    },
  },
};
