import type { ShipText } from '../../catalog';

export const wiring: ShipText['wiring'] = {
  unit: {
    name: 'Schaltschrank',
    what: 'Ein Stahlschrank vorn am Ständer, über der unteren Bühne. Jedes Kabel des Motors endet an einer Klemme darin.',
    signal:
      'Er vergleicht alle Messwerte mit ihren Grenzen, stellt über den Regler den Kraftstoff ein und startet die Gebläse. Lampen und eine kleine Anzeige informieren die Besatzung.',
    fault:
      'Eine dunkle Anzeige bei heilen Sicherungen. Dann fährt die Besatzung den Motor von Hand und liest die Zeigerinstrumente ab.',
  },
  speed: {
    name: 'Motordrehzahl-Sensoren',
    what: 'Zwei Aufnehmer auf einem Halter am hinteren Ende, dicht vor den Zähnen des Törnrads.',
    signal:
      'Jeder der 120 Zähne ergibt einen Impuls, bei 127 U/min also 254 Impulse pro Sekunde. Ein Aufnehmer sitzt um einen Viertelzahn versetzt, daran erkennt der Schrank die Drehrichtung.',
    fault: 'Fällt einer aus, macht der andere weiter. Fehlen beide, kann der Regler die Drehzahl nicht halten.',
  },
  turbo: {
    name: 'Turbolader-Drehzahlsensor',
    what: 'Eine Spule mit Magnet im Lagergehäuse des Turboladers. Ihre Spitze reicht bis an einen kleinen Zahnring auf der Welle.',
    signal:
      'Bei jeder Umdrehung laufen sechs Zähne vorbei. Bei 13.000 U/min sind das 1.300 Impulse pro Sekunde. Der Schrank vergleicht diese Drehzahl mit Last und Luftdruck.',
    fault:
      'Der Wert fällt auf null, der Luftdruck bleibt aber normal. Sinken beide, ist der Turbolader verschmutzt oder beschädigt.',
  },
  exhaust: {
    name: 'Abgas-Temperatur-Sensoren',
    what: 'Je einer in jeder Thermometertasche des Abgassammlers, gleich hinter dem Auslassventil des Zylinders.',
    signal:
      'Zwei verschiedene, an der Spitze verbundene Metalle liefern etwa 0,04 mV pro Grad, bei 400 °C also 16 mV. Der Schrank warnt, wenn ein Zylinder zu weit vom Mittelwert abweicht.',
    fault:
      'Ein heißer Zylinder deutet auf ein undichtes Auslassventil oder ein schlechtes Einspritzventil, ein kalter auf zu wenig Kraftstoff.',
  },
  water: {
    name: 'Kühlwasser-Sensoren',
    what: 'Ein Fühler mit rundem Kopf in jedem Zylinderdeckel, dort, wo das Kühlwasser heiß austritt.',
    signal:
      'Ein dünner Platindraht hat 100 Ω bei 0 °C und etwa 131 Ω bei 80 °C. Dank drei Leitungen kann der Schrank den Widerstand des Kabels abziehen.',
    fault:
      'Ein einzelner heißer Deckel deutet auf ein geschlossenes Ventil oder Luft im Wasser. Alle sechs zusammen deuten auf die Pumpe.',
  },
  scavenge: {
    name: 'Spülluftdruck-Sensor',
    what: 'Eine Druckmesszelle oben auf dem Spülluftsammler, nahe dem vorderen Ende.',
    signal:
      'Sie macht aus 0 bis 4 bar einen Strom von 4 bis 20 mA. Volle Leistung braucht etwa 2 bar, also 12 mA. Ist der Druck niedrig, startet der Schrank die Hilfsgebläse.',
    fault: 'Fließt gar kein Strom, ist eine Leitung gebrochen, denn selbst ohne Druck sind es 4 mA.',
  },
  airtemp: {
    name: 'Luft-Temperatur-Sensor',
    what: 'Ein Fühler mit rundem Kopf oben auf dem Sammler, hinter dem Ladeluftkühler.',
    signal:
      'Sein Platindraht hat etwa 116 Ω bei 40 °C. Wärmere Luft ist dünner, es passt weniger davon in jeden Zylinder. Bei kälterer Luft bilden sich Wassertropfen.',
    fault:
      'Ein langsamer Anstieg bedeutet einen schmutzigen Kühler oder warmes Seewasser. Ein plötzlicher kann von einem Spülluftbrand kommen.',
  },
  fire: {
    name: 'Spülluftbrand-Sensoren',
    what: 'Je einer pro Zylinder, unter dem Nockenwellengehäuse in die Wand des Zylinderblocks geschraubt.',
    signal:
      'Sein Widerstand sinkt beim Erwärmen. Über etwa 80 °C gibt der Schrank Alarm, bei 120 °C senkt er die Drehzahl, weil dort Öl und Ruß brennen könnten.',
    fault: 'Erst dem Alarm glauben, dann den Sensor prüfen. Niemals zum Nachsehen eine Tür öffnen.',
  },
  oil: {
    name: 'Öldruck-Sensor',
    what: 'Eine Druckmesszelle mit rundem Kopf an der Hauptölleitung, vorn an der Grundplatte.',
    signal:
      'Sie meldet 0 bis 4 bar als 4 bis 20 mA. Hier sind etwa 2 bar normal. Sinkt der Druck zu weit, stellt der Schrank den Kraftstoff ab.',
    fault:
      'Zuerst auf das Manometer schauen. Bestätigt es den Alarm, liegt es an der Pumpe oder einem Filter, nicht am Sensor.',
  },
  oiltemp: {
    name: 'Öltemperatur-Sensor',
    what: 'Ein Fühler mit rundem Kopf in der Hauptölleitung, neben dem Drucksensor.',
    signal:
      'Er misst das Öl, bevor es die Lager erreicht. Etwa 117 Ω bedeuten 45 °C, das ist normal. Heißeres Öl ist dünner und trägt weniger Last.',
    fault:
      'Ein stetiger Anstieg bedeutet einen schmutzigen Ölkühler oder ein klemmendes Ventil in dessen Wasserleitung.',
  },
  bearing: {
    name: 'Drucklager-Sensor',
    what: 'Ein Fühler mit rundem Kopf hinten an der Grundplatte, auf Höhe des Drucklagers.',
    signal:
      'Er überwacht das Lager, das den ganzen Schub des Propellers aufnimmt. Etwa 123 Ω bedeuten 60 °C. Bei 75 °C senkt der Schrank die Drehzahl, bei 90 °C stellt er den Motor ab.',
    fault: 'Ein schneller Anstieg ist fast immer echt: zu wenig Öl, oder das Schiff schiebt gegen Eis oder Schlamm.',
  },
  mist: {
    name: 'Ölnebelmelder',
    what: 'Ein Metallkasten an der Wand des Ständers, zwischen zwei Kurbelraumtüren. Er saugt etwas Luft aus dem Kurbelraum an.',
    signal:
      'Ein Lichtstrahl geht durch diese Luft. Ein heißes Lager macht aus Öl feinen Nebel, und der Strahl wird schwächer. Der Alarm kommt bei etwa einem Hundertstel der explosiven Menge.',
    fault: 'Eine schmutzige Linse kann Fehlalarm auslösen. Erst die Drehzahl senken, dann die Linse reinigen.',
  },
  rack: {
    name: 'Füllungssensor',
    what: 'Ein Wegsensor vorn am Regler, am Ende der Regelwelle.',
    signal:
      'Er meldet den Winkel der Welle als 4 bis 20 mA. Dieser Winkel bestimmt, wie viel Kraftstoff jede Pumpe fördert. So weiß der Schrank, wie schwer der Motor arbeitet.',
    fault: 'Folgt der Wert dem Regler nicht, ist eine Kupplung lose, oder eine Pumpe klemmt.',
  },
  governor: {
    name: 'Reglermotor',
    what: 'Ein Elektromotor mit Getriebe vorn am Nockenwellengehäuse. Er dreht die Regelwelle der Einspritzpumpen.',
    signal:
      'Zwei Leitungen drehen ihn in beide Richtungen. Bei schwerer See taucht der Propeller immer wieder aus, und der Regler nimmt Kraftstoff weg, bevor der Motor durchgeht.',
    fault:
      'Die Drehzahl pendelt, oder die Welle bewegt sich nicht mehr. Dann stellt die Besatzung den Kraftstoff mit einem Hebel ein.',
  },
  stop: {
    name: 'Not-Stopp-Ventil',
    what: 'Ein Magnetventil oben auf dem Regler. Ein dünnes Kupferrohr führt von ihm zu allen sechs Einspritzpumpen.',
    signal:
      'Bei 24 V lässt es Druckluft in das Rohr. Die Luft öffnet an jeder Pumpe ein Ventil, der Kraftstoffdruck bricht zusammen, und die Einspritzung endet innerhalb einer Umdrehung.',
    fault: 'Es muss beim ersten Versuch wirken, darum prüft es die Besatzung vor jedem Auslaufen.',
  },
  startair: {
    name: 'Anlassluft-Magnet',
    what: 'Ein Elektromagnet unter dem Hauptanlassventil an der Vorderseite des Motors.',
    signal:
      'Bei 24 V öffnet er das Hauptventil, und Luft mit bis zu 30 bar strömt zu den Zylindern. Der Schrank schließt es, sobald der Motor zündet.',
    fault:
      'Der Motor rührt sich nicht, obwohl die Luftflaschen voll sind. Das rote Handrad öffnet dasselbe Ventil von Hand.',
  },
  blowers: {
    name: 'Hilfsgebläse-Motoren',
    what: 'Die zwei blauen Motoren am Spülluftsammler. Ihre Kabel kommen von unten am Ständer herauf.',
    signal:
      'Jeder nimmt bei 440 V etwa 35 A in drei Phasen auf. Der Schrank startet sie nacheinander, damit der Strom keine Spitze bildet, und stoppt sie, wenn der Turbolader allein genügt.',
    fault: 'Mit nur einem Gebläse startet der Motor schwer. Erst das Lüfterrad auf Schmutz prüfen, dann den Motor.',
  },
  turning: {
    name: 'Törnmotor',
    what: 'Der stehende blaue Motor neben dem Törnrad, mit einem Schalter am Ritzel.',
    signal:
      'Drei Phasen mit 440 V drehen den Motor bei Wartung. Zwei dünne Leitungen melden dem Schrank, dass das Ritzel eingerückt ist. Er sperrt dann die Anlassluft.',
    fault:
      'Der Start bleibt gesperrt, obwohl das Ritzel ausgerückt ist. Der Schalter ist verrutscht oder seine Leitung gebrochen.',
  },
  power: {
    name: 'Motorstrom-Stecker',
    what: 'Der linke der beiden runden Metallstecker vorn am Ständer. Er bringt Strom von den Generatoren des Schiffs.',
    signal:
      'Drei Phasen mit 440 V, jede mit 80 A abgesichert. Sie speisen die zwei Gebläse und die Törnmaschine, die nie gleichzeitig mit ihnen läuft.',
    fault:
      'Die Gebläse bleiben still, und der Motor startet nicht. Ein Motor, der schon mit hoher Last läuft, merkt nichts davon.',
  },
  vehicle: {
    name: 'Schiffsstecker',
    what: 'Der rechte der beiden runden Metallstecker vorn am Ständer. Er verbindet den Schrank mit Brücke und Kontrollraum.',
    signal:
      'Er bringt 24 V aus Batterien, so bleibt der Schrank auch bei Stromausfall in Betrieb. Ein verdrilltes Leitungspaar überträgt Befehle und Messwerte mit 250.000 Bit pro Sekunde.',
    fault: 'Ohne Daten von der Brücke hält der Motor seine Drehzahl, und die Besatzung übernimmt direkt am Motor.',
  },
};
