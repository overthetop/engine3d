import type { SubmarineText } from '../catalog';
import { frame } from './frame/de';
import { cranks } from './cranks/de';
import { cylinders } from './cylinders/de';
import { injection } from './injection/de';
import { air } from './air/de';
import { control } from './control/de';
import { fluids } from './fluids/de';
import { generator } from './generator/de';
import { wiring } from './wiring/de';

const text: SubmarineText = {
  name: 'Fairbanks-Morse 38D8⅛',
  tagline:
    'Der Zweitakt-Diesel eines U-Boots mit zwei Kolben in jedem Zylinder, zwei Kurbelwellen und ohne Zylinderköpfe.',
  specs: [
    ['Hubraum', '170 l'],
    ['Bohrung × Hub', '206 × 2 × 254 mm'],
    ['Zylinder / Kolben', '10 / 20'],
    ['Leistung', '1.600 hp bei 720 U/min'],
    ['Obere Kurbelwelle', '12° dahinter'],
    ['Zündfolge', '1-8-7-3-5-9-4-2-10-6'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinder',
    fuel: 'Luft & Kraftstoff',
    block: 'Gestell & Systeme',
  },
  noteTitle: 'Im U-Boot',
  primer: {
    title: 'So teilen sich zwei Kolben einen Zylinder',
    steps: [
      ['Verdichten.', 'Beide Kolben laufen aufeinander zu und pressen die Luft zwischen ihren Böden zusammen.'],
      ['Arbeiten.', 'Kraftstoff spritzt von beiden Seiten ein, verbrennt und treibt die Kolben auseinander.'],
      ['Ausstoßen.', 'Der untere Kolben gibt seine Schlitze zuerst frei, und das verbrannte Gas strömt hinaus.'],
      [
        'Spülen.',
        'Der obere Kolben gibt die Luftschlitze frei, und das Gebläse spült den Zylinder von oben nach unten durch.',
      ],
    ],
    noteTitle: 'Warum eine Kurbelwelle vorauseilt',
    note: 'Die untere Kurbelwelle läuft der oberen um 12° voraus. Die Auslassschlitze öffnen deshalb zuerst und schließen auch zuerst, sodass der Rest der Frischluft im Zylinder eingeschlossen wird.',
    hint: 'Schalte „Röntgen“ und „Starten“ ein, um zu sehen, wie sich die Kolben treffen. Wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  repairNote:
    'Die Angaben unter „Reparatur“ stammen aus öffentlichen Unterlagen der US-Regierung: den Lehrbüchern der Marine Engineman 3 und Engineman 2 (1957) und Engineman 3 & 2, einem Merkblatt der Marine, einem Bericht der Atomaufsicht (NUREG/CR-4590) und dem Bericht CG-D-11-78 der Küstenwache, den der Hersteller verfasst hat. Dieser behandelt die 12-Zylinder-Ausführung mit Turbolader und nennt für beide 9.000 bis 10.000 Stunden zwischen zwei Überholungen. Drehmomente, Spiele und Drücke fehlen, weil keine offene Quelle sie für diesen Motor nennt. Nimm sie aus dem Handbuch des Herstellers. Generator, Bedienung, Rohre und viele äußere Formen sind geschätzt. Die Ausbaufolge ist gekürzt. Leitungsfarben, Pins und Sicherungen sind typische Beispiele.',
  parts: { ...frame, ...cranks, ...cylinders, ...injection, ...air, ...control, ...fluids, ...generator },
  wiring,
};

export default text;
