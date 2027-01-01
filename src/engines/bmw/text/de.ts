import type { BmwText } from '../catalog';
import { ancillaries } from './ancillaries/de';
import { bottomEnd } from './bottom-end/de';
import { fuelAir } from './fuel-air/de';
import { timing } from './timing/de';
import { topEnd } from './top-end/de';
import { wiring } from './wiring/de';

const text: BmwText = {
  name: 'BMW S54 Reihensechser',
  tagline: 'Der Benziner des M3 E46: sechs Drosselklappen, 8.000 U/min und kein Turbolader.',
  specs: [
    ['Motorcode', 'S54B32'],
    ['Hubraum', '3.246 cm³'],
    ['Bohrung × Hub', '87 × 91 mm'],
    ['Verdichtung', '11,5 : 1'],
    ['Leistung', '343 PS bei 7.900/min'],
    ['Höchstdrehzahl', '8.000/min'],
    ['Zündfolge', '1-5-3-6-2-4'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Luft',
    block: 'Block',
  },
  noteTitle: 'Besonders am S54',
  primer: {
    title: 'So zündet ein drehfreudiger Sechszylinder',
    steps: [
      [
        'Ansaugen.',
        'Der Kolben saugt Luft durch seine eigene Drosselklappe an, ein Einspritzventil gibt Kraftstoff dazu.',
      ],
      ['Verdichten.', 'Das Gemisch wird 11,5:1 verdichtet, nahe an der Grenze für Benzin.'],
      ['Arbeiten.', 'Ein Funke zündet es. Alle 120° Kurbelwinkel ist der nächste Zylinder an der Reihe.'],
      ['Ausstoßen.', 'Das Gas geht durch ein eigenes Rohr hinaus, im Takt mit seinen Nachbarn.'],
    ],
    noteTitle: 'Warum er so ruhig läuft',
    note: 'Die Kolben 1 und 6, 2 und 5, 3 und 4 bewegen sich paarweise. Ihre Kräfte heben sich vollständig auf, darum braucht ein Reihensechser selbst bei 8.000 U/min keine Ausgleichswellen.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  repairNote:
    'Die Angaben unter „Reparatur“ stammen aus der Schulungsunterlage von BMW of North America zum S54B32, aus den BMW-Service-Mitteilungen SI B11 02 03 und SI B11 04 04 und aus BMWs Teilekatalog für den M3 E46. Die Reihenfolge beim Ausbau folgt diesem Modell. Werte ohne eine solche Quelle fehlen. Arbeite nur mit BMWs Reparaturanleitung für dein Auto.',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
