import type { RearDriveText } from '../../catalog';

export const motor = {
  stator: {
    name: 'Statorkern',
    material: 'Gestapelte Elektrobleche',
    what: 'Das Eisenteil, das um den Rotor herum stillsteht. Innen hat es 54 Nuten für Kupfer und nahe der Außenseite 54 kleine Kanäle für Öl.',
    purpose:
      'Es führt das Magnetfeld zum Rotor, und seine Zähne nehmen die Drehkraft auf. Öl tritt in der Mitte ein und fließt durch die Kanäle zu beiden Enden.',
    note: 'Das Öl berührt den Stahl genau dort, wo Wärme entsteht. Der Stator misst nur 225 mm im Durchmesser und 134 mm in der Länge, etwa wie ein Kochtopf.',
    wear: [
      ['Weniger Leistung an langen Steigungen', 'Ölkanäle durch Schmutz oder altes Öl verstopft.'],
      ['Hohes Heulen, lauter als früher', 'lockeres Blechpaket.'],
    ],
  },
  liners: {
    name: 'Nutisolierung',
    material: 'Isolierpapier',
    what: 'Dünne gefaltete Papiere, je eines in jeder der 54 Nuten des Stators.',
    purpose: 'Sie trennen das Kupfer der Spulen vom Stahl, der mit der Karosserie verbunden ist.',
    note: 'Jedes Papier ist dünner als ein Fingernagel und hält doch 350 V zurück. Öl schadet ihm nicht, aber Hitze macht es mit den Jahren spröde.',
    wear: [
      ['Isolationswarnung', 'ein Draht hat das Papier durchgescheuert.'],
      ['Isolation sinkt nur in der Hitze', 'gealtertes Papier oder schmutziges Öl.'],
    ],
  },
  windings: {
    name: 'Wicklungen',
    material: 'Runder lackierter Kupferdraht, Schnur',
    what: 'Bündel dünner runder Kupferdrähte, die durch die Nuten laufen und an beiden Enden umbiegen. Schnur bindet sie zusammen, und Harz macht sie hart.',
    purpose:
      'Sie führen die drei Ströme, die das drehende Feld erzeugen. Öl spritzt auf die Wickelköpfe, die heißeste Stelle im Motor.',
    note: 'Viele dünne Drähte leiden weniger unter schnellen Strömen als wenige dicke Stäbe. Der andere Elektroantrieb auf dieser Seite nutzt dagegen flache Hairpins.',
    wear: [
      ['Plötzlich kein Antrieb und eine Fehlermeldung', 'Kurzschluss zwischen zwei Drähten.'],
      ['Langsam sinkender Isolationswert', 'durch Hitze und Vibration gealterter Lack.'],
    ],
  },
  leads: {
    name: 'Wicklungsenden',
    material: 'Kupfer, orange Schläuche',
    what: 'Drei dicke Enden der Wicklungen in orangefarbenen Schläuchen. Jedes endet in einer flachen Fahne am Tunnel des Getriebegehäuses.',
    purpose: 'Sie bringen den Strom jeder Phase von den Schienen zu ihren Spulen.',
    note: 'Zwischen Wechselrichter und Motor gibt es kein Kabel. Diese Enden und drei kurze Schienen sind der ganze Weg, das spart Gewicht und Verluste.',
    wear: [
      ['Ruckeln und Fehler in einer Phase', 'lockere Fahne.'],
      ['Brandgeruch im Öl', 'ein Wicklungsende wurde zu heiß.'],
    ],
  },
  windingsensor: {
    name: 'Temperatursensor der Wicklung',
    material: 'Thermistor, isolierte Drähte',
    what: 'Ein winziger Sensor, zwischen die Wickelköpfe geschoben, mit dünnen Drähten zum Enddeckel.',
    purpose:
      'Er meldet dem Wechselrichter, wie heiß das Kupfer ist. Bevor es zu heiß wird, nimmt das Auto Leistung zurück.',
    note: 'Er misst nur an einer Stelle. Den Rest berechnet der Wechselrichter aus Strom und Öltemperatur.',
    wear: [
      ['Auch kalt weniger Leistung', 'gebrochener Sensordraht.'],
      ['Seltsame Werte nach einer Reparatur', 'der Sensor ist aus den Spulen gerutscht.'],
    ],
  },
  oilrings: {
    name: 'Ölspritzringe',
    material: 'Hitzebeständiger Kunststoff',
    what: 'Zwei leichte Kunststoffringe, einer an jedem Ende des Stators. Kleine Düsen rundum zeigen nach innen auf das Kupfer.',
    purpose:
      'Sie fangen das Öl aus den Kanälen des Stators auf und spritzen es gleichmäßig auf die Wickelköpfe. Von dort tropft es wieder nach unten.',
    note: 'Kunststoff leitet nicht, darf also dicht an Kupfer unter Hochvolt sitzen. Ohne diese Ringe blieben die oberen Wicklungen trocken.',
    wear: [
      ['Überhitzungswarnung trotz genug Öl', 'verstopfte Düsen.'],
      ['Kunststoffstücke im Filter', 'gerissener Ring.'],
    ],
  },
  rotor: {
    name: 'Rotorkern',
    material: 'Gestapelte Elektrobleche',
    what: 'Die Eisentrommel, die sich im Stator dreht. Sie besteht aus vier kurzen Paketen, und breite Schlitze unter ihrer Oberfläche halten die Magnete.',
    purpose:
      'Sie führt das Feld der Magnete über einen Luftspalt von nur 0,7 mm. Der Zug an ihrem Rand ist das Drehmoment des Motors.',
    note: 'Etwa die Hälfte der Arbeit leistet einfaches Eisen: Die Schlitze lassen Wege frei, die sich von selbst nach dem Feld ausrichten. Jedes Paket ist etwas weiter gedreht als das vorige.',
    wear: [
      ['Schleifgeräusch', 'der Rotor berührt den Stator, meist nach einem Lagerschaden.'],
      ['Vibration, die mit der Drehzahl wächst', 'Unwucht des Rotors.'],
    ],
  },
  magnets: {
    name: 'Dauermagnete',
    material: 'Neodym, Eisen und Bor',
    what: 'Achtundvierzig flache Magnete, je zwei in einem weiten V an jedem der sechs Pole, in vier Paketen. Jeder ist aus dünnen Scheiben zusammengeklebt.',
    purpose:
      'Sie geben dem Rotor ein starkes Feld, das keinen Strom braucht. So verschwendet der Motor bei gleichmäßiger Fahrt wenig Energie.',
    note: 'Dünne Scheiben mit Kleber dazwischen verhindern Wirbelströme, die einen massiven Magneten erhitzen würden. Zu viel Hitze schwächt einen Magneten für immer.',
    wear: [
      ['Weniger Drehmoment nach starker Überhitzung', 'die Magnete haben an Kraft verloren.'],
      ['Klappern im Motor', 'ein gerissener Magnet hat sich gelöst.'],
    ],
  },
  endplates: {
    name: 'Endscheiben des Rotors',
    material: 'Aluminiumscheiben, Stahlringe',
    what: 'Zwei Aluminiumscheiben, die den Rotor an beiden Enden abschließen, jede von einem Stahlring auf der Welle gehalten.',
    purpose:
      'Sie pressen die Bleche zusammen und halten die Magnete im Rotor. In ihren Rand werden kleine Löcher gebohrt, bis der Rotor rund läuft.',
    note: 'Bei voller Drehzahl bewegt sich der Rand des Rotors mit etwa 500 km/h. Schon ein Gramm an der falschen Stelle würde das ganze Auto schütteln.',
    wear: [
      ['Vibration bei hohem Tempo', 'ein Wuchtloch ist verdeckt oder eine Scheibe verrutscht.'],
      ['Ticken im Motor', 'lockerer Ring auf der Welle.'],
    ],
  },
  shaft: {
    name: 'Rotorwelle mit erstem Zahnrad',
    material: 'Gehärteter legierter Stahl',
    what: 'Eine weite Hohlwelle, im Rotor 70 mm dick. An einem Ende ist ein Zahnrad mit 31 schrägen Zähnen angeschnitten.',
    purpose:
      'Sie gibt das Drehmoment des Rotors an die Zahnräder weiter. Öl fließt durch ihre Mitte und wird aus kleinen Löchern auf die Wicklungen geschleudert.',
    note: 'Welle und erstes Zahnrad sind ein Stück, das Drehmoment geht also über keine Verbindung. Ein verschlissener Zahn bedeutet einen neuen Rotor.',
    wear: [
      ['Heulen unter Last', 'verschlissene oder ausgebrochene Zähne am ersten Rad.'],
      ['Klicken beim Lastwechsel', 'zu viel Spiel in den Zahnrädern.'],
    ],
  },
  innerbearing: {
    name: 'Inneres Rotorlager',
    material: 'Stahlringe, Keramikkugeln',
    what: 'Ein Kugellager in der Wand des Getriebegehäuses, zwischen dem Rotor und dem ersten Zahnrad.',
    purpose:
      'Es trägt den Rotor auf der Seite, auf der das Zahnrad gegen ihn drückt, und hat so die schwerste Last der drei.',
    note: 'Seine Kugeln sind aus Keramik. Sie leiten nicht, daher kann der Wechselrichter keine kleinen Funken durch das Lager schicken und Riffel einbrennen.',
    wear: [
      ['Brummen, das mit der Motordrehzahl steigt', 'verschlissene Laufbahnen.'],
      ['Metallabrieb im Filter', 'das Lager zerfällt.'],
    ],
  },
  rearbearing: {
    name: 'Hinteres Rotorlager',
    material: 'Stahlringe, Keramikkugeln',
    what: 'Ein Kugellager im Enddeckel, am freien Ende des Rotors.',
    purpose: 'Es hält den Rotor in der Mitte seines Luftspalts, der dünner ist als eine Kreditkarte.',
    note: 'Es hat wenig zu tragen, dreht aber schneller als jedes Lager in einem Verbrenner: bis zu 18.000 Umdrehungen pro Minute.',
    wear: [
      ['Hohes Pfeifen vom Enddeckel', 'trockenes oder verschlissenes Lager.'],
      ['Unruhiges Signal des Lagesensors', 'die Welle hat hier zu viel Spiel.'],
    ],
  },
  pinionbearing: {
    name: 'Äußeres Ritzellager',
    material: 'Stahlringe, Keramikkugeln',
    what: 'Ein kleines Kugellager hinter dem ersten Zahnrad, in der äußeren Hälfte des Getriebegehäuses.',
    purpose: 'Es stützt das Ende der Welle, damit sich das Zahnrad unter Last nicht von seinem Partner wegbiegt.',
    note: 'Mit drei Lagern wird die Welle beiderseits des Zahnrads gehalten. Sie müssen auf Hundertstelmillimeter in einer Flucht liegen.',
    wear: [
      ['Heulen nur bei starkem Zug', 'Spiel in diesem Lager.'],
      ['Geräusch auf der Wechselrichterseite der Räder', 'verschlissene Laufbahnen.'],
    ],
  },
  groundring: {
    name: 'Erdungsring der Welle',
    material: 'Kupferring, leitende Borsten',
    what: 'Ein Kupferring mit feinen Borsten, die die drehende Welle berühren, neben dem hinteren Lager.',
    purpose: 'Er leitet Streuspannung von der Welle zum Gehäuse, bevor sie durch ein Lager springen kann.',
    note: 'Das schnelle Schalten des Wechselrichters lädt die Welle auf wie ein Kamm in trockenem Haar. Ein Verbrenner kennt dieses Problem nicht.',
    wear: [
      ['Brummende Lager bei wenig Kilometern', 'verschlissene Borsten lassen Funken durch die Lager.'],
      ['Störungen im Radio beim Fahren', 'der Ring hat den Kontakt verloren.'],
    ],
  },
  senderwheel: {
    name: 'Geberrad',
    material: 'Elektroblech',
    what: 'Eine Stahlscheibe mit drei Wellen auf dem Ende der Rotorwelle.',
    purpose:
      'Beim Drehen kommen ihre Wellen den Spulen des Sensors näher und entfernen sich wieder. Das verrät den Winkel des Rotors.',
    note: 'Auf jedes Polpaar kommt eine Welle, daher wiederholt sich das Signal genau so oft wie der Strom.',
    wear: [
      ['Ruckeln nach einer Reparatur', 'die Scheibe sitzt im falschen Winkel.'],
      ['Antrieb setzt bei bestimmten Winkeln aus', 'beschädigte Welle der Scheibe.'],
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
