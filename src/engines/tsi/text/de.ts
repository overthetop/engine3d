import type { TsiText } from '../catalog';
import { bottomEnd } from './bottom-end/de';
import { ancillaries } from './ancillaries/de';
import { topEnd } from './top-end/de';
import { wiring } from './wiring/de';

const text: TsiText = {
  name: 'Volkswagen 1.5 TSI evo2 Hybrid',
  tagline: 'Der Benzinmotor der Vollhybride Golf und T-Roc: 1,5 Liter, Turbo, zusammen mit dem Elektroantrieb 170 PS.',
  specs: [
    ['Hubraum', '1.498 cm³'],
    ['Bohrung × Hub', '74,5 × 85,9 mm'],
    ['Verdichtung', '12,5 : 1'],
    ['Motor', '110 kW (150 PS) bei 4.300/min'],
    ['Drehmoment', '250 Nm ab 1.750/min'],
    ['Gesamter Antrieb', '125 kW (170 PS), 310 Nm'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Drehend',
    topend: 'Kopf & Steuerung',
    fuel: 'Kraftstoff & Luft',
    block: 'Block & Kühlung',
  },
  noteTitle: 'Das Besondere am evo2',
  repairNote:
    'Anzugsmomente, Spiele und Füllmengen fehlen hier, weil es für diesen Motor keine freie offizielle Quelle gibt. Die Reihenfolge ist die dieses Modells, nicht die von Volkswagen. Arbeite nur mit dem Reparaturleitfaden aus erWin.',
  primer: {
    title: 'Wie der Miller-Zyklus Kraftstoff spart',
    steps: [
      [
        'Ansaugen.',
        'Die Einlassventile schließen früh, bis zu 70° bevor der Kolben unten ist. Danach dehnt sich die Luft aus und kühlt ab.',
      ],
      ['Verdichten.', 'Das kühle Gemisch wird 12,5:1 verdichtet, ohne zu klopfen. Das ist viel für einen Turbomotor.'],
      [
        'Arbeiten.',
        'Das Gas dehnt sich weiter aus, als es verdichtet wurde. So wird mehr Wärme zu Arbeit. Die Folge ist 1-3-4-2.',
      ],
      [
        'Ausstoßen.',
        'Das Gas verlässt den Kopf durch einen eingebauten Krümmer und treibt einen Turbo mit verstellbaren Schaufeln an.',
      ],
    ],
    noteTitle: 'Woher die Formen kommen',
    note: 'Pressematerial von Volkswagen und ein Schulungsheft zur US-Version dieses Motors zeigen die meisten Teile. Bohrung, Hub und Ventilwinkel sind genau. Andere Maße sind geschätzt. Bei jedem Teil steht, wie gut es belegt ist.',
    hint: 'Wähle ein Teil, um zu sehen, was es tut und was vorher ausgebaut werden muss.',
  },
  parts: { ...bottomEnd, ...topEnd, ...ancillaries },
  wiring,
};

export default text;
