import type { TsiText } from '../../catalog';

export const wiring: TsiText['wiring'] = {
  unit: {
    name: 'Motorsteuergerät',
    what: 'Ein Steuergerät Bosch MG1. Alle Signalkabel des Motors enden an seinen Steckern. Sein Platz auf der Leistungselektronik ist ein Beispiel.',
    signal:
      'Es liest die Geber und stellt Ladedruck, Einspritzung, Zündung, Nockenwellen, Öldruck und Kühlmittel ein. Mit dem Hybridantrieb klärt es, wer das Drehmoment liefert.',
    fault: 'Der Motor startet nicht oder läuft mit Ersatzwerten und weniger Leistung.',
  },
  crank: {
    name: 'Drehzahlgeber G28',
    what: 'Ein Geber im hinteren Dichtflansch. Er blickt auf einen Ring mit Magneten an der Kurbelwelle.',
    signal:
      'Er gibt je Pol des Rings einen Impuls. Das Steuergerät erhält daraus Drehzahl, Stellung und Drehrichtung, was beim schnellen Neustart hilft.',
    fault: 'Der Motor geht aus oder startet nicht, obwohl ihn der Generator wie gewohnt dreht.',
  },
  cam: {
    name: 'Nockenwellengeber G1002 und G1003',
    what: 'Zwei Geber auf dem Nockenwellengehäuse, einer über jeder Nockenwelle. Abreißschrauben halten sie.',
    signal:
      'Jeder blickt auf einen Ring mit verschieden langen Zähnen. Das Steuergerät vergleicht ihn mit der Kurbelwelle und sieht, wie weit der Versteller gedreht hat.',
    fault: 'Langes Anlassen, schwacher Zug und ein Fehlercode zur Nockenwellenstellung.',
  },
  coolant: {
    name: 'Kühlmittelgeber G62 und G82',
    what: 'Zwei Fühler: einer im Kühlmittelmodul und einer im Motor selbst.',
    signal:
      'Ihr Widerstand sinkt mit der Wärme. Aus dem Unterschied stellt das Steuergerät die Drehschieber, damit der Motor schnell warm wird und nie zu heiß.',
    fault: 'Ein Lüfter, der nie stoppt, schlechtes Starten oder vorsorglich weniger Leistung.',
  },
  knock: {
    name: 'Klopfsensor G61',
    what: 'Ein Ring aus Piezokeramik, unter dem Ladeluftkühler an den Block geschraubt. Er hört alle vier Zylinder ab.',
    signal:
      'Klopfen bringt den Block zum Klingen. Die Keramik macht daraus eine kleine Spannung, und das Steuergerät zündet diesen Zylinder später. Bei 12,5:1 ist das wichtig.',
    fault:
      'Weniger Leistung, weil die Zündung vorsorglich spät bleibt. Das Drehmoment seiner Schraube beeinflusst das Signal.',
  },
  rail: {
    name: 'Kraftstoffdruck-Geber G247',
    what: 'Eine Stahlmembran am Kraftstoffverteiler, die sich unter dem Druck biegt.',
    signal:
      'Er misst den Kraftstoffdruck, bis zu 350 bar. Das Steuergerät vergleicht ihn mit dem Sollwert und stellt die Hochdruckpumpe nach.',
    fault: 'Weniger Leistung und langes Anlassen, weil die Einspritzung keinen verlässlichen Druck mehr hat.',
  },
  boost: {
    name: 'Ladedruck-Geber GX26',
    what: 'Ein Geber am vorderen Kasten des Ladeluftkühlers, kurz vor der Drosselklappe.',
    signal:
      'Er misst Druck und Temperatur der Luft hinter dem Kühler. Das Steuergerät bewegt die Schaufeln des Turbos, bis der Druck passt, höchstens 2,8 bar absolut.',
    fault: 'Schwacher Zug und ein Fehlercode zum Ladedruck. Oft ist nur ein Rohr abgerutscht und der Geber gesund.',
  },
  manifold: {
    name: 'Saugrohr-Geber GX9',
    what: 'Ein Geber am Saugrohr, der Druck und Temperatur der Luft zugleich misst.',
    signal:
      'Daraus und aus der Drehzahl berechnet das Steuergerät die Luft für jeden Zylinder. Ein eigener Luftmassenmesser ist nicht nötig.',
    fault: 'Unrunder Leerlauf, Ruß oder Verzögerung, weil die Kraftstoffmenge nicht mehr passt.',
  },
  oilpressure: {
    name: 'Öldruck-Geber G10',
    what: 'Ein Geber am Ölkanal. Sein Platz am Block ist geschätzt.',
    signal:
      'Er meldet den Druck ständig über das digitale Protokoll SENT. Das Steuergerät regelt damit die Pumpe zwischen 1,4 und 3,3 bar.',
    fault: 'Rote Öllampe oder ständig voller Druck. Mit einem Manometer messen, bevor der Geber ersetzt wird.',
  },
  lambda: {
    name: 'Lambdasonde vor dem Katalysator',
    what: 'Eine Breitbandsonde im Abgasrohr hinter dem Turbo.',
    signal:
      'Sie misst den restlichen Sauerstoff im Abgas, und das Steuergerät korrigiert die Kraftstoffmenge viele Male je Sekunde. Eine Heizung hält sie heiß.',
    fault: 'Mehr Verbrauch, unrunder Leerlauf und eine Warnlampe für das Abgas.',
  },
  lambdacat: {
    name: 'Lambdasonde nach dem Katalysator',
    what: 'Eine Sprungsonde am unteren Ende des Katalysators.',
    signal:
      'Sie springt zwischen etwa 0,1 und 0,8 V. Eine ruhige Spannung zeigt, dass der Katalysator Sauerstoff gut speichert. So lässt er sich prüfen.',
    fault: 'Warnlampe mit einem Code zum Katalysator. Zuerst die Sonde prüfen, sie ist viel billiger.',
  },
  injectors: {
    name: 'Einspritzventile N30 bis N33',
    what: 'Die Stecker der vier Einspritzventile unter dem Kraftstoffverteiler.',
    signal:
      'Kurze Stromstöße öffnen jedes Ventil bis zu fünfmal je Zyklus. Die Länge des Stoßes bestimmt die Kraftstoffmenge.',
    fault: 'Ein Zylinder setzt aus, der Motor schüttelt, und der Code nennt den Zylinder.',
  },
  pump: {
    name: 'Ventil der Hochdruckpumpe',
    what: 'Ein Magnetventil an der Seite der Hochdruckpumpe.',
    signal:
      'Es schließt den Pumpenraum im richtigen Moment jedes Hubs. Je früher es schließt, desto mehr Kraftstoff geht in den Verteiler.',
    fault: 'Der Kraftstoffdruck bleibt zu niedrig, der Motor startet langsam und hat wenig Leistung.',
  },
  coils: {
    name: 'Zündspulen',
    what: 'Die Stecker der vier Spulen oben auf dem Motor.',
    signal:
      'Das Steuergerät schickt ein schwaches Signal, und die Elektronik in der Spule schaltet den starken Strom. Endet er, springt der Funke.',
    fault: 'Ein Zylinder setzt aus. Zwei Spulen tauschen: Wandert der Fehler mit, ist die Spule defekt.',
  },
  throttle: {
    name: 'Drosselklappe GX3',
    what: 'Motor und Geber in einem Gehäuse, zwischen Kühler und Saugrohr.',
    signal:
      'Der Motor dreht die Klappe gegen eine Feder, und der Geber meldet ihren Winkel. Ohne Strom lässt die Feder einen kleinen Spalt offen.',
    fault: 'Warnlampe und sehr wenig Leistung, weil die Klappe in ihrer Notstellung bleibt.',
  },
  camvalves: {
    name: 'Nockenwellen-Stellventile',
    what: 'Die Stecker beider Magnetventile auf dem Nockenwellengehäuse.',
    signal:
      'Das Steuergerät schaltet sie viele Male je Sekunde ein und aus. Der Anteil der Einschaltzeit bestimmt, wohin und wie weit der Versteller dreht.',
    fault: 'Unrunder Leerlauf oder schwacher Zug, mit einem Code zu einer Nockenwelle.',
  },
  oilvalve: {
    name: 'Ventil für Öldruck N428',
    what: 'Der Stecker des Ventils an der oberen Ölwanne, auf der Auslassseite.',
    signal:
      'Pulse wechselnder Länge öffnen den Weg für Steueröl zur Pumpe. Ohne Strom arbeitet die Pumpe mit ihrem höchsten Druck.',
    fault: 'Der Öldruck ist immer hoch. Das schadet zunächst nicht, kostet aber Kraftstoff und setzt einen Code.',
  },
  vanes: {
    name: 'Schaufelversteller GX34',
    what: 'Der Stecker des Verstellers mit dem Motor V465 und dem Geber G581.',
    signal:
      'Der Motor bewegt die Schaufeln, und der Geber meldet, wo sie wirklich stehen. Das Steuergerät korrigiert, bis Soll und Stellung übereinstimmen.',
    fault: 'Später oder ungleicher Ladedruck, weniger Leistung und ein Code zur Stellung der Schaufeln.',
  },
  coolantvalves: {
    name: 'Drehschieber-Versteller GX33',
    what: 'Der Stecker des Verstellers mit dem Motor N493 und dem Geber G1004.',
    signal: 'Der Motor dreht beide Drehschieber in eine von fünf Stellungen, und der Geber meldet den Winkel.',
    fault: 'Der Motor wird langsam warm oder zu heiß, und der Lüfter läuft auf voller Stufe.',
  },
  purge: {
    name: 'Tankdampf-Ventil N80',
    what: 'Ein Magnetventil in der Leitung vom Aktivkohlebehälter.',
    signal: 'Es öffnet bei warmem Motor in kurzen Pulsen, damit der Dampf mit dem Gemisch verbrennt.',
    fault: 'Unrunder Leerlauf nach dem Tanken oder ein Code zur Tankanlage.',
  },
  separator: {
    name: 'Ölabscheider-Motor V704',
    what: 'Der Stecker mit drei Pins am Deckel des Ölabscheiders. Das Steuergerät J1240 steckt im Deckel.',
    signal:
      'Das Motorsteuergerät sendet die Solldrehzahl über den LIN-Bus: 2.000/min im Leerlauf, bis zu 12.000/min bei Volllast. Fehler meldet der Motor auf demselben Weg.',
    fault: 'Warnlampe und später Öl im Druckrohr. Die grobe Stufe arbeitet weiter.',
  },
  hybrid: {
    name: 'Stecker des Hybridantriebs',
    what: 'Der Niedervolt-Stecker der Leistungselektronik. Die orangen Hochvolt-Kabel gehören nicht zu diesem Kabelbaum.',
    signal:
      'Über den CAN-Bus stimmen sich Motorsteuergerät und Hybridantrieb viele Male je Sekunde ab: über Drehmoment, Start und Laden.',
    fault: 'Das Auto wird nicht fahrbereit oder fährt mit weniger Leistung.',
  },
  vehicle: {
    name: 'Stecker zum Auto',
    what: 'Der Stecker, der den Kabelbaum des Motors mit dem Bordnetz verbindet.',
    signal: 'Er bringt 12 V über eine Sicherung mit 30 A, Masse und den CAN-Bus zu den anderen Steuergeräten.',
    fault: 'Alles ist tot, oder viele Fehlercodes erscheinen auf einmal. Zuerst Sicherung und Masse prüfen.',
  },
};
