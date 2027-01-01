import type { ElectricText } from '../../catalog';

export const inverter = {
  phaseseal: {
    name: 'Dichtung der Phasenöffnung',
    material: 'Silikonkautschuk',
    what: 'Ein flacher Gummirahmen um die Öffnung zwischen Wechselrichter und Lagerschild.',
    purpose:
      'Die drei Phasenschienen laufen hindurch. Der Rahmen hält Wasser und Staub aus beiden Gehäusen, obwohl sie getrennte Teile sind.',
    note: 'Die meisten Antriebe führen diese Ströme durch dicke orange Kabel mit sechs abgedichteten Enden. Hier genügt eine Dichtung, aber man sieht sie nicht.',
    wear: [
      ['Wassertropfen in der Anschlusskammer', 'eine eingeklemmte oder wiederverwendete Dichtung.'],
      ['Isolationswarnung nach starkem Regen', 'ein Leck an dieser Fuge.'],
    ],
    service: [
      'Volkswagen SSP 811213: Die Verbindung zwischen Wechselrichter und Motor ist wasserdicht und einzeln ersetzbar.',
    ],
  },
  busbars: {
    name: 'Phasenschienen',
    material: 'Kupfer in einem Kunststoffträger',
    what: 'Drei verschieden lange Kupferschienen. Sie führen vom Leistungsmodul durch den Boden des Wechselrichters hinunter zum Motor.',
    purpose:
      'Sie führen bis zu 450 A. Breites Kupfer hält den Verlust klein, und der Träger hält die Schienen auseinander.',
    note: 'Ein Anlasserkabel führt solche Ströme eine Sekunde lang. Diese Schienen tun es an jedem Berg, also muss jede Verbindung sauber und fest sein.',
    wear: [
      ['Motor läuft unruhig oder schaltet ab', 'eine lose Schiene.'],
      ['Verfärbtes Kupfer an einer Schraube', 'eine heiße Verbindung.'],
    ],
  },
  currentsensors: {
    name: 'Stromsensoren',
    material: 'Kunststoff, Eisenkern',
    what: 'Drei Ringe um die Phasenschienen im Wechselrichter, einer für jede Phase.',
    purpose:
      'Sie messen den Strom, ohne das Kupfer zu berühren. Die Steuerplatine vergleicht ihn tausendfach pro Sekunde mit dem Sollwert.',
    note: 'Ein Verbrennungsmotor schätzt sein Drehmoment nur aus Luft und Kraftstoff. Hier folgt es aus dem Strom und ist jederzeit bekannt.',
    wear: [
      ['Ruckeln bei langsamer Fahrt', 'ein Sensor mit falschem Wert.'],
      ['Plötzlicher Ausfall des Antriebs', 'ein fehlendes Signal, daher schaltet der Wechselrichter ab.'],
    ],
  },
  invertercase: {
    name: 'Wechselrichtergehäuse JX1',
    material: 'Aluminium-Druckguss',
    what: 'Die Metallwanne oben auf dem Motor. Kondensator, Leistungsmodul und Platinen sind darin verschraubt.',
    purpose:
      'Sie schützt die Elektronik, hält Funkstörungen innen und ist am Motor verschraubt. Kühlmittel kommt vorn hinein und fließt durch den Boden hinaus.',
    note: 'Ein Verbrennungsmotor hat sein Steuergerät im Trockenen. Dieses fährt auf der Achse mit, in Salz und Gischt, also ist jede Öffnung abgedichtet.',
    wear: [
      ['Isolationswarnung nach Hochwasser', 'Wasser im Gehäuse.'],
      ['Grüne Kruste an Steckern', 'eine beschädigte Dichtung.'],
    ],
    service: [
      'Volkswagen SSP 811213: Im Wechselrichter JX1 ist kein Bauteil einzeln ersetzbar. Die Werkstatt tauscht ihn komplett.',
    ],
  },
  inverterbolts: {
    name: 'Wechselrichterschrauben',
    material: 'Stahl',
    what: 'Vier Schrauben durch die Füße des Wechselrichters in Sockel am Motor.',
    purpose:
      'Sie halten den Wechselrichter und verbinden sein Metall mit dem Motor. Diese Masseverbindung gehört zum Schutz vor Stromschlag.',
    note: 'Nur vier Schrauben, aber nie der erste Schritt: Vorher kommen der Hochvoltstecker, das Kühlmittel und die Phasenschrauben.',
    wear: [
      ['Summen oben am Motor', 'eine lose Schraube.'],
      ['Fehler in der Masseverbindung', 'Lack oder Rost unter einem Fuß.'],
    ],
  },
  cooler: {
    name: 'Wechselrichterkühler',
    material: 'Aluminium-Druckguss',
    what: 'Ein flacher Aluminiumkasten unter dem Leistungsmodul, mit einem Rohr vom Zulauf und einem weiteren hinunter zum Motor.',
    purpose:
      'Kühlmittel fließt hindurch und berührt direkt den Boden des Moduls. So ist die Wärme der Schalter sofort weg.',
    note: 'Die Chips sind kleiner als ein Fingernagel, geben aber so viel Wärme ab wie ein Heizlüfter. Eine einfache Metallplatte könnte sie nicht ableiten.',
    wear: [
      ['Leistung bald nach dem Start begrenzt', 'ein verstopfter Kühler oder kein Kühlmittelfluss.'],
      ['Weiße Ablagerungen im Inneren', 'falsches Kühlmittel wurde verwendet.'],
    ],
  },
  moduleseal: {
    name: 'Dichtung des Leistungsmoduls',
    material: 'Silikonkautschuk',
    what: 'Ein Gummiring zwischen dem Kühler und dem Boden des Leistungsmoduls.',
    purpose:
      'Er hält das Kühlmittel in seinem Kasten. Direkt darüber arbeiten die Chips mit Hochvolt, daher darf diese Dichtung nie lecken.',
    note: 'Am nächsten kommt ihr die Zylinderkopfdichtung: Dort mischt ein Leck Kühlmittel mit Öl. Hier träfe es auf Strom.',
    wear: [
      ['Isolationswarnung und Feuchtigkeit im Wechselrichter', 'eine defekte Dichtung.'],
      ['Kühlmittelspuren unter dem Modul', 'ungleicher Druck der Schrauben.'],
    ],
  },
  screen: {
    name: 'Abschirmblech',
    material: 'Aluminiumblech',
    what: 'Ein dünnes Blech zwischen den beiden Platinen, mit einem Fenster für ihren Stecker.',
    purpose:
      'Es hält elektrische Störungen auf. Die Schalter unten ändern Hunderte Volt in einem Augenblick, und der Prozessor oben darf davon nichts merken.',
    note: 'Zündkabel stören das Radio auf ähnliche Weise. Hier sitzt die Störquelle nur wenige Zentimeter vom Rechner entfernt.',
    wear: [
      ['Zufällige Fehler ohne klare Ursache', 'ein loses oder fehlendes Blech.'],
      ['Klappern im Wechselrichter', 'eine verlorene Schraube.'],
    ],
  },
  invertercover: {
    name: 'Wechselrichterdeckel',
    material: 'Aluminiumblech',
    what: 'Der flache Deckel auf dem Wechselrichter, mit Rippen, die von der Mitte ausgehen.',
    purpose:
      'Er schließt das Gehäuse gegen Wasser und elektrische Störungen. Darunter liegen bis zu 450 V an, er ist also nicht zum Öffnen gedacht.',
    note: 'Nach dem Abschalten bleibt der große Kondensator darunter eine Weile geladen. Darum kommen Warten und Messen vor jeder Arbeit.',
    wear: [
      ['Verbogener Rand', 'jemand hat gehebelt, statt alle Schrauben zu lösen.'],
      ['Brummen im Radio', 'schlechter Kontakt zwischen Deckel und Gehäuse.'],
    ],
    service: [
      'Volkswagen SSP 811213: Der Kondensator wird in 5 Sekunden entladen, oder, falls das ausfällt, in 2 Minuten auf unter 60 V.',
    ],
  },
  lidseal: {
    name: 'Deckeldichtung',
    material: 'Gummi mit Metallfäden',
    what: 'Eine dünne Dichtung rund um den Rand des Wechselrichters, unter dem Deckel.',
    purpose:
      'Sie hält Wasser fern. Ihre Metallfäden verbinden zudem Deckel und Gehäuse ringsum, damit keine Störungen durch den Spalt entweichen.',
    note: 'Eine Ventildeckeldichtung muss nur Öl abhalten. Diese hat eine zweite Aufgabe, die man nicht sieht: Sie muss leiten.',
    wear: [
      ['Feuchtigkeit unter dem Deckel', 'eine alte oder verdrehte Dichtung.'],
      ['Funkstörungen nach einer Reparatur', 'eine gewöhnliche Dichtung wurde eingebaut.'],
    ],
  },
  lidbolts: {
    name: 'Deckelschrauben',
    material: 'Stahl',
    what: 'Viele kleine Schrauben rund um den Rand des Wechselrichterdeckels.',
    purpose:
      'Sie drücken den Deckel gleichmäßig an. Mit einer Schraube alle paar Zentimeter ist kein Spalt groß genug für Wasser oder Funkwellen.',
    note: 'Ein Deckel, der nur Wasser abhält, käme mit halb so vielen aus. Volkswagen sieht nicht vor, dass die Werkstatt ihn öffnet.',
    wear: [
      ['Fehlende Schraube', 'eine frühere Reparatur, also nach Feuchtigkeit suchen.'],
      ['Rostiger Schraubenkopf', 'Salzwasser hat die Beschichtung beschädigt.'],
    ],
  },
  dcsocket: {
    name: 'Batteriebuchse',
    material: 'Kupferstifte, oranger Kunststoff',
    what: 'Die orange Buchse an der Seite des Wechselrichters. Zwei dicke Kupferstifte sitzen tief darin, für Finger unerreichbar.',
    purpose:
      'Hier kommt der Gleichstrom der Batterie an und fließt beim Bremsen zurück. Die zwei Schienen dahinter führen zum Filter.',
    note: 'Orange kennzeichnet Hochvolt in jedem Elektroauto. Beim Verbrennungsmotor gibt es das nicht: Seine 12-V-Batterie kann keinen Strom durch deinen Körper treiben.',
    wear: [
      ['Geschmolzener Kunststoff an einem Stift', 'ein nicht ganz eingesteckter Stecker.'],
      ['Grüne oder weiße Beläge', 'Wasser ist in den Stecker gelangt.'],
    ],
    service: ['Volkswagen SSP 811213: Der Wechselrichter arbeitet mit 150 bis 475 V und bis zu 450 A.'],
  },
  connectors: {
    name: 'Hochvoltkabel',
    material: 'Kupfer, orange Isolierung',
    what: 'Zwei dicke orange Kabel mit ihrem Stecker. Sie laufen unter dem Auto zur Batterie und sind bis zur Schnittstelle gezeigt.',
    purpose:
      'Sie führen die ganze Leistung des Antriebs, bis zu 150 kW. Der Stecker hat eine Sperre, damit er nicht versehentlich gezogen wird.',
    note: 'Ziehe sie nie selbst ab. Eine Fachkraft schaltet erst das System ab, sichert es gegen Einschalten und misst, dass keine Spannung mehr da ist.',
    wear: [
      ['Isolationswarnung', 'ein eingeschnittenes oder gequetschtes Kabel.'],
      [
        'Zerkratzter oder eingedrückter oranger Mantel',
        'melden, denn geknickte Kabel dürfen nicht weiter verwendet werden.',
      ],
    ],
    service: [
      'Volkswagen-Rückruf 93EA: Nur Hochvolt-Fachkräfte dürfen das System abschalten. Personen mit Herzschrittmacher dürfen nicht daran arbeiten.',
      'Volkswagen-Rückruf 93EA: Nie Werkzeug auf Hochvoltkabel legen, sich darauf stützen oder sie scharf biegen.',
    ],
  },
  signalplug: {
    name: 'Signalstecker',
    material: 'Kunststoff, vergoldete Stifte',
    what: 'Der schwarze Stecker vorn am Wechselrichter mit einem Hebel, der ihn festzieht.',
    purpose:
      'Er bringt 12 V und die Datenleitungen des Autos. Darüber erfährt der Wechselrichter den Fahrerwunsch und meldet seinen Zustand.',
    note: 'Ist dieser Stecker abgezogen, ist der Antrieb aus, das Hochvolt aber nicht unbedingt weg. Das ersetzt nie das richtige Abschalten des Systems.',
    wear: [
      ['Tester erreicht den Wechselrichter nicht', 'keine 12 V oder ein loser Stecker.'],
      ['Hebel schließt nicht', 'verbogene Stifte, also keine Gewalt anwenden.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
