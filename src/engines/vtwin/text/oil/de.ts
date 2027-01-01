import type { VTwinText } from '../../catalog';

export const oil = {
  oilpump: {
    name: 'Ölpumpengehäuse',
    material: 'Aluminiumguss',
    what: 'Das Gehäuse der Pumpe, hinten am Steuerraum. Seine Kammer nimmt das breite Räderpaar auf.',
    purpose:
      'Es sind zwei Pumpen in einer. Die schmalen Räder versorgen den Motor, die breiten schicken das gebrauchte Öl zurück in den Tank.',
    note: 'Unten im Motor sammelt sich nichts wie in einem Auto. Das Öl ist in einem eigenen Tank, und das nennt man Trockensumpf.',
    wear: [
      ['Tank läuft im Stand leer', 'eine Rückschlagkugel, die nicht dichtet.'],
      ['Rauch nach langer Standzeit', 'Öl, das ins Kurbelgehäuse gelaufen ist.'],
    ],
    service: [
      'Schrauben von Deckel und Befestigung: 90–120 in-lb (10–14 Nm). Die zwei oberen: 60 in-lb (6,8 Nm).',
      'Vor dem ersten Start die Pumpe durch die Bohrung des Rückschlagventils mit Öl füllen.',
    ],
  },
  pumpgears: {
    name: 'Ölpumpenräder',
    material: 'Gehärteter Stahl',
    what: 'Zwei Räderpaare auf zwei Wellen, ein breites und ein schmales.',
    purpose: 'Ihre Zähne tragen das Öl außen herum. Wo sie ineinandergreifen, drücken sie es hinaus.',
    note: 'Das breite Paar fördert mehr Öl, als das schmale hereinbringt. Es muss auch Schaum absaugen, sonst würde das Kurbelgehäuse volllaufen.',
    wear: [
      ['Kurbelgehäuse füllt sich mit Öl', 'verschlissene Rückförderräder.'],
      ['Zu wenig Öldruck', 'verschlissene Förderräder oder ein verkratzter Deckel.'],
    ],
    service: [
      'Welle in ihrer Bohrung: 0,0005–0,0025 Zoll (0,013–0,064 mm), verschlissen höchstens 0,0035 Zoll (0,089 mm).',
    ],
  },
  pumpdrive: {
    name: 'Antriebswelle der Ölpumpe',
    material: 'Gehärteter Stahl',
    what: 'Die Welle von der Schnecke an der Kurbelwelle in die Pumpe, mit einem schräg verzahnten Rad mit 24 Zähnen.',
    purpose:
      'Sie dreht die Pumpe langsamer als den Motor. Kleine Keile verbinden sie mit den Rädern, und ein Ring hält das Antriebsrad an seinem Platz.',
    note: 'Die Teile sind klein, und alles hängt von ihnen ab. S&S lässt dich die Pumpe vor dem Schließen von Hand drehen, um zu fühlen, ob sie frei läuft.',
    wear: [
      ['Öldruck schlagartig weg', 'ein gebrochener Keil.'],
      ['Ticken an der Pumpe', 'verschlissene Zähne.'],
    ],
    service: ['Keil und Sicherungsring verwenden, die S&S mit dem Rad liefert.'],
  },
  pumpvalves: {
    name: 'Rückschlag- & Überdruckventil',
    material: 'Stahlkugel und Kolben, Federn',
    what: 'Zwei Schlitzstopfen oben auf der Pumpe, unter jedem eine Feder. Eine drückt auf eine Kugel, die andere auf einen kleinen Kolben.',
    purpose:
      'Die Kugel hält das Öl im Tank, wenn der Motor steht. Der Kolben lässt Öl ab, wenn der Druck zu hoch wird.',
    note: 'Im Auto steckt das in der Pumpe. Hier bekommst du beide mit einem Schraubendreher heraus, und darum schaut man hier zuerst nach.',
    wear: [
      ['Kurbelgehäuse nach einer Woche voll', 'Schmutz unter der Kugel.'],
      ['Druck immer zu niedrig', 'ein Kolben, der offen klemmt.'],
    ],
  },
  pumpcover: {
    name: 'Ölpumpendeckel',
    material: 'Gefrästes Aluminium',
    what: 'Der äußere Teil der Pumpe mit dem schmalen Räderpaar und den Anschlüssen der Schläuche.',
    purpose:
      'Er schließt die Pumpe und verbindet sie mit dem Tank. Der obere Anschluss holt Öl, der untere schickt es zurück.',
    note: 'Seine Dichtungen haben eine bestimmte Dicke, und die Räder brauchen genau so viel Platz. Dichtmasse hat hier nichts zu suchen.',
    wear: [
      ['Öl unter der Pumpe', 'eine Schlauchschelle oder eine Dichtung.'],
      ['Pumpe dreht nach der Arbeit schwer', 'falsche Dichtung oder ungleich angezogene Schrauben.'],
    ],
    service: ['Schrauben: 90–120 in-lb (10–14 Nm).'],
  },
  oillines: {
    name: 'Ölschläuche',
    material: 'Verstärkter Gummi',
    what: 'Drei Schläuche: vom Tank zur Pumpe, von der Pumpe zum Filter und vom Filter zurück zum Tank.',
    purpose:
      'Sie verbinden den Motor mit seinem Ölvorrat. Hier enden sie im Freien, weil der Tank zum Motorrad gehört.',
    note: 'Vertauschst du zwei davon, bekommt der Motor kein Öl. Markiere jeden Schlauch, bevor du ihn abziehst.',
    wear: [
      ['Schlauch zieht sich bei Hitze zusammen', 'alter Gummi auf der Saugseite.'],
      ['Motor läuft nach der Arbeit trocken', 'Luft im Zulaufschlauch.'],
    ],
    service: [
      'S&S verlangt Schläuche von 1/2 Zoll vom und zum Tank.',
      'Der Tank braucht mindestens 3,5 Quarts (3,3 l) Öl und darüber ein Quart (0,95 l) Luft.',
      'S&S empfiehlt Synthetiköl SAE 20W-50.',
    ],
  },
  oilfilter: {
    name: 'Ölfilter',
    material: 'Stahlgehäuse mit Papiereinsatz',
    what: 'Ein Schraubfilter vor dem Motor, auf einem Halter, der zum Motorrad gehört.',
    purpose: 'Er reinigt das Öl auf dem Rückweg zum Tank. So bremst er die Versorgung der Lager nicht.',
    note: 'Bei den Autos hier sitzt der Filter zwischen Pumpe und Lagern. Dort braucht er einen Umgehungskanal und ein Ventil, das ihn gefüllt hält.',
    wear: [
      ['Öl vorn am Kurbelgehäuse', 'eine lose oder doppelte Dichtung.'],
      ['Lampe leuchtet nach dem Wechsel', 'ein Filter der falschen Art.'],
    ],
    service: [
      'Öl und Filter nach 500 und 2.500 Meilen wechseln, danach alle 2.500 Meilen.',
      'S&S verlangt eine Feinheit von 24 Mikrometern und kein Rücklaufsperrventil.',
    ],
  },
} satisfies Partial<VTwinText['parts']>;
