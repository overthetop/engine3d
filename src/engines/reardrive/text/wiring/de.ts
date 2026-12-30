import type { RearDriveText } from '../../catalog';

export const wiring: RearDriveText['wiring'] = {
  unit: {
    name: 'Wechselrichter-Steuerung',
    what: 'Die Steuerplatine unter dem Deckel des Wechselrichters. Leitungen von außen erreichen sie über den schwarzen Stecker oben, gezeichnet als X1 und X2. Hochvolt endet an Schrauben, gezeichnet als X3.',
    signal:
      'Sie vergleicht den Fahrerwunsch mit Rotorwinkel und Strömen und stellt die Pulse der sechs Modulgruppen etwa 10.000-mal pro Sekunde neu ein.',
    fault:
      'Der Antrieb schaltet sich nicht ein oder läuft mit weniger Leistung. Andere Systeme des Autos arbeiten weiter.',
  },
  resolver: {
    name: 'Rotorlagesensor',
    what: 'Ein Ring aus zwölf kleinen Spulen hinter dem runden Verschluss am Motordeckel. Darin dreht sich eine Stahlscheibe mit drei Wellen.',
    signal:
      'Der Wechselrichter speist eine Wicklung mit etwa 7 V bei 10.000 Hz. Zwei andere geben diese Spannung zurück, je nach Winkel stärker oder schwächer. Ihr Verhältnis ergibt die Lage auf den Bruchteil eines Grads.',
    fault: 'Ruckeln oder gar kein Antrieb: Ohne den Winkel kann der Wechselrichter das Feld nicht ausrichten.',
  },
  winding: {
    name: 'Wicklungs-Temperatur-Sensoren',
    what: 'Zwei Heißleiter zwischen den Kupferenden des Stators. Ihre Leitungen treten durch kleine Flansche im Motordeckel aus.',
    signal:
      'Der Widerstand sinkt von 10.000 Ω bei 25 °C auf etwa 200 Ω bei 150 °C. Nahe dieser Grenze nimmt der Wechselrichter Leistung zurück, um Lack und Magnete zu schützen.',
    fault:
      'Weniger Leistung selbst in kaltem Zustand, weil der Wechselrichter vom Schlimmsten ausgeht, wenn ein Signal fehlt.',
  },
  oil: {
    name: 'Öltemperatur-Sensor',
    what: 'Ein Messingfühler oben auf dem Getriebegehäuse. Seine Spitze sitzt im Öl, das die Zahnräder hochschleudern.',
    signal:
      'Sein Widerstand beträgt etwa 2.500 Ω bei 20 °C und 300 Ω bei 80 °C. Danach stellt der Wechselrichter die Drehzahl der Ölpumpe ein, denn kaltes Öl ist zäh.',
    fault: 'Die Pumpe läuft mit fester hoher Drehzahl. Das hört man im Stand, und es kostet etwas Reichweite.',
  },
  coolant: {
    name: 'Kühlmittel-Temperatur-Sensor',
    what: 'Ein Messingfühler in der Seitenwand des Wechselrichters, zwischen seinen beiden Schläuchen.',
    signal:
      'Sein Widerstand sinkt beim Erwärmen: etwa 2.500 Ω bei 20 °C und 500 Ω bei 65 °C. Das Auto regelt Kühlmittelpumpe und Lüfter nach diesem Wert.',
    fault: 'Lüfter und Pumpe laufen ständig, und die Leistung wird womöglich vorsorglich begrenzt.',
  },
  current: {
    name: 'Phasenstrom-Sensoren',
    what: 'Schwarze Eisenringe um zwei der drei Kupferschienen, im Inneren des Wechselrichters. Von außen ist kein Stecker zu sehen.',
    signal:
      'Ein Hall-Chip in jedem Ring misst das Magnetfeld der Schiene. Sein Signal ruht bei 2,5 V und steigt je nach Stromrichtung bis 4,5 V oder fällt bis 0,5 V. Den dritten Strom berechnet die Platine.',
    fault:
      'Sofortige Abschaltung, weil sich das Drehmoment nicht mehr regeln lässt. Eine langsame Abweichung spürt man als leichtes Zittern.',
  },
  module: {
    name: 'Modul-Temperatur-Sensoren',
    what: 'Drei winzige Heißleiter auf dem Boden des Wechselrichters, einer für jede Phase, zwischen deren zwei Modulgruppen.',
    signal:
      'Jeder hat 5.000 Ω bei 25 °C und etwa 500 Ω bei 100 °C. Die Chips erhitzen sich in Sekundenbruchteilen, deshalb berechnet der Wechselrichter ihre Spitze aus diesem Wert.',
    fault: 'Die Leistung wird begrenzt, oder der Wechselrichter stoppt, kurz bevor die Chips Schaden nehmen.',
  },
  voltage: {
    name: 'Batterie-Spannungs-Sensor',
    what: 'Eine Kette von Widerständen zwischen den zwei Eingangsklemmen des großen Kondensators, im Inneren des Wechselrichters.',
    signal:
      'Sie teilt 350 V auf etwa 2 V herunter, und ein isolierter Verstärker gibt das weiter. Hier prüft der Wechselrichter auch, ob die Spannung nach dem Ausschalten unter 60 V fällt.',
    fault: 'Der Antrieb schaltet sich nicht ein, weil der Wechselrichter nicht weiß, ob der Kondensator geladen ist.',
  },
  interlock: {
    name: 'Hochvolt-Verriegelung',
    what: 'Eine Brücke zwischen zwei kleinen Pins im orangen Stecker. Sie schließt nur, wenn der Stecker ganz eingerastet ist.',
    signal:
      'Durch die Schleife fließen wenige Milliampere. Wird der Stecker gezogen, endet zuerst dieser Strom, und die Batterie öffnet ihre Hauptrelais, bevor sich die großen Kontakte trennen.',
    fault: 'Das Auto meldet einen Hochvoltfehler und startet nicht. Oft war ein Stecker nicht ganz eingerastet.',
  },
  oilpump: {
    name: 'Ölpumpenmotor',
    what: 'Ein bürstenloser Motor mit eigener Elektronik, am Ende der Pumpe unter dem Antriebsmotor.',
    signal:
      'Er zieht bis zu etwa 5 A bei 12 V. Eine einzige Datenleitung bringt die gewünschte Drehzahl, und die Pumpe meldet ihre wirkliche Drehzahl und Fehler zurück.',
    fault: 'Eine Überhitzungswarnung und weniger Leistung, weil Stator, Wicklungen und Rotor ihre Ölkühlung verlieren.',
  },
  vehicle: {
    name: 'Fahrzeugstecker',
    what: 'Die Verbindung zwischen diesem Kabelbaum und dem übrigen Auto.',
    signal:
      'Er bringt 12 V über eine Sicherung und eine Leitung, die den Wechselrichter weckt. Ein verdrilltes Paar Datenleitungen überträgt das gewünschte Drehmoment vom Pedal, mit 500.000 Bit pro Sekunde.',
    fault: 'Ohne 12 V oder Daten gibt es keinen Antrieb, selbst bei voller Hochvoltbatterie.',
  },
  motor: {
    name: 'Motorphasen',
    what: 'Drei flache Kupferschienen von 15 × 3,2 mm, die vom Wechselrichter an den Zahnrädern vorbei zu den Wicklungen führen.',
    signal:
      'Jede führt einen Wechselstrom, gegen den nächsten um eine Drittelperiode verschoben. Seine Frequenz folgt der Drehzahl, bis zu 900 Perioden pro Sekunde bei 18.000/min.',
    fault:
      'Ist eine Phase unterbrochen, zittert der Motor und läuft nicht an. Der Wechselrichter merkt das und schaltet ab.',
  },
  traction: {
    name: 'Hochvoltbatterie',
    what: 'Die zwei dicken orangen Kabel im orangen Stecker, je 50 mm². Beide sind vom Metall des Autos isoliert.',
    signal:
      'Sie bringen etwa 350 V und bis zu etwa 600 A. Beim Bremsen fließt der Strom zurück. Hauptrelais und Sicherung sitzen in der Batterie, weit weg von diesem Antrieb.',
    fault:
      'Gar kein Antrieb. Orange Kabel nie berühren: Nur geschulte Personen dürfen daran arbeiten, bei abgeschalteter Batterie.',
  },
};
