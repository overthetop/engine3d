import type { RearDriveText } from '../catalog';
import { gearhousing } from './gearhousing/de';
import { motorhousing } from './motorhousing/de';
import { motor } from './motor/de';
import { gears } from './gears/de';
import { inverter } from './inverter/de';
import { electronics } from './electronics/de';
import { wiring } from './wiring/de';

const text: RearDriveText = {
  name: 'Tesla-Heckantrieb',
  tagline: 'Der Antrieb 3DU von Model 3 und Model Y: ölgekühlter Motor, Getriebe und Wechselrichter in einer Reihe.',
  specs: [
    ['Nennleistung', '195 kW'],
    ['Spitzendrehmoment', '400 Nm'],
    ['Höchstdrehzahl', '18.000 U/min'],
    ['Pole / Nuten', '6 / 54'],
    ['Übersetzung', '9,04 : 1'],
    ['Spannung', 'etwa 350 V'],
  ],
  subsystems: { all: 'Alle', rotating: 'Rotor & Räder', topend: 'Stator', fuel: 'Elektronik', block: 'Gehäuse & Öl' },
  noteTitle: 'In diesem Antrieb',
  primer: {
    title: 'Von der Batterie zu den Rädern',
    steps: [
      ['Schalten.', '24 Module aus Siliziumkarbid machen aus dem Gleichstrom der Batterie drei Wechselströme.'],
      ['Feld.', 'Die Ströme fließen durch 54 Nuten im Stator und erzeugen ein Magnetfeld, das sich dreht.'],
      ['Ziehen.', 'Das Feld zieht die Magnete des Rotors mit und auch das Eisen dazwischen.'],
      ['Zahnräder.', 'Zwei Zahnradpaare machen den Rotor neunmal langsamer und sein Drehmoment entsprechend größer.'],
    ],
    noteTitle: 'Woher die Formen kommen',
    note: 'Teslas kostenloses Werkstatthandbuch zeigt die äußeren Teile, ihre Dichtungen und Schrauben. Unterlagen der US-Behörde EPA nennen Leistung, 6 Pole und die Übersetzung 9,04. Veröffentlichte Zerlegungen liefern Nuten, Zähne und Module. Drehmoment, Höchstdrehzahl und alle anderen Maße sind geschätzt. Bei jedem Teil steht, wie gut es belegt ist.',
    hint: 'Schalte „Röntgen“ und „Starten“ ein: Du siehst das Feld in Rot und Blau, das Öl in Gold und die Ströme in den drei Schienen.',
  },
  repairNote:
    'Lebensgefahr: Dieser Antrieb führt etwa 350 V, und der Kondensator bleibt nach dem Abschalten geladen. Nur Hochvolt-Fachkräfte dürfen ihn abschalten und öffnen. Anzugsmomente und Ölmengen stehen hier nicht. Du findest sie in Teslas Werkstatthandbuch, kostenlos unter service.tesla.com, unter den Seitentiteln, die bei jedem Teil stehen. Die Reihenfolge ist die dieses Modells. Eine Anleitung von Tesla zum Öffnen von Motor oder Getriebe haben wir nicht gefunden: Tesla ersetzt die ganze Einheit.',
  parts: { ...gearhousing, ...motorhousing, ...motor, ...gears, ...inverter, ...electronics },
  wiring,
};

export default text;
