import type { JetText } from '../catalog';
import { fan } from './fan/de';
import { gearing } from './gearing/de';
import { fuelPower } from './fuel-power/de';
import { compressor } from './compressor/de';
import { hotSection } from './hot-section/de';
import { turbine } from './turbine/de';
import { wiring } from './wiring/de';

const text: JetText = {
  name: 'CFM56-7B Turbofan-Triebwerk',
  tagline:
    'Das Triebwerk der Boeing 737 Next Generation: zwei Wellen, eine in der anderen, und ein 1,55 Meter breiter Fan.',
  specs: [
    ['Modell', 'CFM56-7B20 bis -7B27'],
    ['Startschub', '91,6–121,4 kN'],
    ['Fandurchmesser', '1.550 mm'],
    ['Höchstdrehzahl, Fan / Kern', '5.382 / 15.183 U/min'],
    ['Abgasgrenze, Start', '950 °C'],
    ['Länge × Breite × Höhe', '2.508 × 2.118 × 1.829 mm'],
    ['Trockengewicht', '2.386 kg'],
  ],
  subsystems: { all: 'Alle', rotating: 'Rotoren', topend: 'Luftweg', fuel: 'Heißteil', block: 'Gehäuse & Systeme' },
  noteTitle: 'Typisch Turbofan',
  primer: {
    title: 'So erzeugt ein Turbofan Schub',
    steps: [
      ['Fan.', 'Er wirft eine große Luftmasse nach hinten. Etwa fünf Sechstel davon strömen am Kern vorbei.'],
      [
        'Verdichter.',
        'Booster und Verdichter pressen den Rest auf etwa das 30-Fache des Drucks und erhitzen ihn stark.',
      ],
      ['Brennkammer.', 'Hier brennt Kraftstoff ohne Pause, heißer als der Schmelzpunkt des Metalls ringsum.'],
      ['Turbinen.', 'Das Gas dreht fünf Räder, die Verdichter und Fan antreiben, und tritt durch die Düse aus.'],
    ],
    noteTitle: 'Alles gleichzeitig',
    note: 'Ein Kolbenmotor erledigt seine vier Takte nacheinander im selben Zylinder. Hier hat jeder Schritt seinen eigenen Platz und hört nie auf. So kann ein kleines Triebwerk viel Kraftstoff gleichmäßig verbrennen. Die gezeigten Temperaturen sind typisch für den Start.',
    hint: 'Schalte „Röntgen“ und „Starten“ ein und folge der Luft: Blau ist kalt, Gelb verdichtet, Orange heiß.',
  },
  repairNote:
    'Ein Flugzeugtriebwerk dürfen nach dem Gesetz nur zugelassene Personen reparieren, nach dem aktuellen Handbuch des Herstellers: hier CFM TP.SM.10 in der Werkstatt und Boeing D633A101-CFM am Flügel. Es ist nicht öffentlich, daher nennt die Seite keine Werte daraus. Die Angaben unter „Reparatur“ stammen aus der EASA-Musterzulassung E.004, aus Lufttüchtigkeitsanweisungen der FAA (AD) und dem NTSB-Bericht AAR-19/03, Stand Ende 2026. Neuere Vorschriften können sie ersetzen. Hauptmaße, Stufen und Übersetzungen sind veröffentlicht. Innere Formen, die Zahl der Schaufeln außer den 24 Fanschaufeln und der Platz vieler Geräte sind geschätzt. Die Ausbaureihenfolge ist gekürzt.',
  parts: { ...fan, ...gearing, ...fuelPower, ...compressor, ...hotSection, ...turbine },
  wiring,
};

export default text;
