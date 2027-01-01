import type { DieselText } from '../../catalog';

export const ancillaries = {
  waterpump: {
    name: 'Schaltbare Kühlmittelpumpe',
    material: 'Aluminium mit Schiebehülse',
    what: 'Die Pumpe hinter dem Zahnriemen. Eine Hülse kann über ihr Rad gleiten, und ein elektrisches Ventil steuert sie.',
    purpose:
      'Sie drückt Kühlmittel durch Block und Kopf. Nach dem Kaltstart deckt die Hülse das Rad ab, und nichts fließt.',
    note: 'Stehendes Kühlmittel lässt den Motor schneller warm werden. Ohne Strom ist die Hülse offen, ein Defekt stoppt die Kühlung also nie.',
    wear: [
      ['Kühlmittel an der unteren Riemenabdeckung', 'eine verschlissene Dichtung in der Pumpe.'],
      ['Motor wird heiß, die Heizung bleibt kalt', 'die Hülse klemmt über dem Rad.'],
    ],
    service: ['Das Ventil heißt N489. Mit Strom fließt kein Kühlmittel.'],
  },
  thermostat: {
    name: 'Thermostat',
    material: 'Kunststoffgehäuse, Wachsventil',
    what: 'Ein Gehäuse an der Seite des Blocks mit einem Ventil, das durch das Quellen von Wachs arbeitet.',
    purpose:
      'Es schickt kaltes Kühlmittel direkt zurück zur Pumpe und heißes durch den Kühler. So hält der Motor seine Temperatur.',
    note: 'Ein Ventil, das offen hängt, kostet den ganzen Winter Kraftstoff. Und der Filter wird nicht heiß genug, um sich zu reinigen.',
    wear: [
      ['Motor wird nie warm', 'das Ventil bleibt offen.'],
      ['Überhitzung', 'das Ventil bleibt zu.'],
    ],
    service: ['Kühlmittel G13. Der Motor CVCA fasst 8,0 Liter.'],
  },
  coolantpipes: {
    name: 'Kühlmittelrohre',
    material: 'Kunststoff und Stahl',
    what: 'Der Anschluss am Schwungradende des Kopfs und das Rohr am Block entlang zurück zur Pumpe.',
    purpose:
      'Heißes Kühlmittel geht hier zur Heizung und zum Abgaskühler. Eine elektrische Pumpe hilft, wenn die Hauptpumpe abgeschaltet ist.',
    note: 'Dieser Motor hat drei Kreisläufe: einen kleinen für die Heizung, einen großen mit dem Kühler und einen getrennten für die Ladeluft.',
    wear: [
      ['Rosa Kruste an einer Verbindung', 'ein langsames Leck.'],
      ['Gluckern hinter dem Armaturenbrett', 'Luft im System.'],
    ],
    service: ['Führe nach der Reparatur im Tester „Filling Cooling System“ aus. Hinteres Kühlmittelrohr 10 Nm.'],
  },
  ribbedbelt: {
    name: 'Keilrippenriemen',
    material: 'Gummi mit Fasern, sechs Rippen',
    what: 'Der Riemen vor dem Motor, um Kurbelwelle, Generator und Kompressor.',
    purpose: 'Er nimmt Kraft von der Kurbelwelle ab. Seine Rippen klemmen in den Rillen und halten ohne Zähne.',
    note: 'Er treibt nur zwei Maschinen. Die Kühlmittelpumpe hängt am Zahnriemen, der Motor bleibt also kühl, auch wenn dieser Riemen reißt.',
    wear: [
      ['Quietschen bei Nässe', 'ein alter Riemen oder ein schwacher Spanner.'],
      ['Batterielampe leuchtet', 'der Riemen ist gerissen.'],
    ],
    service: ['Plan von Volkswagen für den Jetta TDI 2015: bei 40.000, 80.000 und 120.000 Meilen prüfen.'],
  },
  ribbedtensioner: {
    name: 'Spanner des Keilrippenriemens',
    material: 'Aluminiumarm mit Feder',
    what: 'Eine Rolle an einem Arm. Eine gewickelte Feder drückt sie auf den Rücken des Riemens.',
    purpose: 'Er hält den Riemen straff und schwingt mit den Stößen des Motors, damit der Riemen nicht rutscht.',
    note: 'Er ist die einzige Rolle dieses Riemens. Zum Abnehmen drehst du den Arm gegen die Feder und steckst ihn fest.',
    wear: [
      ['Zirpen im Leerlauf', 'ein trockenes Lager in der Rolle.'],
      ['Arm zittert stark', 'die Dämpfung ist verbraucht.'],
    ],
  },
  alternator: {
    name: 'Generator mit Halter',
    material: 'Aluminiumgehäuse, Kupferwicklungen',
    what: 'Der Stromerzeuger vorn auf der Ansaugseite, an einem Halter, der auch den Kompressor trägt.',
    purpose: 'Er macht aus Bewegung Strom für das Auto und lädt die Batterie.',
    note: 'Das Motorsteuergerät hebt seine Leistung beim Bremsen und senkt sie beim Beschleunigen. Das spart Kraftstoff.',
    wear: [
      ['Batterielampe leuchtet', 'verschlissene Bürsten oder ein defekter Regler.'],
      ['Heulen, das mit der Drehzahl steigt', 'ein verschlissenes Lager.'],
    ],
  },
  compressor: {
    name: 'Klimakompressor',
    material: 'Aluminium',
    what: 'Die unterste Maschine am Keilrippenriemen. Sie gehört zur Klimaanlage.',
    purpose:
      'Er verdichtet das Kältemittel, das dann die Luft für den Innenraum kühlt. Ein Ventil darin stellt ein, wie viel er pumpt.',
    note: 'Schraube ihn mit seinen Schläuchen ab und binde ihn zur Seite. Zum Öffnen des Kreislaufs braucht man ein Spezialgerät und eine Schulung.',
    wear: [
      ['Keine kalte Luft', 'zu wenig Kältemittel oder ein defektes Ventil.'],
      ['Mahlen bei eingeschalteter Klimaanlage', 'ein verschlissener Kompressor.'],
    ],
  },
  starter: {
    name: 'Anlasser',
    material: 'Stahl, mit Magnetschalter',
    what: 'Ein Elektromotor unten auf der Ansaugseite, neben dem Zahnkranz des Schwungrads.',
    purpose:
      'Der Magnetschalter schiebt ein kleines Zahnrad in den Kranz, und der Motor dreht die Kurbelwelle, bis es zündet.',
    note: 'Ein Diesel braucht einen starken Anlasser, denn er muss die Luft verdichten, bis der Kraftstoff von selbst zündet. Er braucht keinen Funken, nur Hitze.',
    wear: [
      ['Nur ein Klick', 'eine schwache Batterie oder ein verschlissener Magnetschalter.'],
      ['Mahlgeräusch', 'abgenutzte Zähne an Rad oder Kranz.'],
    ],
  },
  harness: {
    name: 'Motorkabelbaum',
    material: 'Kupferkabel in gewebter Hülle',
    what: 'Alle Kabel des Motors in einem Strang, mit einem Stecker für jeden Sensor und Steller. Der Kasten hinten steht für das Motorsteuergerät.',
    purpose: 'Er leitet Strom, Signale und Befehle zwischen Steuergerät und Motor.',
    note: 'Im Auto sitzt das Steuergerät unter der Windschutzscheibe. Kabelfarben und Pinnummern zeigen hier nur das Prinzip und sind nicht die von Volkswagen.',
    wear: [
      ['Fehler, die kommen und gehen', 'ein loser oder nasser Stecker.'],
      ['Mehrere Fehlercodes auf einmal', 'eine gemeinsame Versorgung oder Masse ist unterbrochen.'],
    ],
    service: ['Arbeite an der Elektrik nur mit dem Schaltplan von Volkswagen für dein Auto.'],
  },
} satisfies Partial<DieselText['parts']>;
