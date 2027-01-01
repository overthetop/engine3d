import type { DieselText } from '../catalog';
import { bottomEnd } from './bottom-end/de';
import { oilTiming } from './oil-timing/de';
import { topEnd } from './top-end/de';
import { fuelAir } from './fuel-air/de';
import { exhaust } from './exhaust/de';
import { ancillaries } from './ancillaries/de';
import { wiring } from './wiring/de';

const text: DieselText = {
  name: 'Volkswagen 2.0\u00a0TDI (EA288)',
  tagline:
    'Der Zweiliter-Diesel aus Golf, Jetta, Passat und Audi A3 von 2015 in den USA: 150 PS, mit eingebauter Abgasreinigung.',
  specs: [
    ['Motorkennbuchstabe', 'CRUA und CVCA (EA288)'],
    ['Hubraum', '1.968 cm³'],
    ['Bohrung × Hub', '81 × 95,5 mm'],
    ['Verdichtung', '16,2 : 1'],
    ['Leistung', '150 PS bei 3.500–4.000/min'],
    ['Drehmoment', '320 Nm bei 1.750–3.000/min'],
  ],
  subsystems: { all: 'Alle', rotating: 'Rotierend', topend: 'Zylinderkopf', fuel: 'Kraftstoff & Luft', block: 'Block' },
  noteTitle: 'Das Besondere am EA288',
  primer: {
    title: 'Wie dieser Diesel zündet',
    steps: [
      ['Ansaugen.', 'Der Turbolader drückt gekühlte Luft in den Zylinder. Kraftstoff ist noch keiner dabei.'],
      ['Verdichten.', 'Der Kolben presst die Luft 16:1 zusammen. Sie wird weit heißer als 500 °C.'],
      [
        'Arbeiten.',
        'Kraftstoff wird eingespritzt und entzündet sich selbst. Alle 180° folgt der nächste Zylinder, in der Reihenfolge 1-3-4-2.',
      ],
      [
        'Ausstoßen.',
        'Das Gas treibt den Turbolader an und wird gleich dahinter gereinigt, erst in der oberen Dose, dann in der unteren.',
      ],
    ],
    noteTitle: 'Was Common Rail bedeutet',
    note: 'Eine Pumpe hält ein gemeinsames Rohr mit Kraftstoff bei bis zu 2.000 bar gefüllt. Die Injektoren müssen nur noch öffnen, jederzeit und mehrmals pro Hub. Eine kleine Menge vor der Haupteinspritzung macht den Motor leiser.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  repairNote:
    'Die Angaben unter „Reparatur“ stammen aus Unterlagen, die Volkswagen und Audi bei der US-Verkehrssicherheitsbehörde NHTSA eingereicht haben: Audis Selbststudienprogramm 920143, Anleitung 23Y9 für den Audi A3 2015, Service-Mitteilungen und Wartungspläne für Autos von 2015. Die Drehmomente gelten nur für diese Autos. Die Reihenfolge beim Ausbau ist im Modell vereinfacht. Alle übrigen Drehmomente und Spiele fehlen, weil es dafür keine freie offizielle Quelle gibt. Maße, die dort nicht stehen, sind geschätzt. Arbeite mit dem Reparaturleitfaden von Volkswagen.',
  parts: { ...bottomEnd, ...oilTiming, ...topEnd, ...fuelAir, ...exhaust, ...ancillaries },
  wiring,
};

export default text;
