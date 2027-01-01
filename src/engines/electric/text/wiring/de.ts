import type { ElectricText } from '../../catalog';

export const wiring: ElectricText['wiring'] = {
  unit: {
    name: 'Steuerung des Wechselrichters J841',
    what: 'Die Steuerplatine unter dem Deckel des Wechselrichters. Leitungen von außen erreichen sie über den schwarzen Stecker vorn, gezeichnet als X1 und X2. Hochvolt endet an Schrauben, gezeichnet als X3.',
    signal:
      'Sie vergleicht den Fahrerwunsch mit Rotorwinkel und Strömen und stellt die Pulse der sechs Schalter etwa 10.000-mal pro Sekunde neu ein.',
    fault:
      'Der Antrieb schaltet sich nicht ein oder läuft mit weniger Leistung. Andere Systeme des Autos arbeiten weiter.',
  },
  resolver: {
    name: 'Rotorlagesensor G713',
    what: 'Ein Ring kleiner Spulen hinter dem Anschlussdeckel. Darin dreht sich eine Stahlscheibe mit vier Wellen.',
    signal:
      'Die drehende Scheibe ändert die Spannung in den Spulen. Zwei Leitungspaare führen Wellen, die um eine Viertelperiode versetzt sind, und der Wechselrichter berechnet daraus den Winkel.',
    fault: 'Ruckeln oder gar kein Antrieb: Ohne den Winkel kann der Wechselrichter das Feld nicht ausrichten.',
  },
  winding: {
    name: 'Wicklungs-Temperatursensor G712',
    what: 'Ein Thermistor zwischen zwei Spulen am verschweißten Ende des Stators. Seine Leitungen teilen sich den schwarzen Stecker mit dem Lagesensor.',
    signal:
      'Sein Widerstand sinkt mit der Hitze, typisch von 10.000 Ω bei 25 °C auf einige hundert bei 150 °C. Ab etwa 160 °C verringert der Wechselrichter die Leistung.',
    fault: 'Weniger Leistung selbst in kaltem Zustand, weil der Wechselrichter ohne Signal vom Schlimmsten ausgeht.',
  },
  current: {
    name: 'Phasenstrom-Sensoren',
    what: 'Ein schwarzer Ring um jede der drei Kupferschienen, im Inneren des Wechselrichters. Von außen ist kein Stecker zu sehen.',
    signal:
      'Ein Hall-Chip misst das Magnetfeld der Schiene, ohne sie zu berühren. Das Signal ruht bei 2,5 V und steigt je nach Stromrichtung bis 4,5 V oder fällt bis 0,5 V.',
    fault:
      'Sofortige Abschaltung, weil sich das Drehmoment nicht mehr regeln lässt. Eine langsame Abweichung spürt man als leichtes Zittern.',
  },
  module: {
    name: 'Modul-Temperatur-Sensoren',
    what: 'Ein winziger Thermistor je Phase auf der Keramikplatte des Leistungsmoduls, nah an den Chips.',
    signal:
      'Er hat 5.000 Ω bei 25 °C und etwa 500 Ω bei 100 °C. Die Chips erhitzen sich in Sekundenbruchteilen, deshalb berechnet der Wechselrichter ihre Spitze aus diesem Wert.',
    fault: 'Die Leistung wird begrenzt, oder der Wechselrichter stoppt, kurz bevor die Chips Schaden nehmen.',
  },
  voltage: {
    name: 'Batterie-Spannungs-Sensor',
    what: 'Eine Kette von Widerständen am Eingang des großen Kondensators, im Inneren des Wechselrichters.',
    signal:
      'Sie teilt 400 V auf etwa 2 V herunter, und ein isolierter Verstärker gibt das weiter. Hier prüft der Wechselrichter auch, ob die Spannung nach dem Ausschalten unter 60 V fällt.',
    fault: 'Der Antrieb schaltet sich nicht ein, weil der Wechselrichter nicht weiß, ob der Kondensator geladen ist.',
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
    what: 'Drei flache Kupferschienen, in diesem Modell 15 × 3 mm, die vom Leistungsmodul hinunter zur Wicklung führen.',
    signal:
      'Jede führt einen Wechselstrom, gegen den nächsten um eine Drittelperiode verschoben. Seine Frequenz folgt der Drehzahl, bis zu 1.067 Perioden pro Sekunde bei 16.000/min.',
    fault:
      'Ist eine Phase unterbrochen, zittert der Motor und läuft nicht an. Der Wechselrichter merkt das und schaltet ab.',
  },
  traction: {
    name: 'Hochvoltbatterie',
    what: 'Die zwei dicken orangen Kabel im orangen Stecker. Beide sind vom Metall des Autos isoliert.',
    signal:
      'Sie bringen 150 bis 475 V und bis zu 450 A. Beim Bremsen fließt der Strom zurück. Hauptrelais und Sicherung sitzen in der Batterie, weit weg von diesem Antrieb.',
    fault:
      'Gar kein Antrieb. Orange Kabel nie berühren: Nur geschulte Personen dürfen daran arbeiten, bei abgeschalteter Batterie.',
  },
};
