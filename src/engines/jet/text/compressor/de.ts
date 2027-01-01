import type { JetText } from '../../catalog';

export const compressor = {
  hpcfrontshaft: {
    name: 'Vordere Verdichterwelle',
    material: 'Geschmiedetes Titan oder Nickellegierung',
    what: 'Das vordere Ende des Kernrotors, ein Kegel mit den Sitzen seiner Lager.',
    purpose: 'Sie trägt den Verdichter vorn und dreht das Kegelrad, das die Getriebe antreibt.',
    note: 'Die lange Welle des Fans läuft hindurch, ohne sie zu berühren. So können zwei Rotoren verschieden schnell drehen.',
    wear: [
      ['Vibration im Takt der Kerndrehzahl', 'Verschleiß am Lagersitz.'],
      ['Späne im vorderen Ölweg', 'das Kegelrad oder sein Lager.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen (Handbuch 72-31-07).',
    ],
  },
  hpcspool12: {
    name: 'Verdichtertrommel, Stufen 1–2',
    material: 'Geschmiedete Titanlegierung',
    what: 'Die vordere Trommel des Verdichters. Sie trägt die ersten beiden Schaufelreihen.',
    purpose: 'Sie hält die größten Schaufeln des Verdichters und gibt die Drehkraft an die vordere Welle weiter.',
    note: 'Die Luft ist hier noch recht kühl, darum reicht leichtes Titan. Weiter hinten wäre es dafür zu heiß.',
    wear: [
      ['Spuren in einer Nut', 'Schaufeln, die sich bewegen.'],
      ['Risse in einer Nut', 'Ermüdung. Die Trommel wird verschrottet.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen (Handbuch 72-31-04).',
    ],
  },
  hpcdisk3: {
    name: 'Verdichterscheibe, Stufe 3',
    material: 'Geschmiedete Titanlegierung',
    what: 'Eine einzelne Scheibe zwischen den beiden Trommeln, mit der dritten Schaufelreihe.',
    purpose: 'Ihre Schrauben spannen vordere Welle, vordere und hintere Trommel zu einem steifen Rotor zusammen.',
    note: 'Diese eine Verbindung hält den Rotor zusammen. Öffnet man sie, zerfällt der Verdichter in seine Hauptteile.',
    wear: [
      ['Spuren um die Schraubenlöcher', 'die Verbindung war ungleich gespannt.'],
      ['Blanker Ring auf der Scheibe', 'Kontakt mit den Leitschaufeln.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen (Handbuch 72-31-05).',
      'FAA AD 2024-06-09: Gelistete Scheiben müssen ersetzt werden, weil elektrische Funken sie beschädigt haben können.',
    ],
  },
  hpcspool49: {
    name: 'Verdichtertrommel, Stufen 4–9',
    material: 'Geschmiedete Nickellegierung',
    what: 'Die hintere Trommel des Verdichters, mit den letzten sechs Schaufelreihen.',
    purpose:
      'Sie trägt die kleinen Schaufeln, die die Luft auf vollen Druck bringen. An ihrem Ende sind Dichtung und Turbinenwelle angeschraubt.',
    note: 'Die Luft wird hier so heiß, dass Titan brennen könnte. Darum ist die Trommel aus einem Metall wie die Turbine.',
    wear: [
      ['Angeriebene Zähne zwischen den Reihen', 'Pumpen oder ein Start mit krummem Rotor.'],
      ['Risse in einer Nut', 'Ermüdung oder eine schlechte Reparatur.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen (Handbuch 72-31-06).',
      'FAA AD 2009-11-02: Gelistete Trommeln müssen ausgebaut werden, weil ein Betrieb sie falsch repariert hatte.',
    ],
  },
  hpcblades: {
    name: 'Verdichterschaufeln',
    material: 'Titan, Stahl und Nickellegierung',
    what: 'Neun Schaufelreihen, die nach hinten kürzer werden, weil die Luft immer weniger Platz braucht.',
    purpose:
      'Sie verdichten die Kernluft Schritt für Schritt und erhitzen sie stark. Die Turbine direkt hinter der Flamme treibt sie an.',
    note: 'Ein Kolben schafft das in einem Hub. Hier sind es neun kleine Schritte, aber ohne jede Pause.',
    wear: [
      [
        'Laute Knalle und Flammen',
        'die Strömung ist abgerissen, das heißt Pumpen. Nach beschädigten Schaufeln suchen.',
      ],
      ['Höhere Abgastemperatur bei gleichem Schub', 'schmutzige Schaufeln oder größere Spalte.'],
    ],
  },
  cdpseal: {
    name: 'Dichtung am Verdichteraustritt (CDP)',
    material: 'Geschmiedete Nickellegierung',
    what: 'Ein Ring mit scharfen Zähnen hinter der letzten Verdichterscheibe.',
    purpose:
      'Er hindert die verdichtete Luft daran, entlang der Welle zu entweichen. Was doch durchkommt, kühlt die Turbinenscheibe.',
    note: 'Er berührt nichts und reibt im normalen Betrieb nicht. Der Spalt ist eng und hat viele Windungen, das bremst die Luft.',
    wear: [
      ['Stumpfe Zähne', 'Kontakt mit der festen Hälfte.'],
      ['Nachlassende Leistung', 'der Spalt ist gewachsen.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen (Handbuch 72-31-08).',
      'FAA AD 2024-06-09: Gelistete Dichtungen müssen ersetzt werden, weil elektrische Funken sie beschädigt haben können.',
    ],
  },
  hpccase: {
    name: 'Verdichtergehäuse',
    material: 'Titan und Stahl, zweiteilig',
    what: 'Zwei Halbschalen um den Verdichter, an den Seiten verschraubt.',
    purpose:
      'Sie halten alle Leitschaufeln und den Spalt an den Schaufelspitzen klein. Öffnungen lassen Zapfluft hinaus.',
    note: 'Eine Hälfte lässt sich abheben, dann ist jede Schaufel erreichbar. Durch kleine Stopfen passt das Boroskop auch ohne das.',
    wear: [
      ['Heiße Luft an der Teilung', 'verzogener Flansch oder gedehnte Schrauben.'],
      ['Abgeriebener Belag über einer Reihe', 'die Spitzen haben gestreift.'],
    ],
  },
  variablevanes: {
    name: 'Verstellbare Leitschaufeln (VSV)',
    material: 'Titan und Stahl',
    what: 'Die ersten vier Reihen Leitschaufeln. Jede dreht sich auf ihrem Zapfen, und ein Ring bewegt alle Hebel einer Reihe.',
    purpose:
      'Bei niedriger Drehzahl schließen sie teilweise, damit die vorderen Reihen nicht mehr Luft aufnehmen, als die hinteren weitergeben.',
    note: 'Erst das macht neun Stufen auf einer Welle möglich. Viele Diesel-Turbolader haben auch verstellbare Schaufeln, aber im Abgas.',
    wear: [
      ['Träges oder ungleiches Beschleunigen', 'verschlissene Buchsen oder ein klemmender Ring.'],
      ['Pumpen bei niedriger Drehzahl', 'Schaufeln im falschen Winkel.'],
    ],
  },
  vsvactuators: {
    name: 'Stellzylinder der Leitschaufeln',
    material: 'Stahl',
    what: 'Zwei Hydraulikzylinder, einer über und einer unter dem Verdichtergehäuse.',
    purpose: 'Sie drehen die Schaufeln über die Ringe, auf Befehl des Rechners. Kraftstoff unter Druck bewegt sie.',
    note: 'Kraftstoff übernimmt hier die Arbeit von Hydrauliköl. So braucht das Triebwerk keine zweite Flüssigkeit und keine weitere Pumpe.',
    wear: [
      ['Kraftstoff am Ablauf', 'verschlissene Kolbendichtung.'],
      ['Beide Sensoren widersprechen sich', 'schwergängiger Hebel oder schlechter Sensor.'],
    ],
  },
  fixedvanes: {
    name: 'Feste Leitschaufeln',
    material: 'Stahl und Nickellegierung',
    what: 'Die Leitschaufeln der hinteren Stufen, in Nuten des Gehäuses eingesetzt.',
    purpose: 'Sie richten die Luft nach jeder Schaufelreihe gerade und machen aus ihrem Tempo Druck.',
    note: 'Die hinteren Reihen müssen nicht verstellbar sein. Ihr Winkel passt bei jeder Drehzahl, sobald die vorderen stimmen.',
    wear: [
      ['Verschlissene Füße', 'Schaufeln, die in ihrer Nut vibrieren.'],
      ['Fehlendes Stück', 'es flog durch alle Reihen dahinter. Auch diese prüfen.'],
    ],
  },
  bleed: {
    name: 'Zapfluftrohre',
    material: 'Titan und Nickellegierung',
    what: 'Die Rohre oben auf dem Kern. Sie nehmen Luft aus der fünften und der neunten Stufe des Verdichters.',
    purpose: 'Diese heiße Druckluft füllt die Kabine, hält die Flügel eisfrei und startet das andere Triebwerk.',
    note: 'Die Luft wird vor der Zugabe von Kraftstoff entnommen und ist sauber. Umsonst ist sie nicht, denn jedes Kilogramm kostet Kraftstoff.',
    wear: [
      ['Hitzeschaden neben einem Rohr', 'eine undichte Verbindung.'],
      ['Zischen im Leerlauf', 'eine lose Schelle.'],
    ],
    service: [
      'EASA-Zertifikat E.004: Das Flugzeug darf bis zu 10 % der Kernluft aus der fünften Stufe nehmen. Bei der neunten liegt die Grenze je nach Schub zwischen 7 und 12 %.',
    ],
  },
  bleedvalves: {
    name: 'Zapfluftventile',
    material: 'Stahl, Nickellegierung',
    what: 'Zwei Ventile in den Rohren oben auf dem Kern.',
    purpose: 'Sie wählen die Quelle der Zapfluft. Bei wenig Schub liefert die neunte Stufe, sonst genügt die fünfte.',
    note: 'Die fünfte Stufe kostet weniger Kraftstoff, weil in ihrer Luft weniger Arbeit steckt. Darum wird die neunte so selten wie möglich genutzt.',
    wear: [
      ['Warnung vor niedrigem Druck', 'ein Ventil klemmt geschlossen.'],
      ['Zu hoher Druck', 'ein Ventil schließt nicht, oder eine Messleitung ist defekt.'],
    ],
  },
} satisfies Partial<JetText['parts']>;
