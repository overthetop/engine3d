import type { BmwText } from '../../catalog';

export const wiring: BmwText['wiring'] = {
  unit: {
    name: 'Motorsteuergerät',
    what: 'Ein Steuergerät vom Typ MS S54 mit zwei Prozessoren, die jeweils mit 32 Bit arbeiten. Alle Signalleitungen enden an seinen Steckern.',
    signal:
      'Ein Prozessor kümmert sich um Luft, Drosselklappen und Zündung. Der andere regelt Gemisch und Abgas und achtet auf Aussetzer. Beide nutzen dieselben Signale, bis 8.000 U/min.',
    fault: 'Der Motor springt nicht an oder läuft mit Ersatzwerten und weniger Leistung.',
  },
  crank: {
    name: 'Kurbelwellen-Sensor',
    what: 'Eine Spule mit Magnet hinten am Block. Sie blickt auf ein Stahlrad am letzten Gegengewicht mit Platz für 60 Zähne, von denen zwei fehlen.',
    signal:
      'Jeder der 58 Zähne erzeugt eine Welle Wechselspannung. Die Lücke verrät dem Steuergerät, wo Kolben 1 steht.',
    fault: 'Ohne dieses Signal gibt es weder Funken noch Kraftstoff. Der Anlasser dreht, aber nichts passiert.',
  },
  cam: {
    name: 'Nockenwellen-Sensoren',
    what: 'Zwei Hall-Sensoren hinten am Zylinderkopf, einer hinter jeder Nockenwelle.',
    signal:
      'Das Rad der Einlassnockenwelle hat 6 Nasen, das der Auslassnockenwelle 7. Jede schaltet die Spannung um. So sieht das Steuergerät, wie weit die VANOS die Welle verdreht hat.',
    fault: 'Langes Anlassen, schwacher Durchzug und ein Fehlercode der VANOS, die dann in Ruhestellung bleibt.',
  },
  coolant: {
    name: 'Kühlmittel-Temperatur-Sensor',
    what: 'Ein Messingfühler im Rohr, das das heiße Kühlmittel vom Zylinderkopf zurückführt.',
    signal:
      'Sein Widerstand sinkt bei Erwärmung: etwa 2.500 Ω bei 20 °C und 300 Ω bei 80 °C. Das Steuergerät speist ihn mit 5 V und liest, was übrig bleibt.',
    fault: 'Schweres Anspringen, hoher Verbrauch oder ein Lüfter, der nie stehen bleibt.',
  },
  air: {
    name: 'Luftmassen-Messer',
    what: 'Ein heißer Film im Luftstrom hinter dem Luftfilter, mit einem kleinen Fühler für die Lufttemperatur.',
    signal:
      'Der Film wird 180 °C über der Lufttemperatur gehalten. Je mehr Luft vorbeiströmt, desto mehr Strom braucht das. So ergibt sich die Luftmasse direkt.',
    fault: 'Unruhiger Leerlauf und weniger Leistung, oft durch Öl oder Staub auf dem Film.',
  },
  position: {
    name: 'Drosselklappen-Sensor',
    what: 'Ein Potentiometer am Ende der Welle, die alle sechs Drosselklappen dreht.',
    signal:
      'Ein Schleifer auf einer Widerstandsbahn gibt etwa 0,5 V bei geschlossenen und 4,5 V bei ganz offenen Klappen. Ein zweiter Sensor im Drosselklappenmotor muss dazu passen.',
    fault: 'Warnleuchte und sanftes Notprogramm, weil das Steuergerät dem Klappenwinkel nicht mehr traut.',
  },
  oillevel: {
    name: 'Ölstand- und Temperatur-Sensor',
    what: 'Ein beheizter Fühler im tiefen Teil der Ölwanne. Er hat keine beweglichen Teile.',
    signal:
      'Er wird kurz erwärmt und kühlt dann ab. Öl kühlt ihn schneller als Luft, also zeigt die Zeit den Ölstand. Dazwischen meldet er die Öltemperatur.',
    fault: 'Keine Ölstandsanzeige. Auch die Leuchten am Drehzahlmesser können anbleiben, als wäre das Öl kalt.',
  },
  oilpressure: {
    name: 'Öldruckschalter',
    what: 'Ein einfacher Kontakt, eingeschraubt in das Gehäuse des Ölfilters.',
    signal:
      'Ohne Druck ist der Kontakt geschlossen und die rote Warnlampe leuchtet. Wenige Zehntel bar genügen, um ihn zu öffnen.',
    fault:
      'Eine Lampe, die grundlos leuchtet, oder Öl am Stecker. Vor der Weiterfahrt den Druck mit einem Manometer prüfen.',
  },
  knock: {
    name: 'Klopfsensoren',
    what: 'Drei Ringe aus Piezokeramik, an den Block geschraubt. Jeder horcht auf zwei benachbarte Zylinder.',
    signal:
      'Klopfen lässt den Block mit mehreren Tausend Schwingungen pro Sekunde klingen, und die Keramik macht daraus eine winzige Spannung. Das Steuergerät zündet diesen Zylinder dann später.',
    fault:
      'Weniger Leistung, denn die Zündung bleibt vorsorglich spät. Ein Sensor, der locker oder auf Schmutz sitzt, hört nichts.',
  },
  lambda: {
    name: 'Lambdasonden vor den Katalysatoren',
    what: 'Je eine beheizte Sonde in jedem Krümmer, dort, wo das Gas von drei Zylindern zusammenkommt.',
    signal:
      'Die Keramikspitze gibt etwa 0,1 V bei zu viel Luft und 0,9 V bei zu viel Kraftstoff. Das Steuergerät lässt das Gemisch um den Idealwert pendeln.',
    fault: 'Höherer Verbrauch, unruhiger Leerlauf und Benzingeruch. Alte Sonden reagieren träge.',
  },
  lambdacat: {
    name: 'Lambdasonden nach den Katalysatoren',
    what: 'Eine zweite Sonde hinter jedem Katalysator. Sie prüft, was der Katalysator aus dem Gas gemacht hat.',
    signal:
      'Hinter einem gesunden Katalysator bewegt sich die Spannung kaum. Schwankt sie wie bei der ersten Sonde, arbeitet er nicht mehr.',
    fault: 'Motorkontrollleuchte an. Das Auto fährt meist wie vorher.',
  },
  injectors: {
    name: 'Einspritzventile',
    what: 'Sechs Magnetventile mit je vier feinen Löchern, eines über jedem Einlasskanal.',
    signal:
      'Das Steuergerät legt jeweils ein Ventil an Masse. Es öffnet für etwa 2 bis 20 Tausendstelsekunden gegen einen Kraftstoffdruck von 5 bar.',
    fault: 'Ein Zylinder fällt aus: schüttelnder Leerlauf, weniger Leistung und ein Fehlercode für diesen Zylinder.',
  },
  coils: {
    name: 'Zündspulen',
    what: 'Sechs Spulen, jede direkt auf ihre Zündkerze gesteckt. Lange Zündkabel gibt es nicht.',
    signal:
      'Durch die Primärwicklung fließen etwa 8 A. Schaltet das Steuergerät sie ab, springt die Sekundärwicklung auf rund 30.000 V, und die Kerze zündet.',
    fault: 'Aussetzer unter Last. Tauscht man zwei Spulen, sieht man, ob der Fehler mitwandert.',
  },
  vanos: {
    name: 'VANOS-Magnetventile',
    what: 'Vier Ventile in einem Block an der Vorderkante der VANOS-Einheit, zwei je Nockenwelle. Eines lässt Öl ein, das andere lässt es ab.',
    signal:
      'Das Steuergerät taktet den Strom viele Male pro Sekunde. Die Ventile lassen Öl mit 100 bar auf die eine oder andere Seite eines Kolbens.',
    fault:
      'Rasseln, unruhiger Leerlauf und ein Loch bei mittlerer Drehzahl. Oft sind nur Dichtungen oder ein Stecker schuld.',
  },
  throttle: {
    name: 'Drosselklappen-Motor',
    what: 'Ein Elektromotor mit Getriebe unter den Zylindern 4 und 5. Er dreht die Welle aller sechs Drosselklappen.',
    signal:
      'Zwei Leitungen treiben ihn in beide Richtungen, drei weitere melden seinen Winkel. Er öffnet die Klappen in etwa 0,11 s vollständig.',
    fault: 'Warnleuchte und weniger Leistung, meist durch verschlissene Kunststoffzahnräder.',
  },
  idle: {
    name: 'Leerlauf-Steller',
    what: 'Ein Drehventil unter den Drosselklappen der Zylinder 2 und 3. Es führt Luft durch ein eigenes Rohr an ihnen vorbei.',
    signal:
      'Zwei Wicklungen ziehen einen Drehschieber in entgegengesetzte Richtungen. Das Verhältnis ihrer Pulse bestimmt die Öffnung und damit eine Leerlaufdrehzahl um 900 U/min.',
    fault: 'Der Motor geht an der Ampel aus oder dreht im Leerlauf zu hoch. Reinigen hilft oft.',
  },
  starter: {
    name: 'Anlasser-Anschlüsse',
    what: 'Ein dickes Kabel direkt von der Batterie und eine dünne Leitung, die dem Magnetschalter das Einrücken befiehlt.',
    signal:
      'Die dünne Leitung führt einige Ampere. Das Kabel mit 35 mm² liefert dann mehrere Hundert Ampere, jeder schlechte Kontakt kostet also Startdrehzahl.',
    fault:
      'Nur ein Klicken oder langsames Durchdrehen. Oft ist es eine lose Mutter oder ein korrodiertes Kabel, nicht der Motor.',
  },
  alternator: {
    name: 'Generator-Anschlüsse',
    what: 'Ein dickes Kabel zum Pluspol der Batterie und eine dünne Leitung für den Regler.',
    signal: 'Er lädt mit etwa 14 V. Über die dünne Leitung sieht das Steuergerät, ob er lädt.',
    fault: 'Die Batterieleuchte geht an, und die Batterie ist nach etwa einer Stunde leer.',
  },
  vehicle: {
    name: 'Fahrzeugstecker',
    what: 'Der Stecker zwischen dem Kabelbaum des Motors und dem übrigen Auto.',
    signal:
      'Er bringt die abgesicherte Versorgung von der Batterie. Zwei verdrillte Datenleitungen tauschen Nachrichten mit Kombiinstrument und Stabilitätsregelung aus, mit 500.000 Bit pro Sekunde.',
    fault: 'Ohne Versorgung ist der Motor tot. Bei einem Datenfehler läuft er oft, aber Warnleuchten gehen an.',
  },
};
