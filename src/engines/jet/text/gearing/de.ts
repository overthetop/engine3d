import type { JetText } from '../../catalog';

export const gearing = {
  radialshaft: {
    name: 'Radialwelle',
    material: 'Gehärteter Stahl',
    what: 'Eine dünne Welle mit je einem Kegelrad an den Enden. Sie führt vom Kern durch eine hohle Strebe nach außen.',
    purpose:
      'Sie bringt Leistung vom Kern zu den Getrieben. Beim Anlassen läuft es umgekehrt, und der Anlasser dreht über sie den Kern.',
    note: 'Sie dreht schneller als alles andere im Triebwerk. Im Auto hat ein Riemen an der Kurbelwelle diese Aufgabe.',
    wear: [
      ['Kern dreht beim Anlassen nicht', 'abgescherte Welle oder defekter Anlasser.'],
      ['Stahlflitter im Öl', 'Grübchen an den Kegelrädern.'],
    ],
  },
  tgb: {
    name: 'Umlenkgetriebe (TGB)',
    material: 'Aluminiumguss',
    what: 'Ein kleines Gehäuse seitlich am Rahmen, am äußeren Ende der Radialwelle.',
    purpose:
      'Zwei Kegelräder lenken die Drehung um einen rechten Winkel um, von der Radialwelle auf eine Welle nach vorn.',
    note: 'So kann das große Getriebe am Fangehäuse sitzen, wo es kühl ist und jedes Gerät gut erreichbar bleibt.',
    wear: [
      ['Öl an der Verbindung', 'ein verschlissener Dichtring.'],
      ['Späne an seinem Melder', 'Verschleiß der Kegelräder.'],
    ],
  },
  horizontalshaft: {
    name: 'Waagerechte Antriebswelle',
    material: 'Gehärteter Stahl',
    what: 'Die kurze Welle zwischen den beiden Getrieben, mit einem Kegelrad am hinteren Ende.',
    purpose:
      'Sie trägt die Leistung des Kerns nach vorn ins Hilfsgerätegetriebe. Eine Verzahnung lässt ihr etwas Bewegung, wenn sich das Gehäuse biegt.',
    note: 'Sie liegt in einem Rohr mit Öl und ist von außen nie zu sehen. Zugang gibt es nach Ausbau des Umlenkgetriebes.',
    wear: [
      ['Spiel zwischen den Getrieben', 'verschlissene Verzahnung.'],
      ['Brummen im Takt der Kerndrehzahl', 'ein beschädigtes Kegelrad.'],
    ],
  },
  gearbox: {
    name: 'Hilfsgerätegetriebe (AGB)',
    material: 'Aluminiumguss',
    what: 'Ein gebogenes Gehäuse an der linken Seite des Fangehäuses, mit Flanschen auf beiden Seiten.',
    purpose:
      'Es treibt alle Geräte für Triebwerk und Flugzeug an: Generator, Pumpen und den kleinen Steuergenerator. Jedes lässt sich einzeln tauschen.',
    note: 'Hier treiben Zahnräder im Ölnebel alles an. Die Riemen eines Automotors würden diese Drehzahlen nicht aushalten.',
    wear: [
      ['Öl tropft am tiefsten Punkt', 'verschlissene Dichtung an einem Gerät.'],
      ['Späne am Melder', 'verschlissenes Rad oder Lager. Erst die Quelle finden.'],
    ],
    service: [
      'FAA AD 2022-02-03: Betroffene Getriebe mussten bis zum 31. Dezember 2024 oder bei einem früheren Werkstattbesuch durch solche mit dynamischer Öldichtung ersetzt werden.',
    ],
  },
  geartrain: {
    name: 'Zahnräder des Getriebes',
    material: 'Gehärteter Stahl',
    what: 'Sieben Stirnräder nebeneinander im Getriebe, jedes in eigenen Lagern.',
    purpose: 'Sie geben die Drehung von Rad zu Rad weiter und jedem Gerät die Drehzahl, die es braucht.',
    note: 'Die Zähnezahl bestimmt die Drehzahl. Das große Rad dreht die Hydraulikpumpe langsam, das kleine den Steuergenerator sehr schnell.',
    wear: [
      ['Stahlflitter im Öl', 'Grübchen an den Zähnen.'],
      ['Ein Gerät steht, die anderen laufen', 'eine abgescherte Welle.'],
    ],
    service: [
      'EASA-Zertifikat E.004: Je Umdrehung des Kerns dreht der Generatorantrieb 0,565-mal und der Antrieb der Hydraulikpumpe 0,256-mal. Die Zähne im Modell folgen diesen Verhältnissen.',
      'FAA AD 2015-18-04: bei Triebwerken mit den gelisteten Radwellen mit 73 und 41 Zähnen die Spanmelder alle 500 Flugstunden prüfen. Findet sich Material der Radwelle, sie binnen 75 Flugstunden ausbauen.',
    ],
  },
  crankcover: {
    name: 'Deckel für das Durchdrehen von Hand',
    material: 'Aluminium, Gummiring',
    what: 'Ein kleiner Deckel mit eigener Dichtung an der Wand des Getriebes.',
    purpose: 'Darunter lässt sich der Kern langsam von Hand drehen. So zieht jede Schaufel einzeln am Boroskop vorbei.',
    note: 'Ein kleines Teil mit großer Wirkung: Ohne den Deckel oder mit schlechter Dichtung verliert das Triebwerk im Flug sein ganzes Öl.',
    wear: [
      ['Öl rund um den Deckel', 'beschädigter Ring oder lose Schrauben.'],
      ['Ölstand fällt nach einer Prüfung schnell', 'der Deckel sitzt nicht richtig.'],
    ],
    service: [
      'FAA AD 2022-02-03: Nach jedem Einbau muss eine zweite Person den Deckel prüfen. Die FAA zählte 42 Fälle mit völligem Ölverlust.',
    ],
  },
  chipdetectors: {
    name: 'Magnetische Spanmelder',
    material: 'Stahl, Magnet',
    what: 'Kleine Stopfen mit Magnet, in das Getriebe geschraubt, wo das Öl zurückkommt.',
    purpose:
      'Der Magnet fängt Stahlflitter von Rädern und Lagern. So sieht der Mechaniker den Verschleiß, lange bevor etwas bricht.',
    note: 'Jeder Ölweg hat seinen eigenen Stopfen. Der Fundort verrät, welches Lager oder Rad verschleißt.',
    wear: [
      ['Feine graue Paste', 'normaler Verschleiß. Reinigen und notieren.'],
      ['Flitter oder Splitter', 'ein Rad oder Lager zerfällt.'],
    ],
    service: ['FAA AD 2015-18-04: bei betroffenen Triebwerken die Melder beider Getriebe alle 500 Flugstunden prüfen.'],
  },
  lubeunit: {
    name: 'Ölpumpeneinheit',
    material: 'Aluminium, Stahlräder',
    what: 'Ein Block aus mehreren Pumpen auf einer Welle, mit Filter.',
    purpose:
      'Eine Pumpe schickt das Öl zu Lagern und Rädern. Die anderen saugen es dort heiß und voller Luft wieder ab und bringen es zum Tank.',
    note: 'Es braucht mehr Rückförderpumpen als Druckpumpen, denn Schaum braucht mehr Platz als Öl. Im Auto tropft das Öl einfach zurück.',
    wear: [
      ['Niedriger Öldruck bei jeder Drehzahl', 'verschlissene Pumpe oder ein Leck vor den Lagern.'],
      ['Filterwarnung', 'Ölkohle aus einer heißen Lagerkammer.'],
    ],
    service: [
      'EASA-Zertifikat E.004: Der Öldruck muss mindestens 90 kPa (13 psi) betragen. Weniger ist höchstens 10 Sekunden erlaubt.',
    ],
  },
  oiltank: {
    name: 'Öltank',
    material: 'Stahl',
    what: 'Ein Tank an der rechten Seite des Fangehäuses, mit Einfülldeckel und Schauglas.',
    purpose: 'Er hält den Ölvorrat des Triebwerks. Innen wird das zurückkommende Öl von seiner Luft getrennt.',
    note: 'Das Öl berührt nie brennenden Kraftstoff und bleibt sehr lange sauber. Es wird nachgefüllt, nicht gewechselt wie im Auto.',
    wear: [
      ['Stand fällt schnell', 'eine undichte Dichtung an einem der Lager.'],
      ['Öl riecht nach Kraftstoff', 'ein Leck im Wärmetauscher.'],
    ],
    service: [
      'EASA-Zertifikat E.004: Das Öl darf 140 °C erreichen, für 45 Minuten bis 155 °C. Vor dem Start muss es wärmer sein als −40 °C (Typ II) oder −54 °C (Typ I).',
      'EASA-Zertifikat E.004: nur Öle verwenden, die im CFM-Service-Bulletin 79-0001 zugelassen sind.',
    ],
  },
  oilcooler: {
    name: 'Öl-Kraftstoff-Wärmetauscher',
    material: 'Aluminium, Stahlrohre',
    what: 'Ein kurzer Zylinder neben der Kraftstoffpumpe, voller dünner Rohre.',
    purpose:
      'Öl und Kraftstoff fließen aneinander vorbei, getrennt durch dünne Wände. Der Kraftstoff kühlt das Öl, das Öl wärmt den Kraftstoff.',
    note: 'Ein Gerät löst zwei Probleme. Der Kraftstoff bringt die Wärme ins Triebwerk zurück, und Eis im kalten Kraftstoff schmilzt.',
    wear: [
      ['Kraftstoff im Öl', 'ein gerissenes Rohr. Triebwerk nicht laufen lassen.'],
      ['Hohe Öltemperatur', 'mit Ölkohle zugesetzte Rohre.'],
    ],
  },
} satisfies Partial<JetText['parts']>;
