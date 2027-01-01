import type { BmwText } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Motorblock aus Gusseisen',
    material: 'Grauguss, Bohrungen direkt im Eisen gehont',
    what: 'Das Rückgrat des Motors. Er hat sechs Bohrungen von 87 mm in einer Reihe, nur 91 mm voneinander entfernt, und sieben Wände, die die Kurbelwelle tragen.',
    purpose:
      'Die Verbrennung drückt den Kopf nach oben und die Kurbelwelle nach unten. Die Last läuft von den Kopfschrauben durch die sieben Wände in die Hauptlagerdeckel. Kühlmittel führt die Wärme der Bohrungen ab.',
    note: 'Die meisten sportlichen Motoren haben einen Block aus Aluminium. Dieser ist aus Eisen und wiegt etwa 48 kg, bleibt aber bei 8.000 U/min steif. Zwischen zwei Bohrungen stehen nur 4 mm Eisen.',
    wear: [
      [
        'Blauer Rauch nach langem Schiebebetrieb',
        'Verschlissene Bohrungen oder festsitzende Kolbenringe lassen Öl durch.',
      ],
      ['Kühlmittelverlust ohne Pfütze', 'Kopfdichtung defekt oder Riss zwischen zwei Bohrungen.'],
    ],
    service: [
      'Serienkolben messen 86,965 mm. Der Teilekatalog nennt auch Kolben mit einer Zwischenstufe und mit 0,20 mm Übermaß für nachgearbeitete Bohrungen.',
      'Drei Klopfsensoren und der Kurbelwellen-Sensor sitzen auf der Einlassseite.',
    ],
  },
  crank: {
    name: 'Kurbelwelle',
    material: 'Geschmiedeter Stahl, gehärtete Zapfen',
    what: 'Eine geschmiedete Welle mit sechs Kröpfungen, paarweise um 120° versetzt, und zwölf Gegengewichten. Sieben Hauptlager von 60 mm tragen sie.',
    purpose:
      'Die Pleuel drücken auf Zapfen, die 45,5 mm außerhalb der Mitte sitzen. Dieser Hebel macht aus ihrer Kraft ein Drehmoment, das hinten über das Schwungrad hinausgeht.',
    note: 'Eine lange Welle verdreht sich bei jedem Arbeitstakt ein wenig. Bei hoher Drehzahl kann daraus eine gefährliche Schwingung werden. Darum steckt vorn in der Riemenscheibe ein Dämpfer.',
    wear: [
      ['Tiefes Klopfen unter Last', 'verschlissene Pleuel- oder Hauptlager. Motor abstellen und Öldruck prüfen.'],
      ['Metallflitter im Öl', 'Eine Lagerschale löst sich auf.'],
    ],
    service: [
      'Hauptzapfen 60 mm, Pleuelzapfen 49 mm. Es gibt Schalen für Wellen, die um 0,25 mm nachgeschliffen sind.',
      'Das Längsspiel beträgt 0,08 bis 0,16 mm und wird vom Passlager bestimmt.',
      'Das Geberrad für den Drehzahlsensor ist an das letzte Gegengewicht geschraubt. Seine drei Schrauben werden erneuert.',
    ],
  },
  mainbearings: {
    name: 'Hauptlagerschalen',
    material: 'Stahl mit weicher Lagerschicht',
    what: 'Vierzehn Halbschalen um die sieben Hauptzapfen. Das Paar am sechsten Lager von vorn hat auf beiden Seiten einen Bund.',
    purpose:
      'Die Kurbelwelle schwimmt darin auf einem Ölfilm und berührt nie das Metall. Der Bund hält sie in Längsrichtung, wenn der Fahrer die Kupplung tritt.',
    note: 'Nuten und Löcher in den oberen Schalen leiten das Öl in die Kurbelwelle weiter, die es zu den Pleuellagern bringt. Bei Ölmangel laufen darum die Pleuel zuerst trocken.',
    wear: [
      ['Niedriger Öldruck im warmen Leerlauf', 'Das Lagerspiel ist zu groß geworden.'],
      ['Kurbelwelle lässt sich längs verschieben', 'Der Bund am sechsten Lager ist verschlissen.'],
    ],
    service: [
      'Das Lagerspiel beträgt 0,02 bis 0,05 mm.',
      'Die Schalen sind nach Farben sortiert: Gelb, Grün und Weiß. Die Zeichen an Block und Kurbelwelle sagen, welche wohin gehört.',
    ],
  },
  caps: {
    name: 'Hauptlagerdeckel',
    material: 'Stahl, je zwei Schrauben',
    what: 'Sieben Deckel, die die Lager der Kurbelwelle von unten schließen. Jeder hält eine halbe Lagerschale und hat zwei lange Schrauben.',
    purpose:
      'Sie halten die Kurbelwelle fest, während die Verbrennung sie nach unten drückt. Die Schrauben spannen so stark, dass sich die Fuge nie öffnet.',
    note: 'Jeder Deckel wurde zusammen mit seinem Platz im Block bearbeitet. Er passt nur dort und nur in einer Richtung. Darum die Reihenfolge der Deckel nicht vertauschen.',
    wear: [
      ['Niedriger Öldruck im warmen Leerlauf', 'Das Lagerspiel ist zu groß geworden.'],
      ['Rumpeln von unten', 'verschlissenes Lager oder lockerer Deckel.'],
    ],
    service: [
      'Vierzehn Schrauben M10 × 80 halten die Deckel. Das Drehmoment steht in BMWs Reparaturanleitung; keine frei zugängliche Quelle bestätigt es.',
    ],
  },
  pistons: {
    name: 'Kolben',
    material: 'Aluminiumguss, Hemd mit Graphit beschichtet',
    what: 'Sechs leichte Kolben von je etwa 470 g. Vier Taschen im Boden lassen Platz für die Ventile.',
    purpose:
      'Der Gasdruck wirkt auf den Boden und geht durch den Bolzen in das Pleuel. Das kurze Hemd führt den Kolben. Öl, das von unten spritzt, nimmt Wärme mit.',
    note: 'Bei 8.000 U/min legt jeder Kolben im Mittel 24 m pro Sekunde zurück. Darum ist er so leicht. Der Diesel dreht nur etwa halb so schnell.',
    wear: [
      ['Rasseln im kalten Zustand, das nachlässt', 'zu viel Spiel zwischen Hemd und Bohrung.'],
      ['Löcher oder geschmolzene Kanten am Boden', 'Klopfen oder zu mageres Gemisch.'],
    ],
    service: [
      'Durchmesser 86,965 mm, Prägung S54 B32.',
      'Der Pfeil auf dem Boden zeigt zur Vorderseite des Motors.',
      'Beim Einbau muss ein Werkzeug die Ringe zusammendrücken.',
    ],
  },
  pins: {
    name: 'Kolbenbolzen',
    material: 'Gehärteter Stahl, 21 mm',
    what: 'Sechs hohle Bolzen, die Kolben und Pleuel verbinden. Ein Drahtring an jedem Ende hält sie in ihrer Lage.',
    purpose:
      'Sie übertragen die ganze Kraft der Verbrennung vom Kolben auf das Pleuel. Sie sind schwimmend gelagert, drehen sich also in beiden und verschleißen gleichmäßig.',
    note: 'Das Loch wird zu beiden Enden hin weiter. Das spart Gewicht, wo der Bolzen wenig trägt, denn bei 8.000 U/min zählt jedes Gramm.',
    wear: [
      ['Helles doppeltes Ticken im Leerlauf', 'zu viel Spiel zwischen Bolzen und Pleuel.'],
      ['Tiefe Riefe längs der Bohrung', 'Ein Drahtring ist herausgesprungen.'],
    ],
    service: ['Der Bolzen hat 21 mm Durchmesser.', 'Jeder Bolzen hat zwei Sicherungsringe, zusammen zwölf.'],
  },
  rings: {
    name: 'Kolbenringe',
    material: 'Stahl und Gusseisen, zwei dichten, einer für das Öl',
    what: 'Drei Ringe um jeden Kolben. Die oberen zwei sind 1,2 und 1,5 mm hoch und dichten das Gas ab, der unterste ist 2 mm hoch und streift Öl ab.',
    purpose:
      'Der Gasdruck gelangt hinter den obersten Ring und presst ihn an die Bohrung. So dichtet er unter Last am besten. Die Ringe leiten auch Wärme in den Block.',
    note: 'Dünne Ringe wiegen wenig und flattern bei hoher Drehzahl nicht. Der Diesel hat kräftigere, weil er etwa den doppelten Druck abdichten muss.',
    wear: [
      ['Ölverbrauch und blauer Rauch', 'Ölring verschlissen oder durch Ölkohle fest.'],
      ['Wenig Kompression in einem Zylinder', 'gebrochener Ring, verschlissene Bohrung oder undichtes Ventil.'],
    ],
    service: [
      'Von oben nach unten: Rechteckring 1,2 mm, Nasenring 1,5 mm, Dachfasenring für das Öl 2 mm mit Schlauchfeder dahinter.',
    ],
  },
  rods: {
    name: 'Pleuel',
    material: 'Geschmiedeter Stahl, große Augen bruchgetrennt',
    what: 'Sechs schlanke Pleuel, 139 mm von Loch zu Loch. Das große Auge wird absichtlich zerbrochen. So passen Pleuel und Deckel zusammen wie die Hälften eines gebrochenen Steins.',
    purpose:
      'Sie machen aus dem Auf und Ab der Kolben eine Drehung. Bei hoher Drehzahl ist der Zug am oberen Totpunkt die größte Last, und zwei Schrauben müssen ihn halten.',
    note: 'BMW baute zwei Ausführungen. Frühe Motoren haben Schrauben M11 mit Zwölfkant. Ab dem 13. Dezember 2002 sind es M10 mit Torx E12, die anders angezogen werden.',
    wear: [
      ['Leises Klopfen bei 2.000 bis 3.000 U/min', 'verschlissene Pleuellager. Nicht weiterfahren.'],
      ['Deckel sitzt nicht bündig', 'Pleuel und Deckel gehören nicht zusammen.'],
    ],
    service: [
      'Schrauben M11 × 1,25: 5 Nm, 30 Nm, dann 70°. Sie dürfen am selben Platz wiederverwendet werden (BMW-Mitteilung SI B11 04 04).',
      'Schrauben M10 × 1,25: 5 Nm, 30 Nm, dann 105°, das Ganze dreimal, dazwischen etwa eine Umdrehung lösen. Immer neue nehmen (dieselbe Mitteilung).',
      'Pleuel und Deckel tragen dieselbe Nummer. Alle sechs Pleuel müssen aus einer Gewichtsklasse von ±4 g stammen.',
    ],
  },
  rodbearings: {
    name: 'Pleuellagerschalen',
    material: 'Stahl mit weicher Lagerschicht',
    what: 'Zwölf Halbschalen zwischen Pleueln und Pleuelzapfen. Laut Mitteilung sitzen die blauen im Pleuel und die roten im Deckel.',
    purpose:
      'Öl aus der Kurbelwelle bildet darin einen Film, der das Pleuel trägt. Er nimmt den Druck der Verbrennung und den Zug des Kolbens auf, 133-mal pro Sekunde.',
    note: 'Sie sind die bekannteste Schwachstelle dieses Motors. BMW hat sie in einer Serviceaktion bei Autos ersetzt, die von Februar 2001 bis Mai 2003 gebaut wurden.',
    wear: [
      ['Leises Klopfen bei 2.000 bis 3.000 U/min', 'verschlissene Schalen. Nicht weiterfahren.'],
      ['Kupfer im Ölfilter', 'Die oberste Schicht ist abgetragen.'],
    ],
    service: [
      'Sie lassen sich bei eingebautem Motor von unten wechseln. Dafür wird der Vorderachsträger um etwa 100 mm abgesenkt.',
      'Reihenfolge, um an die Schrauben zu kommen: Zylinder 1 und 6, dann 3 und 4, dann 2 und 5. Die Kurbelwelle nur im Uhrzeigersinn drehen.',
      'BMW verlangt danach 1.200 Meilen Einfahren mit höchstens 5.500 U/min.',
    ],
  },
  jets: {
    name: 'Kolbenspritzdüsen',
    material: 'Stahlröhrchen, je eine Schraube',
    what: 'Sechs kleine Düsen im Kurbelgehäuse, je eine unter jedem Zylinder. Jede ist an den Hauptölkanal geschraubt.',
    purpose:
      'Sie spritzen Öl an die Unterseite der Kolben. Das Öl nimmt Wärme vom Boden mit und tropft in die Wanne zurück.',
    note: 'Ein Kolben dieses Motors leistet bei Volllast über 40 kW. Das Aluminium würde weich, wenn nur die Ringe die Wärme abführten.',
    wear: [
      ['Schaden an nur einem Kolben', 'Seine Düse ist verstopft oder verbogen.'],
      ['Niedriger Öldruck nach einer Reparatur', 'Eine Düse ist locker oder fehlt.'],
    ],
    service: ['Sechs Schrauben M6 × 16 halten sie.', 'Bei Arbeiten an den Pleueln von unten die Düsen nicht berühren.'],
  },
  rearseal: {
    name: 'Hinterer Kurbelwellendichtring',
    material: 'Aluminiumdeckel, Dichtring 90 × 110 × 12 mm',
    what: 'Ein Deckel am hinteren Ende des Blocks mit einem Gummiring, der auf dem Flansch der Kurbelwelle liegt.',
    purpose:
      'Er hält das Öl im Motor, während sich die Kurbelwelle dreht. Eine Feder drückt die Lippe des Rings an den Stahl.',
    note: 'Wanne und Deckel haben eine gemeinsame Fuge. Wo Deckel, Block und Wanne zusammentreffen, dichtet die dünne Dichtung allein nicht. Dort gehört Dichtmasse hin.',
    wear: [
      ['Öl tropft zwischen Motor und Getriebe', 'Die Lippe ist hart oder hat eine Rille eingeschliffen.'],
      ['Kupplung rutscht und riecht', 'Öl von diesem Ring ist auf die Scheibe gelangt.'],
    ],
    service: ['Der Deckel hat eine Stahldichtung und sechs Schrauben, vier M6 × 25 und zwei M8 × 28.'],
  },
  mounts: {
    name: 'Motorlager',
    material: 'Aluminiumarme, Gummi mit Flüssigkeit',
    what: 'Zwei Arme an den Seiten des Blocks. Jeder ruht auf einem Gummilager auf dem Vorderachsträger.',
    purpose:
      'Sie tragen den Motor und halten sein Zittern vom Auto fern. Die Flüssigkeit darin strömt durch einen engen Kanal und bremst große Bewegungen.',
    note: 'Ein Reihensechszylinder ist ausgewogen, darum haben es die Lager leichter als beim Diesel mit seinen vier Zylindern. Das Drehmoment beim scharfen Anfahren belastet sie trotzdem.',
    wear: [
      ['Schlag beim Anfahren', 'gerissenes Gummi.'],
      ['Zittern im Leerlauf und ein dunkler nasser Fleck', 'Die Flüssigkeit ist ausgelaufen.'],
    ],
    service: [
      'BMWs Mitteilung zu den Pleuellagern senkt den Achsträger unter den Lagern ab, während eine Traverse den Motor von oben hält.',
    ],
  },
  damper: {
    name: 'Schwingungsdämpfer',
    material: 'Stahl, Gummiring, Rillen für zwei Riemen',
    what: 'Die schwere Riemenscheibe vorn auf der Kurbelwelle. Ein Gummiband verbindet ihren Kranz mit der Nabe.',
    purpose:
      'Der Kranz schwingt gegen das Verdrehen der Kurbelwelle und beruhigt sie. Seine Rillen treiben außerdem beide Keilrippenriemen an.',
    note: 'In der Mitte sitzt keine einzelne große Schraube. Vier Schrauben mit Winkelanzug halten ihn, darum kommt BMW mit weniger Kraft aus als bei seinen anderen Sechszylindern.',
    wear: [
      ['Gummikrümel hinter der Scheibe', 'Der Dämpfer löst sich auf. Sofort ersetzen.'],
      ['Der Kranz eiert', 'Das Gummi hat sich gelöst.'],
    ],
    service: [
      'Vier Torx-Schrauben M12 × 1,5 × 110 werden nach Winkel angezogen und erneuert.',
      'Ein Dorn am hinteren Ende hält die Kurbelwelle fest, wenn Kolben 1 oben steht.',
    ],
  },
  flywheel: {
    name: 'Zweimassenschwungrad',
    material: 'Stahl, lange Federn in Fett',
    what: 'Zwei schwere Scheiben hintereinander, verbunden durch lange Federn. Um die vordere läuft der Zahnkranz für den Anlasser.',
    purpose:
      'Es trägt die Kurbelwelle von einem Arbeitstakt zum nächsten. Federn und ein Flüssigkeitsdämpfer schlucken die Stöße der Verbrennung, bevor sie das Getriebe erreichen.',
    note: 'Ein Sechszylinder zündet dreimal pro Umdrehung und braucht weniger Schwungmasse als der V2 mit seinen zwei ungleichen Takten. So dreht der Motor leichter hoch.',
    wear: [
      ['Klopfen beim Abstellen', 'verschlissene Federn im Schwungrad.'],
      ['Rupfen beim Anfahren', 'zu viel Spiel zwischen den beiden Scheiben.'],
    ],
    service: [
      'Acht Schrauben M12 × 1,5 × 50 halten es an der Kurbelwelle. Dank drei Stiften passt es nur in einer Stellung.',
      'Ein Lager von 15 × 32 × 10 mm führt die Getriebewelle.',
    ],
  },
  clutch: {
    name: 'Kupplung',
    material: 'Stahl, Reibbeläge, Membranfeder',
    what: 'Die Kupplungsscheibe und die Druckplatte mit ihrem Deckel, hinten an das Schwungrad geschraubt.',
    purpose:
      'Die Membranfeder presst die Scheibe an das Schwungrad, und das Getriebe dreht sich mit dem Motor. Das Pedal hebt die Platte ab und trennt beide.',
    note: 'Sie arbeitet trocken. Öl vom hinteren Kurbelwellendichtring ist ihr größter Feind. Darum diesen Ring ansehen, wenn die Kupplung ausgebaut ist.',
    wear: [
      ['Drehzahl steigt, aber das Auto wird nicht schneller', 'Beläge verschlissen, die Kupplung rutscht.'],
      ['Kratzen beim Schalten', 'Die Kupplung trennt nicht ganz.'],
    ],
    service: [
      'Die Scheibe auf dem kleinen Lager zentrieren, bevor der Deckel festgezogen wird. Sonst lässt sich das Getriebe nicht aufschieben.',
    ],
  },
  pan: {
    name: 'Ölwanne',
    material: 'Aluminiumguss',
    what: 'Die Wanne unter dem Motor, die das Öl enthält. Vorn, wo die Vorderachse verläuft, ist sie flach, hinten tief.',
    purpose:
      'Aus allen Lagern tropft Öl hierher zurück, beruhigt sich und gibt seine Luftblasen ab. Die Wanne versteift den Motor außerdem von unten.',
    note: 'Der Vorderachsträger verläuft direkt darunter. Darum lässt sich die Wanne erst herausnehmen, wenn der Träger abgesenkt ist.',
    wear: [
      ['Tropfen unter dem Auto', 'lockere Ablassschraube oder beschädigte Dichtung.'],
      ['Der Ölstand fällt schnell', 'Nach einem Aufsetzer auf der Straße nach einem Riss suchen.'],
    ],
    service: [
      'Schrauben M6: 10 Nm (BMW-Mitteilung SI B11 04 04).',
      'Die drei Schrauben links beim Rücklaufschlauch sind 5 mm länger als die anderen.',
      'Nach dem Ausbau der Wanne 6,5 l Öl einfüllen.',
    ],
  },
  pangasket: {
    name: 'Ölwannendichtung',
    material: 'Dünnes Blech mit Dichtsicken',
    what: 'Eine flache Dichtung zwischen Wanne und Motor. Sie läuft über die Fugen von Block, Steuergehäuse und hinterem Deckel.',
    purpose:
      'Sie hält das Öl am ganzen Rand der Wanne zurück. Die Schrauben pressen sie gleichmäßig, darum muss der Rand sauber und eben sein.',
    note: 'An diesem Rand treffen mehrere Gussteile zusammen, und winzige Stufen bleiben dazwischen. Die Dichtung kann sie nicht füllen, darum kommt dort etwas Dichtmasse hin.',
    wear: [
      ['Öl am Rand der Wanne', 'verhärtete Dichtung oder lockere Schrauben.'],
      ['Öl nur an den Ecken', 'An den Fugen fehlt Dichtmasse.'],
    ],
    service: [
      'Immer eine neue Dichtung einbauen.',
      'BMW legt auf die Fugen am Steuergehäuse und am hinteren Ende eine Raupe Dichtmasse, 3 mm breit und 2 mm hoch.',
    ],
  },
  pancover: {
    name: 'Deckel des Ölsumpfs',
    material: 'Aluminiumguss mit Kühlrippen',
    what: 'Ein zweiter Deckel, der den tiefen hinteren Teil der Ölwanne von unten schließt. In ihm sitzt die Ablassschraube.',
    purpose:
      'Durch ihn erreicht man den Ansaugpunkt der Ölpumpe, ohne die ganze Wanne abzunehmen. Seine Rippen geben Wärme an die Luft unter dem Auto ab.',
    note: 'Nur wenige Motoren haben eine Wanne, die sich unten öffnen lässt. Hier versperrt der Achsträger den Weg, darum spart dieser Deckel viel Arbeit.',
    wear: [
      ['Tropfen an der Ablassschraube', 'ausgeleiertes Gewinde oder alter Dichtring.'],
      ['Öl rund um den Deckel', 'Seine Dichtung ist verhärtet.'],
    ],
    service: [
      'Die Dichtung jedes Mal erneuern. Ihre Teilenummer änderte sich im April 2003.',
      'Ablassschraube M12 × 1,5 mit neuem Ring 12 × 17 mm.',
      'Ein Ölwechsel mit Filter braucht 5,5 l.',
    ],
  },
  oilpump: {
    name: 'Zweistufige Ölpumpe',
    material: 'Aluminium-Druckguss, eigener Kettenantrieb',
    what: 'Eine doppelte Pumpe vorn in der Ölwanne. Eine Stufe versorgt den Motor, die andere leert den vorderen Teil der Wanne.',
    purpose:
      'Die große Stufe drückt das Öl durch den Filter zu allen Lagern. Die kleine fördert Öl von vorn in den tiefen Teil.',
    note: 'In schnellen Kurven oder beim harten Bremsen schwappt das Öl nach vorn, und eine normale Pumpe würde Luft ziehen. Die zweite Stufe verhindert das.',
    wear: [
      ['Öllampe flackert in Kurven', 'zu wenig Öl oder lockeres Saugrohr.'],
      ['Wenig Druck bei jeder Drehzahl', 'verschlissene Pumpe oder verschlissene Lager.'],
    ],
    service: [
      'Die Mutter des Rads hat Linksgewinde: zum Lösen im Uhrzeigersinn drehen. Mit 25 Nm festziehen (BMW-Mitteilung SI B11 04 04).',
      'Das Ventil, das den Druck begrenzt, sitzt in der Pumpe.',
    ],
  },
  pumpchain: {
    name: 'Kette der Ölpumpe',
    material: 'Einfachrollenkette, Spanner aus Kunststoff',
    what: 'Eine kurze Kette von der Nase der Kurbelwelle hinunter zur Ölpumpe, daneben ein federnder Schuh aus Kunststoff.',
    purpose: 'Sie treibt beide Stufen der Pumpe an. Der Schuh drückt auf das lose Trum und hält die Kette ruhig.',
    note: 'Sie liegt hinter der Steuerkette, darum muss zum Wechsel das Steuergehäuse ab. Die Pumpe allein lässt sich ohne das ausbauen.',
    wear: [
      ['Rasseln vorn unten', 'verschlissener Schuh oder gelängte Kette.'],
      ['Öllampe bleibt an und gar kein Druck', 'Kette oder Mutter der Pumpe hat sich gelöst.'],
    ],
    service: [
      'Bevor das Rad abgenommen wird, die Kette mit einem Draht hochhalten. Sonst kann der Spanner aus Kunststoff brechen.',
    ],
  },
  oilpipes: {
    name: 'Ölansaugrohre',
    material: 'Stahlrohre mit Sieben',
    what: 'Drei Rohre in der Wanne: ein dickes, das die Pumpe von hinten versorgt, und zwei, die Öl von vorn nach hinten bringen.',
    purpose:
      'Siebe an den Öffnungen halten groben Schmutz von der Pumpe fern. Sie sitzen dicht über dem Boden, wo sich das Öl zuletzt sammelt.',
    note: 'Ein normaler Motor braucht ein Rohr. Dieser saugt an beiden Enden der Wanne an, für das Bremsen und das Beschleunigen auf der Rennstrecke.',
    wear: [
      ['Öldruck kommt nach dem Start spät', 'An einem alten Dichtring wird Luft angesaugt.'],
      ['Druck fällt bei hoher Drehzahl', 'Das Sieb ist verstopft.'],
    ],
    service: [
      'Wo das Saugrohr in die Pumpe geht, einen neuen Dichtring einbauen.',
      'Zwei Schrauben M6 × 16 halten die Halter.',
    ],
  },
  dipstick: {
    name: 'Ölpeilstab',
    material: 'Stahlrohr, Griff aus Kunststoff',
    what: 'Ein dünnes Rohr auf der Einlassseite des Blocks mit dem Peilstab darin. Es endet in der Ölwanne.',
    purpose:
      'Die Marken am Stab zeigen, wie viel Öl in der Wanne ist. Drei kleine Ringe dichten Rohr und Stab ab, damit keine Luft eindringt.',
    note: 'Das Rohr bringt auch Öl zurück, das sich im Luftsammler gesammelt hat. Ein Ventil in dieser Leitung öffnet nur bei stehendem Motor.',
    wear: [
      ['Unruhiger Leerlauf und ein Pfeifen', 'Luft dringt ein, weil ein Dichtring fehlt.'],
      ['Öl am Fuß des Rohrs', 'Sein Ring ist verhärtet.'],
    ],
    service: [
      'Zwischen den beiden Marken liegen etwa 1,3 l.',
      'Warm messen: 15 s im Leerlauf laufen lassen, abstellen und eine Minute warten.',
      'Den Ring erneuern, wenn das Rohr ausgebaut war.',
    ],
  },
  oilfilter: {
    name: 'Ölfiltergehäuse',
    material: 'Aluminium-Druckguss mit Thermostat',
    what: 'Ein stehendes Gehäuse auf der Einlassseite mit einem Deckel oben. Ein Thermostat am Fuß entscheidet, ob das Öl durch den Kühler läuft.',
    purpose:
      'Alles Öl der Pumpe geht hier hindurch, bevor es ein Lager erreicht. Über 95 °C gibt der Thermostat den Weg zum Kühler hinter dem Stoßfänger frei.',
    note: 'Der S54 braucht ungewöhnlich dickes Öl, 10W-60, dessen Film auch bei großer Hitze hält. Orange Leuchten am Drehzahlmesser bitten um Geduld, solange es kalt ist.',
    wear: [
      ['Öl am Fuß des Gehäuses', 'verhärtete Dichtung zum Block.'],
      ['Das Öl wird auf der Rennstrecke zu heiß', 'Der Thermostat bleibt zu.'],
    ],
    service: [
      'Hier wird der Öldruck gemessen: Ein Adapter ersetzt die lange Schraube des Deckels.',
      'Motoröl: SAE 10W-60.',
      'Der Druckschalter hat ein Gewinde M12 × 1,5.',
    ],
  },
  filterelement: {
    name: 'Ölfiltereinsatz',
    material: 'Gefaltetes Papier mit Enden aus Filz',
    what: 'Ein runder Papierfilter, der im Gehäuse steht. Die Schraube des Deckels geht durch seine Mitte.',
    purpose: 'Das Öl fließt von außen durch die Falten nach innen. Das Papier hält Metall, Ruß und Schmutz zurück.',
    note: 'Den alten bei jedem Ölwechsel aufschneiden. Kupferteilchen in den Falten sind bei diesem Motor das früheste Zeichen für verschlissene Pleuellager.',
    wear: [
      ['Glänzende Kupferflitter in den Falten', 'Die Pleuellager verschleißen.'],
      ['Schwarzes, klebriges Papier', 'Das Öl blieb zu lange im Motor.'],
    ],
    service: [
      'Mit jedem Einsatz den großen Ring des Deckels, 91 × 4 mm, und die zwei kleinen Ringe der Schraube erneuern.',
      'Ein Ölwechsel mit Filter braucht 5,5 l.',
    ],
  },
  starter: {
    name: 'Anlasser',
    material: 'Elektromotor mit Planetengetriebe',
    what: 'Ein kleiner Elektromotor unter den Drosselklappen. Sein Ritzel greift nur beim Starten in den Zahnkranz des Schwungrads.',
    purpose:
      'Ein Magnetschalter schiebt erst das Ritzel vor und schaltet dann den Strom ein. Läuft der Motor, federt das Ritzel zurück.',
    note: 'Mit 11,5:1 lässt sich dieser Motor leichter durchdrehen als der Diesel mit seinen 16:1. Die Elektroantriebe auf dieser Seite brauchen keinen Anlasser.',
    wear: [
      ['Ein Klick und sonst nichts', 'schwache Batterie oder abgenutzte Kontakte im Magnetschalter.'],
      ['Surren, ohne dass der Motor dreht', 'Das Ritzel erreicht das Schwungrad nicht.'],
    ],
    service: ['Zuerst die Batterie abklemmen. Das dicke Kabel führt immer die volle Batteriespannung.'],
  },
} satisfies Partial<BmwText['parts']>;
