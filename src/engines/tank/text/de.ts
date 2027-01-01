import type { TankText } from '../catalog';
import { bottomEnd } from './bottom-end/de';
import { topEnd } from './top-end/de';
import { camDrive } from './cam-drive/de';
import { cooling } from './cooling/de';
import { oil } from './oil/de';
import { fuel } from './fuel/de';
import { airElectric } from './air-electric/de';
import { wiring } from './wiring/de';

const text: TankText = {
  name: 'AVDS-1790 Panzer-V12',
  tagline:
    'Ein luftgekühlter Diesel mit 29 Litern, zwölf einzelnen Zylindern und zwei Turboladern, gebaut für den Panzer M60.',
  specs: [
    ['Modell', 'AVDS-1790-2CA, 750 PS'],
    ['Hubraum', '1.790 Kubikzoll (29,3 l)'],
    ['Bohrung × Hub', '146,05 × 146,05 mm'],
    ['Verdichtung', '16 : 1'],
    ['Leistung', '750 PS (560 kW) bei 2.400/min'],
    ['Drehmoment', 'etwa 1.800 lb-ft (2.440 Nm)'],
    ['Zündabstand', '30° / 90°'],
    ['Trockengewicht', '4.998 lb (2.267 kg)'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Rotierend',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Luft',
    block: 'Gehäuse & Öl',
  },
  noteTitle: 'Das Besondere an diesem Panzermotor',
  cylinderNames: ['1R', '2R', '3R', '4R', '5R', '6R', '1L', '2L', '3L', '4L', '5L', '6L'],
  primer: {
    title: 'Wie sich zwölf einzelne Zylinder die Arbeit teilen',
    steps: [
      ['Ansaugen.', 'Die Turbolader drücken Luft in den Zylinder, ohne Kühler auf dem Weg.'],
      [
        'Verdichten.',
        'Der Kolben presst die Luft auf ein Sechzehntel zusammen. Sie wird heiß genug, um den Kraftstoff zu zünden.',
      ],
      [
        'Arbeiten.',
        'Kraftstoff wird eingespritzt und verbrennt. Im Mittel sind drei der zwölf Zylinder in diesem Takt.',
      ],
      ['Ausstoßen.', 'Das verbrannte Gas strömt ins V und treibt die Turbine seiner Bank an.'],
    ],
    noteTitle: 'Nur mit Luft und Öl gekühlt',
    note: 'In diesem Motor ist kein Wasser. Zwei Lüfter bewegen die Luft an den Rippen vorbei, und Öl bringt die Wärme von Kolben und Lagern zu den Kühlern an beiden Seiten. Die Bänke stehen 90° auseinander, darum wechseln die Zündabstände zwischen 30° und 90°.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  repairNote:
    'Die Angaben unter „Reparatur“ stammen aus dem Handbuch TM 9-2815-220-24 der US-Armee vom Dezember 2005 für den AVDS-1790-2CA und aus dem Teilekatalog TM 9-2815-220-24P. Beide sind öffentlich freigegeben. „WP“ ist das Arbeitspaket, in dem der Wert steht. Drehmomente gelten für geschmierte Gewinde, wie dort beschrieben. Formen sind vereinfacht, und wo das Handbuch kein Maß nennt, sind sie geschätzt. Die Nebelanlage fehlt, und die Reihenfolge beim Ausbau ist gekürzt. Arbeite immer mit dem aktuellen Handbuch.',
  parts: { ...bottomEnd, ...topEnd, ...camDrive, ...cooling, ...oil, ...fuel, ...airElectric },
  wiring,
};

export default text;
