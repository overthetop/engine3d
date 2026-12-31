import type { M47Text } from '../../catalog';

export const wiring: M47Text['wiring'] = {
  unit: {
    name: 'Motorsteuergerät',
    what: 'Das Steuergerät für Einspritzung, Ladedruck und Vorglühen. Alle Signalleitungen des Motors enden an seinen Steckern.',
    signal:
      'Es liest das Pedal und die Sensoren und berechnet den Kraftstoff für jeden Zylinder. Dann öffnet es die Injektoren und stellt die Unterdruckventile.',
    fault: 'Der Motor startet nicht oder läuft mit Ersatzwerten und weniger Leistung.',
  },
  crank: {
    name: 'Kurbelwellen-Sensor',
    what: 'Ein Hallsensor im Deckel des hinteren Dichtrings. Er schaut auf ein Rad mit Marken und einer Lücke auf der Kurbelwelle.',
    signal:
      'Jeder Zahn schaltet die Spannung zwischen etwa 0 und 5 V um. Die Lücke verrät dem Steuergerät, wo Kolben 1 steht.',
    fault: 'Der Motor geht aus oder startet nicht, obwohl der Anlasser dreht.',
  },
  cam: {
    name: 'Nockenwellen-Sensor',
    what: 'Ein Hallsensor in der Haube, über einer Scheibe auf der Einlassnockenwelle.',
    signal:
      'Ein Impuls je Umdrehung der Nockenwelle. Er zeigt, ob gleich Zylinder 1 oder Zylinder 4 zündet, denn beide Kolben stehen oben.',
    fault: 'Langes Anlassen und ein Fehlercode. Läuft der Motor einmal, dann läuft er oft weiter.',
  },
  airmass: {
    name: 'Luftmassenmesser',
    what: 'Ein beheizter Film im Rohr zwischen Luftfilter und Turbolader.',
    signal:
      'Je mehr Luft vorbeiströmt, desto mehr Strom braucht der Film, um heiß zu bleiben. Das Steuergerät begrenzt danach den Kraftstoff, damit es nicht raucht, und regelt die Abgasrückführung.',
    fault:
      'Schwacher Durchzug und höherer Verbrauch. Fährt das Auto mit abgezogenem Stecker besser, ist er verdächtig.',
  },
  boost: {
    name: 'Ladedruck-Sensor',
    what: 'Ein Drucksensor oben auf dem Saugrohr.',
    signal:
      'Er liefert etwa 0,5 bis 4,5 V, mehr bei höherem Druck. Das Steuergerät bewegt die Schaufeln des Turboladers, bis der Druck passt.',
    fault:
      'Weniger Leistung und ein Fehlercode für den Ladedruck. Erst nach einem gerissenen Schlauch suchen, dann den Sensor tauschen.',
  },
  chargetemp: {
    name: 'Ladeluft-Temperatur-Sensor',
    what: 'Ein Fühler im Rohr, das die gekühlte Luft zum Saugrohr bringt.',
    signal:
      'Sein Widerstand sinkt, wenn die Luft wärmer wird: etwa 2.500 Ω bei 20 °C. Warme Luft ist dünner, daher gibt das Steuergerät weniger Kraftstoff frei.',
    fault: 'Etwas mehr Rauch oder etwas weniger Leistung. Viele Fahrer merken nichts.',
  },
  rail: {
    name: 'Raildruck-Sensor',
    what: 'Eine Stahlmembran am vorderen Ende des Rails. Unter dem Druck biegt sie sich ein winziges Stück.',
    signal:
      'Er liefert etwa 0,5 V ohne Druck und etwa 4,5 V nahe dem oberen Ende seines Bereichs. Das Steuergerät vergleicht das viele Male pro Sekunde mit dem Sollwert.',
    fault: 'Der Motor startet schlecht, geht aus oder läuft mit begrenzter Leistung.',
  },
  fueltemp: {
    name: 'Kraftstoff-Temperatur-Sensor',
    what: 'Ein Fühler in der Kraftstoffleitung kurz vor der Hochdruckpumpe.',
    signal:
      'Sein Widerstand sinkt, wenn der Kraftstoff wärmer wird: etwa 2.500 Ω bei 20 °C. Warmer Diesel ist dünner, daher korrigiert das Steuergerät die Menge und schützt die Pumpe vor zu heißem Kraftstoff.',
    fault: 'Etwas weniger Leistung oder ein Fehlercode. Oft liegt es nur am Stecker.',
  },
  coolant: {
    name: 'Kühlmittel-Temperatur-Sensor',
    what: 'Ein Fühler hinten am Zylinderkopf, auf der Einlassseite.',
    signal:
      'Sein Widerstand sinkt mit der Wärme: etwa 2.500 Ω bei 20 °C und 200 Ω bei 100 °C. Danach richtet sich, wie lange die Kerzen glühen.',
    fault: 'Schlechter Kaltstart, falsche Anzeige oder ein Lüfter, der nie aufhört.',
  },
  oilpressure: {
    name: 'Öldruckschalter',
    what: 'Ein einfacher Kontakt im Gehäuse des Ölfilters.',
    signal:
      'Er verbindet seine Leitung mit dem Motor, solange kein Druck da ist. Sobald das Öl drückt, öffnet der Kontakt, und die rote Lampe geht aus.',
    fault: 'Die Lampe leuchtet. Anhalten und den Ölstand prüfen, bevor der Schalter beschuldigt wird.',
  },
  oillevel: {
    name: 'Ölstand-Sensor',
    what: 'Ein Fühler im Boden des hinteren, tiefen Endes der Ölwanne. Er hat keine beweglichen Teile.',
    signal:
      'Er wird kurz beheizt und kühlt dann ab. Öl kühlt ihn schneller als Luft, daher zeigt die Zeit den Stand an.',
    fault: 'Eine gelbe Ölwarnung, obwohl der Stand stimmt. Im Zweifel gilt der Ölmessstab.',
  },
  injectors: {
    name: 'Injektoren',
    what: 'Vier Magnetventile oben auf den Injektoren, in der Mitte der Haube.',
    signal:
      'Ein Stoß von etwa 80 V und 20 A öffnet das Ventil im Bruchteil einer Tausendstelsekunde. Danach hält es ein kleinerer Strom.',
    fault:
      'Ein Zylinder schüttelt oder klopft. Die Stecker nie bei laufendem Motor berühren: Die Spannung ist gefährlich.',
  },
  glow: {
    name: 'Glühkerzen',
    what: 'Vier Heizstäbe unter den Einlasskanälen, jeder mit einer einzigen Leitung. Der Strom fließt durch das Metall des Motors zurück.',
    signal:
      'Das Steuergerät sendet Impulse von 12 V, die wie gleichmäßige 6 V wirken. Kalt zieht jede anfangs deutlich über 10 A.',
    fault: 'Rauch und Schütteln nach dem Kaltstart. Eine gute Kerze hat weniger als etwa 1 Ω.',
  },
  glowunit: {
    name: 'Glühsteuergerät',
    what: 'Der Kasten unter dem Saugrohr, der die vier Glühkerzen schaltet.',
    signal:
      'Ein dickes Kabel bringt Batteriestrom. Der Motorrechner sendet die Anforderung über eine Leitung, und der Kasten meldet darauf, welche Kerze defekt ist.',
    fault: 'Alle vier Kerzen bleiben kalt, bei Frost springt der Motor schlecht an. Zuerst das Batteriekabel prüfen.',
  },
  metering: {
    name: 'Kraftstoff-Dosierventil',
    what: 'Ein Magnetventil hinten an der Hochdruckpumpe.',
    signal:
      'Das Steuergerät gibt den Strom in Impulsen. Je länger jeder Impuls dauert, desto weiter bewegt sich das Ventil. Das bestimmt, wie viel Kraftstoff die Pumpenkolben erreicht.',
    fault: 'Der Raildruck schwankt oder bleibt niedrig, und der Motor kann ausgehen.',
  },
  railvalve: {
    name: 'Raildruck-Regelventil',
    what: 'Ein Magnetventil am hinteren Ende des Rails.',
    signal:
      'Es lässt Kraftstoff zum Tank zurück, wenn der Druck zu hoch ist, etwa wenn der Fahrer vom Gas geht. Mehr Strom hält es fester geschlossen.',
    fault: 'Ist es undicht, wird der Druck zum Starten nicht erreicht.',
  },
  vanes: {
    name: 'Ladedruck-Steller',
    what: 'Ein Unterdruckventil auf der Auslassseite des Blocks, nahe am Turbolader.',
    signal:
      'Das Steuergerät pulst den Strom etwa 300-mal pro Sekunde. So gibt das Ventil mehr oder weniger Unterdruck weiter, und die Dose bewegt die Schaufeln des Turboladers.',
    fault: 'Zu viel oder zu wenig Ladedruck. Rissige Unterdruckschläuche machen denselben Ärger.',
  },
  egrvalve: {
    name: 'Steller der Abgasrückführung',
    what: 'Ein Unterdruckventil auf der linken Seite des Motors, neben dem Ölfiltergehäuse.',
    signal:
      'Es gibt Unterdruck an die Dose des Rückführventils. Am Luftmassenmesser sieht das Steuergerät, wie viel Abgas den Platz der Frischluft einnimmt.',
    fault: 'Rauch, träge Reaktion oder ein Fehlercode für die Luftmasse.',
  },
  swirl: {
    name: 'Drallklappen-Ventil',
    what: 'Ein Unterdruckventil außen am Saugrohr.',
    signal:
      'Es kennt nur ein oder aus. Mit Unterdruck schließt die Dose die Klappen bei niedriger Drehzahl. Ohne ihn hält eine Feder sie offen.',
    fault: 'Weniger Drehmoment unten oder mehr Ruß. Eine undichte Dose bewirkt dasselbe.',
  },
  starter: {
    name: 'Anlasser-Anschlüsse',
    what: 'Ein dickes Kabel direkt von der Batterie und eine dünne Leitung, die den Magnetschalter anziehen lässt.',
    signal:
      'Die dünne Leitung führt wenige Ampere. Das 35 mm² starke Kabel liefert dann mehrere hundert Ampere, daher bremst jeder schlechte Kontakt das Anlassen.',
    fault:
      'Nur ein Klicken oder langsames Drehen. Oft ist es eine lose Mutter oder ein korrodiertes Kabel, nicht der Motor.',
  },
  alternator: {
    name: 'Generator-Anschlüsse',
    what: 'Ein dickes Kabel zum Pluspol der Batterie und eine Datenleitung für den Regler.',
    signal:
      'Bei laufendem Motor sollte die Batterie etwa 14 V bekommen. Das Steuergerät kann mehr oder weniger anfordern.',
    fault: 'Die Batterielampe leuchtet, und die Batterie ist nach etwa einer Stunde leer.',
  },
  vehicle: {
    name: 'Fahrzeugstecker',
    what: 'Der Stecker zwischen dem Motorkabelbaum und dem übrigen Auto.',
    signal:
      'Er bringt abgesicherten Batteriestrom. Ein Paar Datenleitungen verbindet den Motor mit Getriebe, Bremsen und Kombiinstrument, mit 500.000 Bit pro Sekunde.',
    fault: 'Ohne Versorgung ist der Motor tot. Bei einem Datenfehler gehen mehrere Warnlampen zugleich an.',
  },
};
