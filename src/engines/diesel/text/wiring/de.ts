import type { DieselText } from '../../catalog';

export const wiring: DieselText['wiring'] = {
  unit: {
    name: 'Motorsteuergerät',
    what: 'Das Steuergerät für Einspritzung, Ladedruck, Abgasreinigung und Glühen. Alle Signalkabel des Motors enden an seinen Steckern.',
    signal: 'Es liest Pedal und Sensoren und berechnet viele Male pro Sekunde Kraftstoff, Luft und Abgasrückführung.',
    fault:
      'Der Motor springt nicht an oder läuft mit weniger Leistung. Ein neues Gerät muss an das Auto angelernt werden.',
  },
  crank: {
    name: 'Kurbelwellen-Sensor',
    what: 'Ein Hallsensor im hinteren Dichtflansch. Er blickt auf einen Ring aus Magnetpolen, der mit der Kurbelwelle dreht.',
    signal: 'Jeder Pol schaltet die Spannung zwischen etwa 0 und 5 V. Eine Lücke im Ring zeigt, wo Kolben 1 steht.',
    fault: 'Der Motor geht aus oder springt nicht an, obwohl der Anlasser dreht.',
  },
  cam: {
    name: 'Nockenwellen-Sensor',
    what: 'Ein Hallsensor in der Haube über einer Scheibe auf der zweiten Nockenwelle.',
    signal:
      'Ein Impuls je Umdrehung der Nockenwelle. Er zeigt, welcher Zylinder folgt und wie weit die Welle verstellt ist.',
    fault: 'Langes Anlassen und ein Fehlercode. Die Nockenwellenverstellung wird abgeschaltet.',
  },
  airmass: {
    name: 'Luftmassen-Messer',
    what: 'Ein beheizter Film am Anfang der Ansaugleitung, direkt hinter dem Luftfilter.',
    signal:
      'Er meldet, wie viel frische Luft einströmt. Damit stellt das Steuergerät die Abgasrückführung ein und vermeidet Rauch.',
    fault: 'Schwacher Durchzug, mehr Rauch und ein Fehlercode. Prüfe zuerst das Rohr dahinter auf Risse.',
  },
  boost: {
    name: 'Ladedruck-Sensor',
    what: 'Ein Sensor auf dem Gehäuse vor dem Ladeluftkühler.',
    signal:
      'Seine Spannung steigt mit dem Druck von etwa 0,5 auf 4,5 V. Das Steuergerät bewegt die Schaufeln, bis der Druck stimmt.',
    fault:
      'Weniger Leistung und ein Fehlercode zum Ladedruck. Suche nach einem abgerutschten Rohr, bevor du ihn tauschst.',
  },
  chargetemp: {
    name: 'Lufttemperatur vor Kühler',
    what: 'Ein Fühler im Luftkanal an der Außenseite des Kühlers.',
    signal:
      'Sein Widerstand sinkt, wenn die Luft heißer wird. Mit dem zweiten Fühler zeigt er, wie gut der Kühler arbeitet.',
    fault: 'Ein Fehlercode. Das Steuergerät nimmt einen festen Wert, und der Motor zieht vielleicht schwächer.',
  },
  manifoldtemp: {
    name: 'Lufttemperatur nach Kühler',
    what: 'Ein Fühler im Ansaugrohr, direkt vor dem Kopf.',
    signal:
      'Sein Widerstand sinkt, wenn die Luft wärmer wird. Danach stellt das Steuergerät die Pumpe des Ladeluftkreislaufs ein.',
    fault: 'Ein Fehlercode und eine Pumpe, die zu viel oder zu wenig läuft.',
  },
  railpressure: {
    name: 'Raildruck-Sensor',
    what: 'Ein Sensor am vorderen Ende des Rails. Eine Stahlmembran darin biegt sich mit dem Druck.',
    signal: 'Etwa 0,5 V ohne Druck und 4,5 V nahe dem Höchstwert. Das Steuergerät regelt den Druck mit zwei Ventilen.',
    fault: 'Der Motor springt nicht an oder geht aus. Öffne das Rail nie bei laufendem Motor.',
  },
  fueltemp: {
    name: 'Kraftstoff-Temperatur',
    what: 'Ein Fühler im Zulaufschlauch vor der Hochdruckpumpe.',
    signal:
      'Sein Widerstand sinkt, wenn der Kraftstoff warm wird. Das Steuergerät korrigiert die Menge und schützt die Pumpe vor zu heißem Kraftstoff.',
    fault: 'Ein Fehlercode. Das Steuergerät nimmt einen festen Wert.',
  },
  coolant: {
    name: 'Kühlmittel-Temperatur',
    what: 'Ein Fühler im Anschluss am Schwungradende des Kopfs.',
    signal:
      'Kalt einige tausend Ohm, heiß einige hundert. Danach richten sich das Glühen und das Einschalten der Kühlmittelpumpe.',
    fault: 'Schlechter Kaltstart, falsche Anzeige oder ein Lüfter, der dauernd läuft.',
  },
  oilpressure: {
    name: 'Öldruck-Schalter',
    what: 'Zwei Schalter am Ölfiltermodul, einer für jede Stufe der Pumpe.',
    signal:
      'Einer schließt bei 0,3 bis 0,6 bar, der andere bei 2,5 bis 3,2 bar. So prüft das Steuergerät, ob die Stufe stimmt.',
    fault: 'Eine Warnung im Display. Stelle sofort ab und miss den Druck mit einem Manometer.',
  },
  oillevel: {
    name: 'Ölstand und Öltemperatur',
    what: 'Ein Sensor im Boden der Ölwanne. Er schickt Schall durch das Öl und wartet auf das Echo.',
    signal:
      'Er meldet Stand und Temperatur als Impulse auf einem Kabel. Das Display nutzt sie für Ölstand und nächste Wartung.',
    fault: 'Falsche Warnungen zum Ölstand. Prüfe zuerst mit dem Messstab.',
  },
  oxygen: {
    name: 'Lambdasonde',
    what: 'Eine Sonde vor dem Oxidationskatalysator, mit einer Heizung darin.',
    signal:
      'Sie meldet, wie viel Sauerstoff übrig ist. Damit korrigiert das Steuergerät Luft und Kraftstoff und heizt den Filter zum Reinigen.',
    fault: 'Mehr Rauch und ein Fehlercode. Der Filter reinigt sich nicht mehr.',
  },
  nox: {
    name: 'Stickoxid-Sensor',
    what: 'Eine Sonde hinter dem Katalysator mit einem eigenen kleinen Rechner am Kabel.',
    signal:
      'Sie misst Stickoxide und schickt den Wert über den Datenbus. Eine zweite sitzt hinter dem Filter, außerhalb dieses Modells.',
    fault: 'Eine Warnung zur Abgasanlage und falsche Mengen Reduktionsmittel.',
  },
  gastemp: {
    name: 'Abgas-Temperaturfühler',
    what: 'Drei Fühler: vor der Turbine, hinter dem Katalysator und hinter dem Filter.',
    signal:
      'Ihr Widerstand ändert sich bei Hitze von mehreren hundert Grad. Sie schützen den Turbo und lenken die Filterreinigung.',
    fault:
      'Keine Filterreinigung und weniger Leistung. Nicht vertauschen: sie unterscheiden sich in Länge und Biegung.',
  },
  egrtemp: {
    name: 'Temperatur der AGR',
    what: 'Ein Fühler im Rohr zwischen Abgaskühler und Verdichter.',
    signal: 'Er zeigt, ob der Kühler arbeitet. Der Verdichter darf kein zu heißes Gas bekommen.',
    fault: 'Ein Fehlercode, und die Abgasrückführung wird abgeschaltet.',
  },
  filterpressure: {
    name: 'Filter-Drucksensor',
    what: 'Ein Sensor auf einem Halter am Kopf. Zwei dünne Rohre verbinden ihn mit dem Abgas vor und hinter dem Filter.',
    signal: 'Der Unterschied zwischen beiden Seiten zeigt, wie viel Ruß im Filter steckt.',
    fault: 'Warnlampe des Filters. Prüfe die Rohre auf Risse und Verstopfung, bevor du den Sensor tauschst.',
  },
  vaneposition: {
    name: 'Schaufel-Stellungssensor',
    what: 'Ein Sensor im Deckel der Unterdruckdose am Turbolader.',
    signal:
      'Seine Spannung folgt der Stange der Dose. So sieht das Steuergerät, ob sich die Schaufeln wirklich bewegen.',
    fault: 'Weniger Leistung und ein Fehlercode zum Ladedruck.',
  },
  throttle: {
    name: 'Drosselklappen-Motor',
    what: 'Der Motor der Klappe vor dem Ladeluftkühler, mit einem Sensor für ihre Stellung.',
    signal: 'Das Steuergerät dreht die Klappe mit Impulsen und sieht ihren Winkel über den Sensor.',
    fault: 'Die Klappe bleibt offen. Der Motor schüttelt beim Abstellen, und der Filter wird schlecht heiß.',
  },
  injectors: {
    name: 'Injektoren',
    what: 'Vier Magnet-Injektoren in der Mitte der Zylinder. Hier sind nur ihre Kabel zu sehen.',
    signal:
      'Das Steuergerät öffnet sie mit einem kurzen kräftigen Impuls und hält sie dann mit weniger. Die Dauer bestimmt die Menge.',
    fault: 'Rauer Lauf auf einem Zylinder. Ziehe sie nie bei laufendem Motor ab: die Spannung ist gefährlich.',
  },
  glow: {
    name: 'Glühkerzen mit Drucksensor',
    what: 'Vier Glühkerzen unter den Einlasskanälen, jede mit eigenem Sensor und einem Stecker mit vier Kontakten.',
    signal:
      'Bis zu 11,5 V heizen den Stab auf 1.000 °C. Zwei Kabel versorgen den Sensor, eines meldet den Druck im Zylinder.',
    fault: 'Schlechter Kaltstart oder ein Code für einen Zylinder. Prüfe zuerst, ob der Stecker ganz eingerastet ist.',
  },
  glowunit: {
    name: 'Glühzeit-Steuergerät',
    what: 'Ein kleiner Kasten, der den starken Strom der Glühkerzen schaltet. Im Auto sitzt er neben dem Motor, hier auf dem Kühler.',
    signal: 'Es schickt Strom in Impulsen und meldet dem Motorsteuergerät eine defekte Kerze.',
    fault: 'Alle Glühkerzen bleiben kalt, und der Motor springt im Winter schlecht an.',
  },
  metering: {
    name: 'Kraftstoff-Dosierventil',
    what: 'Ein Ventil am Eingang der Hochdruckpumpe.',
    signal:
      'Ohne Strom ist es offen. Das Steuergerät schließt es mit Impulsen, bis nur der nötige Kraftstoff hineinkommt.',
    fault: 'Der Motor geht aus oder springt nicht an. Metall auf seinem Sieb heißt: die Pumpe löst sich auf.',
  },
  railvalve: {
    name: 'Raildruck-Regelventil',
    what: 'Ein Ventil am Schwungradende des Rails.',
    signal:
      'Strom hält es zu. Es lässt Kraftstoff ab, um den Druck schnell zu senken oder den Kraftstoff nach dem Kaltstart zu wärmen.',
    fault: 'Der Motor springt nicht an, weil sich kein Druck aufbaut.',
  },
  oilvalve: {
    name: 'Öldruck-Regelventil',
    what: 'Ein Ventil seitlich im Block, das die Stufe der Ölpumpe schaltet.',
    signal: 'Mit Strom arbeitet die Pumpe in der niedrigen Stufe, ohne Strom in der hohen.',
    fault: 'Ein Fehlercode. Der Öldruck bleibt hoch. Das schadet nicht, kostet aber etwas Kraftstoff.',
  },
  camvalve: {
    name: 'Nockenwellen-Steuerventil',
    what: 'Ein Elektromagnet vor dem Nockenwellenversteller.',
    signal:
      'Impulse des Steuergeräts bestimmen, wie weit sein Stift herauskommt und wie weit sich die Nockenwelle verdreht.',
    fault: 'Codes P0011 oder P0016 und weniger Leistung.',
  },
  pumpvalve: {
    name: 'Ventil der Kühlmittel-Pumpe',
    what: 'Ein Ventil oben auf der Kühlmittelpumpe.',
    signal: 'Mit Strom gleitet eine Hülse über das Rad der Pumpe, und das Kühlmittel steht still.',
    fault: 'Ohne Strom fließt das Kühlmittel immer. Der Motor wird nur langsamer warm.',
  },
  vanes: {
    name: 'Ladedruck-Regelventil',
    what: 'Ein Ventil am Kopf, das Unterdruck zur Dose des Turboladers schickt.',
    signal:
      'Impulse stellen den Unterdruck zwischen nichts und dem der Pumpe ein. Mehr Unterdruck schließt die Schaufeln.',
    fault: 'Kein Ladedruck bei niedriger Drehzahl oder zu viel. Prüfe zuerst die Schläuche.',
  },
  egrhigh: {
    name: 'Motor der heißen AGR',
    what: 'Der Motor des Ventils am Ansaugrohr, das heißes Abgas zurückführt.',
    signal: 'Das Steuergerät dreht das Ventil und liest seine Stellung von einem Sensor darin.',
    fault: 'Ein Fehlercode. Ruß lässt das Ventil offen oder geschlossen klemmen.',
  },
  egrlow: {
    name: 'Motor der gekühlten AGR',
    what: 'Der Motor des Ventils hinter dem Kühler für sauberes Abgas.',
    signal: 'Das Steuergerät dreht das Ventil und liest seine Stellung von einem Sensor darin.',
    fault: 'Ein Fehlercode und eine Warnung zur Abgasanlage.',
  },
  reductant: {
    name: 'Reduktionsmittel-Injektor',
    what: 'Ein Magnetventil oben auf dem Abgasmodul.',
    signal:
      'Impulse bestimmen, wie viel Harnstofflösung eingesprüht wird. Kühlmittel schützt das Ventil vor Überhitzung.',
    fault:
      'Eine Warnung zur Abgasanlage und weiße Kristalle. Ohne Reparatur startet das Auto nach einem Countdown nicht mehr.',
  },
  heater: {
    name: 'Heizung der Entlüftung',
    what: 'Eine Heizung im Ausgang der Entlüftung.',
    signal: 'Sie bekommt bei Kälte Strom und verhindert, dass Wasser im Schlauch gefriert.',
    fault: 'Bei starkem Frost verstopft Eis den Schlauch, und Öl wird aus Dichtungen gedrückt.',
  },
  flap: {
    name: 'Motor der Abgasklappe',
    what: 'Der Motor der Klappe im vorderen Abgasrohr.',
    signal:
      'Er schließt die Klappe ein wenig, bis genug Abgas durch den Kühler zurückfließt. Ein Sensor meldet den Winkel.',
    fault: 'Codes P0475, P0477 oder P0478. Die Klappe bleibt offen, und die Abgasrückführung wirkt schwächer.',
  },
  starter: {
    name: 'Anlasser',
    what: 'Der Elektromotor mit Magnetschalter neben dem Schwungrad.',
    signal: 'Das dicke Kabel kommt direkt von der Batterie. Ein dünnes schaltet den Magnetschalter.',
    fault:
      'Ein Klick oder gar nichts. Klemme die Batterie ab, bevor du das dicke Kabel berührst: es hat keine Sicherung.',
  },
  alternator: {
    name: 'Generator',
    what: 'Der Stromerzeuger am Keilrippenriemen.',
    signal: 'Er versorgt das Auto mit etwa 14 V. Über ein Kabel sagt ihm das Steuergerät, wie viel er liefern soll.',
    fault: 'Die Batterielampe leuchtet. Miss die Spannung an der Batterie bei laufendem Motor.',
  },
  vehicle: {
    name: 'Stecker zum Auto',
    what: 'Der Stecker, der den Kabelbaum des Motors mit dem des Autos verbindet.',
    signal:
      'Er bringt abgesicherten Strom und Masse und die beiden Kabel des Datenbusses zu allen anderen Steuergeräten.',
    fault: 'Nichts geht, oder viele Fehlercodes erscheinen auf einmal.',
  },
};
