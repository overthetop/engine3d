import type { JetText } from '../../catalog';

export const wiring: JetText['wiring'] = {
  unit: {
    name: 'Triebwerksrechner',
    what: 'Der blaue Kasten am Fangehäuse, FADEC genannt. Die kühle Luft dort schont die Elektronik. Jede Leitung des Kabelbaums endet an einem seiner Stecker.',
    signal:
      'Er liest alle Sensoren viele Male pro Sekunde, vergleicht sie und berechnet Kraftstoffmenge, Schaufelwinkel und Ventilstellungen für den Schub, den der Pilot verlangt.',
    fault:
      'Fällt eine Hälfte aus, übernimmt die andere, und eine Meldung wird gespeichert. Ohne beide schließt das Kraftstoffventil, und das Triebwerk geht aus.',
  },
  fanspeed: {
    name: 'Fan-Drehzahlsensor',
    what: 'Eine Spule mit Magnet in einer Strebe des Fanrahmens. Ihre Spitze blickt auf einen Zahnring an der Fanwelle.',
    signal:
      'Jeder Zahn stört beim Vorbeilaufen das Magnetfeld und erzeugt einen Impuls, 30 pro Umdrehung. Bei 5.000 U/min sind das 2.500 Impulse pro Sekunde. Piloten nennen diese Drehzahl N1.',
    fault: 'Der Rechner schätzt die Fandrehzahl aus anderen Messwerten und stellt den Schub weniger genau ein.',
  },
  corespeed: {
    name: 'Kern-Drehzahlsensor',
    what: 'Eine Spule mit Magnet in der Wand des Getriebes. Sie blickt auf die Zähne des Rades, das den Generator antreibt.',
    signal:
      'Die Räder drehen mit dem Kern, und jeder Zahn erzeugt einen Impuls. Bei 14.000 U/min des Kerns sind das etwa 5.400 Impulse pro Sekunde. Piloten nennen diese Drehzahl N2.',
    fault:
      'Der Start wird abgebrochen, weil der Rechner nicht weiß, wann er Kraftstoff zugeben oder das Anlasserventil schließen soll.',
  },
  inlet: {
    name: 'Temperatur am Einlass',
    what: 'Ein Fühler vorn im Fangehäuse. Er misst die Luft, bevor der Fan sie erfasst.',
    signal:
      'Ein dünner Platindraht hat 100 Ω bei 0 °C und etwa 108 Ω bei 20 °C. Warme Luft ist dünner, daher braucht der Rechner diesen Wert für die richtige Fandrehzahl.',
    fault: 'Der Schub passt nicht zu dem des anderen Triebwerks. Eis oder ein totes Insekt am Fühler genügt.',
  },
  corein: {
    name: 'Temperatur vor Verdichter',
    what: 'Ein Fühler vorn am Verdichtergehäuse, wo die Luft von Fan und Niederdruckverdichter ankommt.',
    signal:
      'Auch er ist ein Platindraht, mit etwa 139 Ω bei 100 °C. Aus diesem Wert und der Kerndrehzahl berechnet der Rechner den Winkel der verstellbaren Leitschaufeln.',
    fault: 'Leitschaufeln im falschen Winkel: träge Beschleunigung oder ein lauter Knall, wenn die Strömung abreißt.',
  },
  coreout: {
    name: 'Temperatur nach Verdichter',
    what: 'Ein Stahlfühler im Brennkammergehäuse, zwischen zwei Kraftstoffdüsen. Er steht in der verdichteten Luft, kurz bevor sie die Flamme erreicht.',
    signal:
      'Zwei verschiedene Metalle, an der Spitze verbunden, liefern etwa 0,04 mV pro Grad, also 23 mV bei 550 °C. Der Rechner bemisst damit den Kraftstoff und überwacht den Verdichter.',
    fault:
      'Der Rechner weicht auf einen berechneten Wert aus. Ein echter Anstieg bedeutet oft verschmutzte Verdichterschaufeln.',
  },
  turbine: {
    name: 'Abgas-Fühler',
    what: 'Acht Temperaturfühler im Gehäuse der hinteren Turbine, an ihrer zweiten Leitschaufelreihe. Ein Kabel rund um das Gehäuse verbindet sie.',
    signal:
      'Jeder liefert etwa 37 mV bei 900 °C. Zusammen ergeben sie einen Mittelwert, damit eine einzelne heiße Strähne die Piloten nicht täuscht. Sie kennen den Wert als EGT.',
    fault:
      'Ein defekter Fühler verschiebt den Mittelwert ein wenig. Ein Wert nahe der Grenze bedeutet meist ein verschlissenes Triebwerk, keinen schlechten Fühler.',
  },
  vanes: {
    name: 'Leitschaufel-Sensoren',
    what: 'Je ein Positionssensor an den beiden Zylindern, die die verstellbaren Leitschaufeln des Verdichters drehen.',
    signal:
      'Wechselstrom speist eine Spule. Ein Eisenstab, der sich mit dem Kolben bewegt, bestimmt, wie viel davon eine zweite und eine dritte Spule erreicht. So kennt der Rechner die genaue Stellung.',
    fault: 'Widersprechen sich beide, vertraut der Rechner dem, der zur Kerndrehzahl passt.',
  },
  oiltemp: {
    name: 'Öltemperatur-Sensor',
    what: 'Ein Fühler an den Pumpen, die das heiße Öl von den Lagern zurückholen.',
    signal:
      'Sein Platindraht hat warm mehr Widerstand: etwa 139 Ω bei 100 °C. Bis 140 °C sind hier normal. Danach kühlt der Kraftstoff das Öl im Wärmetauscher.',
    fault: 'Ein langsamer Anstieg deutet auf einen verstopften Wärmetauscher, ein plötzlicher auf einen Lagerschaden.',
  },
  oilpressure: {
    name: 'Öldrucksensor',
    what: 'Eine Druckmesszelle aus Stahl außen am Getriebe, nahe den Ölpumpen.',
    signal:
      'Er meldet den Druck auf dem Weg zu den Lagern als 0,5 bis 4,5 V. Unter 90 kPa ist der Druck zu niedrig, und die Besatzung wird gewarnt.',
    fault:
      'Bei niedrigem Druck und sinkendem Ölstand stellen Piloten das Triebwerk ab. Wirkt nur der Druck falsch, ist der Sensor verdächtig.',
  },
  oillevel: {
    name: 'Ölstandssensor',
    what: 'Ein Sensor am Öltank seitlich am Fangehäuse. Ein Schwimmer im Inneren folgt dem Öl.',
    signal:
      'Er meldet den Stand als Spannung, von leer bis voll. Nach dem Start sinkt der Stand etwas, weil Öl die Rohre und Lager füllt.',
    fault: 'Ein Stand, der bei jedem Flug fällt, bedeutet ein Leck oder eine verschlissene Dichtung.',
  },
  vibration: {
    name: 'Schwingungs-Sensor',
    what: 'Ein Ring aus Piezokeramik, vorn an das Verdichtergehäuse geschraubt, nahe den Hauptlagern.',
    signal:
      'Jede Erschütterung drückt die Keramik zusammen und erzeugt eine winzige Spannung. Der Rechner vergleicht ihren Takt mit beiden Wellendrehzahlen und weiß so, welcher Rotor unwuchtig ist.',
    fault: 'Erst verdächtig, wenn die Fanschaufeln auf Eis, Dellen und Vogelschlag geprüft sind.',
  },
  fuelflow: {
    name: 'Kraftstoff-Durchflussmesser',
    what: 'Ein Messgerät unter der Zumesseinheit. Der gesamte Kraftstoff auf dem Weg zu den Düsen fließt hindurch.',
    signal:
      'Der Kraftstoff dreht darin ein kleines Rad, und eine Spule zählt die Umdrehungen. Beim Start fließen etwa 4.500 kg pro Stunde, und das Flugzeug summiert den Verbrauch jedes Triebwerks.',
    fault: 'Ein höherer Wert als am anderen Triebwerk kann Verschleiß bedeuten, oder ein Leck hinter dem Messgerät.',
  },
  metering: {
    name: 'Kraftstoff-Zumessventil',
    what: 'Ein kleiner Motor und ein Positionssensor an der Zumesseinheit, hinter der Kraftstoffpumpe.',
    signal:
      'Zwei Leitungen treiben den Motor an, der das Ventil bewegt, drei melden seine Stellung. Der Rechner korrigiert sie viele Male pro Sekunde, bis Durchfluss und Schub stimmen.',
    fault:
      'Schub, der schwankt oder spät reagiert. Reißen die Leitungen, schließt das Ventil, und das Triebwerk geht sicher aus.',
  },
  bleed: {
    name: 'Zapfluft-Magnetventile',
    what: 'Je eines an den beiden Ventilen der Zapfluftrohre oben auf dem Kern.',
    signal:
      'Mit 28 V lässt der Magnet etwas verdichtete Luft an die Membran seines Ventils, das sich dann öffnet. Die Luft leistet die schwere Arbeit, daher bleibt der Strom unter 1 A.',
    fault: 'Die Kabine bekommt zu wenig Luft, oder eine Warnung vor zu hohem Druck erscheint. Oft klemmt das Ventil.',
  },
  igniters: {
    name: 'Zündgeräte',
    what: 'Zwei Metallkästen am Fangehäuse, einer für jede Zündkerze. Ein dickes, geschirmtes Kabel führt von jedem Kasten zu seiner Kerze am Kern.',
    signal:
      'Jeder Kasten macht aus 115 V mehrere tausend Volt und entlädt sie als ein bis zwei kräftige Funken pro Sekunde. Meist arbeitet nur einer, im Wechsel von Flug zu Flug.',
    fault: 'Keine Zündung mit einem Gerät, aber normaler Start mit dem anderen. Die Funken sollten hörbar klicken.',
  },
  starter: {
    name: 'Anlasserventil',
    what: 'Ein Magnet unter dem runden Ventil vor dem Luftanlasser, mit einem Schalter, der die Stellung meldet.',
    signal:
      'Mit 28 V lässt er verdichtete Luft in den Anlasser. Die dritte Leitung meldet dem Rechner, dass das Ventil offen ist. Bei etwa halber voller Kerndrehzahl schließt er es.',
    fault: 'Der Kern dreht nicht, obwohl Luft vorhanden ist. Viele dieser Ventile kann ein Mechaniker von Hand öffnen.',
  },
  alternator: {
    name: 'Eigener Generator des Rechners',
    what: 'Ein kleiner Generator mit Dauermagneten hinten am Getriebe. Er versorgt nur den Triebwerksrechner.',
    signal:
      'Er liefert drei Wechselspannungen, etwa 28 V im Leerlauf und mehr bei hoher Drehzahl. Der Rechner macht daraus Gleichstrom für sich.',
    fault: 'Der Rechner wechselt ohne Unterbrechung auf Strom aus dem Flugzeug und speichert eine Meldung.',
  },
  aircraft: {
    name: 'Flugzeugstecker',
    what: 'Der runde Stecker oben auf dem Rahmen, wo der Pylon unter dem Flügel beginnt. Alle Verbindungen zum Flugzeug laufen hier durch.',
    signal:
      'Er bringt 28 V für den Start und 115 V für die Zündung. Ein verdrilltes Leitungspaar trägt Messwerte ins Cockpit und Befehle zurück, mit 100.000 Bit pro Sekunde.',
    fault: 'Ohne Daten aus dem Cockpit läuft das Triebwerk weiter und hält seinen Schub.',
  },
};
