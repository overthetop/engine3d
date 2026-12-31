import type { M47Text } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Zylinderkopfdichtung',
    material: 'Mehrere Lagen Stahl',
    what: 'Dünne Stahlbleche zwischen Block und Kopf mit einer erhabenen Sicke um jede Bohrung.',
    purpose:
      'Sie dichtet das Gas bei bis zu 180 bar ab und hält Öl und Kühlmittel getrennt. Vorn dichtet sie auch den Kettenschacht ab.',
    note: 'Ein Dieselkolben steht oben über den Block hinaus. Deshalb gibt es die Dichtung in drei Dicken, damit jeder Motor den richtigen Abstand zum Kopf hat.',
    wear: [
      ['Weißer Rauch und Blasen im Kühlmittel', 'Gas gelangt ins Kühlsystem.'],
      ['Öl und Kühlmittel vermischen sich', 'die Dichtung ist zwischen zwei Kanälen durchgebrannt.'],
    ],
    service: [
      'Ein, zwei oder drei Löcher am Rand kennzeichnen die Dicke. Miss bei allen Kolben den Überstand, bevor du eine aussuchst.',
    ],
  },
  headbolts: {
    name: 'Zylinderkopfschrauben',
    material: 'Hochfester Stahl',
    what: 'Zehn lange Schrauben zwischen den Nockenwellen und kurze am vorderen Ende.',
    purpose:
      'Sie pressen den Kopf gegen die Kraft der Verbrennung auf den Block. Man zieht sie in Stufen von der Mitte nach außen an, zuletzt um einen Winkel.',
    note: 'Sie sitzen unter den Nockenwellen, nah an den Ventilfedern. Die kurzen vorn halten den Kopf am Steuergehäuse und werden leicht vergessen.',
    wear: [
      ['Kühlmittel oder Öl an der Trennfuge', 'Schrauben ohne Vorspannung.'],
      ['Eine Schraube dreht sich, ohne fest zu werden', 'sie ist überdehnt oder hat das Gewinde ausgerissen.'],
    ],
    service: [
      'Die langen Schrauben sind M12 × 1,5 × 147 und werden nur einmal verwendet. Die vorderen sind M8 × 38.',
      'Keine frei zugängliche offizielle Quelle nennt die Stufen. Nimm sie aus BMWs Reparaturanleitung.',
    ],
  },
  head: {
    name: 'Zylinderkopf',
    material: 'Aluminiumguss, sechzehn Ventile',
    what: 'Der obere Abschluss der Zylinder mit Ventilen, Nockenwellen und Injektoren. Vorn ist der Kasten der oberen Kette angegossen.',
    purpose:
      'Er verschließt die Bohrungen und führt Luft und Abgas. Kühlmittel umspült die Injektoren und die Stege zwischen den Ventilen, wo es am heißesten wird.',
    note: 'Jeder Zylinder hat zwei verschiedene Einlasskanäle. Einer kommt von der Seite und füllt, der andere von oben und versetzt die Luft in Drall.',
    wear: [
      ['Weißer Rauch, Kühlmittelverlust, Dichtung in Ordnung', 'ein Riss zwischen Ventil und Injektor.'],
      ['Ein schwacher Zylinder', 'ein verbranntes Ventil oder sein Sitz.'],
    ],
    service: [
      'Die unteren Einlasskanäle setzen sich mit Ruß aus dem Abgas zu. BMW beschreibt ihre Reinigung nur für den größeren M57.',
    ],
  },
  valves: {
    name: 'Ventile',
    material: 'Hitzefester Stahl',
    what: 'Sechzehn Ventile, je zwei für Einlass und Auslass an jedem Zylinder. Sie hängen senkrecht nebeneinander.',
    purpose:
      'Sie lassen die Luft hinein und das Abgas hinaus und dichten den Zylinder dazwischen ab. Die Hitze fließt über Sitz und Führung ab.',
    note: 'Senkrechte Ventile lassen das Dach des Brennraums flach. Das braucht ein Diesel, denn der Raum für die Verbrennung liegt im Kolben.',
    wear: [
      ['Wenig Kompression in einem Zylinder', 'ein verbranntes Ventil dichtet nicht mehr.'],
      ['Verbogene Ventile', 'die Kette ist übergesprungen oder gerissen.'],
    ],
    service: ['Die Teller messen 25,9 mm, die Schäfte 5,92 mm.'],
  },
  springs: {
    name: 'Ventilfedern und Schaftdichtungen',
    material: 'Federstahl, Dichtungen aus Gummi',
    what: 'Um jedes Ventil eine Feder mit einem Teller darauf, den zwei kleine Keile halten. Darunter sitzt eine Dichtung auf der Führung.',
    purpose:
      'Sie schließen die Ventile und drücken sie auf ihre Sitze. Die Dichtungen lassen gerade genug Öl durch, um die Schäfte zu schmieren.',
    note: 'Die Keile sind nur so groß wie ein Reiskorn. Sitzt einer nicht richtig, fällt das Ventil in den Zylinder.',
    wear: [
      ['Blauer Rauch nach langem Bergabrollen', 'verhärtete Schaftdichtungen.'],
      ['Aussetzer bei hoher Drehzahl', 'eine gebrochene Feder.'],
    ],
    service: ['Die Keile passen zu Schäften von 6 mm. Zähle alle nach, bevor die Nockenwellen wieder hineinkommen.'],
  },
  fingers: {
    name: 'Rollenschlepphebel und Stößel',
    material: 'Gepresster Stahl, hydraulische Abstützung',
    what: 'Sechzehn Hebel mit je einer Rolle. Ein Ende liegt auf einem hydraulischen Element, das andere auf einem Ventil.',
    purpose:
      'Der Nocken läuft über die Rolle und drückt den Hebel nach unten. Das Element füllt sich mit Öl und gleicht jedes Spiel aus, also muss nichts eingestellt werden.',
    note: 'Eine Rolle reibt viel weniger als ein flacher Stößel. Deshalb spart so ein Ventiltrieb bei niedriger Drehzahl Kraftstoff.',
    wear: [
      ['Ticken, das mit warmem Öl verschwindet', 'ein leeres Element.'],
      ['Ticken, das bleibt', 'verschlissene Rolle oder verschlissener Nocken.'],
    ],
    service: ['Den Platz jedes Hebels markieren und die Elemente aufrecht in Öl lagern.'],
  },
  intakecam: {
    name: 'Einlassnockenwelle',
    material: 'Hohles Stahlrohr mit Nocken',
    what: 'Die Welle über den Einlassventilen. Vorn sitzt das Kettenrad, gleich dahinter ein Zahnrad.',
    purpose:
      'Ihre acht Nocken öffnen die Einlassventile. Das Zahnrad nimmt die Auslassnockenwelle mit, und eine Marke auf der Welle zeigt dem Sensor ihre Stellung.',
    note: 'Zwei über Zahnräder verbundene Nockenwellen brauchen nur ein Kettenrad. So bleibt der Kopf vorn schmal.',
    wear: [
      ['Leistungsverlust, Ticken von oben', 'ein verschlissener Nocken.'],
      ['Fehler zum Nockenwellensensor', 'Marke nicht lesbar oder Kette gelängt.'],
    ],
    service: ['Der Sensor sitzt in der Zylinderkopfhaube, mit einem Dichtring von 17 × 2,8 mm.'],
  },
  exhaustcam: {
    name: 'Auslassnockenwelle',
    material: 'Hohles Stahlrohr mit Nocken',
    what: 'Die Welle über den Auslassventilen. Vorn greift ihr Zahnrad in das der Einlassnockenwelle.',
    purpose: 'Ihre acht Nocken öffnen die Auslassventile. Eine Klaue am vorderen Ende dreht die Vakuumpumpe.',
    note: 'Sie dreht sich gegen die Einlassnockenwelle, denn Zahnräder kehren die Richtung um. Die Marken beider Räder müssen sich gegenüberstehen.',
    wear: [
      ['Klappern vorn am Kopf', 'verschlissene Zahnräder oder Klaue.'],
      ['Schwache Bremsen und Ticken', 'die Vakuumpumpe klemmt und beschädigt die Klaue.'],
    ],
    service: ['Deckel gleichmäßig in kleinen Schritten lösen und anziehen, sonst kann die Welle brechen.'],
  },
  camcaps: {
    name: 'Nockenwellenlagerdeckel',
    material: 'Aluminiumguss',
    what: 'Kleine Brücken über den Lagern beider Nockenwellen, fünf für jede. Jede halten zwei Schrauben.',
    purpose:
      'Sie halten die Wellen gegen die Kraft der Ventilfedern unten. Öl erreicht jedes Lager durch eine Bohrung im Kopf.',
    note: 'Die Deckel werden zusammen mit dem Kopf gebohrt. Sie tragen Zahl und Buchstabe und sind nicht einzeln erhältlich.',
    wear: [
      ['Nockenwelle geht nach der Reparatur schwer', 'Deckel vertauscht oder verdreht.'],
      ['Zu wenig Öldruck oben', 'verschlissene Lager im Kopf.'],
    ],
    service: ['Die Schrauben sind M6 × 30. Notiere die Markierungen, bevor du den ersten Deckel abnimmst.'],
  },
  cover: {
    name: 'Zylinderkopfhaube',
    material: 'Kunststoff, Gummidichtung',
    what: 'Der obere Abschluss des Motors. Luftfiltergehäuse, Drallkanäle und Ölabscheider gehören alle dazu.',
    purpose:
      'Sie hält das Öl zurück und führt die oberen Einlasskanäle zum Kopf. In der Mitte gehen die Injektoren hindurch.',
    note: 'Eine Haube mit so vielen Aufgaben spart Teile, aber jede Arbeit an Injektoren oder Ventilen beginnt beim Luftfilter. Die Geräuschabdeckung darüber fehlt hier.',
    wear: [
      ['Öl läuft auf der Auslassseite herunter, riecht verbrannt', 'eine verhärtete Dichtung.'],
      ['Pfeifen im Leerlauf', 'ein Riss in der Haube oder eine gerissene Membran.'],
    ],
    service: ['Ihre Dichtung und die Profilringe der vier oberen Kanäle nach jedem Abnehmen erneuern.'],
  },
  separator: {
    name: 'Ölabscheider und Druckventil',
    material: 'Kunststoff, Gummimembran, Feder',
    what: 'Eine flache Einheit auf der Haube. Sie reinigt das Gas aus dem Kurbelgehäuse, und ein Ventil mit Membran regelt den Druck.',
    purpose:
      'Etwas Gas strömt immer an den Kolben vorbei. Der Abscheider holt das Öl heraus, den Rest saugt der Turbolader an. Das Ventil hält im Kurbelgehäuse einen leichten Unterdruck.',
    note: 'Dieses kleine Ventil macht große Fehler. BMW warnt in einer Mitteilung, dass viele Turbolader wegen Öl getauscht werden, das in Wahrheit von hier kommt.',
    wear: [
      [
        'Öl in den Ansaugrohren oder im Ladeluftkühler',
        'ein verstopfter Abscheider, oft für einen defekten Turbolader gehalten.',
      ],
      ['Pfeifen und unruhiger Leerlauf', 'eine gerissene Membran saugt zu stark.'],
    ],
    service: [
      'Zu viel Druck: undichte Dichtringe, hoher Ölverbrauch, herausgedrückter Peilstab. Zu viel Unterdruck: Pfeifen, unruhiger Leerlauf, Ölverbrauch.',
      'BMW misst den Unterdruck bei laufendem Motor am Öleinfüllstutzen. Hier steht kein Wert, weil für den M47 keiner veröffentlicht ist.',
    ],
  },
  oilcap: {
    name: 'Öleinfülldeckel',
    material: 'Kunststoff mit Gummiring',
    what: 'Der eckige Deckel vorn auf der Zylinderkopfhaube mit einer Ölkanne als Zeichen.',
    purpose: 'Er verschließt die Öffnung zum Einfüllen des Öls. Sein Ring hält den Unterdruck im Kurbelgehäuse.',
    note: 'Im Leerlauf verrät der Deckel, wie gesund der Motor ist: Leichtes Saugen ist normal, starkes Blasen nicht.',
    wear: [
      ['Pfeifen, das beim Drücken auf den Deckel aufhört', 'ein harter Dichtring.'],
      ['Weißer Schlamm unter dem Deckel', 'Wasser von vielen kurzen Fahrten.'],
    ],
    service: [
      'BMWs Angabe zum Motor: etwa 5,5 Liter mit neuem Filter im 320d von 2002. Lies die Menge für den X3 in seinem eigenen Handbuch nach.',
    ],
  },
  vacuumpump: {
    name: 'Vakuumpumpe',
    material: 'Aluminiumgehäuse, Flügel aus Kunststoff',
    what: 'Eine kleine Pumpe vorn am Kopf, gedreht von der Auslassnockenwelle.',
    purpose:
      'Ein Diesel hat keine Drosselklappe, die Unterdruck erzeugt. Diese Pumpe macht ihn für die Bremse, den Turbolader und die Ventile für Abgas und Drall.',
    note: 'Beim Benziner erledigt das Saugrohr diese Arbeit nebenbei. Ohne die Pumpe wäre das Pedal dieses X3 hart wie Stein.',
    wear: [
      ['Hartes Bremspedal', 'ein verschlissener Flügel oder ein undichter Schlauch.'],
      ['Öl vorn am Kopf', 'der Dichtring ist verhärtet.'],
    ],
    service: [
      'Der Ring misst 61 × 3,5 mm, die Schrauben sind M8. Drehe die Klaue passend zum Schlitz der Nockenwelle.',
    ],
  },
} satisfies Partial<M47Text['parts']>;
