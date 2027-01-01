import type { BmwText } from '../../catalog';

export const ancillaries = {
  waterpump: {
    name: 'Kühlmittelpumpe',
    material: 'Aluminium-Druckguss, Stahldichtung',
    what: 'Die Pumpe vorn am Steuergehäuse mit ihrer großen Riemenscheibe. Ihr Rad dreht sich im Kühlmittel.',
    purpose:
      'Sie drückt das Kühlmittel in den Block. Von dort steigt es zur Auslassseite des Kopfs und strömt quer zur Einlassseite.',
    note: 'Im Auto sitzt der Lüfter des Kühlers auf ihrer Welle. Hier fehlt er, damit man die Vorderseite des Motors sieht.',
    wear: [
      ['Kühlmittel tropft vorn', 'Die Dichtung der Welle ist verschlissen.'],
      ['Rumpeln, das mit der Drehzahl steigt', 'Das Lager ist verschlissen.'],
    ],
    service: [
      'Die Scheibe bei abgenommenem Riemen von Hand drehen. Sie muss glatt und ohne Spiel laufen.',
      'Die Stahldichtung erneuern.',
    ],
  },
  thermostat: {
    name: 'Thermostat',
    material: 'Aluminiumgehäuse, Kapsel mit Wachs',
    what: 'Ein Ventil in einem Gehäuse vorn am Kopf. Hier ist der dicke Schlauch zum Kühler angeschlossen.',
    purpose:
      'Solange der Motor kalt ist, schickt es das Kühlmittel zurück zur Pumpe. Bei 80 °C schmilzt das Wachs und gibt den Weg zum Kühler frei.',
    note: 'Er öffnet früh, denn ein Motor für hohe Drehzahlen erzeugt viel Wärme. Der V2 hat gar kein Kühlmittel.',
    wear: [
      ['Motor wird nicht warm', 'Der Thermostat bleibt offen.'],
      ['Temperatur steigt schnell', 'Er bleibt zu, oder Luft ist eingeschlossen.'],
    ],
    service: ['Öffnet bei 80 °C.', 'Sein Dichtring misst 64,77 × 2,62 mm.', 'Das System nach dem Füllen entlüften.'],
  },
  coolantpipe: {
    name: 'Kühlmittelsammelrohr',
    material: 'Metallrohr, drei Flansche',
    what: 'Ein langes Rohr unter den Drosselklappen. Es sammelt das Kühlmittel aus drei Öffnungen des Kopfs.',
    purpose: 'Es führt das heiße Kühlmittel nach vorn zum Thermostat. In ihm sitzt der Temperatursensor des Motors.',
    note: 'Es gibt jedem Zylinderpaar einen eigenen Auslass. Bei vielen Motoren tritt alles Kühlmittel an einem Ende aus, und die Zylinder dort laufen heißer.',
    wear: [
      ['Kühlmittel auf dem Anlasser', 'undichter Flansch darüber.'],
      ['Kühlmittelverlust, den man nicht sieht', 'Dieses Rohr liegt verborgen unter den Drosselklappen.'],
    ],
    service: [
      'Drei Dichtungen und Ringe von 18 × 3 und 38 × 3 mm dichten es ab.',
      'Sechs Schrauben M6 × 50 halten es.',
    ],
  },
  ribbedbelt: {
    name: 'Keilrippenriemen',
    material: 'Gummi mit sechs Rippen',
    what: 'Der lange Riemen vorn. Er treibt die Kühlmittelpumpe, die Lichtmaschine und die Lenkhilfepumpe an.',
    purpose:
      'Seine Rippen greifen in die Rillen der Scheiben. Zwei glatte Rollen drücken auf seinen Rücken und lenken ihn um.',
    note: 'Ein Riemen ersetzt mehrere Keilriemen älterer Motoren. Reißt er, fallen Kühlung, Strom und Lenkhilfe zugleich aus.',
    wear: [
      ['Quietschen bei Nässe', 'verschlissener Riemen oder schwacher Spanner.'],
      ['Feine Risse quer zu den Rippen', 'Das Gummi ist alt.'],
    ],
    service: [
      'Größe 6PK × 1460.',
      'Den Verlauf vor dem Abnehmen aufzeichnen. Ein Pfeil zeigt die Laufrichtung, falls er wieder verwendet wird.',
    ],
  },
  acbelt: {
    name: 'Riemen der Klimaanlage',
    material: 'Gummi mit fünf Rippen',
    what: 'Der kurze Riemen von der Kurbelwelle zum Kompressor der Klimaanlage.',
    purpose: 'Er treibt nur den Kompressor an. Fehlt er, läuft der Motor weiter, und im Auto bleibt es einfach warm.',
    note: 'Er hat keine eigene Feder, die ihn spannt. Das übernimmt im Auto eine Rolle mit einer Schraube.',
    wear: [
      ['Quietschen beim Einschalten der Klimaanlage', 'Der Riemen ist zu locker.'],
      ['Schwarzer Staub an der Scheibe', 'Der Riemen läuft schief.'],
    ],
    service: ['Größe 5PK × 829.', 'Zusammen mit dem langen Riemen ersetzen.'],
  },
  belttensioner: {
    name: 'Riemenspanner',
    material: 'Stahl, Kunststoffrollen, kleiner Zylinder',
    what: 'Zwei glatte Rollen neben dem langen Riemen. Eine sitzt auf einem Hebel, den ein kleiner Zylinder an den Riemen drückt, die andere ist fest.',
    purpose:
      'Der Zylinder gleicht die Dehnung des Riemens aus und mildert seine Stöße. Die feste Rolle gibt dem Riemen mehr Halt auf den Scheiben.',
    note: 'Der Zylinder arbeitet mit Öl im Inneren, wie ein Stoßdämpfer im Auto. Andere Motoren verwenden dafür eine flache Feder.',
    wear: [
      ['Zirpen im Leerlauf', 'Das Lager einer Rolle ist trocken.'],
      ['Der Riemen flattert', 'Der Zylinder hat sein Öl verloren.'],
    ],
    service: [
      'Zum Abnehmen des Riemens die Kunststoffkappe entfernen und den Spanner mit einem 6-mm-Innensechskant im Uhrzeigersinn drehen.',
    ],
  },
  alternator: {
    name: 'Lichtmaschine',
    material: 'Aluminium, Kupferwicklungen',
    what: 'Der Generator vorn auf der Einlassseite. Er versorgt das Auto und lädt die Batterie.',
    purpose:
      'Ein Magnet dreht sich in Kupferwicklungen und erzeugt Wechselstrom. Dioden machen daraus Gleichstrom von etwa 14 V.',
    note: 'Bei den Elektroantrieben auf dieser Seite übernimmt das eine große Batterie, und einen Riemen gibt es gar nicht.',
    wear: [
      ['Batterieleuchte im Leerlauf', 'verschlissene Kohlen oder rutschender Riemen.'],
      ['Heulen, das mit der Drehzahl steigt', 'verschlissene Lager.'],
    ],
    service: ['Die Batterie abklemmen, bevor das dicke Kabel berührt wird.'],
  },
  steeringpump: {
    name: 'Lenkhilfepumpe',
    material: 'Gussgehäuse mit Flügeln im Inneren',
    what: 'Die Pumpe unten vorn auf der Einlassseite. Ein Schlauch bringt ihr Flüssigkeit aus einem kleinen Behälter.',
    purpose: 'Flügel an ihrem Rotor drücken Flüssigkeit in das Lenkgetriebe, das dem Fahrer dann beim Lenken hilft.',
    note: 'Sie braucht immer Leistung, auch bei Geradeausfahrt. Moderne Autos haben stattdessen einen Elektromotor in der Lenkung.',
    wear: [
      ['Stöhnen beim Lenken', 'zu wenig Flüssigkeit oder Luft darin.'],
      ['Schwergängige Lenkung', 'rutschender Riemen oder verschlissene Pumpe.'],
    ],
    service: [
      'Keinen Schmutz in die offenen Leitungen lassen.',
      'Zum Entlüften auffüllen und die Lenkung von Anschlag zu Anschlag drehen.',
    ],
  },
  compressor: {
    name: 'Klimakompressor',
    material: 'Aluminiumgehäuse mit Magnetkupplung',
    what: 'Die Pumpe der Klimaanlage, unten vorn auf der Auslassseite.',
    purpose:
      'Er verdichtet Gas, das im Kondensator Wärme abgibt und später den Innenraum kühlt. Eine Magnetkupplung schaltet ihn ein und aus.',
    note: 'Mit dem Lauf des Motors hat er nichts zu tun. Bei vielen Arbeiten kann er angeschlossen bleiben und zur Seite gebunden werden.',
    wear: [
      ['Lautes Klacken und keine kalte Luft', 'verschlissene Kupplung.'],
      ['Öliger Schmutz an den Leitungen', 'Kältemittel entweicht.'],
    ],
    service: [
      'Nie seine Leitungen öffnen. Das Kältemittel steht unter Druck, und nur eine geschulte Werkstatt darf es ablassen.',
    ],
  },
  harness: {
    name: 'Kabelbaum',
    material: 'Kupferleitungen, Kunststoffhülle, abgedichtete Stecker',
    what: 'Gebündelte Leitungen, die 34 Sensoren, Ventile, Spulen und Motoren mit dem Steuergerät verbinden. Ein Zweig läuft über die Spulen, einer an den Einspritzventilen entlang und je einer an beiden Seiten hinunter.',
    purpose:
      'Er bringt die Signale zum Steuergerät und trägt dessen Befehle zurück. Die Kabel von Anlasser und Generator sind viel dicker, denn dort können Hunderte Ampere fließen.',
    note: 'Sechs Drosselklappen, vier VANOS-Ventile und vier Lambdasonden brauchen viele Leitungen. Im Auto sitzt das Steuergerät in einem Kasten neben dem Motor. Hier ist es am Zylinderkopf gezeigt.',
    wear: [
      ['Fehlercode für einen gesunden Sensor', 'korrodierter Kontakt oder ein Bruch der Leitung in ihrer Isolierung.'],
      ['Aussetzer bei feuchtem Wetter', 'Wasser in einem Stecker mit beschädigter Dichtung.'],
      ['Mehrere Fehler zugleich', 'lockerer Massepunkt oder ein durchgescheuerter Zweig.'],
    ],
    service: ['Farben und Pin-Nummern sind hier Beispiele. Es gilt BMWs Schaltplan für das jeweilige Auto.'],
  },
} satisfies Partial<BmwText['parts']>;
