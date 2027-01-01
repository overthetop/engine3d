import type { ShipText } from '../../catalog';

export const wiring: ShipText['wiring'] = {
  unit: {
    name: 'Schaltschrank',
    what: 'Ein Stahlschrank vorn am Ständer, unter der unteren Bühne. Jedes Kabel des Motors endet an einer Klemme darin.',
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
    what: 'Einer für jeden Zylinder, durch die Isolierung in den Abgassammler geschraubt, gleich hinter dem Auslassventil.',
    signal:
      'Zwei an der Spitze verbundene Metalle erzeugen etwa 0,04 mV pro Grad, bei 400 °C also 16 mV. Weicht ein Zylinder um 50 °C vom Mittelwert ab, kommt ein Alarm, bei 60 °C wird der Motor langsamer.',
    fault:
      'Ein heißer Zylinder deutet auf ein undichtes Auslassventil oder ein schlechtes Einspritzventil, ein kalter auf zu wenig Kraftstoff.',
  },
  water: {
    name: 'Kühlwasser-Sensoren',
    what: 'Ein Fühler mit rundem Kopf in jedem Ablaufrohr, wo das Kühlwasser heiß aus dem Auslassventil kommt.',
    signal:
      'Ein dünner Platindraht hat 100 Ω bei 0 °C und etwa 131 Ω bei 80 °C. Dank drei Leitungen kann der Schrank den Widerstand des Kabels abziehen.',
    fault:
      'Ist nur ein Zylinder heiß, ist ein Ventil geschlossen oder Luft eingeschlossen. Sind es alle sechs, liegt es an der Pumpe.',
  },
  scavenge: {
    name: 'Spülluftdruck-Sensor',
    what: 'Eine Druckmesszelle oben auf dem Spülluftsammler, nahe dem vorderen Ende.',
    signal:
      'Er wandelt 0 bis 4 bar in einen Strom von 4 bis 20 mA um. 2 bar sind also 12 mA. Ist der Druck zu niedrig, startet der Schrank die Hilfsgebläse.',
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
      'Sein Widerstand sinkt, wenn er warm wird. Wird ein Zylinder viel wärmer als die anderen, gibt der Schrank Alarm und drosselt den Motor, denn dort könnten Öl und Ruß brennen.',
    fault: 'Erst dem Alarm glauben, dann den Sensor prüfen. Niemals zum Nachsehen eine Tür öffnen.',
  },
  oil: {
    name: 'Öldruck-Sensor',
    what: 'Eine Druckmesszelle mit rundem Kopf an der Hauptölleitung neben der Grundplatte.',
    signal:
      'Er meldet 0 bis 4 bar als 4 bis 20 mA. Fällt der Druck zu weit, drosselt der Schrank erst den Motor und sperrt dann den Kraftstoff.',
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
      'Er überwacht das Lager, das den ganzen Schub des Propellers aufnimmt. Etwa 123 Ω bedeuten 60 °C. Wird es zu heiß, drosselt der Schrank den Motor und stoppt ihn schließlich.',
    fault: 'Ein schneller Anstieg ist fast immer echt: zu wenig Öl, oder das Schiff schiebt gegen Eis oder Schlamm.',
  },
  mist: {
    name: 'Ölnebelmelder',
    what: 'Ein Metallkasten auf der Abgasseite des Ständers, zwischen zwei Entlastungsventilen. Er saugt etwas Luft aus dem Kurbelraum an.',
    signal:
      'Ein Lichtstrahl geht durch diese Luft. Ein heißes Lager macht aus Öl feinen Nebel, und der Strahl wird schwächer. Der Alarm kommt bei etwa einem Hundertstel der explosiven Menge.',
    fault: 'Eine schmutzige Linse kann Fehlalarm auslösen. Erst die Drehzahl senken, dann die Linse reinigen.',
  },
  axial: {
    name: 'Axialschwingungswächter',
    what: 'Ein Sensor am vorderen Gehäuse, der aus kurzem Abstand auf das Ende der Kurbelwelle zielt.',
    signal:
      'Er misst, wie weit sich die Welle bei jeder Zündung vor und zurück bewegt, und meldet es mit 4 bis 20 mA. Das Projekthandbuch verlangt ihn bei 5 oder 6 Zylindern.',
    fault:
      'Steigt der Wert, fahre langsamer und prüfe die Ölversorgung des Schwingungsdämpfers. Ein plötzlicher Sprung auf null ist ein Drahtbruch.',
  },
  leak: {
    name: 'Kraftstoff-Leckalarm',
    what: 'Ein Schwimmerschalter im kleinen Kasten an der Stirnseite, wo die Leckrohre aller Hochdruckleitungen enden.',
    signal:
      'Reißt ein inneres Kraftstoffrohr, läuft der Kraftstoff durch den äußeren Mantel in diesen Kasten. Der Schwimmer steigt und schließt einen Kontakt mit 24 V.',
    fault:
      'Suche das undichte Rohr und stoppe den Motor, bevor du es berührst. Auch Wasser im Kasten kann den Schwimmer heben.',
  },
  level: {
    name: 'Wasserstandsschalter',
    what: 'Ein Schwimmerschalter unten an der Kammer unter dem Ladeluftkühler, wo sich das Wasser aus dem Abscheider sammelt.',
    signal:
      'Das Wasser sollte von selbst ablaufen. Steigt es bis zum Schwimmer, schließt der Kontakt, bevor die Luft Wasser in die Zylinder trägt.',
    fault:
      'Suche zuerst einen verstopften Ablauf. Kommt auch bei trockenem Wetter weiter Wasser, ist der Ladeluftkühler undicht.',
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
      'Eine schwankende Drehzahl oder eine Welle, die sich nicht mehr bewegt. Die Besatzung stellt den Kraftstoff dann mit dem Handrad am Fahrstand ein.',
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
    what: 'Ein Magnetventil am Luftantrieb des Hauptanlassventils vorn am Motor.',
    signal:
      'Bei 24 V öffnet er das Hauptventil, und Luft mit bis zu 30 bar strömt zu den Zylindern. Der Schrank schließt es, sobald der Motor zündet.',
    fault:
      'Der Motor bewegt sich nicht, obwohl die Luftflaschen voll sind. Die Besatzung kann ihn stattdessen am Fahrstand starten.',
  },
  blowers: {
    name: 'Hilfsgebläse-Motoren',
    what: 'Die zwei blauen Motoren unter dem Spülluftsammler. Ihre Kabel kommen von unten am Ständer herauf.',
    signal:
      'Jeder hat 43 kW und zieht etwa 70 A bei 440 V in drei Phasen. Der Schrank startet sie nacheinander und stoppt sie, wenn der Turbolader es allein schafft.',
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
    what: 'Ein runder Metallstecker unter dem Schaltschrank. Er bringt Strom von den Generatoren des Schiffs.',
    signal:
      'Drei Phasen mit 440 V, jede mit 160 A abgesichert. Sie speisen die zwei Gebläse und die Törnmaschine, die nie gleichzeitig mit ihnen läuft.',
    fault:
      'Die Gebläse bleiben still, und der Motor startet nicht. Ein Motor, der schon mit hoher Last läuft, merkt nichts davon.',
  },
  vehicle: {
    name: 'Schiffsstecker',
    what: 'Ein runder Metallstecker vorn am Ständer, unter den Zylinderölpumpen. Er verbindet den Schrank mit Brücke und Kontrollraum.',
    signal:
      'Er bringt 24 V aus Batterien, so bleibt der Schrank auch bei Stromausfall in Betrieb. Ein verdrilltes Leitungspaar überträgt Befehle und Messwerte mit 250.000 Bit pro Sekunde.',
    fault: 'Ohne Daten von der Brücke hält der Motor seine Drehzahl, und die Besatzung übernimmt direkt am Motor.',
  },
};
