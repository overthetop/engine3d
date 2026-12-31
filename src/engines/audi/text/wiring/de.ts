import type { AudiText } from '../../catalog';

export const wiring: AudiText['wiring'] = {
  unit: {
    name: 'Motorsteuergerät',
    what: 'Ein Steuergerät vom Typ Simos 18.4. Alle Signalleitungen des Motors enden an seinen Steckern.',
    signal:
      'Es liest die Sensoren und stellt Ladedruck, Drosselklappe, Einspritzung, Zündung, Nockenwellen, Ventilhub und Kühlung ein. Alles dient einem Ziel: dem Drehmoment, das das Pedal verlangt.',
    fault: 'Der Motor springt nicht an oder läuft mit Ersatzwerten und weniger Leistung.',
  },
  crank: {
    name: 'Kurbelwellen-Sensor',
    what: 'Ein Hall-Sensor hinten am Block. Er blickt auf ein Rad mit Platz für 60 Zähne, von denen zwei fehlen.',
    signal:
      'Jeder der 58 Zähne schaltet die Spannung um. Die Lücke zeigt dem Steuergerät, wo Kolben 1 steht. Der Sensor merkt auch, wenn der Motor beim Abstellen zurückpendelt.',
    fault: 'Der Motor geht aus oder springt nicht an. Der Anlasser dreht, aber nichts passiert.',
  },
  cam: {
    name: 'Nockenwellen-Sensoren',
    what: 'Zwei Hall-Sensoren in der Haube, einer über jeder Nockenwelle.',
    signal:
      'Jeder blickt auf einen Ring mit zwei langen und zwei kurzen Zähnen. Das Steuergerät vergleicht ihn mit der Kurbelwelle und sieht, wie weit der Versteller die Nockenwelle gedreht hat.',
    fault: 'Langes Anlassen, schwacher Durchzug und ein Fehlercode für die Nockenwellen-Stellung.',
  },
  coolant: {
    name: 'Kühlmittel-Temperatur-Sensor',
    what: 'Ein Fühler hinten am Zylinderkopf, auf der Einlassseite.',
    signal:
      'Sein Widerstand sinkt mit der Wärme. Er sitzt an der heißesten Stelle des Zylinderkopfs, und nach ihm steuert das Steuergerät die Drehschieber.',
    fault: 'Schlechtes Anspringen, ein Lüfter, der nie aufhört, oder vorsorglich weniger Leistung.',
  },
  knock: {
    name: 'Klopfsensor',
    what: 'Ein Ring aus Piezokeramik, in der Mitte an den Block geschraubt. Er horcht auf alle vier Zylinder.',
    signal:
      'Klopfen lässt den Block mit mehreren Tausend Schwingungen pro Sekunde klingen. Die Keramik macht daraus eine winzige Spannung, und das Steuergerät zündet diesen Zylinder später oder senkt den Ladedruck.',
    fault:
      'Weniger Leistung, denn die Zündung bleibt vorsorglich spät. Er hört nur gut, wenn seine Schraube genau das Drehmoment aus dem Reparaturleitfaden hat.',
  },
  rail: {
    name: 'Kraftstoffdruck-Sensor',
    what: 'Eine Stahlmembran in der Kraftstoffleiste, die sich unter dem Druck biegt.',
    signal:
      'Er gibt etwa 0,5 V ohne Druck und 4,5 V am oberen Ende seines Bereichs. Das Steuergerät vergleicht das mit dem Ziel und regelt die Pumpe.',
    fault: 'Weniger Leistung und langes Anlassen. Der Motor läuft dann nur mit dem niedrigen Druck der Tankpumpe.',
  },
  boost: {
    name: 'Ladedruck-Sensor',
    what: 'Ein Drucksensor direkt an der Drosselklappe, auf der Seite der Ladeluft.',
    signal:
      'Er misst den Druck des Turboladers, bis etwa 2,2 bar einschließlich der 1 bar Außenluft. Das Steuergerät bewegt das Wastegate, bis der Wert stimmt.',
    fault:
      'Schwacher Durchzug und ein Fehlercode für den Ladedruck. Oft ist ein Schlauch abgerutscht und der Sensor gesund.',
  },
  manifold: {
    name: 'Saugrohrdruck-Sensor',
    what: 'Ein Sensor am Saugrohr, der Druck und Lufttemperatur zugleich misst.',
    signal:
      'Aus Druck, Temperatur und Drehzahl berechnet das Steuergerät, wie viel Luft jeder Zylinder bekommt. Ein eigener Luftmassenmesser ist nicht nötig.',
    fault: 'Rauer Leerlauf, schwarzer Rauch oder Ruckeln, weil die Kraftstoffmenge nicht mehr passt.',
  },
  oillevel: {
    name: 'Ölstand- und Temperatur-Sensor',
    what: 'Ein beheizter Fühler an der Ölwanne. Er hat keine beweglichen Teile.',
    signal:
      'Er wird kurz erwärmt und kühlt dann ab. Öl kühlt ihn schneller als Luft, darum zeigt die Zeit den Stand. Dazwischen meldet er die Öltemperatur.',
    fault: 'Keine Anzeige des Ölstands oder eine Warnung, obwohl genug Öl da ist.',
  },
  oilpressure: {
    name: 'Öldruckschalter',
    what: 'Zwei einfache Kontakte im Halter des Ölfilters, einer für jede Druckstufe.',
    signal:
      'F378 schaltet bei 0,5 bis 0,8 bar, F22 bei 2,3 bis 3,0 bar. So sieht das Steuergerät, ob die Pumpe wirklich in die höhere Stufe geschaltet hat.',
    fault: 'Die Öllampe leuchtet. Miss den Druck mit einem Manometer, bevor du dem Schalter die Schuld gibst.',
  },
  jetswitch: {
    name: 'Druckschalter der Spritzdüsen F447',
    what: 'Ein Kontakt am Ende des Ölkanals, der die Kolbenspritzdüsen versorgt.',
    signal:
      'Er schließt, wenn der Kanal Druck hat. Das Steuergerät vergleicht das mit seinem Befehl an das Ventil N522 und bemerkt so Düsen, die ausbleiben oder nie aufhören.',
    fault: 'Eine Warnung, und die Drehzahl ist auf 4.000/min begrenzt, um die Kolben zu schützen.',
  },
  flapsensor: {
    name: 'Geber der Saugrohrklappen G336',
    what: 'Ein Geber am vorderen Ende der Welle, die die vier Saugrohrklappen trägt.',
    signal:
      'Er meldet den Winkel der Welle als Spannung. Das Steuergerät prüft, ob sich die Klappen wirklich bewegt haben.',
    fault:
      'Ein Fehlercode für die Saugrohrklappen. Oft klemmt die Welle oder die Unterdruckdose, und der Geber ist in Ordnung.',
  },
  lambda: {
    name: 'Lambdasonde vor dem Katalysator',
    what: 'Eine beheizte Breitbandsonde am Ausgang des Turboladers.',
    signal:
      'Sie misst genau, wie viel Sauerstoff übrig ist, von mager bis fett. Das Steuergerät korrigiert den Kraftstoff viele Male pro Sekunde. Ihre Heizung bringt sie auf etwa 750 °C.',
    fault: 'Höherer Verbrauch, unruhiger Leerlauf und Benzingeruch. Alte Sonden reagieren träge.',
  },
  lambdacat: {
    name: 'Lambdasonde nach dem Katalysator',
    what: 'Eine zweite, einfachere Sonde hinter dem Katalysator. Sie prüft, was er mit dem Gas gemacht hat.',
    signal:
      'Hinter einem gesunden Katalysator bleibt die Spannung ruhig bei etwa 0,7 V. Schwankt sie schnell, arbeitet er nicht mehr.',
    fault: 'Die Motorleuchte geht an. Das Auto fährt meist wie vorher.',
  },
  injectors: {
    name: 'Einspritzventile',
    what: 'Vier schnelle Magnetventile, deren Spitzen in die Brennräume reichen.',
    signal:
      'Ein Stoß von etwa 65 V öffnet jedes in Bruchteilen einer Tausendstelsekunde. Danach hält ein kleinerer Strom es offen. Mehrere kurze Strahlen pro Arbeitsspiel sind möglich.',
    fault: 'Ein Zylinder schüttelt oder klopft. Der Stecker sitzt unter dem Saugrohr, das zuerst abgebaut werden muss.',
  },
  pump: {
    name: 'Kraftstoff-Dosierventil',
    what: 'Ein Magnetventil am Eingang der Hochdruckpumpe.',
    signal:
      'Es schließt irgendwann während jedes Hubs. Je früher es schließt, desto mehr Kraftstoff geht in die Leiste. So liefert die Pumpe nur, was gebraucht wird.',
    fault: 'Der Druck bleibt bei etwa 5 bar, und der Motor läuft mit wenig Leistung.',
  },
  coils: {
    name: 'Zündspulen',
    what: 'Vier Spulen mit eingebauter Leistungselektronik, jede direkt auf ihre Zündkerze gesteckt.',
    signal:
      'Das Steuergerät sendet nur ein schwaches Signal. Die Spule schaltet selbst etwa 8 A, und wenn sie den Strom abschaltet, springen rund 30.000 V an der Kerze über.',
    fault: 'Aussetzer unter Last. Tausche zwei Spulen: Wandert der Fehler mit, liegt es an der Spule.',
  },
  throttle: {
    name: 'Drosselklappen-Motor',
    what: 'Ein Elektromotor mit Zahnrädern am Gehäuse der Drosselklappe. Vom Pedal führt kein Seilzug hierher.',
    signal:
      'Zwei Leitungen treiben ihn in beide Richtungen. Zwei Sensoren melden den Winkel, einer mit steigender und einer mit fallender Spannung. So fällt jeder Fehler auf.',
    fault: 'Eine Warnleuchte und ein sanfter Notlauf mit erhöhtem Leerlauf. Oft ist die Klappe nur verschmutzt.',
  },
  camvalves: {
    name: 'Nockenwellen-Steller',
    what: 'Zwei Magnete im oberen Steuergehäusedeckel, einer vor jeder Nockenwelle.',
    signal:
      'Das Steuergerät taktet den Strom. Der Stift des Magneten drückt auf das Ölventil im Versteller, und das Öl dreht die Nockenwelle früher oder später.',
    fault:
      'Unruhiger Leerlauf, weniger Drehmoment und ein Code für die Nockenwellen-Stellung. Öl im Stecker ist ein Warnzeichen.',
  },
  lift: {
    name: 'Steller für den Ventilhub',
    what: 'Acht Magnete über der Auslassnockenwelle, zwei für jeden Zylinder.',
    signal:
      'Ein kurzer Impuls schiebt einen Stift in die Nut des Schiebestücks. Ein Steller schaltet auf den großen Nocken, der andere zurück. Der zurückkehrende Stift erzeugt eine Spannung, die das Umschalten beweist.',
    fault: 'Ein Fehlercode für einen Zylinder, und der Motor bleibt mit weniger Leistung bei einem Nockensatz.',
  },
  wastegate: {
    name: 'Wastegate-Motor',
    what: 'Ein Elektromotor mit Zahnrädern, der die Klappe an der Turbine über eine Stange bewegt.',
    signal:
      'Zwei Leitungen treiben ihn an, ein Sensor meldet die Stellung der Stange. Er kann die Klappe überall halten, auch ohne Ladedruck.',
    fault:
      'Zu viel oder zu wenig Ladedruck, Rasseln und weniger Leistung. Ein neuer Motor muss seine Endanschläge lernen.',
  },
  recirculation: {
    name: 'Schubumluftventil',
    what: 'Ein Magnetventil am Gehäuse des Verdichters.',
    signal:
      'Nimmt der Fahrer das Gas weg, schließt die Drosselklappe, und die Luft kann nirgends hin. Das Ventil öffnet einen Weg zurück zum Eingang, damit der Turbolader weiterdreht.',
    fault: 'Flatternde Geräusche beim Gaswegnehmen oder schwacher Ladedruck, weil die Membran gerissen ist.',
  },
  coolantvalve: {
    name: 'Drehschieber-Motor',
    what: 'Ein Elektromotor am Kühlmittelmodul. Er dreht beide Walzen über Zahnräder.',
    signal:
      'Er bekommt sein Ziel über eine Datenleitung und meldet den Winkel zurück. Ohne Strom öffnet ein Wachselement einen Notweg zum Kühler.',
    fault: 'Der Motor wird zu heiß oder nie warm, und der Lüfter läuft mit voller Drehzahl.',
  },
  jets: {
    name: 'Ventil der Kolbenkühlung',
    what: 'Ein Magnetventil im Halter des Ölfilters.',
    signal:
      'Mit Strom sperrt es das Öl zu den Düsen unter den Kolben ab. Das geschieht bei kaltem Motor oder geringer Last.',
    fault:
      'Die Düsen spritzen dann ständig. Das schadet nicht, kostet aber etwas Kraftstoff und verlängert das Warmlaufen.',
  },
  oilvalve: {
    name: 'Öldruckventil N428',
    what: 'Ein Magnetventil vorn am Oberteil der Ölwanne, auf der Einlassseite.',
    signal:
      'Das Steuergerät schaltet damit zwischen niedrigem und hohem Öldruck um. Öl verschiebt dann einen Schieber in der Pumpe, und sie fördert weniger oder mehr.',
    fault:
      'Der Druck bleibt auf einer Stufe, und ein Fehlercode wird gespeichert. Den Öldruck mit einem Manometer prüfen.',
  },
  flapvalve: {
    name: 'Ventil der Saugrohrklappen N316',
    what: 'Ein kleines Magnetventil am Saugrohr.',
    signal:
      'Es lässt Unterdruck in die Dose der Klappen oder sperrt ihn ab. Die Klappen kennen zwei Stellungen, offen und geschlossen.',
    fault: 'Die Klappen bewegen sich nicht. Unrunder Lauf bei Kälte oder weniger Leistung bei hoher Drehzahl.',
  },
  starter: {
    name: 'Anlasser-Anschlüsse',
    what: 'Ein dickes Kabel direkt von der Batterie und eine dünne Leitung, die den Magnetschalter einrücken lässt.',
    signal:
      'Die dünne Leitung führt wenige Ampere. Das Kabel mit 35 mm² liefert dann mehrere Hundert Ampere, darum kostet jeder schlechte Kontakt Anlassdrehzahl.',
    fault:
      'Nur ein Klicken oder langsames Drehen. Oft ist es eine lockere Mutter oder ein korrodiertes Kabel, nicht der Anlasser.',
  },
  alternator: {
    name: 'Generator-Anschlüsse',
    what: 'Ein dickes Kabel zum Pluspol der Batterie und eine Datenleitung für den Regler.',
    signal:
      'Das Steuergerät gibt die Spannung vor, zwischen etwa 12 und 15 V. Beim Bremsen wird mehr geladen, beim Beschleunigen weniger.',
    fault: 'Die Batterieleuchte geht an, und die Batterie ist nach etwa einer Stunde leer.',
  },
  vehicle: {
    name: 'Fahrzeugstecker',
    what: 'Die Verbindung zwischen dem Kabelbaum des Motors und dem Rest des Autos.',
    signal:
      'Er bringt abgesicherte Batteriespannung. Ein Leitungspaar überträgt 500.000 Bit pro Sekunde, ein zweites, schnelleres namens FlexRay 10 Millionen.',
    fault: 'Ohne Versorgung ist der Motor tot. Bei einem Datenfehler läuft er oft, aber Warnleuchten gehen an.',
  },
};
