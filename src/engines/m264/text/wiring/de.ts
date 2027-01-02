import type { M264Text } from '../../catalog';

export const wiring: M264Text['wiring'] = {
  unit: {
    name: 'Motorsteuergerät',
    what: 'Ein flacher Aluminiumkasten an der Außenwand des Luftfiltergehäuses. Alle Signalleitungen des Motors enden an seinen Steckern.',
    signal:
      'Es liest die Sensoren und stellt dann Ladedruck, Drosselklappe, Einspritzung, Zündung, Nockenwellen und Ventilhub ein. Alles dient einem Ziel: dem Drehmoment, das das Pedal verlangt. Mercedes nennt es N3/10.',
    fault:
      'Der Motor startet nicht oder läuft mit Ersatzwerten und weniger Leistung. Bei manchen Fehlern genügt neue Software.',
  },
  crank: {
    name: 'Kurbelwellen-Drehzahlsensor',
    what: 'Ein Hallsensor hinten am Block, unten auf der Auslassseite, hinter einem Hitzeschild. Er blickt auf einen Ring aus Magneten im Dichtflansch.',
    signal:
      'Jeder Magnet schaltet die Spannung. Eine Lücke im Ring zeigt dem Steuergerät, wo Kolben 1 steht. Mercedes nennt ihn B70.',
    fault: 'Der Motor geht aus oder startet nicht. Der Anlasser dreht, aber nichts geschieht.',
  },
  cam: {
    name: 'Nockenwellen-Sensoren',
    what: 'Zwei Hallsensoren in der Haube, je einer vorn über jeder Nockenwelle.',
    signal:
      'Jeder blickt auf einen Ring mit zwei langen und zwei kurzen Zähnen. Das Steuergerät vergleicht ihn mit der Kurbelwelle und sieht, wie weit der Versteller die Welle gedreht hat.',
    fault:
      'Langes Anlassen und ein Fehlercode zur Nockenwelle. Durch ihre Löcher sieht man die Marken der Steuerzeiten.',
  },
  coolant: {
    name: 'Kühlmittel-Temperatur-Sensor',
    what: 'Ein Fühler hinten am Zylinderkopf, auf der Ansaugseite.',
    signal:
      'Sein Widerstand sinkt mit der Wärme. Das Steuergerät nutzt ihn für das Gemisch nach dem Kaltstart und für die Heizung im Thermostat.',
    fault: 'Schweres Starten, ein Lüfter, der nie aufhört, oder vorsorglich verringerte Leistung.',
  },
  knock: {
    name: 'Klopfsensoren',
    what: 'Zwei Ringe aus Piezokeramik, unter dem Saugrohr an den Block geschraubt.',
    signal:
      'Klopfen lässt den Block mit mehreren tausend Schwingungen pro Sekunde klingen. Die Keramik macht daraus eine winzige Spannung, und das Steuergerät zündet den Zylinder später.',
    fault:
      'Weniger Leistung, weil die Zündung vorsorglich spät bleibt. Sie hören nur gut, wenn ihre Schraube genau nach Reparaturanleitung angezogen ist.',
  },
  rail: {
    name: 'Kraftstoff-Drucksensor',
    what: 'Eine Stahlmembran am vorderen Ende des Kraftstoffverteilers. Sie biegt sich unter dem Druck.',
    signal:
      'Ohne Druck gibt er eine kleine Spannung ab, am Ende seines Bereichs fast 5 V. Das Steuergerät vergleicht sie mit dem Sollwert und regelt die Pumpe.',
    fault:
      'Langes Anlassen und weniger Leistung. Beim Code P019185 verlangt eine Mitteilung zuerst neue Software im Steuergerät (LI07.70-P-078047).',
  },
  lowpressure: {
    name: 'Niederdruck-Sensor',
    what: 'Ein kleiner Sensor in der Kraftstoffleitung auf der Ansaugseite. Er misst Druck und Temperatur des Kraftstoffs aus dem Tank.',
    signal:
      'Das Steuergerät lässt die Pumpe im Tank nur so schnell laufen wie nötig. Bei heißem Kraftstoff hebt es den Druck an, damit keine Blasen entstehen.',
    fault: 'Ruckeln oder Ausgehen bei Hitze. Der Code P146364 gehört zu diesem Sensor (Mitteilung LI47.20-P-071172).',
  },
  boost: {
    name: 'Ladedrucksensor',
    what: 'Ein Sensor am kalten Rohr, vor der Drosselklappe. Er misst Druck und Temperatur der Ladeluft.',
    signal:
      'Er zeigt, was der Turbo wirklich liefert. Das Steuergerät bewegt das Wastegate, bis der Wert zum Ziel passt.',
    fault:
      'Schwacher Durchzug und ein Fehlercode zum Ladedruck. Oft ist ein Schlauch abgerutscht und der Sensor in Ordnung.',
  },
  manifold: {
    name: 'Saugrohr-Drucksensor',
    what: 'Ein Sensor an der Außenseite des Saugrohrs, hinter der Drosselklappe.',
    signal: 'Aus Druck, Temperatur und Drehzahl berechnet das Steuergerät, wie viel Luft jeder Zylinder bekommt.',
    fault: 'Unrunder Leerlauf oder Ruckeln, weil die Kraftstoffmenge nicht mehr passt.',
  },
  oillevel: {
    name: 'Ölstandsensor',
    what: 'Ein Fühler in der Seite der oberen Ölwanne, am tiefen Ende. Der Fahrer liest den Stand in der Anzeige ab.',
    signal: 'Er meldet Stand und Temperatur des Öls. Für einen wahren Wert muss das Auto einige Minuten eben stehen.',
    fault:
      'Ein falscher Stand in der Anzeige. In einem solchen Fall erneuert Mercedes die Software des Kombiinstruments (LI54.30-P-073761).',
  },
  oilpressure: {
    name: 'Öldrucksensor',
    what: 'Ein Sensor neben dem Gehäuse des Ölfilters, hinter dem Filtereinsatz.',
    signal:
      'Er meldet den wirklichen Druck als Spannung. Das Steuergerät sieht, ob die Pumpe zwischen ihren zwei Stufen gewechselt hat.',
    fault: 'Die Öllampe geht an. Erst den Druck mit einem Manometer messen, bevor der Sensor schuld ist.',
  },
  lambda: {
    name: 'Lambdasonde vor dem Katalysator',
    what: 'Eine beheizte Sonde im Gas direkt hinter der Turbine.',
    signal:
      'Sie misst genau, wie viel Sauerstoff übrig ist, von fett bis mager. Das Steuergerät korrigiert den Kraftstoff viele Male pro Sekunde.',
    fault: 'Höherer Verbrauch, unrunder Leerlauf und Benzingeruch. Alte Sonden reagieren träge.',
  },
  lambdacat: {
    name: 'Lambdasonde nach dem Katalysator',
    what: 'Eine zweite, einfachere Sonde hinter dem Katalysator. Sie prüft, was er mit dem Gas gemacht hat.',
    signal:
      'Hinter einem gesunden Katalysator bleibt ihre Spannung ruhig. Schwankt sie schnell, speichert er keinen Sauerstoff mehr.',
    fault: 'Eine Motorwarnleuchte. Das Auto fährt meist wie vorher.',
  },
  injectors: {
    name: 'Piezo-Einspritzdüsen',
    what: 'Vier Düsen mit einem Stapel aus Kristallen. Jeder Stecker zeigt zur Auslassseite.',
    signal:
      'Beim M274 öffnen 140 bis 210 V und etwa 8 A die Nadel im Bruchteil einer tausendstel Sekunde. Mehrere kurze Einspritzungen je Arbeitsspiel sind möglich.',
    fault:
      'Ein Zylinder schüttelt oder klopft. Die Spannung ist gefährlich: Vor dem Abziehen eines Steckers die Zündung ausschalten.',
  },
  pump: {
    name: 'Mengensteuer-Ventil',
    what: 'Ein Magnetventil an der Hochdruckpumpe, nach vorn gerichtet.',
    signal:
      'Es schließt zu einem bestimmten Zeitpunkt in jedem Hub. Je früher es schließt, desto mehr Kraftstoff geht in den Verteiler.',
    fault: 'Der Druck bleibt niedrig, und der Motor läuft mit wenig Leistung.',
  },
  coils: {
    name: 'Zündspulen',
    what: 'Vier Spulen mit eingebauter Leistungselektronik, jede auf ihre Zündkerze gesteckt.',
    signal:
      'Das Steuergerät schickt nur ein schwaches Signal. Die Spule schaltet den starken Strom dann selbst, bei magerem Gemisch mehrmals nacheinander.',
    fault: 'Aussetzer unter Last. Zwei Spulen tauschen zeigt, ob der Fehler mitwandert.',
  },
  throttle: {
    name: 'Drosselklappen-Motor',
    what: 'Ein Elektromotor mit Zahnrädern am Drosselklappengehäuse. Zum Pedal gibt es kein Seil.',
    signal:
      'Zwei Leitungen treiben ihn in beide Richtungen. Zwei Sensoren melden den Winkel gegenläufig, damit das Steuergerät jeden Fehler bemerkt.',
    fault: 'Eine Warnleuchte und ein sanfter Notlauf mit erhöhtem Leerlauf. Oft ist nur die Klappe schmutzig.',
  },
  camvalves: {
    name: 'Nockenwellen-Magnete',
    what: 'Zwei Magnete im vorderen Deckel, je einer vor jeder Nockenwelle.',
    signal:
      'Das Steuergerät pulst den Strom, 150-mal pro Sekunde beim M274. Der Stift drückt dann auf das Ölventil im Versteller.',
    fault: 'Unruhiger Leerlauf, weniger Drehmoment und ein Code zur Nockenwelle. Öl im Stecker ist ein Warnzeichen.',
  },
  lift: {
    name: 'Steller des Ventilhubs',
    what: 'Zwei Magnete in einem runden Gehäuse oben auf der Haube. Sie verschieben die Hülsen der Einlassnockenwelle.',
    signal:
      'Ein kurzer Puls lässt einen Stift in eine Nut fallen. Ein Stift schaltet auf den niedrigen Nocken, der andere zurück auf den hohen.',
    fault:
      'Ein Fehlercode zum Ventilhub. Der Motor bleibt auf einem Satz Nocken, mit weniger Leistung oder mehr Verbrauch.',
  },
  wastegate: {
    name: 'Wastegate-Motor',
    what: 'Ein Elektromotor mit Zahnrädern, der über eine Stange die Klappe an der Turbine bewegt.',
    signal:
      'Zwei Leitungen treiben ihn an, und ein Sensor meldet die Stellung der Stange. Er hält die Klappe überall, auch ohne Ladedruck.',
    fault: 'Zu viel oder zu wenig Ladedruck und verringerte Leistung. Ein neuer Motor muss seine Endanschläge lernen.',
  },
  recirculation: {
    name: 'Schubumluft-Ventil',
    what: 'Ein Magnetventil am Gehäuse des Verdichters.',
    signal:
      'Geht der Fahrer vom Gas, öffnet das Steuergerät es kurz. Die Luft strömt zurück zum Eingang, und der Turbo dreht weiter.',
    fault: 'Flattern beim Gaswegnehmen oder schwacher Ladedruck, weil das Ventil nicht schließt.',
  },
  purge: {
    name: 'Ventil der Tankentlüftung',
    what: 'Ein Magnetventil in der Leitung vom Aktivkohlefilter zum Saugrohr.',
    signal: 'Das Steuergerät pulst es. Je öfter es öffnet, desto mehr Benzindampf strömt in den Motor.',
    fault: 'Schweres Starten nach dem Tanken oder ein Code für ein Leck im Tanksystem.',
  },
  ventvalve: {
    name: 'Ventil der Kurbelgehäuse-Entlüftung',
    what: 'Ein Ventil auf der Vorderseite des Ölabscheiders. Es steuert das Gas bei Teillast.',
    signal:
      'Es öffnet, wenn im Saugrohr Unterdruck herrscht, und schließt bei Ladedruck, damit dieser nicht ins Kurbelgehäuse gelangt.',
    fault: 'Unrunder Leerlauf, Pfeifen oder Ölverbrauch. Der Code P052E steht für die Entlüftung des Kurbelgehäuses.',
  },
  ventheater: {
    name: 'Heizung der Entlüftung',
    what: 'Ein kleines Heizelement im Schlauch von der Haube zum Ansaugrohr.',
    signal: 'Es wärmt den Schlauch bei Frost. Sonst könnte Wasser aus dem Gas gefrieren und die Leitung verschließen.',
    fault: 'Im Sommer nichts. Bei starkem Frost kann Öl aus den Dichtungen gedrückt werden.',
  },
  coolantpump: {
    name: 'Elektrische Kühlmittelpumpe',
    what: 'Ein 12-Volt-Motor mit eigener Elektronik, unten vorn auf der Auslassseite.',
    signal:
      'Das Steuergerät sendet die gewünschte Drehzahl über eine Datenleitung, und auf demselben Weg meldet die Pumpe Fehler. Ein Teilehersteller nennt dafür LIN und Pulssteuerung.',
    fault:
      'Eine Kühlmittelwarnung und weniger Leistung. Versorgung und Stecker prüfen, bevor die Pumpe getauscht wird.',
  },
  thermostat: {
    name: 'Thermostat-Antrieb',
    what: 'Ein elektrischer Antrieb oben auf dem Thermostatgehäuse vorn.',
    signal:
      'Damit hält das Steuergerät den Motor bei wenig Last wärmer und bei Volllast kühler. Beim M274 übernimmt das ein Heizelement.',
    fault: 'Der Motor läuft unter Last heißer als er soll, oder ein Fehlercode zum Thermostat.',
  },
  oilvalve: {
    name: 'Öldruckventil',
    what: 'Ein Magnetventil unten am Block, nahe der Ölpumpe.',
    signal:
      'Das Steuergerät schaltet damit zwischen den zwei Stufen der Pumpe um, 1,7 und 3,9 bar beim M274. Ohne Strom ist der Druck hoch.',
    fault: 'Der Druck bleibt auf einer Stufe, und ein Fehlercode wird gespeichert.',
  },
  compressor: {
    name: 'Regelventil des Klima-Kompressors',
    what: 'Ein Ventil hinten am Klimakompressor.',
    signal: 'Stromimpulse stellen die Neigung der Scheibe im Inneren ein und damit, wie viel Kältemittel fließt.',
    fault: 'Warme Luft aus den Düsen, obwohl genug Kältemittel vorhanden ist.',
  },
  starter: {
    name: 'Anschlüsse des Anlassers',
    what: 'Ein dickes Kabel direkt von der Batterie und eine dünne Leitung, die dem Magnetschalter das Einrücken befiehlt.',
    signal:
      'Die dünne Leitung führt wenige Ampere. Das 35 mm² starke Kabel liefert dann mehrere hundert Ampere, deshalb kostet jeder schlechte Kontakt Drehzahl.',
    fault:
      'Nur ein Klicken oder langsames Durchdrehen. Oft ist es eine lose Mutter oder ein korrodiertes Kabel und nicht der Motor.',
  },
  alternator: {
    name: 'Anschlüsse der Lichtmaschine',
    what: 'Ein dickes Kabel zum Pluspol der Batterie und eine Datenleitung für den Regler.',
    signal:
      'Das Steuergerät gibt die Spannung vor, zwischen etwa 12 und 15 V. Beim Verzögern lädt es mehr, beim Beschleunigen weniger.',
    fault: 'Die Batterieleuchte geht an, und die Batterie ist nach etwa einer Stunde leer.',
  },
  vehicle: {
    name: 'Fahrzeugstecker',
    what: 'Der Stecker zwischen Motorkabelbaum und dem übrigen Auto.',
    signal:
      'Er bringt abgesicherten Batteriestrom und ein Paar Datenleitungen. Pedal, Getriebe und Bremse sprechen darüber mit dem Motor.',
    fault: 'Ohne Versorgung ist der Motor tot. Bei einem Datenfehler läuft er oft, aber Warnleuchten gehen an.',
  },
};
