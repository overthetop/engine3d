import type { AudiText } from '../catalog';
import { bottomEnd } from './bottom-end/de';
import { timing } from './timing/de';
import { topEnd } from './top-end/de';
import { fuelAir } from './fuel-air/de';
import { ancillaries } from './ancillaries/de';
import { wiring } from './wiring/de';

const text: AudiText = {
  name: 'Audi 2.0 TFSI (EA888)',
  tagline: 'Der Vierzylinder-Turbo des Audi A4 von 2017 für die USA, Motorkennbuchstabe CYMC: 252 PS aus zwei Litern.',
  specs: [
    ['Motorkennbuchstabe', 'CYMC (EA888 Gen. 3)'],
    ['Hubraum', '1.984 cm³'],
    ['Bohrung × Hub', '82,5 × 92,8 mm'],
    ['Verdichtung', '9,6 : 1'],
    ['Leistung', '252 PS (185 kW) bei 5.000–6.000/min'],
    ['Drehmoment', '370 Nm bei 1.600–4.500/min'],
    ['Öl mit Filter', '5,2 Liter, VW 502 00 oder 504 00'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Luft',
    block: 'Block',
  },
  noteTitle: 'Besonders am EA888',
  primer: {
    title: 'So zündet ein Benziner mit Turbolader',
    steps: [
      ['Ansaugen.', 'Der Turbolader drückt Luft in den Zylinder, das Einspritzventil sprüht Benzin direkt hinein.'],
      ['Verdichten.', 'Der Kolben verdichtet das Gemisch 9,6:1. Bei mehr würde es unter Ladedruck klopfen.'],
      ['Arbeiten.', 'Ein Funke zündet es. Alle 180° Kurbelwinkel folgt der nächste Zylinder, in der Folge 1-3-4-2.'],
      [
        'Ausstoßen.',
        'Das heiße Gas trifft schon im Zylinderkopf das der anderen Zylinder und treibt den Turbolader an.',
      ],
    ],
    noteTitle: 'Warum er zwei Ausgleichswellen braucht',
    note: 'In einem Vierzylinder halten alle Kolben im selben Moment an, und das schüttelt den Motor zweimal pro Umdrehung. Zwei Wellen mit einseitigen Gewichten drehen doppelt so schnell und halten dagegen.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  repairNote:
    'Die Angaben unter „Reparatur“ stammen aus Audis Schulungsheften 920163 und 920243, den Füllmengen- und Wartungstabellen für 2017 und aus Service-Mitteilungen. Die Reihenfolge beim Ausbau folgt diesem Modell und beim Zylinderkopf der Anleitung von Volkswagen für den Schwestermotor. Drehmomente und Spiele fehlen, weil es für den Motorkennbuchstaben CYMC keine frei zugängliche offizielle Quelle gibt. Arbeite nur mit Audis Reparaturleitfaden.',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
