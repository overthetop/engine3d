import type { VTwinText } from '../../catalog';

export const wiring: VTwinText['wiring'] = {
  unit: {
    name: 'Motorsteuergerät',
    what: 'Ein abgedichtetes Steuergerät mit Kühlrippen, links am Gehäuse unter der Zündspule. Jede Signalleitung endet an einem seiner beiden Stecker.',
    signal:
      'Es liest die Sensoren und berechnet Kraftstoffmenge und Zündzeitpunkt für jeden Zylinder einzeln, weil sich Zündabstand und Kühlung der beiden unterscheiden.',
    fault: 'Der Motor startet nicht oder läuft schlecht mit Ersatzwerten, und die Warnleuchte brennt.',
  },
  crank: {
    name: 'Kurbelwellen-Positionssensor',
    what: 'Eine Spule mit Magnet vorn links am Kurbelgehäuse. Sie blickt auf Zähne am Rand der linken Schwungscheibe.',
    signal:
      'Jeder Zahn erzeugt eine Welle Wechselspannung, unter 1 V beim Anlassen und weit mehr bei hoher Drehzahl. Eine Zahnlücke markiert die Stellung der Kurbelwelle.',
    fault:
      'Ohne dieses Signal gibt es weder Funken noch Kraftstoff: Der Anlasser dreht, aber der Motor springt nicht an oder geht während der Fahrt aus.',
  },
  map: {
    name: 'Saugrohrdrucksensor',
    what: 'Eine kleine Druckzelle oben auf dem Saugrohr, zwischen der Drosselklappe und den beiden Einlasskanälen.',
    signal:
      'Sie liefert etwa 1 V im Leerlauf und 4 V bei Vollgas. Die Einbrüche zeigen, welcher Zylinder gerade ansaugt, darum braucht dieser Motor keinen Nockenwellensensor.',
    fault:
      'Fetter, rußiger Lauf, unrunder Leerlauf und schlechtes Starten, weil der Kraftstoff nicht mehr zur Luft passt.',
  },
  throttle: {
    name: 'Drosselklappensensor',
    what: 'Ein Schleifkontakt am Ende der Drosselklappenwelle. Er dreht sich zusammen mit der Klappe.',
    signal:
      'Die Spannung steigt von etwa 0,5 V bei geschlossener Klappe auf 4,5 V bei ganz geöffneter. Ein schneller Anstieg verlangt sofort zusätzlichen Kraftstoff.',
    fault: 'Der Motor verschluckt sich beim Gasgeben, oder die Leerlaufdrehzahl pendelt.',
  },
  air: {
    name: 'Ansaugluft-Temperatursensor',
    what: 'Ein kleiner Fühler in der Rückplatte des Luftfilters. Er misst die Luft kurz vor der Drosselklappe.',
    signal:
      'Sein Widerstand sinkt beim Erwärmen: etwa 2.500 Ω bei 20 °C und 300 Ω bei 80 °C. Kalte Luft ist dichter und braucht mehr Kraftstoff.',
    fault: 'Etwas zu fetter oder zu magerer Lauf, vor allem an sehr kalten oder sehr heißen Tagen.',
  },
  engine: {
    name: 'Motortemperatur-Sensor',
    what: 'Ein Messingfühler, in das Metall des vorderen Zylinderkopfs geschraubt. Kühlmittel zum Messen gibt es hier nicht.',
    signal:
      'Sein Widerstand sinkt von etwa 2.500 Ω bei 20 °C auf unter 100 Ω im heißen Kopf. Das Steuergerät fettet den kalten Motor an und zündet bei Überhitzung später.',
    fault: 'Schlechter Kaltstart, dauerhaft erhöhter Leerlauf oder Klingeln im langsamen Verkehr.',
  },
  lambda: {
    name: 'Lambdasonden',
    what: 'Eine Sonde in jedem Auspuffrohr, nahe am Zylinderkopf. Ihre Keramikspitze vergleicht das Abgas mit der Außenluft.',
    signal:
      'Etwa 0,9 V bedeuten ein fettes Gemisch, 0,1 V ein mageres. Der Wert pendelt, während das Steuergerät nachregelt. Eine Heizung bringt die Spitze schnell über 300 °C.',
    fault: 'Höherer Verbrauch, eine Warnleuchte und ein Zylinder, der fetter läuft als der andere.',
  },
  oil: {
    name: 'Öldruckschalter',
    what: 'Ein einfacher Schalter, vorn links am Kurbelgehäuse in einen Ölkanal geschraubt.',
    signal:
      'Er kennt nur zwei Zustände. Unter etwa 0,4 bar verbindet er seine Leitung mit dem Motormetall, und die Warnleuchte geht an.',
    fault:
      'Leuchtet sie während der Fahrt auf, sofort anhalten und den Ölstand prüfen. Ein defekter Schalter leckt oft auch.',
  },
  gear: {
    name: 'Gangsensor',
    what: 'Ein Drehsensor hinten am Getriebe, am Ende der Schaltwalze.',
    signal:
      'Jede Stellung der Walze ergibt eine eigene Spannung zwischen 0 und 5 V, je eine für die fünf Gänge und eine für den Leerlauf.',
    fault:
      'Die Ganganzeige ist falsch oder leer, und der Anlasser dreht eventuell nicht, obwohl der Leerlauf eingelegt ist.',
  },
  speed: {
    name: 'Geschwindigkeits-Sensor',
    what: 'Ein Hallsensor hinten am Getriebe. Er blickt auf die Zähne eines Rads, das sich immer mit dem Hinterrad dreht.',
    signal:
      'Er schaltet bei jedem Zahn zwischen 0 und 5 V um. Das Steuergerät zählt die Impulse für den Tacho und für einen ruhigen Leerlauf beim Ausrollen.',
    fault: 'Der Tacho fällt auf null oder springt, und der Motor geht beim Ausrollen eventuell aus.',
  },
  injectors: {
    name: 'Einspritzventile',
    what: 'Zwei Magnetventile im Saugrohr, je eines auf einen Einlasskanal gerichtet. Sie spritzen, sobald die Spule eine kleine Nadel anhebt.',
    signal:
      'Sie liegen dauernd an 12 V, und das Steuergerät schaltet die andere Leitung auf Masse. Das dauert etwa 3 ms im Leerlauf und länger unter Last.',
    fault: 'Ein Zylinder fällt aus oder läuft mager: ungleichmäßiger Takt, weniger Leistung und Knallen im Auspuff.',
  },
  coil: {
    name: 'Zündspulenstecker',
    what: 'Der Niederspannungsstecker unter der Zündspule. Im Gehäuse sitzen zwei Spulen, eine je Zylinder.',
    signal:
      'Das Steuergerät lässt etwa 3 ms lang Strom in einer Spule aufbauen und schaltet ihn dann ab. Das zusammenbrechende Magnetfeld liefert mehr als 20.000 V für die Zündkerze.',
    fault: 'Ein Zylinder setzt aus, oder beide, wenn die gemeinsame Versorgungsleitung bricht.',
  },
  idle: {
    name: 'Leerlaufregler',
    what: 'Ein kleiner Schrittmotor oben auf dem Drosselklappengehäuse. Er bewegt einen Stift, der Luft an der geschlossenen Klappe vorbeilässt.',
    signal:
      'Impulse auf vier Leitungen drehen den Motor Schritt für Schritt. Das Steuergerät öffnet ihn beim Kaltstart und schließt ihn, bis der warme Motor mit etwa 1.000 U/min läuft.',
    fault: 'Der Motor geht an der Ampel aus oder dreht im Leerlauf zu hoch. Oft sitzt Ölkohle am Stift.',
  },
  starter: {
    name: 'Anlasseranschlüsse',
    what: 'Ein dickes Kabel direkt von der Batterie und eine dünne Leitung, die den Magnetschalter einrücken lässt.',
    signal:
      'Die dünne Leitung führt wenige Ampere. Das 16 mm² starke Kabel liefert dann weit über 100 A, jeder schlechte Kontakt kostet also Drehzahl.',
    fault:
      'Nur ein Klicken oder langsames Drehen. Oft ist eine lose Mutter oder ein korrodiertes Kabel schuld, nicht der Motor.',
  },
  regulator: {
    name: 'Spannungsregler',
    what: 'Ein Metallkasten vorn am Kurbelgehäuse, wo ihn die Luft kühlt. Die Lichtmaschine hinter dem Primärdeckel speist ihn von innen.',
    signal:
      'Er macht aus dem Wechselstrom der Lichtmaschine Gleichstrom und hält ihn bei etwa 14 V. Ein Kabel führt zur Batterie, zurück fließt der Strom über das Motormetall.',
    fault: 'Eine leere Batterie, oder bei mehr als 15 V kochende Batteriesäure und durchgebrannte Lampen.',
  },
  vehicle: {
    name: 'Motorradstecker',
    what: 'Die Verbindung zwischen dem Motorkabelbaum und dem übrigen Motorrad, über dem Primärdeckel.',
    signal:
      'Er bringt die abgesicherte Versorgung für das Steuergerät. Ein verdrilltes Paar Datenleitungen spricht mit Instrumenten, Bremsen und Schloss, mit 500.000 Bit pro Sekunde.',
    fault:
      'Ohne Versorgung ist der Motor tot. Bei einem Datenfehler läuft er oft weiter, aber die Instrumente bleiben dunkel oder Warnleuchten gehen an.',
  },
};
