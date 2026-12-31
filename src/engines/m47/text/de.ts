import type { M47Text } from '../catalog';
import { bottomEnd } from './bottom-end/de';
import { timing } from './timing/de';
import { topEnd } from './top-end/de';
import { fuelAir } from './fuel-air/de';
import { ancillaries } from './ancillaries/de';
import { wiring } from './wiring/de';

const text: M47Text = {
  name: 'BMW M47 (204D4)',
  tagline: 'Der M47TU2D20, der Zweiliter-Diesel aus X3 2.0d und 320d: 150 PS dank Turbolader und Common Rail.',
  specs: [
    ['Motorkennbuchstabe', '204D4 (M47TU2D20)'],
    ['Hubraum', '1.995 cm³'],
    ['Bohrung × Hub', '84 × 90 mm'],
    ['Verdichtung', '17 : 1'],
    ['Leistung', '150 PS bei 4.000/min'],
    ['Drehmoment', '330 Nm bei 2.000/min'],
  ],
  subsystems: { all: 'Alle', rotating: 'Rotierend', topend: 'Zylinderkopf', fuel: 'Kraftstoff & Luft', block: 'Block' },
  noteTitle: 'Das Besondere am M47',
  primer: {
    title: 'Wie dieser Diesel zündet',
    steps: [
      ['Ansaugen.', 'Der Turbolader drückt reine Luft in den Zylinder. Zwei getrennte Kanäle versetzen sie in Drall.'],
      ['Verdichten.', 'Der Kolben presst die Luft 17:1 zusammen. Sie wird weit heißer als 500 °C.'],
      [
        'Arbeiten.',
        'Kraftstoff wird eingespritzt und entzündet sich selbst. Alle 180° folgt der nächste Zylinder, in der Reihenfolge 1-3-4-2.',
      ],
      ['Ausstoßen.', 'Das Gas treibt den Turbolader an. Ein Teil strömt durch einen Kühler zurück in die Ansaugluft.'],
    ],
    noteTitle: 'Was Common Rail bedeutet',
    note: 'Eine Pumpe hält ein gemeinsames Rohr mit Kraftstoff bei bis zu 1.600 bar gefüllt. Die Injektoren müssen nur noch öffnen, jederzeit und mehrmals pro Hub. Eine kleine Menge vor der Haupteinspritzung macht den Motor leiser.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  repairNote:
    'Die Angaben unter „Reparatur“ stammen aus BMWs Pressemappen zu diesem Motor von 2001 und 2004, aus Service-Mitteilungen von BMW zur Kurbelgehäuse-Entlüftung und aus BMWs Teilekatalog für den X3 2.0d. Die Reihenfolge beim Ausbau folgt diesem Modell. Drehmomente, Spiele und Füllmengen des X3 fehlen, weil es dafür keine frei zugängliche offizielle Quelle gibt. Arbeite nur mit BMWs Reparaturanleitung.',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
