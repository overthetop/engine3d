import type { TankText } from '../../catalog';

export const wiring: TankText['wiring'] = {
  unit: {
    name: 'Motor-Trennstecker',
    what: 'Der Stecker auf dem Deck, der die Signalleitungen des Motors mit dem Panzer verbindet. Ein Motorsteuergerät gibt es nicht.',
    signal:
      'Er reicht Signale nur weiter. Das Handbuch bezeichnet seine Pins mit Buchstaben, sie stehen hier bei jedem Gerät. Die Pinnummern dieser Zeichnung dienen nur zum Zählen.',
    fault: 'Mehrere Anzeigen fallen zugleich aus. Suche nach verbogenen oder grünen Pins.',
  },
  oilpressure: {
    name: 'Öldruckgeber',
    what: 'Ein Geber auf einem Winkelstück am Ölkanal des Kurbelgehäuses, rechts.',
    signal:
      'Stromkreis 36, Pin F. Die Anzeige soll mindestens 15 psi bei 700/min zeigen und 40 bis 70 psi bei 2.400/min.',
    fault:
      'Die Anzeige zeigt nichts oder Vollausschlag. Prüfe mit einem mechanischen Manometer, bevor du den Motor öffnest.',
  },
  oillow: {
    name: 'Öldruckschalter',
    what: 'Ein Schalter auf einem Reduzierstück, seitlich im Dämpfergehäuse.',
    signal:
      'Stromkreis 509L, Pin N. Er schließt bei 11 ± 2 psi und schaltet die Warnlampe ein, zusammen mit dem Schalter für heißes Öl.',
    fault: 'Lampe an bei gutem Druck: defekter Schalter oder eine durchgescheuerte Leitung, die Metall berührt.',
  },
  oiltemp: {
    name: 'Öltemperatur-Geber',
    what: 'Ein Fühler in einer Buchse, seitlich im Dämpfergehäuse.',
    signal: 'Stromkreis 33, Pin H. Normal sind 180 °F (82 °C), höchstens erlaubt sind 250 °F (121 °C).',
    fault: 'Kalte Anzeige bei warmem Motor. Auch vertauschte Leitungen zeigen falsch an, also beschrifte sie.',
  },
  oilhot: {
    name: 'Öltemperatur-Schalter',
    what: 'Ein Schalter, seitlich ins Dämpfergehäuse geschraubt, neben dem Geber.',
    signal:
      'Stromkreis 509L, Pin N. Er schließt bei 245 ± 5 °F (118 °C) und schaltet dieselbe Lampe ein wie der zu niedrige Öldruck.',
    fault: 'Lampe an: Lies beide Anzeigen ab, um zu sehen, was von beiden es ist.',
  },
  dust: {
    name: 'Staubwarn-Schalter',
    what: 'Ein Druckschalter auf einem Halter an jedem Turbolader.',
    signal:
      'Luft aus dem Einlass strömt durch einen Filterstreifen. Setzt Staub ihn zu, ändert sich der Druck, ein kleiner Stift springt heraus, und eine Lampe geht an.',
    fault: 'Lampe an: Reinige den Streifen und suche ein Leck vor dem Turbolader.',
  },
  water: {
    name: 'Wasserablass-Steuerung',
    what: 'Ein kleiner Kasten am Wasserabscheider. Seine zwei Fühler spüren das Wasser, und er öffnet das Ablassventil.',
    signal:
      'Stromkreis 531 und Masse. Bei der Prüfung nach WP 0042 schaltet er 24 V auf das Ventil und hält es 18 ± 3 Sekunden offen.',
    fault: 'Wasser gelangt zur Einspritzpumpe, oder Kraftstoff läuft ständig ab. Ziehe die Fühler nie vom Kasten.',
  },
  fuelstop: {
    name: 'Kraftstoff-Abschaltung',
    what: 'Ein Magnet in der Einspritzpumpe, der den Kraftstoff sperrt und so den Motor abstellt.',
    signal: 'Stromkreis 54A, Pin B, mit 24 V. Beim Betätigen des Schalters hört man ein Klicken.',
    fault:
      'Kein Klicken: Der Motor geht über den Schalter nicht aus. Nimm die Abschaltung von Hand. Laut WP 0013 wird die Pumpe ersetzt.',
  },
  heatercoil: {
    name: 'Zündspulen der Heizer',
    what: 'Je eine Spule für die Zündkerze jedes Ansaugluft-Heizers.',
    signal:
      'Stromkreis 486 an Pin A des Steckers, und Masse. 24 V gehen hinein. Die Ausgangsspannung kann verletzen oder töten.',
    fault: 'Kein bläulich weißer Funke über 1/4 Zoll: Ersetze die Spule und ihr Kabel.',
  },
  heatervalve: {
    name: 'Heizer-Kraftstoffventil',
    what: 'Ein Magnetventil vorn, das Kraftstoff zu beiden Ansaugluft-Heizern lässt.',
    signal:
      'Stromkreis 486, wie die Spulen. Es klickt beim Betätigen des Heizschalters. Ein zweites Ventil hinten hängt am Kabelbaum des Getriebes.',
    fault: 'Keine Flamme in den Heizern, oder Kraftstoff im Einlass, wenn das Ventil undicht ist.',
  },
  hours: {
    name: 'Stundenzähler',
    what: 'Ein Zähler auf dem Deck, der die Laufzeit des Motors addiert.',
    signal: 'Stromkreis 530 und Masse. Er läuft, sobald der Generator Strom liefert.',
    fault: 'Er steht: Prüfe zuerst den Generator, dann die Leitung und zuletzt den Zähler.',
  },
  lowvoltage: {
    name: 'Unterspannungs-Modul',
    what: 'Ein Kasten auf dem Deck, der Anlasser und Batterien schützt.',
    signal:
      'Stromkreis 14 fordert den Start an. Unter 12,3 V verweigert er ihn. Seine Pins B und D, Stromkreis 14A, gehen direkt zum Anlasser und fehlen in dieser Zeichnung.',
    fault: 'Bei schwachen Batterien ist es normal, dass der Anlasser nicht dreht. Bei guten prüfe Stecker und Masse.',
  },
  starter: {
    name: 'Anlasser',
    what: 'Der Motor hinten links, mit seinem Magnetschalter obendrauf.',
    signal:
      'Zwei Kabel von Stromkreis 81 bringen den Strom der Batterien, zwei weitere führen ihn zurück. Die dünne Leitung, Stromkreis 14A, schaltet den Magnetschalter und kommt vom Unterspannungs-Modul.',
    fault: 'Er klickt, dreht aber nicht: schlechter Kontakt oder schwache Batterien.',
  },
  power: {
    name: 'Anlasser-Trennstecker',
    what: 'Die Stecker auf dem Deck, an denen die dicken Kabel des Anlassers enden.',
    signal:
      'Die Pins B und E des einen Steckers bringen Stromkreis 81, die des anderen sind Masse. Je zwei Kabel teilen sich den Strom.',
    fault: 'Langsames Durchdrehen und ein heißer Stecker: lose oder verbrannte Kontakte.',
  },
  generator: {
    name: 'Generator',
    what: 'Der bürstenlose Generator hinten rechts, für 28 V und 650 A. Der Regler sitzt im Panzer.',
    signal:
      'Stromkreis 1 speist sein Feld. Die Stromkreise 533 und 534 melden dem Regler Spannung und Strom. Ein dickes Kabel führt den erzeugten Strom ab.',
    fault: 'Die Nadel bleibt im gelben Feld. Prüfe Kabel und Regler, bevor du den Generator tauschst.',
  },
  transmission: {
    name: 'Getriebe-Stecker',
    what: 'Der Stecker, an dem der Kabelbaum des Getriebes auf den des Motors trifft.',
    signal:
      'Er reicht die Stromkreise 321 und 324 für Öldruck und Öltemperatur weiter, 509L für die Lampe, 486 für das hintere Heizerventil und 14 für den Leerlaufschalter.',
    fault: 'Der Anlasser dreht im Leerlauf nicht: Sieh auch nach diesem Stecker.',
  },
};
