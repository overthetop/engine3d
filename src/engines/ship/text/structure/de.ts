import type { ShipText } from '../../catalog';

export const structure = {
  frame: {
    name: 'Ständer',
    material: 'Geschweißtes Stahlblech',
    what: 'Der geschweißte Kasten zwischen Grundplatte und Zylindern, mit einem Raum für jede Kurbel und den Gleitbahnen der Kreuzköpfe.',
    purpose: 'Er trägt die Zylinder und nimmt an seinen Gleitbahnen den seitlichen Druck jedes Kreuzkopfs auf.',
    note: 'Er kann niedrig und einfach sein, weil lange Zuganker die Zündkraft aufnehmen. Beim Automotor trägt sie der Block selbst.',
    wear: [
      ['Ölspuren an einer Schweißnaht', 'ein Riss, den ein Gutachter prüfen muss.'],
      ['Riefen auf einer Gleitbahn', 'Schmutz im Öl oder ein klemmender Gleitschuh.'],
    ],
    service: ['Projekthandbuch S50MC-C8: Der Ständer wiegt einzeln verladen 53,2 t.'],
  },
  bedplate: {
    name: 'Grundplatte',
    material: 'Geschweißtes Stahlblech, Lagerstühle aus Stahlguss',
    what: 'Der unterste Teil des Motors: zwei lange Träger, unter jedem Grundlager durch einen Querträger verbunden.',
    purpose:
      'Sie hält die Kurbelwelle in der Flucht und gibt das Gewicht und den Schub des Propellers an das Schiff weiter.',
    note: 'Die unteren Lagerhälften gehören zum Bauwerk. Die Kurbelwelle lässt sich daher nur nach oben herausheben.',
    wear: [
      ['Die Wangenatmung der Kurbelwelle hat sich verändert', 'ein verschlissenes Lager oder lose Passstücke.'],
      ['Risse neben einem Lagerstuhl', 'lose Zuganker oder Schrauben.'],
    ],
    service: ['Projekthandbuch S50MC-C8: Die Grundplatte wiegt 31,7 t.'],
  },
  oilpan: {
    name: 'Ölwanne',
    material: 'Geschweißtes Stahlblech',
    what: 'Eine flache Stahlwanne unter der Grundplatte, mit zwei runden Abläufen zum Öltank im Schiffsboden.',
    purpose: 'Sie fängt das Öl aller Lager auf und lässt es in den Tank laufen, wo sich Schmutz und Luft absetzen.',
    note: 'Der Motor selbst enthält fast kein Öl. Ein Automotor bewahrt alles in seiner Wanne auf.',
    wear: [
      ['Öl steht in der Wanne', 'ein verstopftes Sieb im Ablauf.'],
      ['Weißmetallflitter im Sieb', 'ein Lager löst sich auf.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: Beim Sechszylinder liegen die Ölabläufe an Zylinder 2 und 6.',
      'Service-Letter SL09-509: Reinige den Öltank im Schiffsboden etwa alle 32.000 Stunden, meist im Trockendock.',
    ],
  },
  holdbolts: {
    name: 'Fundamentschrauben',
    material: 'Hochfester Stahl, Epoxidharz',
    what: 'Zwei Reihen langer Schrauben durch den Fuß der Grundplatte, mit Passstücken aus Gießharz zwischen Motor und Schiff.',
    purpose:
      'Sie pressen den Motor auf seinen Sitz. Seitliche Stopper hindern ihn daran, sich mit dem Propeller zu verschieben.',
    note: 'Die Schrauben sind absichtlich lang und dünn: Sie dehnen sich wie Federn und bleiben fest, wenn sich das Schiff biegt.',
    wear: [
      ['Rostiger Abrieb an einem Passstück', 'die Schraube hat ihre Vorspannung verloren.'],
      ['Mehrere lose Schrauben', 'gebrochene Passstücke oder ein verzogenes Fundament.'],
    ],
    service: ['Service-Letter SL09-509: Einmal im Jahr nachziehen. Sie halten so lange wie der Motor.'],
  },
  tierods: {
    name: 'Zuganker',
    material: 'Geschmiedeter legierter Stahl',
    what: 'Vierzehn über fünf Meter lange Stahlstangen, von der Oberseite des Zylinderblocks bis hinunter in die Grundplatte.',
    purpose:
      'Sie spannen Zylinderblock, Ständer und Grundplatte zusammen, damit die geschweißten Teile nie auf Zug belastet werden.',
    note: 'Gusseisen und Schweißnähte vertragen Druck gut, Zug aber schlecht. Die Anker halten beide sogar beim Zünden unter Druck.',
    wear: [
      ['Die Fuge zwischen den Gehäusen arbeitet oder verliert Öl', 'ein loser Zuganker.'],
      ['Ein Anker ist viel lockerer als die anderen', 'ein Riss in Anker oder Mutter.'],
    ],
    service: ['Service-Letter SL09-509: Ziehe Anker und Stützschrauben einmal im Jahr mit dem Hydraulikwerkzeug nach.'],
  },
  doors: {
    name: 'Kurbelraumtüren',
    material: 'Stahlblech mit Gummidichtung',
    what: 'Eine Klapptür pro Zylinder auf der Bedienseite, groß genug, dass ein Mensch hineinsteigen kann.',
    purpose:
      'Sie geben Zugang zu Kurbel, Pleuelstange, Kreuzkopf und Gleitbahnen und halten im Betrieb Öl und Nebel im Motor.',
    note: 'Hier steigt der Mechaniker in den Motor hinein. Beim Auto muss für dieselbe Arbeit die Ölwanne ab.',
    wear: [
      ['Öl läuft unter einer Tür herab', 'eine harte oder beschädigte Dichtung.'],
      ['Lack wirft Blasen', 'dahinter ist ein Lager heiß. Motor stoppen und die Tür geschlossen lassen.'],
    ],
    service: ['Service-Letter SL09-512: Alle Türen müssen dicht schließen, bevor der Motor startet.'],
  },
  relief: {
    name: 'Entlastungsventile',
    material: 'Gusseisen, Stahlgewebe',
    what: 'Runde federbelastete Deckel auf der Abgasseite des Ständers, jeder mit einer Flammensperre aus Stahlgewebe.',
    purpose:
      'Explodiert Ölnebel, so öffnen sie schon bei kleinem Druck, lassen das Gas ab und schließen sofort, damit keine Luft nachströmt.',
    note: 'Das Gewebe entzieht der Flamme die Hitze, damit sich neben dem Motor niemand verbrennt.',
    wear: [
      ['Öl tropft aus dem Gewebe', 'ein verschlissener Dichtring unter dem Teller.'],
      ['Der Teller lässt sich nicht von Hand bewegen', 'Lack oder Schmutz. Sofort reinigen.'],
    ],
    service: [
      'Service-Letter SL09-512: Die Flammensperre nie abdecken und nie lackieren. Nur zugelassene Ventile verwenden.',
    ],
  },
  chaincase: {
    name: 'Kettenkasten',
    material: 'Geschweißtes Stahlblech',
    what: 'Das Gehäuse am hinteren Ende um das Kettenrad der Nockenwelle, mit großen Deckeln über dem Kettentrieb.',
    purpose:
      'Es umschließt den Kettentrieb, hält das Spritzöl zurück und gibt Zugang zum Prüfen und Spannen der Kette.',
    note: 'Die Kette sitzt am Schwungradende, wo sich die Kurbelwelle am wenigsten verdreht. So bleiben die Steuerzeiten stabil.',
    wear: [
      ['Rasseln hinter dem Deckel', 'eine lose Kette oder eine gebrochene Führungsschiene.'],
      ['Gummikrümel unter dem Deckel', 'verschlissene Führungsschienen.'],
    ],
  },
  forecover: {
    name: 'Vorderes Gehäuse',
    material: 'Geschweißtes Stahlblech',
    what: 'Das Stahlgehäuse am vorderen Ende der Kurbelwelle, mit zwei Deckeln und einem runden Verschluss über der Welle.',
    purpose: 'Es schließt den Kurbelraum ab und umgibt den Axialschwingungsdämpfer am vorderen Wellenende.',
    note: 'Wo ein Automotor Riemenscheiben hat, gibt es hier nichts anzutreiben: Alle Pumpen stehen getrennt und laufen elektrisch.',
    wear: [
      ['Öl am runden Verschluss', 'eine verhärtete Dichtung.'],
      ['Brummen, das mit der Drehzahl zunimmt', 'der Dämpfer hat keinen Öldruck.'],
    ],
  },
  lubepipe: {
    name: 'Hauptschmierölleitung',
    material: 'Stahl',
    what: 'Das lange Rohr auf der Abgasseite der Grundplatte, mit einem Abzweig zu jedem Grundlager.',
    purpose:
      'Es bringt gekühltes und gefiltertes Öl zu Grund-, Druck- und Kurbelzapfenlagern, Nockenwelle und Dämpfer.',
    note: 'Die Pumpen sitzen nicht am Motor. Sie laufen schon vor dem Start und noch eine Weile nach dem Abstellen.',
    wear: [
      ['Zu wenig Druck an allen Lagern', 'ein schmutziger Filter oder eine verschlissene Pumpe.'],
      ['Ein Abzweig bleibt kalt', 'er ist verstopft.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: 205 m³ Öl pro Stunde für den ganzen Motor bei voller Leistung, mit 45 °C nach dem Kühler.',
    ],
  },
  gallery: {
    name: 'Laufbühnen & Treppen',
    material: 'Stahl, verzinkte Gitterroste',
    what: 'Laufstege mit Geländern auf zwei Ebenen, entlang der Bedienseite und um die Stirnseite, mit steilen Treppen verbunden.',
    purpose:
      'Von hier arbeitet die Besatzung: oben an Einspritzpumpen und Deckeln, unten an Nockenwelle und Fahrstand.',
    note: 'Der Motor ist über 9 m hoch, deshalb liegen seine Arbeitsplätze auf zwei Etagen. Die Bühne der Abgasseite fehlt, damit man den Motor sieht.',
    wear: [
      ['Loser Gitterrost', 'fehlende Klammern. Befestigen, bevor ihn jemand betritt.'],
      ['Rutschige Stufen', 'ein Ölleck darüber.'],
    ],
    service: ['Maßzeichnung im Projekthandbuch: Die Bühnen liegen 2.990 und 5.110 mm über der Kurbelwelle.'],
  },
  console: {
    name: 'Notfahrstand',
    material: 'Stahlschrank',
    what: 'Ein Schrank mit Anzeigen, Knöpfen, Handrad und Hebel vorn auf der unteren Bühne.',
    purpose:
      'Fällt die Fernsteuerung aus, übernimmt die Besatzung hier: starten, stoppen, umsteuern und die Drehzahl von Hand stellen.',
    note: 'Das Handrad wirkt ganz ohne Elektronik auf die Einspritzpumpen. So erreicht das Schiff immer noch einen Hafen.',
    wear: [
      ['Der Motor folgt dem Handrad nicht', 'eine ausgehängte oder schwergängige Regulierwelle.'],
      ['Keine Reaktion beim Start', 'der Hebel lässt die Steuerung noch bei der Brücke.'],
    ],
  },
  jacket: {
    name: 'Zylinderblock',
    material: 'Gusseisen oder geschweißter Stahl',
    what: 'Der große Kasten auf dem Ständer, der sechs Laufbuchsen hält. Seitlich daran sitzt das Gehäuse der Nockenwelle.',
    purpose: 'Er trägt die Zylinder und hält die frische Luft um die Schlitze am unteren Ende der Buchsen.',
    note: 'Alle sechs Zylinder teilen sich diesen Raum. Hier sammelt sich abtropfendes Öl, und es kann ein Brand entstehen.',
    wear: [
      ['Dicker schwarzer Schlamm am Boden', 'undichte Kolbenringe. Entfernen, bevor er brennt.'],
      [
        'Der Lack wird an einer Seite heiß',
        'ein Brand im Inneren. Langsamer fahren und die Deckel geschlossen halten.',
      ],
    ],
    service: [
      'Service-Letter SL09-521: In eine Buchse unter 90 cm Bohrung darf nur steigen, wer vorher den Zylinderdeckel abgenommen hat.',
    ],
  },
  camcovers: {
    name: 'Kontrolldeckel',
    material: 'Stahlblech',
    what: 'Rechteckige Deckel über der Nockenwelle und runde über dem Spülluftraum, ein Paar für jeden Zylinder.',
    purpose: 'Hinter den oberen prüft man Nocken und Rollen, hinter den unteren Kolben, Ringe und Schlitze.',
    note: 'Durch die kleine runde Öffnung sieht man die Kolbenringe, ohne den Motor zu zerlegen.',
    wear: [
      ['Öl unter einem Deckel', 'eine beschädigte Dichtung.'],
      ['Ruß an einem runden Deckel', 'Gas bläst an den Kolbenringen vorbei.'],
    ],
    service: ['Service-Letter SL09-509: Prüfe die Zylinder mindestens einmal im Monat durch die Spülschlitze.'],
  },
} satisfies Partial<ShipText['parts']>;
