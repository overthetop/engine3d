import type { BmwText } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Zylinderkopfdichtung',
    material: 'Stahllagen, Brennraumringe um die Bohrungen',
    what: 'Ein dünnes Blech zwischen Block und Zylinderkopf, mit sechs großen Löchern für die Bohrungen und kleinen für Kühlmittel und Öl.',
    purpose:
      'Sie trennt Brenngas, Kühlmittel und Öl. Die Ringe um die Bohrungen sind etwas dicker, darum ist die Pressung dort am höchsten, wo das heiße Gas bleiben muss.',
    note: 'Der Steg zwischen zwei Bohrungen ist nur 4 mm breit und bietet wenig Dichtfläche. Nach einer Überhitzung versagt die Dichtung meist zuerst hier.',
    wear: [
      ['Weißer Rauch und sinkender Kühlmittelstand', 'Kühlmittel läuft in einen Zylinder.'],
      ['Rauer Lauf auf zwei benachbarten Zylindern', 'Die Dichtung ist zwischen ihnen durchgebrannt.'],
    ],
    service: [
      'Der Teilekatalog nennt eine Dicke, 0,64 mm.',
      'BMW verbietet das Planen des Kopfs, darum gibt es keine dickere Dichtung dafür.',
    ],
  },
  headbolts: {
    name: 'Zylinderkopfschrauben',
    material: 'Stahl M11, 99 mm lang',
    what: 'Vierzehn Schrauben in zwei Reihen, die den Kopf auf dem Block halten. Sie sitzen tief innen, unter den Nockenwellen.',
    purpose:
      'Sie dehnen sich wie steife Federn und pressen den Kopf auf die Dichtung, gegen den Druck der Verbrennung.',
    note: 'Bei den meisten Motoren kommt man an den Nockenwellen vorbei an diese Schrauben. Hier müssen beide Nockenwellen zuerst heraus.',
    wear: [
      ['Weißer Rauch nach einer Kopfreparatur', 'Schrauben ungleichmäßig angezogen.'],
      ['Schraube dreht sich, ohne fest zu werden', 'beschädigtes Gewinde im Block.'],
    ],
    service: [
      'Vierzehn Schrauben M11 × 99 mit losen Scheiben.',
      'Zwei kleinere Schrauben vorn verbinden Kopf und Steuergehäuse. Vor dem Abheben des Kopfs daran denken.',
    ],
  },
  head: {
    name: 'Zylinderkopf',
    material: 'Aluminiumguss, ein Stück',
    what: 'Das Gussteil aus Aluminium über dem Block. Auf der einen Seite kommt Luft herein, auf der anderen geht das Abgas hinaus.',
    purpose:
      'Seine Unterseite bildet das Dach von sechs Brennräumen, geneigt wie ein Zelt. Die Zündkerze sitzt in der Mitte, so hat die Flamme überall einen gleich kurzen Weg.',
    note: 'Das Kühlmittel strömt quer durch den Kopf, von der heißen Auslass- zur Einlassseite. Jeder Zylinder bekommt gleich kühles Kühlmittel. Es tritt durch drei Öffnungen unter den Drosselklappen aus.',
    wear: [
      ['Kühlmittel im Öl oder Öl im Kühlmittel', 'Riss oder undichte Dichtung.'],
      ['Kopf nicht mehr eben', 'Überhitzung.'],
    ],
    service: [
      'BMW erlaubt keine Bearbeitung der Dichtfläche.',
      'Außer den Kopfschrauben muss die obere Schraube der Führungsschiene heraus. Ihren Dichtring erneuern.',
      'Kühlsystem: 2 bar.',
    ],
  },
  intakevalves: {
    name: 'Einlassventile',
    material: 'Stahl, 35 mm',
    what: 'Zwölf große Ventile auf der Einlassseite, zwei für jeden Zylinder. Ihre Schäfte sind 6 mm dick.',
    purpose:
      'Sie lassen das Gemisch in den Zylinder und dichten ihn dann ab. Der Druck der Verbrennung presst sie auf ihre Sitze.',
    note: 'Sie sind größer als die Auslassventile, denn die Luft wird nur angesaugt, das Abgas aber vom Kolben hinausgeschoben.',
    wear: [
      ['Wenig Kompression', 'Ein Ventil schließt nicht, wegen Ölkohle, Verschleiß oder zu wenig Spiel.'],
      ['Knallen im Ansaugtrakt', 'undichtes Einlassventil.'],
    ],
    service: ['Teller 35 mm, Schaft 6 mm, Hub 12 mm.', 'Sie sind über 260° Kurbelwinkel geöffnet.'],
  },
  exhaustvalves: {
    name: 'Auslassventile',
    material: 'Stahl, hohle Schäfte mit Natrium',
    what: 'Zwölf Ventile auf der Auslassseite, zwei für jeden Zylinder. Bei Volllast bringt das Gas sie zum Glühen.',
    purpose:
      'Sie lassen das verbrannte Gas hinaus. Natrium im Inneren schmilzt, schwappt auf und ab und trägt Wärme vom Teller in den Schaft.',
    note: 'Hohle Ventile sind leichter und bleiben kühler. Sie verlangen aber Vorsicht, denn Natrium brennt, sobald es Wasser berührt.',
    wear: [
      ['Wenig Kompression in einem Zylinder', 'verbrannter Rand.'],
      ['Tickender Auspuff und rauer Leerlauf', 'Das Spiel ist zu klein geworden.'],
    ],
    service: [
      'Teller 30,5 mm, Schaft 6 mm, Hub 12 mm.',
      'Nie wie normale Ventile trennen, schleifen oder verschrotten: Natrium reagiert heftig mit Wasser.',
    ],
  },
  springs: {
    name: 'Ventilfedern',
    material: 'Stahldraht, an einem Ende enger gewickelt',
    what: 'Zwei Federn um jedes Ventil, eine in der anderen. Zusammen sind es 48.',
    purpose:
      'Sie schließen das Ventil und halten den Hebel am Nocken. Zwei Federn mit verschiedenem Rhythmus hindern sich gegenseitig am Schwingen.',
    note: 'Die Windungen liegen an einem Ende enger. Je weiter die Feder gedrückt wird, desto steifer wird sie, und das ist bei 8.000 U/min nötig.',
    wear: [
      ['Leistungsverlust bei Höchstdrehzahl', 'Müde Federn lassen die Ventile flattern.'],
      ['Klappern aus einem Zylinder', 'gebrochene Feder.'],
    ],
    service: ['Die Farbstreifen zeigen nach unten zum Kopf.', 'Innere und äußere Feder zusammen ersetzen.'],
  },
  fingers: {
    name: 'Schlepphebel',
    material: 'Stahl, harte Beschichtung',
    what: '24 kleine Hebel zwischen Nocken und Ventilen. Jeder schwingt auf einer Achse neben der Nockenwelle.',
    purpose: 'Der Nocken drückt auf den gewölbten Rücken, und das Ende stößt das Ventil auf.',
    note: 'Sie wiegen viel weniger als die Tassenstößel vieler Motoren, darum folgen die Ventile noch bei 8.000 U/min. Dafür muss ihr Spiel geprüft werden.',
    wear: [
      ['Ticken von oben', 'zu viel Spiel.'],
      ['Unruhiger Leerlauf', 'verschlissener Rücken, oft durch altes Öl.'],
    ],
    service: [
      'Alle sind gleich, aber jeder ist auf seinem Nocken eingelaufen. Vor dem Ausbau den Platz markieren.',
      'Eine Federklammer hält jedes Paar. Zur Seite schieben, um an das Plättchen zu kommen.',
    ],
  },
  fingershafts: {
    name: 'Schlepphebelachsen',
    material: 'Hohler Stahl',
    what: 'Zwei Achsen längs im Kopf, eine für die Hebel jeder Seite.',
    purpose:
      'Auf ihnen schwingen die Schlepphebel. In den Achsen fließt Öl und erreicht jeden Hebel durch ein kleines Loch.',
    note: 'Die Auslassachse hat eine zweite Aufgabe: Sie bringt das Öl zu den Lagern beider Nockenwellen. Eine verstopfte Achse schadet darum auch den Nockenwellen.',
    wear: [
      ['Viele Ventile ticken zugleich', 'Zu wenig Öl erreicht die Achsen.'],
      ['Schwergängige Hebel', 'Lack von altem Öl.'],
    ],
    service: [
      'Eine Schraube hinten verhindert, dass sich die Achse dreht.',
      'Verschlussschrauben hinten am Kopf geben den Weg frei, um die Achsen herauszuziehen.',
    ],
  },
  shims: {
    name: 'Ventilplättchen und Federteller',
    material: 'Gehärteter Stahl, Plättchen 9 mm',
    what: '24 kleine runde Plättchen, eins auf jedem Ventilende. Darum sitzt der Teller, der die Federn hält und mit zwei Keilen am Schaft klemmt.',
    purpose:
      'Die Dicke des Plättchens bestimmt das Spiel zwischen Nocken und Hebel. Ohne Spiel würde das Ventil bei Hitze nicht mehr schließen.',
    note: 'Viele Motoren stellen das Spiel mit Öldruck ein. Der S54 lässt das weg, um Gewicht zu sparen, darum wird das Spiel bei der Inspektion gemessen.',
    wear: [
      ['Ticken, das über die Jahre lauter wird', 'Das Spiel ist gewachsen.'],
      ['Wenig Kompression bei heißem Motor', 'Das Spiel ist zu klein.'],
    ],
    service: [
      'Spiel bei einem Motor unter 35 °C: Einlass 0,18 bis 0,23 mm, Auslass 0,28 bis 0,33 mm.',
      'Es gibt 23 Plättchen von 1,72 bis 2,60 mm, in Stufen von 0,04 mm.',
    ],
  },
  intakecam: {
    name: 'Einlassnockenwelle',
    material: 'Hohles Gusseisen, gehärtete Nocken',
    what: 'Eine hohle Welle mit zwölf Nocken, die die Einlassventile öffnet. Sieben Lager tragen sie.',
    purpose:
      'Die Kette dreht sie halb so schnell wie die Kurbelwelle. Die Form der Nocken bestimmt, wie weit und wie lange die Ventile öffnen.',
    note: 'Die VANOS kann sie um 60° Kurbelwinkel verdrehen. Frühes Öffnen gibt Drehmoment bei niedriger, spätes Leistung bei hoher Drehzahl.',
    wear: [
      ['Unruhiger Leerlauf und Ticken', 'verschlissene Nocken, oft durch altes Öl.'],
      ['Fehlercode zu ihrer Stellung', 'VANOS und den Sensor am hinteren Ende prüfen.'],
    ],
    service: [
      'Nur mit BMWs Presse für Nockenwellen, 11 4 380, aus- und einbauen. Sonst kann sie brechen.',
      'Beim Einbau zeigen die Nocken von Zylinder 1 nach innen.',
      'Ein Dorn des Einstellwerkzeugs passt in ihr hinteres Ende.',
    ],
  },
  exhaustcam: {
    name: 'Auslassnockenwelle',
    material: 'Hohles Gusseisen, gehärtete Nocken',
    what: 'Eine hohle Welle mit zwölf Nocken, die die Auslassventile öffnet. Sieben Lager tragen sie.',
    purpose: 'Sie gibt dem verbrannten Gas den Weg frei. Feine Rillen in den Nocken bringen Öl zu den Schlepphebeln.',
    note: 'Die VANOS kann sie um 45° Kurbelwinkel verdrehen. Ihr Kettenrad treibt auch die Pumpe der VANOS-Einheit an.',
    wear: [
      ['Ticken auf der Auslassseite', 'verschlissene Nocken oder Hebel.'],
      ['Ausfall der VANOS', 'vorn den Antrieb ihrer Pumpe prüfen.'],
    ],
    service: [
      'Sie ist nicht gleich wie die Einlassnockenwelle. Beide vor dem Ausbau kennzeichnen.',
      'BMWs Presse 11 4 380 verwenden.',
      'In Ruhe steht sie auf 83°, ganz in Richtung früh.',
    ],
  },
  camcaps: {
    name: 'Nockenwellenlagerdeckel',
    material: 'Aluminium, Axiallager aus Schmiedestahl',
    what: 'Sechs Deckel über jeder Nockenwelle. Vorn hält ein zweiteiliges, geschmiedetes Lager die Nockenwelle in Längsrichtung.',
    purpose:
      'Sie halten die Nockenwellen gegen den Druck der Ventilfedern unten. Öl unter Druck bildet den Film darin.',
    note: 'Deckel und Kopf wurden zusammen bearbeitet. Ein beschädigtes Lager bedeutet darum einen neuen Kopf.',
    wear: [
      ['Klopfen von oben', 'verschlissene Lager.'],
      ['Nockenwelle dreht sich schwer', 'Deckel am falschen Platz.'],
    ],
    service: [
      'Die Zeichen nennen den Platz: E2 bis E7 für den Einlass, A2 bis A7 für den Auslass, von vorn gezählt.',
      'Das vordere Lager hat kein Zeichen und ist nicht einzeln erhältlich.',
    ],
  },
  sensorwheels: {
    name: 'Geberräder der Nockenwellen',
    material: 'Stahl',
    what: 'Ein kleines Rad mit Nasen am hinteren Ende jeder Nockenwelle.',
    purpose:
      'Läuft eine Nase am Sensor vorbei, wechselt sein Signal. Das Steuergerät vergleicht es mit der Kurbelwelle und weiß, wie weit die VANOS verdreht hat.',
    note: 'Das Einlassrad hat sechs Nasen, das Auslassrad sieben. So kann das Steuergerät die Zylinder sofort unterscheiden.',
    wear: [
      ['Fehlercode für einen Nockenwellen-Sensor', 'lockeres oder verbogenes Rad.'],
      ['Motor springt spät an', 'Das Steuergerät findet Zylinder 1 nicht.'],
    ],
    service: ['Eine Schraube M16 × 1,5 hält jedes Rad.', 'Die Sensoren haben Dichtringe 17 × 3 mm.'],
  },
  cover: {
    name: 'Ventildeckel',
    material: 'Metallguss, schwarzer Schrumpflack',
    what: 'Der Deckel über den Nockenwellen. Zwischen seinen zwei Höckern verläuft ein Kanal mit den sechs Zündspulen.',
    purpose: 'Er hält das Öl drinnen und Schmutz und Wasser draußen. Vorn deckt er auch die Räder der Nockenwellen ab.',
    note: 'Im Auto verdeckt eine Kunststoffblende die Spulen. Hier fehlt sie, damit man die Spulen und ihre Leitungen sieht.',
    wear: [
      ['Geruch nach verbranntem Öl', 'Die Dichtung leckt auf den heißen Auspuff.'],
      ['Öl in den Kerzenschächten', 'Ein Dichtring am Kerzenschacht ist verhärtet.'],
    ],
    service: [
      'Dreizehn Muttern M7 mit Gummischeiben halten ihn. Einige kleine Schrauben verbinden ihn mit dem vorderen Ende.',
      'Beim Anziehen von der Mitte nach außen arbeiten.',
    ],
  },
  covergasket: {
    name: 'Ventildeckeldichtung',
    material: 'Gummi',
    what: 'Eine Dichtung um den Rand des Deckels und sechs Ringe um die Kerzenschächte.',
    purpose:
      'Sie hält das Öl drinnen. Außerdem entkoppelt sie den Deckel, so dringt weniger Geräusch der Ventile nach außen.',
    note: 'Hitze macht das Gummi hart. Weil der Deckel bei jeder Prüfung des Ventilspiels abkommt, gehört immer ein neuer Satz dazu.',
    wear: [
      ['Öl auf dem Abgaskrümmer und Rauch', 'Der Rand leckt.'],
      ['Öl in den Kerzenschächten', 'Die Ringe sind verhärtet.'],
    ],
    service: [
      'Der Satz hat eine Randdichtung und sechs Ringe. Die Gummischeiben unter den Muttern werden ebenfalls erneuert.',
    ],
  },
  oilcap: {
    name: 'Öleinfülldeckel',
    material: 'Kunststoff mit Gummiring',
    what: 'Der Schraubdeckel vorn auf dem Ventildeckel, auf der Auslassseite.',
    purpose:
      'Er schließt die Öffnung für neues Öl. Er muss luftdicht sein, denn im Kurbelgehäuse herrscht etwas weniger Druck als außen.',
    note: 'Hier findet ein Käufer den ersten Hinweis: Gelber Schaum unter dem Deckel kommt von vielen Kurzstrecken oder von Kühlmittel im Öl.',
    wear: [
      ['Unruhiger Leerlauf und Zischen', 'Der Ring dichtet nicht mehr.'],
      ['Gelber Schaum darunter', 'Wasser im Öl.'],
    ],
    service: ['Nur SAE 10W-60 verwenden. Von der unteren bis zur oberen Marke des Peilstabs sind es etwa 1,3 l.'],
  },
  separator: {
    name: 'Ölabscheider',
    material: 'Kunststoffkasten mit Labyrinth',
    what: 'Ein Kasten auf dem Ventildeckel. Ein Schlauch führt von ihm zum Luftsammler.',
    purpose:
      'Gas, das an den Ringen vorbeikommt, sammelt sich unter dem Deckel. Im Labyrinth setzt sich sein Öl ab, und der Motor verbrennt das Gas noch einmal.',
    note: 'Der Unterdruck im Luftsammler saugt das Gas ab. Der Kasten hat keine beweglichen Teile, nur Wände, an denen das Öl haften bleibt.',
    wear: [
      ['Öl im Luftsammler', 'Der Abscheider ist voll Schlamm.'],
      ['Pfeifen und hoher Leerlauf', 'gerissener Schlauch.'],
    ],
    service: [
      'Fünf Schrauben M6 × 20 halten ihn.',
      'Die Gummidichtung darunter erneuern.',
      'Öl, das sich im Luftsammler gesammelt hat, läuft durch eine eigene Leitung in das Rohr des Peilstabs.',
    ],
  },
  oilreturn: {
    name: 'Ölrücklaufrohr',
    material: 'Stahlrohr mit kurzem Schlauch',
    what: 'Ein dünnes Rohr vom Abscheider hinunter zur Ölwanne. Es verläuft zwischen den beiden Abgaskrümmern.',
    purpose: 'Das aus dem Gas abgeschiedene Öl fließt darin zurück. Sonst würde der Motor es ansaugen und verbrennen.',
    note: 'Es liegt dicht an sehr heißen Rohren, darum ist es aus Stahl. Nur das kurze Verbindungsstück ist aus Gummi.',
    wear: [
      ['Öl im Ansaugtrakt', 'Das Rohr ist verstopft, und das Öl kann nicht zurück.'],
      ['Geruch nach verbranntem Öl', 'Der kurze Schlauch ist gerissen.'],
    ],
    service: [
      'Bei abgenommenem Deckel immer prüfen, ob es frei ist.',
      'Dazu gehören zwei Rohre und eine Hohlschraube mit Ringen 12 × 15 mm.',
    ],
  },
} satisfies Partial<BmwText['parts']>;
