import type { VTwinText } from '../catalog';
import { bottomEnd } from './bottom-end/de';
import { topEnd } from './top-end/de';
import { valveDrive } from './valve-drive/de';
import { oil } from './oil/de';
import { fuelFire } from './fuel-fire/de';
import { drive } from './drive/de';
import { wiring } from './wiring/de';

const text: VTwinText = {
  name: 'S&S V124 V2',
  tagline: 'Ein luftgekühlter Motorradmotor mit 124 Kubikzoll, Stoßstangen, einer Nockenwelle und Einspritzung.',
  specs: [
    ['Modell', 'S&S V-Series, Fahrgestelle 1984–1999'],
    ['Hubraum', '124 Kubikzoll (2.026 cm³)'],
    ['Bohrung × Hub', '104,8 × 117,5 mm'],
    ['Verdichtung', '10,8 : 1'],
    ['Ventile', '4, Stoßstangen, Hydrostößel'],
    ['Zündabstand', '315° / 405°'],
    ['Höchstdrehzahl', '6.200/min'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Rotierend',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Zündung',
    block: 'Gehäuse & Öl',
  },
  noteTitle: 'Das Besondere an diesem V2',
  cylinderNames: ['Vorn', 'Hinten'],
  primer: {
    title: 'Wie dieser V2 zündet',
    steps: [
      ['Ansaugen.', 'Der Kolben saugt Luft an, und ein Einspritzventil gibt vor dem Ventil den Kraftstoff dazu.'],
      ['Verdichten.', 'Das Gemisch wird 10,8:1 verdichtet. Guter Kraftstoff verhindert, dass es zu früh zündet.'],
      ['Arbeiten.', 'Ein Funke zündet das Gemisch, kurz bevor der Kolben oben ankommt.'],
      ['Ausstoßen.', 'Der Kolben schiebt das verbrannte Gas in die Rohre.'],
    ],
    noteTitle: 'Warum er ungleichmäßig klingt',
    note: 'Beide Pleuel sitzen auf einem Kurbelzapfen, und die Zylinder stehen 45° auseinander. Ein Arbeitstakt folgt darum nach 315° Kurbelwinkel, der nächste nach 405°. Das ergibt den stolpernden Takt.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  repairNote:
    'Die Angaben unter „Reparatur“ stammen von S&S Cycle: aus dem Handbuch 510-0365 der V-Series und den Anleitungen für Schwungscheiben, Kurbelgehäuse, Ölpumpe, Zylinder, Stoßstangen, Kipphebeldeckel und Einspritzung. Sie gelten nur für diesen Motor mit Bohrung 4 1/8 Zoll und S&S-Teilen. Getriebe, Kupplung, Primärantrieb, Anlasser und Auspuff gehören zum Motorrad. Sie sind Beispiele ohne Reparaturwerte. Die Reihenfolge beim Ausbau ist vereinfacht. Arbeite immer mit den aktuellen Unterlagen von S&S.',
  parts: { ...bottomEnd, ...topEnd, ...valveDrive, ...oil, ...fuelFire, ...drive },
  wiring,
};

export default text;
