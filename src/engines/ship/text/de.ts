import type { ShipText } from '../catalog';
import { structure } from './structure/de';
import { crankline } from './crankline/de';
import { running } from './running/de';
import { cylinder } from './cylinder/de';
import { valveGear } from './valve-gear/de';
import { injection } from './injection/de';
import { starting } from './starting/de';
import { air } from './air/de';
import { wiring } from './wiring/de';

const text: ShipText = {
  name: 'MAN B&W 6S50MC-C8',
  tagline:
    'Die Hauptmaschine eines Schiffs, über 9 Meter hoch. Sie dreht den Propeller direkt, ohne Getriebe, höchstens 127-mal in der Minute.',
  specs: [
    ['Hubraum', '2.356 l'],
    ['Bohrung × Hub', '500 × 2.000 mm'],
    ['Leistung', '9.960 kW bei 127/min'],
    ['Verbrauch', '175 g/kWh'],
    ['Gewicht', 'etwa 211 t'],
    ['Zündfolge', '1-5-3-4-2-6'],
  ],
  subsystems: { all: 'Alle', rotating: 'Triebwerk', topend: 'Zylinder', fuel: 'Kraftstoff & Luft', block: 'Gestell' },
  noteTitle: 'Typisch Schiffsmotor',
  primer: {
    title: 'So schaffen zwei Takte die Arbeit von vier',
    steps: [
      [
        'Verdichten.',
        'Der steigende Kolben verschließt die Luftschlitze, dann schließt das Auslassventil. Die eingeschlossene Luft wird heiß.',
      ],
      [
        'Arbeiten.',
        'Kraftstoff wird nahe dem oberen Totpunkt eingespritzt, entzündet sich selbst und treibt den Kolben 2 m nach unten.',
      ],
      ['Ausstoßen.', 'Zuerst öffnet das Ventil im Deckel, und das Gas strömt zum Turbolader.'],
      ['Spülen.', 'Der Kolben gibt die Schlitze frei. Frische Luft schiebt das restliche Abgas nach oben hinaus.'],
    ],
    noteTitle: 'Jede Umdrehung ein Arbeitstakt',
    note: 'Der Viertakt-Diesel auf dieser Seite zündet jeden Zylinder einmal in zwei Umdrehungen. Dieser Motor zündet bei jeder Umdrehung, braucht aber ein Gebläse für den Gaswechsel, weil kein Takt zum Atmen übrig bleibt.',
    hint: 'Schalte „Röntgen“ und „Starten“ ein und sieh, wie die Luft aus den Schlitzen aufsteigt. Wähle dann ein Teil, um zu sehen, was es tut.',
  },
  repairNote:
    'Die Angaben unter „Reparatur“ stammen aus öffentlichen Unterlagen des Herstellers, heute Everllence: dem Projekthandbuch S50MC-C8 von 2010, der Beschreibung der MC-C-Motoren und Service-Lettern (SL). Drehmomente, Hydraulikdrücke und Spiele fehlen, weil keine freie offizielle Quelle sie für diesen Motor nennt. Nimm sie aus dem Betriebshandbuch mit der Nummer deines Motors, und suche zuerst nach neueren Service-Lettern. Die äußeren Formen folgen den Maß- und Schnittzeichnungen des Herstellers. Kettenspanner, Teleskoprohre, Pumpenstation, Fahrstand und Törnmaschine sind teils geschätzt. Die Ausbaufolge ist gekürzt. Leitungsfarben, Pins und Sicherungen sind typische Beispiele, nicht die des Herstellers.',
  parts: { ...structure, ...crankline, ...running, ...cylinder, ...valveGear, ...injection, ...starting, ...air },
  wiring,
};

export default text;
