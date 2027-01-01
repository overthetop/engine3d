import type { VTwinText } from '../../catalog';

export const wiring: VTwinText['wiring'] = {
  unit: {
    name: 'Motorsteuergerät',
    what: 'Das Steuergerät für Einspritzung und Zündung. Es sitzt am Motorrad, hier als Beispiel über dem Getriebe.',
    signal:
      'Es liest alle Sensoren und berechnet Kraftstoff und Zündung für jeden Zylinder. Die Pinnummern dieser Zeichnung dienen nur zum Zählen. S&S verwendet einen Stecker mit 36 Pins.',
    fault: 'Der Motor startet nicht oder bleibt im Notlauf. Prüfe zuerst Versorgung, Sicherung und Masse.',
  },
  crank: {
    name: 'Kurbelwellen-Sensor',
    what: 'Eine Spule mit Magnet, unten vorn an der linken Gehäusehälfte.',
    signal:
      'Jeder der 30 Zähne der Schwungscheibe erzeugt einen Impuls. Die Lücke von zwei Zähnen zeigt, wo die Kolben stehen. S&S verlangt 90 bis 120 in-lb an seiner Schraube.',
    fault: 'Der Motor dreht, zündet aber nicht. Suche nach Stahlabrieb an der Spitze.',
  },
  map: {
    name: 'Saugrohrdruck-Sensor',
    what: 'Eine kleine Druckzelle am Ansaugkrümmer, hinter der Drosselklappe.',
    signal:
      'Die Spannung steigt mit dem Druck im Krümmer, von etwa 1 V im Leerlauf auf 4,5 V bei Vollgas. Sie ist der wichtigste Wert für die Kraftstoffmenge.',
    fault: 'Fettes Gemisch und schwarzer Rauch oder schwacher Zug.',
  },
  throttle: {
    name: 'Drosselklappen-Sensor',
    what: 'Ein veränderlicher Widerstand am Ende der Drosselklappenwelle.',
    signal: 'Etwa 0,5 V bei geschlossener Klappe und bis zu 4,5 V, wenn sie ganz offen ist.',
    fault: 'Der Motor verschluckt sich beim Gasgeben.',
  },
  air: {
    name: 'Ansaugluft-Sensor',
    what: 'Ein Fühler in der Grundplatte des Luftfilters.',
    signal:
      'Sein Widerstand sinkt, wenn die Luft wärmer wird. Das Steuergerät gibt kalter, dichter Luft mehr Kraftstoff.',
    fault: 'Kleine Fehler im Gemisch, vor allem bei Kälte.',
  },
  headtemp: {
    name: 'Zylinderkopf-Temperatursensor',
    what: 'Ein Fühler in einem Auge des vorderen Zylinderkopfs, nahe dem Einlasskanal.',
    signal: 'Er ersetzt den Kühlmittelsensor anderer Motoren. S&S verlangt 10 bis 12 ft-lb und etwas Montagepaste.',
    fault: 'Schlechter Kaltstart oder fettes Gemisch im warmen Zustand.',
  },
  knock: {
    name: 'Klopfsensor',
    what: 'Ein Ring mit einem Kristall, am hinteren Zylinderkopf verschraubt. Laut S&S funktioniert er nur dort.',
    signal:
      'Er erzeugt eine kleine Spannung, wenn das Metall klingt. Hört das Steuergerät Klopfen, zündet es später. S&S verlangt 11 ft-lb.',
    fault: 'Weniger Leistung oder Klopfen, das niemand abstellt.',
  },
  lambdafront: {
    name: 'Lambdasonde vorn',
    what: 'Eine beheizte Sonde im vorderen Auspuffrohr.',
    signal:
      'Ihr Signal pendelt zwischen etwa 0,1 und 0,9 V. Damit korrigiert das Steuergerät den Kraftstoff des vorderen Zylinders. S&S verlangt 30 bis 44 ft-lb.',
    fault: 'Mehr Verbrauch und unruhiger Leerlauf. Den Stecker nicht mit dem hinteren vertauschen.',
  },
  lambdarear: {
    name: 'Lambdasonde hinten',
    what: 'Die gleiche Sonde im Rohr des hinteren Zylinders.',
    signal: 'Sie arbeitet nur für den hinteren Zylinder, denn er wird heißer und braucht seine eigene Kraftstoffmenge.',
    fault: 'Der hintere Zylinder läuft zu fett oder zu mager. Suche auch nach Lecks am Flansch.',
  },
  speed: {
    name: 'Geschwindigkeits-Sensor',
    what: 'Ein Hallsensor am Getriebe, über den Zähnen eines Zahnrads.',
    signal:
      'Er sendet Impulse, solange das Motorrad rollt. Das Steuergerät braucht sie, um zu wissen, wann es den Leerlauf regeln darf.',
    fault: 'Schwankender Leerlauf oder ein Tacho, der stillsteht. Entferne Stahlabrieb von der Spitze.',
  },
  bank: {
    name: 'Neigungssensor',
    what: 'Ein kleiner Kasten, der merkt, wenn das Motorrad umfällt. Sein Stecker muss nach unten zeigen.',
    signal: 'Bei einem Sturz lässt er das Steuergerät Kraftstoff und Zündung abschalten.',
    fault: 'Der Motor startet gar nicht, wenn der Sensor fehlt oder falsch herum montiert ist.',
  },
  injectorfront: {
    name: 'Einspritzventil vorn',
    what: 'Das Ventil, das Kraftstoff in den vorderen Einlasskanal spritzt.',
    signal:
      'Es bekommt 12 V vom Relais. Das Steuergerät legt die andere Leitung für wenige Tausendstelsekunden an Masse.',
    fault: 'Der vordere Zylinder setzt aus. Prüfe, ob die Stecker von vorn und hinten vertauscht sind.',
  },
  injectorrear: {
    name: 'Einspritzventil hinten',
    what: 'Das Ventil, das Kraftstoff in den hinteren Einlasskanal spritzt.',
    signal: 'Es arbeitet wie das vordere, aber zu einer anderen Zeit und mit eigener Menge.',
    fault: 'Der hintere Zylinder setzt aus oder wird zu heiß.',
  },
  coil: {
    name: 'Zündspule',
    what: 'Zwei Spulen in einem Gehäuse, eine für jede Zündkerze.',
    signal: 'Sie bekommt 12 V. Schaltet das Steuergerät den Strom einer Spule ab, zündet deren Kerze.',
    fault: 'Eine tote Leitung legt einen Zylinder still. Ohne 12 V zündet keine von beiden.',
  },
  idle: {
    name: 'Leerlaufsteller',
    what: 'Ein kleiner Schrittmotor am Drosselklappengehäuse.',
    signal:
      'Er bewegt Schritt für Schritt einen Kegel in einem Luftkanal und hält so den Leerlauf bei 950 bis 1.050/min.',
    fault: 'Leerlauf zu hoch oder zu niedrig. Meist ist Ölkohle im Kanal der Grund.',
  },
  releases: {
    name: 'Dekompressoren',
    what: 'Die Spulen der zwei kleinen Ventile in den Köpfen. Sie gehören nicht zum Schaltplan von S&S.',
    signal: 'Sie bekommen über ein Relais 12 V, solange der Startknopf gedrückt ist.',
    fault: 'Der Anlasser dreht langsam oder bleibt stehen. Achte auf ein Klicken an jedem Kopf.',
  },
  starter: {
    name: 'Anlasser',
    what: 'Der Motor auf dem Getriebe, mit einem dicken Kabel von der Batterie. Er gehört zum Motorrad.',
    signal: 'Er zieht weit mehr als 100 A. Die Spannung der Batterie sollte nicht unter etwa 10 V fallen.',
    fault: 'Nur ein Klicken oder langsames Drehen. Reinige zuerst beide Enden der Kabel.',
  },
  regulator: {
    name: 'Lichtmaschine & Regler',
    what: 'Der Regler der Lichtmaschine, hier an der linken Gehäusehälfte. Er gehört zum Motorrad.',
    signal: 'Er macht aus dem Wechselstrom der Spulen etwa 14 V für die Batterie und gibt Wärme ab.',
    fault: 'Die Batterie wird leer oder kocht über. Miss an der Batterie bei 3.000/min.',
  },
  vehicle: {
    name: 'Motorradstecker',
    what: 'Die Verbindung zum Rest des Motorrads.',
    signal:
      'Er bringt 12 V Dauerstrom, 12 V vom Zündschalter und Masse. Zurück gehen Relais, Warnlampe und Geschwindigkeitssignal.',
    fault: 'Nichts geht. Sieh zuerst nach der Sicherung mit 15 A, dem Relais und der Masse.',
  },
};
