import type { ShipText } from '../../catalog';

export const cylinder = {
  liners: {
    name: 'Zylinderlaufbuchsen',
    material: 'Legiertes Gusseisen',
    what: 'Sechs hohe Rohre, in denen die Kolben laufen, mit einem Kranz schräger Schlitze nahe dem unteren Ende.',
    purpose: 'Sie führen die Kolbenringe und lassen frische Luft ein, sobald der Kolben die Schlitze freigibt.',
    note: 'Die Schlitze sind schräg, also dreht sich die Luft beim Aufsteigen. Das spült den Zylinder und mischt später den Kraftstoff.',
    wear: [
      ['Matte Stellen mit tiefen Riefen', 'Fressen. Sofort mehr Zylinderöl geben.'],
      ['Kante am oberen Ende', 'normaler Verschleiß. Bei jeder Überholung messen.'],
    ],
    service: [
      'Service-Letter SL09-509: Überholung alle 16.000 Stunden, Richtwert für die Lebensdauer 60.000 Stunden.',
      'Service-Letter SL2012-566: Prüfe mit einer Fühlerlehre, ob das Hebewerkzeug rundum an der Buchse anliegt.',
      'Projekthandbuch S50MC-C8: Eine Buchse mit Kühlmantel wiegt 1.818 kg und ist 2.185 mm lang.',
    ],
  },
  cooljackets: {
    name: 'Kühlmäntel',
    material: 'Gusseisen',
    what: 'Kurze Mäntel um die oberen Enden der Buchsen, oben und unten mit Gummiringen abgedichtet.',
    purpose: 'Wasser fließt durch den engen Spalt und kühlt nur den heißesten Teil der Buchse, nahe am Feuer.',
    note: 'Der untere Teil bleibt absichtlich trocken: Eine zu kalte Buchse würde von Säure aus dem Kraftstoff angegriffen.',
    wear: [
      ['Wasser läuft aus der kleinen Bohrung', 'ein undichter Gummiring.'],
      ['Gasblasen im Kühlwasser', 'eine gerissene Buchse oder ein gerissener Deckel.'],
    ],
    service: [
      'Service-Letter SL2025-778: Sperre vor Arbeiten an einer Buchse Wasser und Anlassluft mit mindestens zwei Barrieren ab. Ein Schloss allein zählt nicht.',
    ],
  },
  pcrings: {
    name: 'Kolbenreinigungsringe',
    material: 'Hitzefester Stahl',
    what: 'Ein dünner Ring oben in jeder Buchse, etwas enger als der Zylinder selbst.',
    purpose: 'Er schabt harte Ablagerungen vom Rand der Kolbenkrone, bevor sie das Öl von der Buchse reiben.',
    note: 'Er sieht aus wie eine Verschleißkante, gehört aber dorthin. Die Kolbenringe erreichen ihn nie.',
    wear: [
      ['Blanke Stellen an der Buchse', 'Ablagerungen an der Krone.'],
      ['Der Ring sitzt lose', 'seine Nut prüfen.'],
    ],
    service: [
      'Service-Letter SL2016-620: Der Ring bleibt ein Leben lang bei seiner Buchse. Kennzeichne ihn und setze ihn genau in derselben Lage wieder ein.',
    ],
  },
  covers: {
    name: 'Zylinderdeckel',
    material: 'Geschmiedeter Stahl',
    what: 'Dicke Stahlscheiben, die die Zylinder oben verschließen, mit Öffnungen für je fünf Ventile.',
    purpose:
      'Sie halten dem Druck des Feuers stand und tragen Auslassventil, Einspritzventile, Anlassventil und Indikatorhahn.',
    note: 'Der Brennraum ist in den Deckel gedreht. Die Fuge zur Buchse liegt dadurch tief, weg von der Flamme.',
    wear: [
      ['Gas zischt an der Fuge', 'ein beschädigter Dichtring.'],
      ['Brandriefen neben einem Einspritzventil', 'verschlissene Düsen.'],
    ],
    service: [
      'Service-Letter SL09-509: Richtwert für die Lebensdauer 96.000 Stunden. Brandriefen dürfen zwei- oder dreimal zugeschweißt werden.',
      'Projekthandbuch S50MC-C8: Mit Ventilen wiegt ein Deckel 1.196 kg, mit Hebewerkzeug 1.700 kg.',
    ],
  },
  coverstuds: {
    name: 'Deckelstehbolzen',
    material: 'Hochfester Stahl',
    what: 'Acht lange Bolzen um jeden Zylinder, die im Zylinderblock stehen und über dem Deckel enden.',
    purpose: 'Sie pressen Deckel, Buchse und Zylinderblock gegen den vollen Druck des Feuers zusammen.',
    note: 'Hydraulikwerkzeuge dehnen alle acht zugleich, dann dreht man die Muttern von Hand an. Kein Schraubenschlüssel schafft das so gleichmäßig.',
    wear: [
      ['Gas entweicht an einer Seite', 'ungleiche Vorspannung.'],
      [
        'Die Mutter lässt sich nach dem Dehnen nicht drehen',
        'Schmutz oder Rost im Gewinde. Die Schutzkappen nicht weglassen.',
      ],
    ],
  },
  indicators: {
    name: 'Indikatorhähne',
    material: 'Stahl, Messing',
    what: 'Kleine Ventile mit Gewinde in den Deckeln, auf der Abgasseite jedes Zylinders.',
    purpose: 'Hier misst die Besatzung den Druck über eine ganze Umdrehung und bläst vor jedem Start die Zylinder aus.',
    note: 'Die Kurve ist das beste Bild vom Zustand eines Zylinders: Druck, Zeitpunkt und Lecks auf einen Blick.',
    wear: [
      ['Der Hahn lässt Gas durch', 'ein verbrannter Sitz.'],
      ['Vor dem Start spritzt Wasser heraus', 'ein Leck in den Zylinder. Nicht starten.'],
    ],
    service: [
      'Service-Letter SL09-509: Überholung alle 12.000 Stunden.',
      'Service-Letter SL2018-658: Nach dem Ausbau immer neue Dichtungen einsetzen.',
    ],
  },
  waterin: {
    name: 'Kühlwasserzulauf',
    material: 'Stahl',
    what: 'Die Hauptleitung auf der Abgasseite, mit einem Ventil und einem Abzweig zu jedem Kühlmantel.',
    purpose: 'Sie bringt Frischwasser zu den Zylindern und kann einen einzelnen für Reparaturen absperren.',
    note: 'Das Wasser fließt durch Mantel, Deckel und Auslassventil nach oben. So entweichen Luftblasen von selbst.',
    wear: [
      ['Ein Zylinder wird zu heiß', 'sein Ventil ist teilweise geschlossen.'],
      ['Der Wasserstand im Tank sinkt', 'ein Leck an einem Mantel.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: 83 m³ Wasser pro Stunde bei voller Leistung. Der Motor selbst enthält 550 kg Wasser.',
    ],
  },
  waterout: {
    name: 'Kühlwasserablauf',
    material: 'Stahl',
    what: 'Die obere Wasserleitung, mit Kompensator, Ventil und Thermometer für jeden Zylinder.',
    purpose: 'Sie sammelt das heiße Wasser von den Auslassventilen und führt es zu Kühler und Pumpen zurück.',
    note: 'Die Abläufe zeigen, wie schwer jeder Zylinder arbeitet. Alle sollten fast gleich warm sein.',
    wear: [
      ['Ein Abzweig ist heißer als die anderen', 'wenig Wasser oder ein überlasteter Zylinder.'],
      ['Der Druck schwankt', 'Gas oder Luft im Wasser.'],
    ],
  },
  lubricators: {
    name: 'Zylinderöler',
    material: 'Stahl, elektronisch gesteuert',
    what: 'Kleine Kästen neben den Zylindern, jeder mit einer Pumpe und dünnen Rohren zu Stellen rund um die Buchse.',
    purpose: 'Sie drücken genau im richtigen Augenblick etwas frisches Öl zwischen die Kolbenringe.',
    note: 'Dieses Öl verbrennt mit dem Kraftstoff und kehrt nie zurück. Sein Kalk macht auch die Säure aus dem Schwefel unschädlich.',
    wear: [
      ['Trockene, raue Buchse', 'ein verstopftes Rohr oder zu wenig Öl.'],
      ['Weiße Ablagerungen auf dem Kolben', 'zu viel Öl.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: Im Mittel 0,7 g Öl je kWh, eine Einspritzung alle 2 bis 20 Umdrehungen.',
      'Service-Letter SL09-509: Druckspeicher alle 8.000 Stunden prüfen, Überholung alle 32.000.',
    ],
  },
  lubestation: {
    name: 'Zylinderöl-Pumpenstation',
    material: 'Stahl, zwei Elektromotoren',
    what: 'Ein kleiner Tank mit zwei elektrischen Pumpen, Heizung und Filtern vorn am Ständer.',
    purpose: 'Sie hält das Zylinderöl warm und unter Druck, bereit für alle sechs Öler.',
    note: 'Eine Pumpe läuft, die andere wartet. Fällt der Druck, springt die zweite von selbst an.',
    wear: [
      ['Beide Pumpen laufen', 'ein Leck oder ein verstopfter Filter.'],
      ['Das Öl ist zu dick', 'eine ausgefallene Heizung.'],
    ],
  },
} satisfies Partial<ShipText['parts']>;
