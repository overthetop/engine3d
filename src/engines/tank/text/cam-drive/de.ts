import type { TankText } from '../../catalog';

export const camDrive = {
  camshafts: {
    name: 'Nockenwellen',
    material: 'Gehärteter Stahl, hohl',
    what: 'Eine lange hohle Welle oben auf jeder Bank, mit zwölf Nocken und acht Lagerzapfen.',
    purpose:
      'Ihre Nocken öffnen die Ventile über die Kipphebel. Sie dreht halb so schnell wie die Kurbelwelle und bringt ihnen von innen Öl.',
    note: 'Es ist eine einzelne obenliegende Nockenwelle je Bank, wie in den kleinen Autos hier. Aber sie liegt über sechs einzelnen Zylindern und darf sich mit ihnen ein wenig biegen.',
    wear: [
      ['Schwacher Zylinder und Ticken', 'verschlissener Nocken.'],
      ['Steuerzeiten einer ganzen Bank falsch', 'schräge Welle in der falschen Verzahnung.'],
    ],
    service: [
      'Lagerzapfen, WP 0149: der große mindestens 2,4960 Zoll (63,40 mm), die sieben kleinen mindestens 1,3085 Zoll (33,24 mm).',
      'Schlag höchstens 0,015 Zoll (0,38 mm). Verwirf sie, wenn ein Nocken weniger als 0,4140 Zoll (10,52 mm) hebt.',
      'Prüfe die Steuerzeiten nach jeder Reparatur hier (WP 0035).',
    ],
  },
  cambearings: {
    name: 'Nockenwellenlager',
    material: 'Bronze, geteilt',
    what: 'Zwei Hälften um die Nockenwelle an jedem Zylinder, eine im Zylinder und eine im Deckel.',
    purpose: 'Sie tragen den Druck der Ventilfedern und bekommen Öl aus der hohlen Welle.',
    note: 'Weil sie geteilt sind, lässt sich die Nockenwelle herausheben, sobald die Deckel ab sind.',
    wear: [
      ['Öldruck sinkt bei warmem Motor', 'verschlissene Lager lassen zu viel Öl durch.'],
      ['Spuren auf einem Zapfen', 'Schmutz unter einer Schale.'],
    ],
    service: [
      'Innendurchmesser eingebaut 1,3115–1,3135 Zoll (33,31–33,36 mm), Verschleißgrenze 1,3140 Zoll (33,38 mm).',
    ],
  },
  camsleeves: {
    name: 'Nockenwellen-Manschetten',
    material: 'Gummi, Flansche aus Aluminium',
    what: 'Fünf Gummimanschetten um jede Nockenwelle, eine in jeder Lücke zwischen zwei Zylindern.',
    purpose:
      'Sie umschließen die Nockenwelle dort, wo sie einen Kipphebelkasten verlässt und in den nächsten geht, damit kein Öl austritt.',
    note: 'Einzelne Zylinder dehnen sich in der Hitze aus, jeder für sich. Weiche Manschetten lassen das zu und dichten trotzdem.',
    wear: [
      ['Öl auf den Rippen zwischen zwei Zylindern', 'harte Manschette.'],
      ['Öl nur nach einer Reparatur', 'schief angezogener Flansch.'],
    ],
    service: ['Die fünf Manschetten einer Bank werden bei jedem Ausbau der Nockenwelle ersetzt (WP 0146).'],
  },
  draintubes: {
    name: 'Ölrücklaufrohre',
    material: 'Stahlrohre, Gummischläuche',
    what: 'Ein Rohr an der Außenseite jeder Bank, mit einem Abzweig zu jedem Zylinder.',
    purpose: 'Durch sie läuft das Öl von Kipphebeln und Nockenwelle zurück in die Ölwanne.',
    note: 'In einem Block aus einem Stück erledigen das Bohrungen im Metall. Zwölf einzelne Zylinder brauchen Rohre außen.',
    wear: [
      ['Ölnebel an der Außenseite der Bank', 'lose Schelle.'],
      ['Rauch aus einem Zylinder', 'verstopfter Abzweig, sodass Öl über den Ventilen steht.'],
    ],
    service: ['Schrauben, WP 0174: 275–300 in-lb (31–34 Nm).'],
  },
  camhousings: {
    name: 'Nockenwellen-Rädergehäuse',
    material: 'Aluminiumguss',
    what: 'Ein Kasten am hinteren Ende jeder Bank, über den Zahnrädern für die Nockenwelle.',
    purpose: 'Er hält die Zahnräder im Eingriff und das Ende der Nockenwelle.',
    note: 'Er sitzt hinter Zylinder 6, hoch über dem Räderkasten. Eine schräge Welle verbindet die beiden.',
    wear: [
      ['Öl am hinteren Ende einer Bank', 'eine Dichtung oder das Rohr der schrägen Welle.'],
      ['Brummen hinten oben', 'verschlissenes Lager.'],
    ],
    service: ['Schrauben, WP 0174: 400–450 in-lb (45–51 Nm).'],
  },
  camgears: {
    name: 'Nockenwellen-Kegelräder',
    material: 'Gehärteter Stahl',
    what: 'Ein Paar Kegelräder am hinteren Ende jeder Nockenwelle.',
    purpose: 'Sie lenken den Antrieb von der schrägen Welle in die Nockenwelle um und verlangsamen ihn.',
    note: 'Kegelräder gehen ohne Riemen oder Kette um die Ecke und brauchen keinen Spanner. Aber sie müssen sorgfältig eingestellt werden.',
    wear: [
      ['Singen hinten oben', 'falsches Zahnspiel.'],
      ['Ausgebrochene Zähne', 'nach einer Reparatur vergessene Scheiben.'],
    ],
    service: ['Muttern des Rads auf der Nockenwelle, WP 0174: 275–325 in-lb (31–37 Nm).'],
  },
  quillshafts: {
    name: 'Schräge Antriebswellen',
    material: 'Stahl, verzahnt',
    what: 'Zwei dünne Wellen von der Mitte des Räderkastens hinauf zu den Nockenwellen.',
    purpose:
      'Sie bringen den Antrieb zu beiden Bänken. Die Verzahnung an den Enden lässt Raum, wenn sich die Zylinder ausdehnen.',
    note: 'Die beiden Enden haben verschieden viele Zähne. So lassen sich die Steuerzeiten fein einstellen, ohne die Zahnräder zu ändern.',
    wear: [
      ['Nockenwelle steht still', 'gebrochene Welle; die Bank zündet nicht mehr.'],
      ['Steuerzeiten nach dem Zusammenbau falsch', 'Welle in der falschen Verzahnung.'],
    ],
    service: ['Zähne: 24 am inneren Ende, 28 am äußeren Ende.'],
  },
  accessoryshaft: {
    name: 'Nebenantriebswelle',
    material: 'Stahl mit Kegelrädern',
    what: 'Eine Welle über der Kurbelwelle, am Grund des V.',
    purpose: 'Sie bringt den Antrieb vom Zahnrad der Nebenantriebe zu Nockenwellen, Lüftern und Einspritzpumpe.',
    note: 'Eine Welle tut die Arbeit der Riemen und Ketten in den anderen Motoren auf dieser Seite.',
    wear: [
      ['Mehrere Antriebe fallen zugleich aus', 'gebrochene Welle oder gebrochenes Zahnrad.'],
      ['Spiel an Lüfter und Pumpe', 'verschlissene Verzahnung.'],
    ],
    service: ['Gehäuse der Nebenantriebe: WP 0158. Seine Räder für die Nockenwellen: WP 0159.'],
  },
  advance: {
    name: 'Spritzversteller',
    material: 'Stahl, mit Öl betätigt',
    what: 'Eine Einheit auf der Nebenantriebswelle, die das Rad der Einspritzpumpe ein Stück vordreht.',
    purpose:
      'Öldruck auf ihre Flügel verdreht sie mit steigender Drehzahl, und der Kraftstoff kommt früher. So hat er bei jeder Drehzahl genug Zeit zum Verbrennen.',
    note: 'Die Autodiesel hier überlassen das einem Computer. Hier schafft es der Öldruck allein.',
    wear: [
      ['Rauch und wenig Leistung bei hoher Drehzahl', 'klemmender Versteller.'],
      ['Hartes Klopfen im Leerlauf', 'Versteller, der ganz vorn stehen bleibt.'],
    ],
    service: [
      'Die Einspritzung beginnt in Ruhe 26° vor dem oberen Totpunkt. Bei 1.850/min kommen bis zu 11° dazu (WP 0003).',
      'Der Lagerdeckel gehört zu seinem Gehäuse. Vertausche ihn nie. Prüfung: WP 0162.',
    ],
  },
  accessoryhousing: {
    name: 'Nebenantriebsgehäuse',
    material: 'Aluminiumguss',
    what: 'Die Abdeckung oben auf dem Räderkasten, am hinteren Ende des V.',
    purpose: 'Es trägt die Nebenantriebswelle und die unteren Enden der zwei schrägen Wellen.',
    note: 'Es lässt sich nach oben herausheben, und die Kurbelwelle darunter kann bleiben, wo sie ist.',
    wear: [
      ['Öl hinten im V', 'seine Dichtung.'],
      ['Räder heulen nach einer Reparatur', 'Gehäuse, das nicht richtig aufliegt.'],
    ],
    service: ['Muttern, WP 0174: 275–300 in-lb (31–34 Nm).'],
  },
} satisfies Partial<TankText['parts']>;
