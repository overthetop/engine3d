import type { TankText } from '../../catalog';

export const airElectric = {
  intakemanifolds: {
    name: 'Ansaugkrümmer',
    material: 'Aluminiumguss',
    what: 'Ein Kasten mit sechs Rohren an der Außenseite jeder Bank.',
    purpose: 'Er verteilt die Luft des Turboladers gleichmäßig auf die sechs Zylinder seiner Bank.',
    note: 'Einen Ladeluftkühler wie bei neueren Dieseln gibt es nicht. Die Einlassventile stehen auf der kühlen Seite, fern vom Auspuff.',
    wear: [
      ['Pfeifen unter Last', 'undichte Dichtung.'],
      ['Öl im Inneren', 'Dichtung eines Turboladers.'],
    ],
    service: ['Krümmer: WP 0108. Decke die Öffnungen sofort ab, damit nichts hineinfällt.'],
  },
  intaketubes: {
    name: 'Ansaugrohre',
    material: 'Aluminium, Gummischläuche',
    what: 'Ein Bogen und ein Schlauch von jedem Turbolader zu seinem Krümmer.',
    purpose: 'Sie bringen die verdichtete Luft nach vorn. Der Gummi lässt Motor und Turbolader sich bewegen.',
    note: 'Jede Bank hat ihren eigenen Weg, darum schwächt ein Leck nur eine Seite.',
    wear: [
      ['Schwarzer Rauch, wenig Leistung', 'abgerutschter Schlauch.'],
      ['Staub im Einlass', 'lose Schelle auf der Saugseite.'],
    ],
    service: ['Mache nach Arbeiten am Einlass die Dichtheitsprüfung nach WP 0037.'],
  },
  heaters: {
    name: 'Ansaugluft-Heizer',
    material: 'Aluminiumguss, Zündkerze',
    what: 'Ein Rohr mit einem kleinen Brenner vor jedem Krümmer. Darauf sitzen eine Kraftstoffdüse und eine Zündkerze.',
    purpose: 'Beim Kaltstart verbrennt er etwas Kraftstoff in der Ansaugluft und wärmt sie so auf.',
    note: 'Autodiesel haben Glühkerzen in den Zylindern. Dieser Motor wärmt stattdessen seine ganze Luft mit einer Flamme.',
    wear: [
      ['Schlechter Start bei Kälte', 'kein Funke oder kein Kraftstoff am Heizer.'],
      ['Weißer Rauch nach dem Start', 'Kraftstoffventil, das nicht schließt.'],
    ],
    service: [
      'Funkenprobe, WP 0023: Der Funke muss einen Spalt von 1/4 Zoll (6 mm) überspringen, hell und bläulich weiß.',
      'Die Zündspule gibt eine gefährliche Spannung ab. Berühre ihr Kabel nie, während sie arbeitet.',
    ],
  },
  exhaustmanifolds: {
    name: 'Auspuffkrümmer',
    material: 'Nickelstahl',
    what: 'Zwei Rohre im V für jede Bank, für je drei Zylinder.',
    purpose: 'Sie leiten das verbrannte Gas zum Turbolader. Faltenbälge lassen die heißen Rohre wachsen.',
    note: 'Die Stöße von drei Zylindern stören sich nicht. So holt die Turbine mehr aus dem Gas heraus.',
    wear: [
      ['Ruß im V', 'undichte Dichtung oder gerissener Faltenbalg.'],
      ['Zischen bei jedem Takt', 'lose Mutter.'],
    ],
    service: ['Muttern, WP 0174: 275 in-lb (31 Nm). Halter 400–425 in-lb (45–48 Nm).'],
  },
  exhaustpipes: {
    name: 'Auspuffrohre',
    material: 'Nickelstahl',
    what: 'Zwei Rohre auf jeder Seite, vom V um den letzten Zylinder herum zum Turbolader.',
    purpose: 'Sie halten die Gasstöße der vorderen und hinteren Zylinder getrennt, bis zur Turbine.',
    note: 'Die Nebelanlage des Panzers spritzt hier in der Nähe Kraftstoff ein. Das Modell lässt sie weg.',
    wear: [
      ['Glühendes Rohr, wenig Leistung', 'späte Einspritzung oder verstopfte Turbine.'],
      ['Ruß an einem Flansch', 'verbrannte Dichtung.'],
    ],
    service: ['Auspuffkrümmer und Rohre: WP 0107.'],
  },
  turbos: {
    name: 'Turbolader',
    material: 'Stahlguss und Aluminium',
    what: 'Zwei Turbolader an den hinteren Ecken, einer für jede Bank.',
    purpose:
      'Das Abgas dreht die Turbine, und das Rad auf derselben Welle drückt 2.000 Kubikfuß (57 m³) Luft in der Minute in den Motor.',
    note: 'Anders als die Turbolader der Autos hier hat er weder Klappe noch verstellbare Schaufeln, um den Druck zu begrenzen. Stattdessen sind die Größen abgestimmt.',
    wear: [
      ['Schwarzer Rauch und wenig Leistung', 'schwergängige Welle oder schmutzige Räder.'],
      ['Blauer Rauch, Öl im Einlass', 'verschlissene Dichtungen.'],
    ],
    service: [
      'Axialspiel 0,0015–0,0060 Zoll (0,04–0,15 mm). Hinter dem Verdichterrad 0,0190–0,0220 Zoll (0,48–0,56 mm).',
      'Mutter des Verdichterrads, WP 0174: 600–660 in-lb (68–75 Nm). Ablaufrohr 225–250 in-lb (25–28 Nm).',
    ],
  },
  exhaustoutlets: {
    name: 'Auspuffbögen',
    material: 'Stahl, mit Staubdüse',
    what: 'Ein Bogen hinter jeder Turbine, der das Abgas nach hinten lenkt.',
    purpose: 'In jedem saugt das schnelle Gas Luft aus einem kleinen Rohr an, und mit ihr den Staub der Luftfilter.',
    note: 'Er wirkt wie eine Strahlpumpe, ganz ohne bewegliches Teil. Ein Auto hat so etwas nicht, denn seine Luft ist nie so staubig.',
    wear: [
      ['Luftfilter setzen sich zu schnell zu', 'verstopfte Düse.'],
      ['Ruß um den Bogen', 'lose Schelle.'],
    ],
    service: ['Staubabsaugung: WP 0083. Auspuffteile: WP 0107.'],
  },
  dustejector: {
    name: 'Staubabsaugrohre',
    material: 'Aluminium, Schläuche',
    what: 'Ein Rohr an jedem Rand des Decks, von den Luftfiltern zum Auspuff.',
    purpose: 'Es trägt den groben Staub fort, bevor er in die Filter gelangt.',
    note: 'Staub ist der ärgste Feind eines Panzermotors. Er schleift Ringe und Zylinder ab.',
    wear: [
      ['Staubwarnlampe', 'voller Anzeigestreifen oder ein Leck im Einlass.'],
      ['Filter nach kurzer Fahrt voll', 'undichter Schlauch hier oder verschlissene Düse im Auspuff.'],
    ],
    service: [
      'Klappen in den Auspuffrohren verhindern, dass Gas und Wasser zurückströmen (WP 0004). Rohre und Schläuche: WP 0083.',
    ],
  },
  starter: {
    name: 'Anlasser',
    material: 'Stahlgehäuse, Kupferwicklung',
    what: 'Ein Elektromotor für 24 V hinten links, mit einem Magnetschalter obendrauf.',
    purpose:
      'Der Magnetschalter schiebt ein Ritzel in die Anlasserräder, und der Motor dreht die Kurbelwelle, bis der Diesel zündet. Dann gibt ein Freilauf nach.',
    note: 'Er arbeitet wie der Anlasser eines Autos, treibt aber ein eigenes Rad im Räderkasten und nicht den Kranz des Schwungrads.',
    wear: [
      ['Klicken, aber keine Drehung', 'schwache Batterien oder schlechter Kontakt.'],
      ['Keine Reaktion', 'das Unterspannungs-Modul sperrt ihn; prüfe die Batterien.'],
    ],
    service: [
      'Er dreht sich 11,846 Mal je Umdrehung der Kurbelwelle.',
      'Beschrifte alle Kabel, bevor du sie abnimmst (WP 0049).',
    ],
  },
  starterdrive: {
    name: 'Anlasserräder',
    material: 'Gehärteter Stahl',
    what: 'Ein Zwischenrad und ein Zahnrad links im Räderkasten.',
    purpose: 'Sie geben das Drehmoment des Anlassers an das große Rad der Kurbelwelle weiter.',
    note: 'Sie drehen sich ständig mit dem Motor, im Öl. Nur das Ritzel des Anlassers rückt ein und aus.',
    wear: [
      ['Anlasser dreht, Motor nicht', 'der Freilauf des Anlassers.'],
      ['Heulen hinten links', 'verschlissenes Zwischenrad.'],
    ],
    service: [
      'Spiel des Zwischenrads 0,004–0,009 Zoll (0,10–0,23 mm), Verschleißgrenze 0,012 Zoll (0,30 mm). Reparatur: WP 0157.',
      'Mutter des Anlasserrads, WP 0174: 300–325 lb-ft (407–441 Nm).',
    ],
  },
  generator: {
    name: 'Generator',
    material: 'Aluminium, ölgekühlt',
    what: 'Der große Generator hinten rechts, für 28 V und 650 A.',
    purpose:
      'Er versorgt Funk, Turm, Lampen und Batterien des Panzers. Er hat keine Bürsten, und das Motoröl kühlt ihn.',
    note: 'Er liefert etwa 18 kW, so viel wie ein Dutzend Lichtmaschinen von Autos.',
    wear: [
      ['Nadel bleibt im gelben Feld', 'gebrochenes Kabel, der Regler oder der Generator.'],
      ['Generator sehr heiß', 'verstopfter Ölschlauch.'],
    ],
    service: [
      'Er dreht 3,2 Mal so schnell wie die Kurbelwelle.',
      'Öldruck im Generator bei Leerlauf, WP 0021: 100 ± 10 psi (6,9 bar).',
      'Muttern des Adapters 33–38 lb-ft (45–52 Nm), Spannband 50 in-lb (5,6 Nm).',
    ],
  },
  generatordrive: {
    name: 'Generatorräder',
    material: 'Gehärteter Stahl',
    what: 'Ein Zwischenrad und ein kleines Zahnrad rechts im Räderkasten.',
    purpose: 'Sie nehmen den Antrieb von der Kurbelwelle ab und drehen den Generator mit bis zu 7.700/min.',
    note: 'Kein Riemen könnte in der Hitze eines Panzers so viel Leistung lange übertragen.',
    wear: [
      ['Generator steht, Motor läuft', 'gebrochene Welle oder Kupplung.'],
      ['Heulen hinten rechts', 'verschlissenes Zwischenrad.'],
    ],
    service: ['Reparatur des Generatorantriebs: WP 0156. Prüfung am Motor: WP 0039.'],
  },
  fireextinguisher: {
    name: 'Löschrohr',
    material: 'Stahlrohr',
    what: 'Ein dünnes Rohr entlang des V mit vier kleinen Düsen.',
    purpose:
      'Es gehört zur Feuerlöschanlage des Fahrzeugs. Bei einem Brand verteilt es das Löschmittel über dem Motor.',
    note: 'Kraftstoff, Öl und ein rot glühender Auspuff liegen hier dicht beieinander. Darum ist das Rohr im Motor fest eingebaut.',
    wear: [
      ['Düse verstopft', 'Schmutz oder Farbe; blase sie durch.'],
      ['Rohr scheuert an einem Schlauch', 'fehlende Schelle.'],
    ],
    service: ['Austausch des Rohrs: WP 0097.'],
  },
  harness: {
    name: 'Kabelbaum',
    material: 'Schwarze Kabel mit Nummernringen',
    what: 'Die Kabel und Stecker des Motors, an Kühlern und Ölwanne entlang zu Steckern auf dem Deck geführt.',
    purpose:
      'Er verbindet Sensoren, Anlasser, Generator und Heizer mit dem Panzer. Ein paar Stecker ziehen, und der Motor ist frei.',
    note: 'Kein Computer steuert diesen Motor. Ist der Kraftstoff offen und der Motor dreht, braucht er überhaupt keinen Strom.',
    wear: [
      ['Falsche Anzeige', 'vertauschte oder gebrochene Leitungen.'],
      ['Anlasser tot, Lampen hell', 'schlechter Stecker auf dem Deck.'],
    ],
    service: [
      'Die Leitungen tragen Nummernringe, etwa 54A für die Kraftstoff-Abschaltung. Die Schaltpläne stehen in WP 0056.',
      'Trenne zuerst die drei Massekabel der Batterien. Manche Leitungen stehen auch bei ausgeschaltetem Hauptschalter unter Spannung.',
    ],
  },
} satisfies Partial<TankText['parts']>;
