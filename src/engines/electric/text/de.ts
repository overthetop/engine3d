import type { ElectricText } from '../catalog';
import { housing } from './housing/de';
import { stator } from './stator/de';
import { rotor } from './rotor/de';
import { gearbox } from './gearbox/de';
import { inverter } from './inverter/de';
import { electronics } from './electronics/de';
import { wiring } from './wiring/de';

const text: ElectricText = {
  name: 'Volkswagen APP 310',
  tagline: 'Der Heckantrieb von ID.3 und ID.4: Motor, Wechselrichter und Ein-Gang-Getriebe in einer Einheit von 90 kg.',
  specs: [
    ['Spitzenleistung', '150 kW'],
    ['Spitzendrehmoment', '310 Nm'],
    ['Höchstdrehzahl', '16.000/min'],
    ['Übersetzung', '12,976 : 1'],
    ['Spannung', '150 bis 475 V'],
    ['Gewicht', '90 kg mit Wechselrichter'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Rotor & Zahnräder',
    topend: 'Stator & Sensoren',
    fuel: 'Wechselrichter',
    block: 'Gehäuse',
  },
  noteTitle: 'Verglichen mit einem Verbrenner',
  primer: {
    title: 'Wie sich ein Elektroantrieb dreht',
    steps: [
      ['Schalten.', 'Der Wechselrichter macht aus dem Gleichstrom der Batterie drei Wechselströme.'],
      [
        'Feld.',
        'Die drei Ströme erreichen ihren Höchstwert nacheinander, daher läuft das Magnetfeld des Stators im Kreis.',
      ],
      ['Ziehen.', 'Die Magnete im Rotor werden vom Feld mitgezogen und drehen sich im Gleichtakt mit ihm.'],
      [
        'Zahnräder.',
        'Zwei Räderpaare machen den Rotor rund 13-mal langsamer und erhöhen sein Drehmoment um denselben Faktor.',
      ],
    ],
    noteTitle: 'Woher die Formen kommen',
    note: 'Schulungshefte von Volkswagen zeigen die meisten Teile und nennen Leistung, Übersetzung, Zähne und Gewicht. Eine Studie der RWTH Aachen und eine Zerlegung durch Munro ergänzen Einzelheiten des Motors. Pole, Nuten und alle anderen Maße sind geschätzt. Bei jedem Teil steht, wie gut es belegt ist.',
    hint: 'Schalte „Röntgen“ ein und klicke auf „Starten“, um das Feld zu sehen: Rote Zähne sind Nordpole, blaue sind Südpole.',
  },
  repairNote:
    'Lebensgefahr: Dieser Antrieb führt bis zu 475 V, auch noch eine Weile nach dem Abschalten. Nur Hochvolt-Fachkräfte dürfen ihn abschalten und öffnen. Anzugsmomente und Spiele fehlen hier, weil es keine freie offizielle Quelle gibt. Die Reihenfolge ist die dieses Modells, nicht die von Volkswagen. Arbeite nur mit dem Reparaturleitfaden aus erWin.',
  parts: { ...housing, ...stator, ...rotor, ...gearbox, ...inverter, ...electronics },
  wiring,
};

export default text;
