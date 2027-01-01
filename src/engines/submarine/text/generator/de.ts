import type { SubmarineText } from '../../catalog';

export const generator = {
  coupling: {
    name: 'Kupplung mit Törnzähnen',
    material: 'Geschmiedeter Stahl',
    what: 'Eine Scheibe zwischen Kurbelwelle und Generator, mit Zähnen am Rand.',
    purpose:
      'Sie gibt die ganze Leistung des Motors an den Generator weiter. In ihre Zähne greift die Törnvorrichtung.',
    note: 'Ein schweres Schwungrad fehlt. Zehn Zylinder, die bei jeder Umdrehung zünden, laufen von selbst ruhig genug.',
    wear: [
      ['Motor schüttelt', 'Generator und Motor fluchten nicht.'],
      ['Rostspuren an den Schrauben', 'lose Verbindung.'],
    ],
  },
  barring: {
    name: 'Törnvorrichtung',
    material: 'Stahlschnecke',
    what: 'Eine Schnecke auf einem schwenkbaren Halter neben der Kupplung.',
    purpose:
      'Eingeschwenkt und mit dem Schlüssel gedreht, bewegt sie die Kurbelwellen langsam und genau, für Prüfung und Reparatur.',
    note: 'Vor jedem Start muss sie ausgeschwenkt sein. Sonst risse der Motor sie ab.',
    wear: [
      ['Anlasshebel ist gesperrt', 'die Schnecke ist noch eingerückt.'],
      ['Motor dreht sich schwer', 'Flüssigkeit im Zylinder. Prüfhähne öffnen.'],
    ],
    service: [
      'Engineman 3 & 2: Ein Riegelbolzen hält den Halter, und eine Sperre blockiert den Anlasshebel, solange er eingeschwenkt ist.',
    ],
  },
  armature: {
    name: 'Generatoranker',
    material: 'Kupfer, Stahlbleche',
    what: 'Der drehende Teil des Generators, mit Kupferstäben und einem Kommutator.',
    purpose:
      'Sein Kupfer schneidet durch das Magnetfeld, und ein starker Strom fließt. Der Kommutator macht daraus Gleichstrom.',
    note: 'Das Boot braucht Gleichstrom, denn nur den können seine Batterien speichern.',
    wear: [
      ['Funken an den Bürsten', 'rauer Kommutator.'],
      ['Geruch nach verbranntem Lack', 'überlastete Wicklung.'],
    ],
  },
  generator: {
    name: 'Generatorgehäuse',
    material: 'Stahl, Kupferspulen',
    what: 'Ein dicker Stahlring mit Magneten im Inneren, am fernen Ende offen.',
    purpose: 'Die Spulen erzeugen das Magnetfeld. Der Ring schließt es und trägt die Bürsten.',
    note: 'Der Motor dreht den Propeller nie direkt. Er macht Strom für die Fahrmotoren oder die Batterien.',
    wear: [
      ['Spannung sinkt', 'gebrochene Feldspule.'],
      ['Brummen und Vibration', 'lose Polschuhe.'],
    ],
  },
  brushes: {
    name: 'Bürstenhalter',
    material: 'Kohle, Messing',
    what: 'Ein Ring mit Paaren von Kohleblöcken, die auf den Kommutator drücken.',
    purpose: 'Sie nehmen den starken Strom vom Kupfer ab, während es unter ihnen dreht.',
    note: 'Kohle ist absichtlich weich. Sie verschleißt anstelle des Kupfers und ist schnell ersetzt.',
    wear: [
      ['Überall schwarzer Staub', 'normaler Verschleiß, muss aber entfernt werden.'],
      ['Bürste klemmt im Halter', 'Schmutz. Es folgen Funken.'],
    ],
  },
  cooler: {
    name: 'Generator-Luftkühler',
    material: 'Kupferrohre mit Rippen',
    what: 'Ein flacher Kasten oben auf dem Generator, mit zwei Wasserrohren.',
    purpose: 'Seewasser kühlt die Luft, die im Generator umläuft und seine Wärme aufnimmt.',
    note: 'Die Luft läuft im geschlossenen Kreis. So kommt keine salzige oder ölige Raumluft an die Wicklung.',
    wear: [
      ['Generator wird heiß', 'Rippen voller Staub.'],
      ['Wasser im Gehäuse', 'undichtes Rohr. Sofort abschalten.'],
    ],
  },
  leads: {
    name: 'Leistungskabel & Shunt',
    material: 'Kupfer, Gummi',
    what: 'Ein schwarzer Kasten an der linken Seite des Generators, mit drei dicken Kabeln.',
    purpose: 'Sie führen den Strom zur Schalttafel. Ein Shunt in einem der Kabel misst ihn.',
    note: 'Bei voller Leistung fließen hier etwa 2.650 A. Eine Hausleitung führt höchstens 16 A.',
    wear: [
      ['Heißer Kabelschuh', 'lose Schraube.'],
      ['Stromanzeige springt', 'loser Draht am Shunt.'],
    ],
  },
  harness: {
    name: 'Alarmverkabelung',
    material: 'Kabel mit Gummimantel',
    what: 'Schwarze Kabel von der Alarmtafel entlang der linken Seite zu den Fühlern.',
    purpose: 'Sie melden Temperaturen, Drücke und Drehzahl an die Tafel. Sie steuern nichts.',
    note: 'Der Motor selbst braucht keinen Strom. Wären alle Leitungen durchtrennt, liefe er weiter.',
    wear: [
      ['Alarm kommt und geht', 'durchgescheuertes Kabel.'],
      ['Eine Lampe bleibt dunkel', 'gebrochener Draht oder defekte Birne.'],
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
