import type { M264Text } from '../catalog';
import { bottomEnd } from './bottom-end/de';
import { oilTiming } from './oil-timing/de';
import { topEnd } from './top-end/de';
import { fuelAir } from './fuel-air/de';
import { exhaust } from './exhaust/de';
import { ancillaries } from './ancillaries/de';
import { wiring } from './wiring/de';

const text: M264Text = {
  name: 'Mercedes-Benz M264',
  tagline:
    'Der Turbo-Vierzylinder des GLE 350 von 2020, Motor 264.920: 255 hp (190 kW) aus zwei Litern, mit zwei Höhen für den Ventilhub.',
  specs: [
    ['Motorcode', 'M264 E20 (264.920)'],
    ['Hubraum', '1.991 cm³'],
    ['Bohrung × Hub', '83,0 × 92,0 mm'],
    ['Verdichtung', '10,5 : 1'],
    ['Leistung', '255 hp bei 5.800–6.100/min'],
    ['Drehmoment', '370 Nm bei 1.800–4.000/min'],
    ['Höchstdrehzahl', '6.500/min'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Luft',
    block: 'Block',
  },
  noteTitle: 'Besonders am M264',
  primer: {
    title: 'So zündet ein Turbo-Benzinmotor',
    steps: [
      ['Ansaugen.', 'Der Turbo drückt Luft in den Zylinder. Bei wenig Last öffnen die Einlassventile nur ein Stück.'],
      [
        'Verdichten.',
        'Der Kolben presst das Gemisch im Verhältnis 10,5:1 zusammen. Die Düse spritzt Kraftstoff von der Mitte senkrecht nach unten.',
      ],
      [
        'Arbeiten.',
        'Ein Funke entzündet das Gemisch. Alle 180° Kurbelwinkel folgt der nächste Zylinder, in der Folge 1-3-4-2.',
      ],
      ['Ausstoßen.', 'Das heiße Gas treibt die Turbine an. Je zwei Zylinder haben ihren eigenen Weg dorthin.'],
    ],
    noteTitle: 'Wozu die Nocken verschiebbar sind',
    note: 'Bei Teillast verschwendet ein Motor Arbeit, weil er Luft an der geschlossenen Drosselklappe vorbeisaugt. Ein niedriger Nocken öffnet die Einlassventile weniger weit, und die Klappe kann weiter offen bleiben. Für volle Leistung schiebt ein Stift zwei Hülsen innerhalb einer Umdrehung auf die hohen Nocken.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  repairNote:
    'Die Angaben unter „Reparatur“ stammen aus der Werkstattzeitschrift StarTuned von Mercedes-Benz, aus Servicemitteilungen und aus einem Rückruf bei der US-Behörde NHTSA. Teilenummern und viele Formen stammen aus den Zeichnungen des Mercedes-Teilekatalogs und von Fotos eines echten Motors. Wo der M274 genannt ist, stammen sie aus dem Handbuch dieses direkten Vorgängers und sind für den M264 zu prüfen. Die Reihenfolge beim Ausbau folgt diesem Modell. Drehmomente, Ölmenge und Spiele fehlen, wenn keine offizielle Quelle sie nennt. Arbeite nur nach der Reparaturanleitung in XENTRY.',
  parts: { ...bottomEnd, ...oilTiming, ...topEnd, ...fuelAir, ...exhaust, ...ancillaries },
  wiring,
};

export default text;
