import type { TankText } from '../../catalog';

export const wiring: TankText['wiring'] = {
  unit: {
    name: 'Klemmenkasten',
    what: 'Ein abgedichteter Metallkasten vorn am Rädergehäuse. Jede Leitung des Motors endet darin an einer Klemme.',
    signal:
      'Er misst nichts und entscheidet nichts. Er verbindet nur jede Leitung mit einem Pin der beiden Stecker zur Wanne des Panzers. So prüft ein Mechaniker alle Stromkreise an einer Stelle.',
    fault:
      'Mehrere Instrumente fallen zugleich aus. Nach Wasser, einer losen Klemme oder einer korrodierten Masseschraube suchen.',
  },
  tacho: {
    name: 'Drehzahlgeber',
    what: 'Ein kleiner Generator am vorderen Ende einer Nockenwelle der rechten Bank. Er dreht halb so schnell wie die Kurbelwelle.',
    signal:
      'Sein Magnet erzeugt drei Wechselspannungen. Sie steigen mit der Drehzahl bis auf etwa 24 V und treiben einen kleinen Motor im Instrument an. Eine eigene Versorgung braucht er nicht.',
    fault: 'Der Drehzahlmesser fällt auf null oder zittert, obwohl der Motor gleichmäßig läuft.',
  },
  coolant: {
    name: 'Kühlmitteltemperatur-Sensoren',
    what: 'Zwei Messingfühler, je einer im vordersten Zylinderkopf jeder Bank, wo das Kühlmittel heiß austritt.',
    signal:
      'Der Widerstand sinkt beim Erwärmen: etwa 2.500 Ω bei 20 °C und 300 Ω bei 80 °C. Jede Bank hat ihren eigenen Messwert, weil sie auch ihre eigene Pumpe hat.',
    fault:
      'Eine Bank scheint zu heiß oder zu kalt. Die beiden Stecker tauschen: Wandert der Fehler mit, ist der Sensor in Ordnung.',
  },
  boost: {
    name: 'Ladedrucksensor',
    what: 'Eine Druckzelle am Saugrohr der rechten Bank, hinter Turboladern und Ladeluftkühler.',
    signal:
      'Er meldet den Druck der Ladeluft, von null im Leerlauf bis etwa 2 bar über der Außenluft bei voller Leistung.',
    fault:
      'Ein niedriger Wert mit schwarzem Rauch deutet auf ein Luftleck oder einen verschlissenen Turbolader hin, nicht auf den Sensor.',
  },
  oil: {
    name: 'Öldrucksensor',
    what: 'Eine Druckzelle aus Stahl am Filterhalter, links am Motor. Sie misst hinter den Filtern, kurz vor den Lagern.',
    signal:
      'Er meldet etwa 5 bar bei hoher Drehzahl und mindestens 2 bar im heißen Leerlauf. Der Fahrer liest den Wert an einem Instrument ab.',
    fault:
      'Fällt die Anzeige, den Motor sofort abstellen. Mit einem mechanischen Manometer nachmessen, bevor der Sensor als Ursache gilt.',
  },
  clogging: {
    name: 'Ölfilterschalter',
    what: 'Ein Schalter am Filterhalter. Er vergleicht den Öldruck vor und hinter den vier Filtern.',
    signal:
      'Er kennt nur zwei Zustände. Hebt verstopftes Papier den Unterschied über etwa 2 bar, schließt er, und eine Warnleuchte geht an.',
    fault:
      'Brennt die Leuchte auch bei warmem Öl, sind neue Filter fällig. Nach einem Kaltstart kann sie kurz aufleuchten, weil das Öl zäh ist.',
  },
  oiltemp: {
    name: 'Öltemperatursensor',
    what: 'Ein Messingfühler in der linken Wand der Ölwanne. Das Öl, das von Lagern und Kolben tropft, läuft darüber.',
    signal:
      'Sein Widerstand sinkt, wenn sich das Öl erwärmt. Etwa 80 bis 100 °C sind normal, über 115 °C muss der Fahrer die Last verringern.',
    fault:
      'Ein falscher Wert verdeckt einen überhitzten Motor oder hält den Fahrer davon ab, die volle Leistung zu nutzen.',
  },
  oillevel: {
    name: 'Ölstandsschalter',
    what: 'Ein Schwimmerschalter in der rechten Wand der Ölwanne. Sie soll fast leer sein, denn Pumpen fördern das Öl in einen eigenen Tank.',
    signal:
      'Er ist offen, solange die Wanne leer ist. Sammelt sich Öl, steigt der Schwimmer, schließt den Kontakt, und eine Leuchte geht an.',
    fault:
      'Leuchtet sie auf ebenem Boden, ist eine Saugpumpe ausgefallen. Ein klemmender Schwimmer warnt überhaupt nicht.',
  },
  exhaust: {
    name: 'Abgastemperatur-Sensoren',
    what: 'Je ein langer Fühler in jedem Abgasrohr, kurz vor der Turbine. Er ragt in das Abgas von sechs Zylindern.',
    signal:
      'Zwei verschiedene Metalle, an der Spitze verbunden, liefern etwa 0,04 mV pro Grad, also 30 mV bei 750 °C. An zwei Instrumenten vergleicht der Fahrer die Bänke.',
    fault:
      'Ein niedriger Wert bedeutet einen toten Zylinder oder einen verbrannten Fühler. Zwei hohe bedeuten Überlast oder einen verstopften Ladeluftkühler.',
  },
  stop: {
    name: 'Stoppmagnet',
    what: 'Ein Elektromagnet hinten am Regler, am Ende der Einspritzpumpe.',
    signal:
      'Ein Druck auf den Stoppknopf schickt 24 V durch seine Spule. Er zieht die Regelstange der Pumpe auf null, es wird nicht mehr eingespritzt, und der Motor läuft aus.',
    fault: 'Der Motor geht mit dem Knopf nicht aus. Dann muss der Fahrer den mechanischen Stopphebel ziehen.',
  },
  heater: {
    name: 'Ansaugluft-Heizungen',
    what: 'Je ein Heizelement in jedem Saugrohr. Zurück fließt der Strom über das Motormetall.',
    signal:
      'Bei 24 V zieht jedes vor einem Kaltstart bis zu eine Minute lang etwa 20 A. Die erwärmte Luft hilft dem ersten Kraftstoff beim Zünden.',
    fault: 'Weißer Rauch und langes Durchdrehen bei Frost. Oft ist nur die Mutter am Anschluss lose.',
  },
  starter: {
    name: 'Anlasseranschlüsse',
    what: 'Ein dickes Kabel direkt von den Batterien und eine dünne Leitung, die den Magnetschalter einrücken lässt.',
    signal:
      'Die dünne Leitung führt wenige Ampere. Das 70 mm² starke Kabel liefert dann viele Hundert Ampere bei 24 V, jeder schlechte Kontakt kostet also Drehzahl.',
    fault:
      'Nur ein Klicken oder langsames Drehen. Oft ist eine lose Mutter oder ein korrodiertes Kabel schuld, nicht der Motor.',
  },
  instruments: {
    name: 'Instrumentenstecker',
    what: 'Der runde Metallstecker rechts am Rädergehäuse. Von ihm führt ein Kabel zu den Instrumenten und Leuchten des Fahrers.',
    signal:
      'Jede Sensorleitung läuft hier unverändert durch: drei Phasen für den Drehzahlmesser, vier Leitungen für die Abgasfühler, je eine für jeden anderen Messwert und eine gemeinsame Masse.',
    fault: 'Springen alle Instrumente auf Bodenwellen, prüfen, ob der Überwurfring dieses Steckers fest sitzt.',
  },
  vehicle: {
    name: 'Versorgungsstecker',
    what: 'Der runde Metallstecker links am Rädergehäuse. Er verbindet den Motor mit Batterien und Schaltern in der Wanne des Panzers.',
    signal:
      'Er bringt 24 V über eine Sicherung mit 50 A und die geschalteten Leitungen für Anlasser, Heizungen und Stoppmagnet. Den Generator, der die Batterien lädt, treibt das Getriebe an.',
    fault: 'Der Anlasser bleibt stumm und der Stoppknopf wirkungslos, aber ein laufender Motor läuft weiter.',
  },
};
