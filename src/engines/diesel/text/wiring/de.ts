import type { DieselText } from '../../catalog';

export const wiring: DieselText['wiring'] = {
  unit: {
    name: 'Motorsteuergerät',
    what: 'Ein abgedichtetes Steuergerät an der Einlassseite des Blocks. Jede Signalleitung endet an einem seiner beiden Stecker.',
    signal:
      'Es liest die Sensoren und berechnet Kraftstoffmenge, Einspritzzeitpunkt und Ladedruck für jede einzelne Einspritzung. Andere Steuergeräte im Auto erreichen es über einen Datenbus.',
    fault: 'Der Motor startet nicht oder läuft mit Ersatzwerten und weniger Leistung.',
  },
  crank: {
    name: 'Kurbelwellen-Drehzahlsensor',
    what: 'Eine Spule mit Magnet, tief am Block nahe dem Schwungrad. Sie blickt auf einen Zahnkranz, der sich mit der Kurbelwelle dreht.',
    signal:
      'Jeder Zahn erzeugt eine Welle Wechselspannung, unter 1 V beim Anlassen und weit mehr bei hoher Drehzahl. Eine Zahnlücke markiert die Stellung von Kolben 1.',
    fault:
      'Ohne dieses Signal wird nicht eingespritzt: Der Anlasser dreht, aber der Motor springt nicht an oder geht während der Fahrt aus.',
  },
  cam: {
    name: 'Nockenwellen-Positionssensor',
    what: 'Ein Hallsensor auf dem Zylinderkopfdeckel. Er beobachtet ein Geberrad auf der Nockenwelle.',
    signal:
      'Er schaltet zwischen 0 und 5 V. Die Kurbelwelle durchläuft denselben Winkel zweimal pro Zyklus, und dieses Signal unterscheidet Verdichten von Ausstoßen.',
    fault: 'Langes Anlassen, bis der Motor anspringt. Einmal gestartet, laufen viele Motoren ohne ihn weiter.',
  },
  coolant: {
    name: 'Kühlmitteltemperatursensor',
    what: 'Ein Messingfühler im Kühlmittelaustritt vorn am Zylinderkopf.',
    signal:
      'Sein Widerstand sinkt beim Erwärmen: etwa 2.500 Ω bei 20 °C und 300 Ω bei 80 °C. Das Steuergerät misst die Spannung, die übrig bleibt.',
    fault: 'Schlechter Kaltstart, falsche Glühzeit und ein Lüfter, der ständig läuft.',
  },
  boost: {
    name: 'Ladedruck- und Temperatursensor',
    what: 'Eine kleine Druckzelle mit Temperaturfühler, in das Saugrohr hinter dem Ladeluftkühler gesteckt.',
    signal:
      'Der Druck ergibt etwa 0,5 bis 4,5 V. Eine zweite Leitung meldet die Lufttemperatur, sodass das Steuergerät die Luftmasse berechnen kann.',
    fault: 'Wenig Leistung und schwarzer Rauch, weil der Kraftstoff nicht mehr zur Luft passt.',
  },
  rail: {
    name: 'Raildrucksensor',
    what: 'Eine Stahlzelle, in das Ende des Verteilerrohrs geschraubt. Sie trägt den vollen Einspritzdruck.',
    signal:
      'Eine dünne Stahlmembran biegt sich um tausendstel Millimeter. Dehnungsmessstreifen darauf machen daraus 0,5 bis 4,5 V für 0 bis 2.000 bar.',
    fault: 'Der Motor geht aus, startet nicht oder läuft mit niedrigem festem Druck.',
  },
  oil: {
    name: 'Öldrucksensor',
    what: 'Ein eingeschraubter Geber im Hauptölkanal, seitlich am Block nahe dem Ölfilter.',
    signal:
      'Er meldet den Druck hinter dem Filter als Spannung, etwa 1 bar im heißen Leerlauf und 4 bar bei hoher Drehzahl.',
    fault:
      'Falsche Warnung, oder keine, wenn es darauf ankommt. Vor der Weiterfahrt mit einem mechanischen Manometer prüfen.',
  },
  knock: {
    name: 'Verbrennungsgeräuschsensor',
    what: 'Ein Ring aus Piezokeramik, flach an den Block geschraubt, zwischen Zylinder 2 und 3.',
    signal:
      'Jede Verbrennung erschüttert den Block, und die Keramik macht daraus eine winzige Spannung. Das Steuergerät hört, ob die kleinen Voreinspritzungen ankommen.',
    fault: 'Härteres Dieselnageln bei Kälte, weil die Voreinspritzungen nicht mehr korrigiert werden.',
  },
  exhaust: {
    name: 'Abgastemperatursensor',
    what: 'Ein langer Fühler, der kurz vor der Turbine in das Abgas ragt.',
    signal: 'Zwei verschiedene Metalle, an der Spitze verbunden, liefern etwa 0,04 mV pro Grad, also 29 mV bei 700 °C.',
    fault: 'Vorsorglich weniger Leistung, und der Partikelfilter reinigt sich nicht mehr selbst.',
  },
  injectors: {
    name: 'Magnetventile der Injektoren',
    what: 'Eine Spule oben auf jedem Injektor. Sie hebt ein kleines Ventil an, dann öffnet der Kraftstoffdruck die Nadel.',
    signal:
      'Etwa 80 V aus dem Steuergerät treiben im Bruchteil einer Millisekunde rund 20 A durch die Spule. Ein kleinerer Strom hält das Ventil danach offen.',
    fault: 'Ein Zylinder fällt aus: unrunder Leerlauf, weniger Leistung und ein Fehlercode für diesen Zylinder.',
  },
  glow: {
    name: 'Glühkerzenanschlüsse',
    what: 'Ein aufgesteckter Anschluss am äußeren Ende jeder Glühkerze. Der Strom fließt über den Zylinderkopf zurück.',
    signal:
      'Jede Kerze zieht anfangs etwa 15 A und weniger, sobald sie heiß wird, weil ihr Widerstand steigt. Das Steuergerät schaltet jede Kerze einzeln.',
    fault: 'Weißer Rauch und unrunder Lauf nach dem Kaltstart.',
  },
  metering: {
    name: 'Zumesseinheit',
    what: 'Ein Magnetventil an der Hochdruckpumpe. Es begrenzt, wie viel Kraftstoff die Pumpe ansaugen darf.',
    signal:
      'Das Steuergerät taktet den Strom etwa 200-mal pro Sekunde. Längere Pulse verändern die Ventilstellung und damit den Raildruck.',
    fault: 'Der Raildruck schwankt, der Motor ruckelt, geht aus oder schaltet auf weniger Leistung.',
  },
  egrvalve: {
    name: 'Abgasrückführventil',
    what: 'Ein kleiner Motor mit Getriebe an der Auslassseite. Er öffnet dem Abgas den Weg zurück in den Einlass.',
    signal:
      'Zwei Leitungen treiben den Motor in beide Richtungen. Drei weitere gehören zu einem Sensor, der meldet, wie weit das Ventil offen ist.',
    fault: 'Klemmt es offen, gibt es schwarzen Rauch und schwachen Durchzug. Klemmt es zu, steigen die Stickoxide.',
  },
  throttle: {
    name: 'Ansaugklappe',
    what: 'Eine Klappe mit Motor am Eingang des Saugrohrs. Meist steht sie ganz offen.',
    signal:
      'Sie schließt teilweise, um Abgas anzusaugen oder den Partikelfilter aufzuheizen, und ganz für ein sanftes Abstellen. Ein Sensor meldet ihren Winkel.',
    fault: 'Der Motor schüttelt sich beim Abstellen, oder ihm fehlt Leistung, wenn die Klappe klemmt.',
  },
  starter: {
    name: 'Anlasseranschlüsse',
    what: 'Ein dickes Kabel direkt von der Batterie und eine dünne Leitung, die den Magnetschalter einrücken lässt.',
    signal:
      'Die dünne Leitung führt wenige Ampere. Das 35 mm² starke Kabel liefert dann mehrere hundert Ampere, jeder schlechte Kontakt kostet also Drehzahl.',
    fault:
      'Nur ein Klicken oder langsames Drehen. Oft ist eine lose Mutter oder ein korrodiertes Kabel schuld, nicht der Motor.',
  },
  alternator: {
    name: 'Lichtmaschinenanschlüsse',
    what: 'Ein dickes Kabel zum Batterieplus und eine Datenleitung für den Regler.',
    signal:
      'Sie lädt mit etwa 14 V. Über die Datenleitung fordert das Steuergerät mehr oder weniger an, zum Beispiel weniger beim Beschleunigen.',
    fault: 'Die Batterieleuchte geht an, und die Batterie ist nach etwa einer Stunde leer.',
  },
  vehicle: {
    name: 'Fahrzeugstecker',
    what: 'Die Verbindung zwischen dem Motorkabelbaum und dem übrigen Auto.',
    signal:
      'Er bringt die abgesicherte Versorgung für das Steuergerät. Ein verdrilltes Paar Datenleitungen spricht mit Kombiinstrument, Getriebe und Bremsen, mit 500.000 Bit pro Sekunde.',
    fault: 'Ohne Versorgung ist der Motor tot. Bei einem Datenfehler läuft er oft weiter, aber Warnleuchten gehen an.',
  },
};
