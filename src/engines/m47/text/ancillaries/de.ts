import type { M47Text } from '../../catalog';

export const ancillaries = {
  oilfilter: {
    name: 'Ölfiltergehäuse',
    material: 'Aluminiumguss, Kunststoffdeckel',
    what: 'Ein Gehäuse links am Block mit einem schwarzen Deckel oben. Ölkühler und Leitung zum Turbolader beginnen hier.',
    purpose:
      'Alles Öl der Pumpe geht durch den Filter, bevor es ein Lager erreicht. Ein Ventil lässt es vorbei, wenn der Filter verstopft ist.',
    note: 'Der Deckel ist von oben zugänglich, also wechselt man den Filter, ohne unter dem Auto zu liegen.',
    wear: [
      ['Öl links am Block', 'die Dichtung zwischen Gehäuse und Block.'],
      ['Öllampe geht nach dem Start spät aus', 'das Ventil, das das Gehäuse voll hält, ist undicht.'],
    ],
    service: ['Schrauben M8 × 45 halten es. Der Öldruckschalter hat das Gewinde M12 × 1,5.'],
  },
  filterelement: {
    name: 'Ölfiltereinsatz',
    material: 'Gefaltetes Papier',
    what: 'Eine Papierpatrone im Gehäuse, auf ein Rohr gesteckt.',
    purpose:
      'Er hält Ruß und Metallstaub zurück. Ruß macht Dieselöl schon kurz nach dem Wechsel schwarz, das ist normal.',
    note: 'Weggeworfen wird nur Papier, keine Stahldose wie bei älteren Motoren. Ein Blick in die Falten zeigt, wie es den Lagern geht.',
    wear: [
      ['Metallglitzer in den Falten', 'ein Lagerschaden hat begonnen.'],
      ['Wenig Druck und alter Filter', 'das Papier ist eingefallen.'],
    ],
    service: ['Immer auch den Dichtring des Deckels wechseln und vor dem Aufschrauben einölen.'],
  },
  oilcooler: {
    name: 'Ölkühler',
    material: 'Aluminiumplatten',
    what: 'Ein Stapel Platten neben dem Filtergehäuse. Öl und Kühlmittel fließen abwechselnd hindurch.',
    purpose: 'Er nimmt dem Öl bei hoher Last Wärme ab und wärmt es nach dem Kaltstart.',
    note: 'Wasser kocht bei niedrigerer Temperatur, als Öl verbrennt. Kühlmittel kühlt es daher schonend. Der Turbolader braucht sauberes, kühles Öl.',
    wear: [
      ['Öl im Kühlmittelbehälter, Motor läuft gut', 'ein Leck im Kühler.'],
      ['Öl wird beim Ziehen eines Anhängers zu heiß', 'Ablagerungen in den Platten.'],
    ],
    service: ['Vermischen sich Öl und Kühlmittel, prüfe den Kühler unter Druck, bevor du den Kopf abnimmst.'],
  },
  waterpump: {
    name: 'Kühlmittelpumpe',
    material: 'Aluminiumgehäuse, Flügelrad',
    what: 'Eine Pumpe vorn am Steuergehäuse, gedreht vom Hauptriemen.',
    purpose:
      'Sie bewegt das Kühlmittel durch Block, Kopf, Kühler und Heizung, und bei warmem Motor durch den Hauptkühler.',
    note: 'Der Riemen treibt sie an, nicht die Steuerkette. Fällt sie aus, bleiben die Ventile heil, aber der Motor überhitzt in Minuten.',
    wear: [
      ['Kühlmittel tropft hinter der Riemenscheibe', 'die Wellendichtung ist verschlissen.'],
      ['Mahlendes Geräusch von vorn', 'ihr Lager.'],
    ],
    service: [
      'Schrauben M7 × 38 halten sie. Dichtfläche reinigen und eine neue Dichtung verwenden.',
      'BMW nennt 9,3 Liter Kühlmittel mit Heizung für den 320d von 2002. Lies die Menge für den X3 in seinem eigenen Handbuch nach.',
    ],
  },
  thermostat: {
    name: 'Thermostat',
    material: 'Aluminiumgehäuse, Wachselement',
    what: 'Ein Gehäuse über der Kühlmittelpumpe mit einem Schlauch zum Hauptkühler. Das Ventil sitzt darin.',
    purpose:
      'Es bleibt zu, solange der Motor kalt ist, damit er schnell warm wird. Dann schmilzt Wachs, drückt das Ventil auf und gibt den Weg zum Kühler frei.',
    note: 'Ein Diesel verschwendet wenig Wärme und wird langsam warm. Ein offen klemmender Thermostat fällt mehr auf als beim Benziner.',
    wear: [
      ['Motor bleibt kühl, Heizung schwach', 'klemmt offen. Der häufigste Fehler hier.'],
      ['Motor überhitzt, oberer Schlauch kalt', 'klemmt zu.'],
    ],
    service: ['Ein zweiter Thermostat sitzt am AGR-Kühler. Ist einer defekt, prüfe beide.'],
  },
  coolantpipe: {
    name: 'Kühlmittelrohre',
    material: 'Stahlrohr und Gummischläuche',
    what: 'Ein Rohr links am Motor entlang, das Thermostat, Ölkühler und Heizung verbindet.',
    purpose:
      'Es bringt Kühlmittel dorthin, wo die Kanäle im Block nicht hinreichen. Das offene Ende hinten führt zur Heizung.',
    note: 'Es liegt unter dem Saugrohr, wo niemand ein Leck sieht. Achte auf weiße Spuren von getrocknetem Kühlmittel.',
    wear: [
      ['Geruch nach Kühlmittel ohne Pfütze', 'ein Tropfen, der am warmen Block verdunstet.'],
      ['Kühlmittelstand sinkt langsam', 'eine Schelle ohne Spannung.'],
    ],
    service: ['Der Verlauf ist zum Teil geschätzt. Das System nach jeder Reparatur entlüften.'],
  },
  ribbedbelt: {
    name: 'Hauptriemen',
    material: 'Gummi mit Gewebefäden, sechs Rippen',
    what: 'Der Riemen, der von der Kurbelwelle aus Lichtmaschine, Lenkhilfepumpe und Kühlmittelpumpe antreibt.',
    purpose: 'Seine Rippen greifen in die Rillen der Scheiben. Um die zwei Rollen läuft er mit dem glatten Rücken.',
    note: 'Dieser Riemen treibt die Kühlmittelpumpe an, also muss das Auto anhalten, wenn er reißt. Der andere treibt nur die Klimaanlage an.',
    wear: [
      ['Quietschen nach dem Kaltstart oder bei Regen', 'verglaster Riemen oder schwacher Spanner.'],
      ['Batterielampe, schwere Lenkung und steigende Temperatur zugleich', 'der Riemen ist weg.'],
    ],
    service: [
      'Größe 6PK × 2080 laut Teilekatalog.',
      'Der Verlauf um die Scheiben ist geschätzt und hier kürzer als in echt. Notiere den Verlauf des alten Riemens, bevor du ihn abnimmst.',
    ],
  },
  acbelt: {
    name: 'Riemen der Klimaanlage',
    material: 'Gummi mit Gewebefäden, vier Rippen',
    what: 'Ein zweiter Riemen vor dem anderen. Er läuft nur von der Kurbelwelle zum Kompressor.',
    purpose: 'Er dreht den Kompressor der Klimaanlage. Reißt er, fällt nur die Kühlung des Innenraums aus.',
    note: 'Er hat weder Rolle noch Spanner. Wahrscheinlich ist er elastisch, und er muss vor dem Hauptriemen herunter.',
    wear: [
      ['Quietschen beim Einschalten der Klimaanlage', 'verschlissener oder loser Riemen.'],
      ['Warme Luft trotz voller Anlage', 'der Riemen fehlt.'],
    ],
    service: ['Größe 4PK × 895 laut Teilekatalog.'],
  },
  tensioner: {
    name: 'Riemenspanner und Umlenkrolle',
    material: 'Aluminiumarm, Feder, Kunststoffrollen',
    what: 'Zwei Rollen auf dem Rücken des Hauptriemens. Eine sitzt auf einem gefederten Arm, die andere lenkt nur um.',
    purpose:
      'Die Feder hält den Riemen straff, auch wenn er mit dem Alter länger wird. Die Umlenkrolle führt ihn weiter um die Scheiben, damit er besser greift.',
    note: 'Ein Diesel dreht im Leerlauf ungleichmäßig, und der Arm schwingt bei jeder Verbrennung mit. Das verschleißt den Spanner schneller als beim Benziner.',
    wear: [
      ['Zirpen oder Rumpeln bei laufendem Motor', 'ein trockenes Rollenlager.'],
      ['Arm zittert sichtbar im Leerlauf', 'müde Feder oder verschlissener Schwingungsdämpfer.'],
    ],
    service: ['Die Umlenkrolle hat einen Durchmesser von 70 mm. Riemen, Rolle und Spanner zusammen wechseln.'],
  },
  alternator: {
    name: 'Lichtmaschine',
    material: 'Aluminiumgehäuse, Kupferwicklungen',
    what: 'Der Generator links vorn. Er versorgt alles Elektrische und lädt die Batterie.',
    purpose:
      'In Kupferwicklungen dreht sich ein Magnet und erzeugt Strom. Dioden machen Gleichstrom daraus, und ein Regler hält etwa 14 Volt.',
    note: 'Ein Diesel braucht viel Strom für das Vorglühen und den Zuheizer im Innenraum. BMW baut deshalb eine mit 150 A ein.',
    wear: [
      ['Batterielampe während der Fahrt', 'verschlissene Kohlen, Regler oder Riemen.'],
      ['Jaulen, das der Drehzahl folgt', 'ein Lager oder eine Diode.'],
    ],
    service: [
      '150 A, Riemenscheibe 58,8 mm. Die Schrauben sind M10 × 70 und M10 × 125. Ihr genauer Platz ist geschätzt.',
    ],
  },
  steeringpump: {
    name: 'Lenkhilfepumpe',
    material: 'Aluminiumgehäuse mit eigenem Ölbehälter',
    what: 'Eine Flügelzellenpumpe oben links mit einem Behälter samt Schraubdeckel darauf.',
    purpose:
      'Sie drückt Öl ins Lenkgetriebe, damit sich das Lenkrad beim Parken leicht dreht. Der Riemen treibt sie ständig an.',
    note: 'Pumpe und Behälter bilden hier eine Einheit auf einem eigenen Halter. Neuere Autos lenken mit einem Elektromotor und haben beides nicht.',
    wear: [
      ['Stöhnen beim Lenken', 'zu wenig Öl oder Luft darin.'],
      ['Schwere Lenkung im Leerlauf', 'verschlissene Pumpe oder rutschender Riemen.'],
    ],
    service: [
      'Lies vor dem Nachfüllen die Aufschrift auf dem Deckel: Sie nennt das richtige Öl. Die Lage ist in diesem Modell geschätzt.',
    ],
  },
  compressor: {
    name: 'Klimakompressor',
    material: 'Aluminiumgehäuse',
    what: 'Die Pumpe der Klimaanlage, unten rechts. Sie hat einen eigenen Riemen.',
    purpose:
      'Sie verdichtet das Gas der Kälteanlage. Vorn im Auto gibt das Gas Wärme ab, und hinter dem Armaturenbrett wird es kalt.',
    note: 'Er sitzt auf der Auslassseite, fern von den anderen Scheiben, also lässt sich sein kurzer Riemen einzeln wechseln.',
    wear: [
      ['Keine kalte Luft, kein Klicken', 'zu wenig Gas oder defekte Kupplung.'],
      ['Lautes Geräusch nur mit Klimaanlage', 'Lager oder Kolben im Kompressor.'],
    ],
    service: [
      'Meist kann man ihn abschrauben und mit angeschlossenen Leitungen zur Seite hängen. Sie zu öffnen ist Sache eines Fachbetriebs.',
    ],
  },
  starter: {
    name: 'Anlasser',
    material: 'Elektromotor mit Getriebe, 2,0 kW',
    what: 'Ein starker Elektromotor links hinten, an die Getriebeglocke geschraubt.',
    purpose:
      'Ein Magnet schiebt sein kleines Zahnrad in den Kranz des Schwungrads. Dann dreht der Motor, bis der Diesel von selbst läuft.',
    note: 'Eine Verdichtung von 17:1 ist schwer zu überwinden. Der Anlasser ist daher stärker als bei den meisten Benzinern dieser Größe.',
    wear: [
      ['Ein Klick und sonst nichts', 'schwache Batterie oder verschlissene Kontakte.'],
      ['Surren, ohne dass der Motor dreht', 'das kleine Zahnrad spurt nicht ein.'],
    ],
    service: [
      'Leistung 2,0 kW. Die Schrauben sind M10 × 65. Zuerst die Batterie abklemmen, denn sein Kabel steht immer unter Strom.',
    ],
  },
  mounts: {
    name: 'Motorlager',
    material: 'Aluminiumarme, hydraulische Gummilager',
    what: 'Auf jeder Seite des Blocks ein Arm, der auf einem runden Gummilager ruht.',
    purpose: 'Sie tragen den Motor auf der Vorderachse und halten sein Schütteln von der Karosserie fern.',
    note: 'Ohne Ausgleichswellen kommt mehr Schütteln bei den Lagern an als im 320d. Sie sind mit einer Flüssigkeit gefüllt, die es dämpft.',
    wear: [
      ['Schütteln im Leerlauf, mit Gang besser', 'Lager, die ihre Flüssigkeit verloren haben.'],
      ['Schlag beim Gasgeben oder Gaswegnehmen', 'gerissener Gummi.'],
    ],
    service: [
      'Die Schrauben sind M8 × 30 und M8 × 50, das Lager hat eine Mutter M10. Den Motor abstützen, bevor du eines löst.',
    ],
  },
  harness: {
    name: 'Kabelbaum und Steuergerät',
    material: 'Kupferleitungen, Kunststoffrohre, Aluminiumgehäuse',
    what: 'Die Kabel des Motors mit Sensoren und Ventilen und das Motorsteuergerät hinten am Kopf.',
    purpose:
      'Es liest die Sensoren viele Male in der Sekunde und entscheidet, wann und wie lange jeder Injektor öffnet. BMW nennt es DDE5, im 320d von 2002 mit 32 Bit und 40 MHz.',
    note: 'Farben und Pins sind typisch für so einen Motor und nicht aus BMWs Plänen übernommen. Im Auto sitzt das Steuergerät abseits des Motors.',
    wear: [
      ['Mehrere Fehler zugleich', 'eine gebrochene Masse oder Feuchtigkeit im Stecker.'],
      ['Fehler kommt und geht bei Unebenheiten', 'ein durchgescheuertes Kabel.'],
    ],
    service: ['Zuerst den Fehlerspeicher lesen, dann Stecker, Kabel und Sensor in dieser Reihenfolge prüfen.'],
  },
} satisfies Partial<M47Text['parts']>;
