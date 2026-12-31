import type { AudiText } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Motorblock aus Gusseisen',
    material: 'Grauguss mit nur 3 mm dicken Wänden',
    what: 'Das Rückgrat des Motors. Er enthält vier Bohrungen im Abstand von 88 mm, das Kühlmittel darum herum, fünf Wände für die Kurbelwelle und auf jeder Seite einen Tunnel für eine Ausgleichswelle.',
    purpose:
      'Die Verbrennung drückt den Zylinderkopf nach oben und die Kurbelwelle nach unten. Der Block hält beide zusammen: Die Kraft läuft von den Kopfschrauben durch die fünf Wände in die Hauptlagerdeckel. Das Kühlmittel führt die Wärme der Bohrungen ab.',
    note: 'Eisen ist schwerer als Aluminium, hält aber hohen Ladedruck ohne eigene Laufbuchsen aus. Um Gewicht zu sparen, gießt Audi die Wände nur etwa 3 mm dick. Auch der grobe Ölabscheider ist mit angegossen.',
    wear: [
      [
        'Blauer Rauch und steigender Ölverbrauch',
        'verschlissene Bohrungen oder festsitzende Kolbenringe lassen Öl durch.',
      ],
      ['Kühlmittelverlust ohne Pfütze', 'defekte Kopfdichtung oder ein Riss zwischen zwei Bohrungen.'],
    ],
    service: ['Der vordere Deckel und der hintere Flansch sind mit Flüssigdichtmittel an ihm befestigt (920243).'],
  },
  crank: {
    name: 'Kurbelwelle',
    material: 'Geschmiedeter Stahl, gehärtete Zapfen',
    what: 'Die Welle, die den Schub der Kolben in Drehung verwandelt. Die beiden äußeren Hubzapfen stehen oben, wenn die beiden inneren unten stehen.',
    purpose:
      'Jede Verbrennung drückt auf einen Hubzapfen, der 46,4 mm neben der Achse liegt. Dieser Hebel erzeugt das Drehmoment. Durch Bohrungen im Inneren kommt das Öl zu den Pleueln.',
    note: 'Vorn trägt eine feine Verzahnung an der Stirnseite die Hülse mit den Kettenrädern. Eine einzige Schraube durch den Schwingungsdämpfer spannt alles zusammen.',
    wear: [
      ['Dumpfes Klopfen unter Last', 'verschlissene Hauptlager, oft nach zu niedrigem Öldruck.'],
      ['Öl tropft zwischen Motor und Getriebe', 'der hintere Dichtring ist verhärtet.'],
    ],
  },
  mainbearings: {
    name: 'Hauptlagerschalen',
    material: 'Stahl mit weicher, bleifreier Schicht',
    what: 'Zehn Halbschalen um die fünf Hauptzapfen, dazu dünne Anlaufscheiben am mittleren.',
    purpose:
      'Die Kurbelwelle schwimmt darin auf einem Ölfilm und berührt nie Metall. Die Scheiben halten sie in Längsrichtung.',
    note: 'Die zwei bleifreien Schichten müssen viele Starts aushalten, denn der Motor schaltet an der Ampel ab. Die oberen Schalen haben eine Nut für das Öl.',
    wear: [
      ['Niedriger Öldruck im heißen Leerlauf', 'das Lagerspiel ist größer geworden.'],
      ['Metallglitzer im Öl', 'die Lagerschicht reibt sich ab.'],
    ],
  },
  caps: {
    name: 'Hauptlagerdeckel',
    material: 'Gusseisen, von unten und von der Seite verschraubt',
    what: 'Fünf kräftige Brücken, die die Kurbelwelle von unten im Block halten. Jede hat zwei große Schrauben von unten und je eine kleinere von beiden Seiten.',
    purpose:
      'Die Verbrennung will die Kurbelwelle mit mehreren Tonnen aus dem Block drücken. Die Deckel fangen diese Kraft auf und geben sie an den Block weiter. Zwischen Deckel und Welle liegt eine dünne Lagerschale mit einem Ölfilm.',
    note: 'Die seitlichen Schrauben verbinden die Deckel mit der Schürze des Blocks. Ohne sie würden die Deckel bei hohem Ladedruck wackeln. Beim BMW hält jeder Deckel mit nur zwei Schrauben.',
    wear: [
      ['Niedriger Öldruck im heißen Leerlauf', 'die Spalte in den Lagern sind größer geworden.'],
      ['Kurbelwelle lässt sich längs bewegen', 'verschlissene Anlaufscheiben am mittleren Lager.'],
    ],
  },
  pistons: {
    name: 'Kolben',
    material: 'Aluminiumguss, beschichtete Schäfte',
    what: 'Vier Kolben mit einer flachen Mulde im Boden und Taschen für die Ventile.',
    purpose:
      'Der Gasdruck drückt auf den Boden und geht über den Bolzen ins Pleuel. Die Mulde lenkt den Strahl des Einspritzventils zur Zündkerze.',
    note: 'Audi hat ihnen etwas mehr Spiel in der Bohrung gegeben, damit sie bei kaltem Motor weniger reiben. Eine Schicht auf dem Schaft schützt sie.',
    wear: [
      ['Klappern bei kaltem Motor, das verschwindet', 'zu viel Spiel zwischen Schaft und Bohrung.'],
      ['Gebrochener Steg zwischen zwei Ringen', 'Klopfen, oft bei niedriger Drehzahl mit vollem Ladedruck.'],
    ],
  },
  pins: {
    name: 'Kolbenbolzen',
    material: 'Stahl mit diamantartiger Schicht, Sicherungsringe',
    what: 'Vier hohle, schwarz glänzende Bolzen verbinden die Kolben mit den Pleueln. An jedem Ende sitzt ein Sicherungsring.',
    purpose: 'Durch sie geht die ganze Kraft der Verbrennung. Sie drehen sich frei im Kolben und im Pleuel.',
    note: 'Die meisten Motoren brauchen im Pleuel eine Buchse aus Bronze. Hier ist die Schicht, DLC genannt, so hart und glatt, dass der Bolzen direkt im Stahl läuft.',
    wear: [
      ['Leises doppeltes Klopfen im Leerlauf', 'verschlissener Bolzen oder verschlissenes Pleuelauge.'],
      ['Tiefer Kratzer in der Bohrung', 'ein Sicherungsring hat sich gelöst.'],
    ],
    service: ['Das Pleuel hat keine Buchse, die man ersetzen könnte (920243).'],
  },
  rings: {
    name: 'Kolbenringe',
    material: 'Stahl und Gusseisen, dreiteiliger Ölring',
    what: 'Zwei Ringe, die das Gas abdichten, und einer, der Öl abstreift, an jedem Kolben.',
    purpose:
      'Der Gasdruck presst den oberen Ring an die Bohrung. Der Ölring besteht aus zwei dünnen Stahlplättchen und einer Feder, die beide nach außen drückt.',
    note: 'Frühe Versionen dieser Motorenfamilie waren für ihren Ölverbrauch bekannt. Mit dieser Version kam der dreiteilige Ring, der das Öl besser zurückhält.',
    wear: [
      ['Der Ölstand sinkt schnell', 'der Ölring sitzt durch Ölkohle fest.'],
      ['Wenig Kompression in einem Zylinder', 'gebrochener Ring, verschlissene Bohrung oder undichtes Ventil.'],
    ],
    service: [
      'Die Stöße der drei Teile des Ölrings um je 120° versetzt einbauen (920163).',
      'Beide farbigen Enden der Feder müssen sichtbar sein und dürfen sich nicht überlappen (920163).',
    ],
  },
  rods: {
    name: 'Pleuel',
    material: 'Geschmiedeter Stahl, unten bruchgetrennt',
    what: 'Vier Pleuel zwischen Kolben und Kurbelwelle. Das untere Auge wird absichtlich entzweigebrochen, damit Pleuel und Deckel ohne jeden Spalt zusammenpassen.',
    purpose:
      'Sie machen aus Auf und Ab eine Drehung. Bei hohem Ladedruck ist der Schub der Verbrennung viel stärker als der Zug am oberen Totpunkt.',
    note: 'Das obere Ende ist trapezförmig: schmal über dem Bolzen, wo wenig zieht, und breit darunter, wo das Gas drückt.',
    wear: [
      ['Klopfen im Takt der Drehzahl', 'verschlissenes Pleuellager. Nicht weiterfahren.'],
      ['Verbogenes Pleuel', 'Kühlmittel oder Kraftstoff im Zylinder.'],
    ],
    service: ['Jeder Deckel passt nur zu seinem Pleuel und nur in einer Richtung. Vor dem Zerlegen beide markieren.'],
  },
  rodbearings: {
    name: 'Pleuellagerschalen',
    material: 'Stahl mit weicher Lagerschicht',
    what: 'Acht Halbschalen zwischen den unteren Augen der Pleuel und den Hubzapfen.',
    purpose:
      'Sie tragen den Schub der Verbrennung auf einem Ölfilm. Das Öl kommt von den Hauptlagern durch die Kurbelwelle.',
    note: 'Dieses Lager leidet zuerst, wenn Öl fehlt. Ein Turbomotor belastet es am stärksten bei niedriger Drehzahl mit vollem Ladedruck.',
    wear: [
      ['Deutliches Klopfen unter Last', 'verschlissene Schalen.'],
      ['Kupferfarbe im Ölfilter', 'die obere Schicht ist weg.'],
    ],
  },
  balancers: {
    name: 'Ausgleichswellen',
    material: 'Stahlwellen, zum Teil in Nadellagern',
    what: 'Zwei Wellen mit einseitigen Gewichten, eine auf jeder Seite des Blocks. Eine Kette treibt sie an, und ein Zahnradpaar lässt eine davon andersherum drehen.',
    purpose:
      'Sie drehen doppelt so schnell wie die Kurbelwelle, bis etwa 12.000 U/min. Ihre Gewichte gehen nach unten, wenn die Kolben nach oben ziehen, und löschen das Schütteln aus. Zur Seite hin heben sich die beiden Wellen gegenseitig auf.',
    note: 'Der BMW mit sechs Zylindern braucht nichts davon. Hier tragen Nadellager einen Teil der Last, das spart Kraftstoff. Das hintere Ende einer Welle treibt auch die Kühlmittelpumpe an.',
    wear: [
      ['Brummen oder Schütteln ab 3.000 U/min', 'nach einer Reparatur sind die Wellen versetzt eingebaut.'],
      ['Heulen vorn am Block', 'ein verschlissenes Nadellager.'],
    ],
    service: [
      'Ihre Stellung entscheidet, ob sie den Motor beruhigen oder schütteln. Nach den Marken in Audis Reparaturleitfaden einstellen.',
    ],
  },
  balancebearings: {
    name: 'Lager der Ausgleichswellen',
    material: 'Stahlnadeln in Kunststoffkäfigen, glatte Buchsen',
    what: 'Drei Lager für jede Ausgleichswelle: zwei mit Nadeln und vorn ein glattes.',
    purpose:
      'Sie halten die Wellen bei bis zu 12.000/min. Die Nadeln rollen, statt zu gleiten, und das kostet weniger Leistung.',
    note: 'Audi hat die Nadeln mit dieser Generation eingeführt. An welchen Stellen sie sitzen, ist in diesem Modell geschätzt.',
    wear: [
      ['Heulen an der Seite des Blocks', 'verschlissene Nadeln.'],
      ['Metall im Ölfilter', 'ein Käfig ist gebrochen.'],
    ],
    service: ['Audi schreibt nur, dass die Wellen „teilweise“ in Nadellagern laufen (920243).'],
  },
  damper: {
    name: 'Schwingungsdämpfer',
    material: 'Stahlnabe, Gummi, Eisenring mit Rillen',
    what: 'Die schwere Riemenscheibe am vorderen Ende der Kurbelwelle. Über sie läuft der Keilrippenriemen.',
    purpose:
      'Jede Verbrennung verdreht die Kurbelwelle ein wenig. Der Ring auf seiner Gummischicht schwingt dagegen und beruhigt sie.',
    note: 'Seine Schraube hat zwei Aufgaben: Sie hält die Scheibe und spannt die Räder aller Ketten an die Kurbelwelle.',
    wear: [
      ['Die Scheibe eiert', 'der Gummi hat sich gelöst.'],
      ['Der Riemen quietscht', 'verschlissene oder ölige Rillen.'],
    ],
    service: [
      'Ist er ab, sind die Kettenräder nicht mehr geklemmt. Beim Schwestermotor sichert Volkswagen sie sofort mit dem Werkzeug T10531.',
    ],
  },
  flywheel: {
    name: 'Zweimassenschwungrad',
    material: 'Stahl, lange Federn in Fett',
    what: 'Zwei schwere Stahlscheiben am hinteren Ende der Kurbelwelle mit langen, gebogenen Federn dazwischen. In den äußeren Zahnkranz greift der Anlasser.',
    purpose:
      'Die Kurbelwelle schiebt in Stößen, zwei pro Umdrehung. Die Federn schlucken sie, sodass die zweite Scheibe und das Getriebe gleichmäßig drehen. Ein Rad mit Platz für 60 Zähne, von denen zwei fehlen, zeigt dem Sensor die Stellung.',
    note: 'Vier kräftige Stöße bei niedriger Drehzahl schütteln ein Getriebe stärker als die sechs kleineren des BMW. Ohne die zwei Scheiben würde es bei 1.600 U/min und vollem Drehmoment rasseln und dröhnen.',
    wear: [
      ['Rasseln beim Abstellen', 'verschlissene Federn oder zu viel Spiel zwischen den Scheiben.'],
      ['Rupfen beim Anfahren', 'Fett auf der Kupplung oder ein müdes Schwungrad.'],
    ],
  },
  rearflange: {
    name: 'Hinterer Dichtflansch',
    material: 'Aluminium, Dichtring aus Gummi',
    what: 'Der Deckel über dem hinteren Ende der Kurbelwelle, mit einem runden Dichtring in der Mitte.',
    purpose:
      'Die Lippe des Rings läuft auf der Kurbelwelle. Sie hält das Öl im Motor und von Kupplung oder Wandler fern.',
    note: 'Flansch und Block sind mit Flüssigdichtmittel verbunden, nicht mit einer Dichtung.',
    wear: [
      ['Öl an der Fuge zum Getriebe', 'verschlissener Dichtring.'],
      ['Die Kupplung rutscht', 'Öl von hier ist auf sie gelangt.'],
    ],
    service: ['Mit Flüssigdichtmittel abgedichtet (920243). Vorher beide Flächen reinigen und trocknen.'],
  },
  jets: {
    name: 'Kolbenspritzdüsen',
    material: 'Stahlrohre an kleinen Körpern',
    what: 'Vier Düsen unten im Block, eine für jeden Kolben.',
    purpose:
      'Sie spritzen Öl von unten an den Kolbenboden. So bleibt er kühler, und der Motor klopft bei hoher Last nicht.',
    note: 'Sie haben einen eigenen Ölkanal, den ein Ventil absperren kann. So wird ein kalter Motor schneller warm.',
    wear: [
      ['Klopfen bei hoher Last', 'verstopfte oder verbogene Düse.'],
      ['Warnung und höchstens 4.000/min', 'kein Öldruck im Kanal der Düsen.'],
    ],
    service: [
      'Sie öffnen bei 0,9 bar, wenn das Ventil N522 keinen Strom hat (920243).',
      'In dieser Version müssen sie beim Einbau genau ausgerichtet werden (920163).',
    ],
  },
  upperpan: {
    name: 'Ölwanne Oberteil',
    material: 'Aluminium-Druckguss, Aluminiumschrauben',
    what: 'Ein steifer Rahmen unter dem Block. Er trägt die Ölpumpe und das Ventil für den Öldruck.',
    purpose:
      'Er schließt das Kurbelgehäuse und versteift den ganzen Motor, denn er ist auch mit den Hauptlagerdeckeln verschraubt.',
    note: 'Auch seine Schrauben sind aus Aluminium, das spart Gewicht. Solche Schrauben nimmt man in der Regel nur einmal.',
    wear: [
      ['Öl an der Fuge zum Block', 'beschädigtes Dichtmittel.'],
      ['Dröhnen bei bestimmten Drehzahlen', 'lose Schrauben.'],
    ],
    service: [
      'Mit Flüssigdichtmittel abgedichtet und mit Aluminiumschrauben befestigt (920243). Neue Schrauben nehmen.',
    ],
  },
  baffle: {
    name: 'Wabeneinsatz',
    material: 'Kunststoff',
    what: 'Eine Platte mit vielen Zellen zwischen der Kurbelwelle und dem Öl.',
    purpose: 'Sie beruhigt das Öl, das die Kurbelwelle aufwirbelt, und hält es in schnellen Kurven bei der Pumpe.',
    note: 'In ihr endet der Rücklauf des feinen Ölabscheiders. Ein Ventil darin schließt, wenn das Öl schwappt, damit keines angesaugt wird.',
    wear: [
      ['Öllampe in schnellen Kurven', 'zu wenig Öl oder ein gebrochener Einsatz.'],
      ['Öl in den Ansaugrohren', 'das Rücklaufventil schließt nicht.'],
    ],
  },
  lowerpan: {
    name: 'Ölwanne Unterteil',
    material: 'Kunststoff, Gummidichtung, Stahlschrauben',
    what: 'Die leichte Wanne am tiefsten Punkt des Motors, mit der Ablassschraube und dem Geber für den Ölstand.',
    purpose: 'Sie enthält das Öl, aus dem die Pumpe saugt. Rippen verhindern, dass der Kunststoff brummt.',
    note: 'Auch die Ablassschraube ist aus Kunststoff und dreht wie ein Bajonett. Hier dichtet eine Gummidichtung, kein Dichtmittel.',
    wear: [
      ['Tropfen nach dem Ölwechsel', 'die alte Ablassschraube wurde wieder benutzt.'],
      ['Riss nach dem Aufsetzen', 'Kunststoff verbeult nicht. Die Wanne ersetzen.'],
    ],
    service: [
      '5,2 Liter Öl mit Filterwechsel, freigegeben nach VW 502 00 oder VW 504 00 (Audis Tabelle von 2017 für CYMC).',
      'Erster Ölwechsel nach 10.000 Meilen (16.000 km) oder 1 Jahr, je nachdem, was zuerst kommt (Audi USA, 2017).',
    ],
  },
  oilpump: {
    name: 'Ölpumpe',
    material: 'Aluminiumdruckguss, eigener Kettentrieb',
    what: 'Eine Zahnradpumpe in der Ölwanne mit Ansaugrohr und Sieb. Eines der beiden Zahnräder lässt sich seitlich verschieben, sodass die Zähne mehr oder weniger überlappen.',
    purpose:
      'Sie schickt Öl zu den Lagern, den Nockenwellen, den Kettenspannern und dem Turbolader. Je weniger die Räder überlappen, desto weniger Öl bewegen sie. So liefert die Pumpe nur so viel, wie der Motor braucht.',
    note: 'Sie kennt zwei Druckstufen. Bei niedriger Drehzahl und Last genügt die untere und spart Kraftstoff. Für mehr schaltet das Steuergerät ein Ventil um, und der Druck steigt.',
    wear: [
      ['Rote Öllampe', 'sofort anhalten. Zu wenig Öl, verstopftes Sieb oder verschlissene Pumpe.'],
      ['Rasselnde Kette und niedriger Druck', 'Ölschlamm im Sieb.'],
    ],
    service: ['Audis Heft 920243 zeigt sie zerlegt. Verschleißgrenzen nennt es nicht.'],
  },
  pickup: {
    name: 'Ölansaugrohr',
    material: 'Kunststoffrohr, feines Sieb',
    what: 'Ein Rohr, das von der Ölpumpe zur tiefsten Stelle der Wanne führt.',
    purpose: 'Durch dieses Rohr saugt die Pumpe das ganze Öl. Ein Sieb an seiner Öffnung hält gröberen Schmutz zurück.',
    note: 'Seine Öffnung muss immer unter Öl liegen. Deshalb hat Audi bei dieser Version die Ölmenge zwischen den beiden Marken erhöht.',
    wear: [
      ['Wenig Druck bei hoher Drehzahl', 'Ölschlamm im Sieb.'],
      ['Schaum im Öl', 'durch einen Riss im Rohr kommt Luft.'],
    ],
  },
  pressurevalve: {
    name: 'Öldruckventil N428',
    material: 'Magnetventil',
    what: 'Ein kleines Ventil vorn am Oberteil der Ölwanne. Seine genaue Lage ist in diesem Modell geschätzt.',
    purpose:
      'Es leitet Öl zum Steuerkolben der Pumpe und schaltet so zwischen der niedrigen und der hohen Druckstufe um.',
    note: 'Das Steuergerät nutzt die niedrige Stufe bei geringer Last, um Kraftstoff zu sparen, und die hohe für volle Leistung.',
    wear: [
      ['Öldruck immer hoch', 'Ventil ohne Strom oder klemmt.'],
      ['Fehlercode für den Öldruck', 'Schmutz im Ventil oder ein gebrochenes Kabel.'],
    ],
    service: ['Beim Schwestermotor kommt es vor dem unteren Steuerdeckel heraus.'],
  },
  bracket: {
    name: 'Aggregatehalter',
    material: 'Aluminium-Druckguss',
    what: 'Ein kräftiger Halter auf der Einlassseite mit vielen Kanälen im Inneren.',
    purpose:
      'Er trägt Ölfilter, Ölkühler und Riemenspanner. Das Öl der Pumpe fließt durch ihn zum Filter und zurück in den Block.',
    note: 'Drei elektrische Teile sind hineingeschraubt: die Öldruckschalter F22 und F378 und das Ventil N522 für die Kolbenspritzdüsen.',
    wear: [
      ['Öl an der Seite des Blocks', 'die Dichtung unter dem Halter ist undicht.'],
      ['Öllampe im Leerlauf', 'ein Schalter oder sein Stecker ist defekt. Zuerst den Druck messen.'],
    ],
    service: ['F378 schaltet bei 0,5 bis 0,8 bar, F22 bei 2,3 bis 3,0 bar (920243).'],
  },
  oilfilter: {
    name: 'Ölfilter',
    material: 'Stahldose mit gefaltetem Papier',
    what: 'Eine schwarze Dose oben auf dem Halter, mit einem Sechskant für den Schlüssel.',
    purpose:
      'Alles Öl geht durch sein Papier, bevor es zu den Lagern kommt. Ein Ventil hält das Öl in den Kanälen, wenn der Motor steht.',
    note: 'Man wechselt ihn von oben. Beim Lösen öffnet sich ein Ablauf, und das Öl läuft in die Wanne zurück. So geht nichts daneben.',
    wear: [
      ['Öl am Rand der Dose', 'alte Dichtung vergessen oder Filter nicht fest.'],
      ['Rasseln nach jedem Start', 'das Ventil im Filter ist undicht.'],
    ],
    service: ['Bei jedem Ölwechsel ersetzen.'],
  },
  oilcooler: {
    name: 'Ölkühler',
    material: 'Gestapelte Aluminiumplatten',
    what: 'Ein Block aus dünnen Platten am Halter. Dazwischen fließen abwechselnd Öl und Kühlmittel.',
    purpose:
      'Er entzieht dem Öl bei hoher Last Wärme. Nach dem Kaltstart schicken die Drehschieber erst dann Kühlmittel hierher, wenn der Motor warm ist.',
    note: 'Öl und Kühlmittel treffen sich nie, obwohl weniger als ein Millimeter Metall dazwischenliegt.',
    wear: [
      ['Öl im Kühlmittel', 'eine Platte ist gerissen.'],
      ['Kühlmittel tropft vom Halter', 'gealterte Dichtungen.'],
    ],
  },
} satisfies Partial<AudiText['parts']>;
