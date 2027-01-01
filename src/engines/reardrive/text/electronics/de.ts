import type { RearDriveText } from '../../catalog';

export const electronics = {
  capacitor: {
    name: 'Zwischenkreiskondensator',
    material: 'Metallisierte Folie, Kupfer',
    what: 'Der lange schwarze Block neben den Modulen, mit einer Reihe Kupferanschlüsse. Er speichert 550 µF bei bis zu 430 V.',
    purpose:
      'Er liefert die scharfen Stromstöße für die Module, sodass die Batterie nur einen gleichmäßigen Strom sieht.',
    note: 'Nach dem Abschalten bleibt er geladen und muss leer sein, bevor hier jemand arbeitet. Das beweist nur eine Messung, nicht die Uhr.',
    wear: [
      ['Pfeifen und sinkende Leistung', 'gealterter Kondensator.'],
      ['Fehler direkt nach dem Einschalten', 'die Spannung baut sich nicht wie erwartet auf.'],
    ],
    service: [
      '„Vehicle HV Disablement Procedure“: Vollständig befolgen, mit der Wartezeit und der Messung der Spannungsfreiheit.',
    ],
  },
  controlboard: {
    name: 'Steuerplatine',
    material: 'Leiterplatte aus Glasfaser',
    what: 'Die grüne Platine über den Modulen, den Zahnrädern zugewandt. Auf einer Seite sitzt der Prozessor, und sechs Treiber sitzen direkt über den Modulen.',
    purpose:
      'Sie liest den Wunsch des Fahrers, den Rotorwinkel und die Ströme und berechnet tausende Male pro Sekunde das beste Feld.',
    note: 'Fast alles ist auf dieser einen Platine, das spart Stecker und Kabel. Dafür lässt sie sich nicht einzeln ersetzen.',
    wear: [
      ['Mehrere Fehler ohne Zusammenhang', 'Feuchtigkeit oder Korrosion am Stecker.'],
      ['Antrieb lässt sich nicht einschalten', 'defekte Platine oder abgebrochenes Software-Update.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Ist der Wechselrichter ab, liegt die Platine offen. Nichts darauf berühren und das Erdungsband anbehalten.',
    ],
  },
  bleeder: {
    name: 'Entladewiderstände',
    material: 'Keramikwiderstände',
    what: 'Ein Feld aus 24 kleinen Widerständen auf der Steuerplatine, in sechs Reihen.',
    purpose:
      'Sie leeren den Kondensator, nachdem der Antrieb abgeschaltet wurde, damit seine Ladung niemanden verletzt.',
    note: 'Sie machen aus der Ladung in kurzer Zeit Wärme. Die Metallwand des Getriebegehäuses nimmt sie über ein weiches Pad auf.',
    wear: [
      ['Spannung sinkt zu langsam', 'defekter Widerstand, also vor jedem Anfassen erneut messen.'],
      ['Dunkler Fleck auf der Platine', 'das Pad fehlte oder war zu klein.'],
    ],
  },
  gappad: {
    name: 'Wärmeleitpad',
    material: 'Weiches wärmeleitendes Pad',
    what: 'Ein weiches rosa Pad zwischen den Entladewiderständen und der Wand des Getriebegehäuses.',
    purpose: 'Es füllt den Spalt und leitet die Wärme der Widerstände in das Metall.',
    note: 'Luft leitet Wärme schlecht, schon ein dünner Spalt ließe die Widerstände durchbrennen. Dieses billige Pad schützt eine teure Platine.',
    wear: [
      ['Entladefehler nach einer Reparatur', 'das Pad wurde vergessen.'],
      ['Fehler wegen heißem Widerstand', 'das alte Pad wurde erneut verwendet und füllt den Spalt nicht mehr.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Das alte Pad am Getriebegehäuse suchen. Das neue muss das ganze Feld der Widerstände bedecken.',
    ],
  },
  pyrofuse: {
    name: 'Pyrotechnische Sicherung',
    material: 'Kunststoff, Kupfer, kleine Ladung',
    what: 'Ein kleiner schwarzer Zylinder auf der Steuerplatine, zwischen zwei der Phasenfahnen.',
    purpose:
      'Bei einem Fehler durchtrennt eine winzige Ladung eine Kupferschiene darin und öffnet den Stromkreis für immer.',
    note: 'Eine gewöhnliche Sicherung muss erst schmelzen. Diese wird vom Computer gezündet und wirkt in tausendstel Sekunden.',
    wear: [
      [
        'Kein Antrieb nach Unfall oder Kurzschluss',
        'die Sicherung hat gezündet, also muss der Wechselrichter ersetzt werden.',
      ],
      ['Fehlermeldung zum Zündkreis', 'unterbrochener Kontakt.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Ein alter Wechselrichter, dessen Sicherung nicht gezündet hat, ist Sondermüll. Nie wegwerfen oder öffnen.',
    ],
  },
  dcheader: {
    name: 'Hochvoltbuchse',
    material: 'Aluminiumflansch, Kupfer, Kunststoff',
    what: 'Die orangefarbene Buchse oben auf dem Wechselrichter, mit zwei Kupferzungen zum Kondensator.',
    purpose: 'Sie bringt den Strom der Batterie in den Wechselrichter und dichtet die Öffnung ab.',
    note: 'Sie lässt sich einzeln ersetzen. Der Stecker darüber passt nur in einer Richtung, und eine kleine Schleife merkt, ob er ganz steckt.',
    wear: [
      ['Isolationswarnung', 'Wasser oder Schmutz an den Zungen.'],
      ['Geschmolzener Kunststoff', 'ein lockerer, überhitzter Kontakt.'],
    ],
    service: ['„HV Header - Inverter - Rear Drive Unit“ zeigt den Austausch.'],
  },
  hvcable: {
    name: 'Hochvoltkabel',
    material: 'Kupfer, orange Isolierung',
    what: 'Der Stecker mit seinem schwarzen Griff und zwei dicken orangefarbenen Kabeln zur Batterie.',
    purpose:
      'Es bringt den Gleichstrom der Batterie, bis zu mehrere hundert Ampere, und nimmt ihn beim Bremsen zurück.',
    note: 'Orange bedeutet immer Hochvolt. Diese Kabel nie schneiden, scharf biegen oder daran ziehen.',
    wear: [
      ['Isolationswarnung', 'gescheuertes Kabel oder Wasser im Stecker.'],
      ['Hochvoltfehler, und das Auto startet nicht', 'der Stecker sitzt nicht ganz.'],
    ],
    service: [
      '„HV Harness - HV Battery to Rear Drive Unit (3DU)“: Zuerst die Hochspannung abschalten. Dann die rote Lasche ziehen und den schwarzen Griff anheben.',
      'Die Schraube des Kabelhalters kommt vor dem Stecker heraus.',
    ],
  },
  signalplug: {
    name: 'Signalstecker',
    material: 'Kunststoff, Hebelverriegelung',
    what: 'Der schwarze Stecker mit Hebel oben auf dem Wechselrichter.',
    purpose: 'Er verbindet den Wechselrichter mit der 12-V-Versorgung, dem Datennetz und den Sensoren.',
    note: 'Er führt kein Hochvolt. Aber ihn zu ziehen macht die Einheit nicht sicher: Kondensator und Kabel können noch geladen sein.',
    wear: [
      ['Kein Antrieb und keine Daten', 'der Stecker ist nicht verriegelt.'],
      ['Zufällige Fehler bei Nässe', 'grüne Kruste an den Stiften.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Die Sperre lösen, dann den Hebel schwenken. Beim Einbau muss er ganz zurückschwenken.',
    ],
  },
  harness: {
    name: 'Kabelbaum des Antriebs',
    material: 'Kupferdrähte, Wellrohr, dichte Stecker',
    what: 'Das Bündel dünner Drähte, das den Wechselrichter mit Sensoren, Ölpumpe und Auto verbindet. Es läuft am Motor entlang und unter ihm hindurch zur Pumpe.',
    purpose: 'Er führt Signale und 12 V, nie Hochvolt. Das Wellrohr hält die Drähte von Kanten und heißem Metall fern.',
    note: 'Außen gibt es nur wenige Drähte, denn die Sensoren für Strom, Spannung und Module sitzen direkt neben der Steuerplatine.',
    wear: [
      ['Antrieb setzt auf Unebenheiten aus', 'durchgescheuerter Draht oder lockerer Stift, oft am Lagesensor.'],
      ['Mehrere Sensoren fallen zugleich aus', 'gebrochene gemeinsame Masse oder Wasser im schwarzen Stecker.'],
      ['Grüne Kruste an den Stiften', 'Wasser ist an einer beschädigten Steckerdichtung vorbeigekommen.'],
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
