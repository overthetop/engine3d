import type { AudiText } from '../catalog';
import { wiring } from './wiring/de';

const text: AudiText = {
  name: 'Audi 2.0 TFSI (EA888)',
  tagline: 'Der Vierzylinder mit Turbolader aus dem A4 und vielen anderen Autos: 252 PS aus zwei Litern.',
  specs: [
    ['Hubraum', '1.984 cm³'],
    ['Bohrung × Hub', '82,5 × 92,8 mm'],
    ['Verdichtung', '9,6 : 1'],
    ['Leistung', '252 PS bei 5.000/min'],
    ['Drehmoment', '370 Nm bei 1.600/min'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Luft',
    block: 'Block',
  },
  noteTitle: 'Besonders am EA888',
  primer: {
    title: 'So zündet ein Benziner mit Turbolader',
    steps: [
      ['Ansaugen.', 'Der Turbolader drückt Luft in den Zylinder, das Einspritzventil sprüht Benzin direkt hinein.'],
      ['Verdichten.', 'Der Kolben verdichtet das Gemisch 9,6:1. Bei mehr würde es unter Ladedruck klopfen.'],
      ['Arbeiten.', 'Ein Funke zündet es. Alle 180° Kurbelwinkel folgt der nächste Zylinder, in der Folge 1-3-4-2.'],
      [
        'Ausstoßen.',
        'Das heiße Gas trifft schon im Zylinderkopf das der anderen Zylinder und treibt den Turbolader an.',
      ],
    ],
    noteTitle: 'Warum er zwei Ausgleichswellen braucht',
    note: 'In einem Vierzylinder halten alle Kolben im selben Moment an, und das schüttelt den Motor zweimal pro Umdrehung. Zwei Wellen mit einseitigen Gewichten drehen doppelt so schnell und halten dagegen.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  parts: {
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
    },
    crank: {
      name: 'Kurbelwelle',
      material: 'Geschmiedeter Stahl, gehärtete Lagerzapfen',
      what: 'Die Welle, die den Druck der Kolben in Drehung verwandelt. Die beiden äußeren Kurbelzapfen zeigen nach oben, während die beiden inneren nach unten zeigen. Sie läuft in fünf Hauptlagern mit 52 mm Durchmesser.',
      purpose:
        'Jede Verbrennung drückt auf einen Zapfen, der 46,4 mm neben der Achse liegt, und dieser Hebel erzeugt das Drehmoment. Die Gegengewichte gleichen die Zapfen aus. Öl erreicht die Pleuellager durch Bohrungen in der Welle.',
      note: 'Für 370 Nm sind die Hauptlager klein, denn kleine Lager haben weniger Reibung. Vorn verbinden feine Zähne das Kettenrad und die Riemenscheibe mit der Welle, sodass keines von beiden rutschen kann.',
      wear: [
        ['Dumpfes Klopfen unter Last', 'verschlissene Hauptlager, oft nach zu niedrigem Öldruck.'],
        ['Öl tropft zwischen Motor und Getriebe', 'der Dichtring am hinteren Ende ist hart geworden.'],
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
      material: 'Aluminiumguss, beschichteter Schaft, schwarze Bolzen',
      what: 'Vier Kolben mit einer flachen Mulde im Boden und Taschen für die Ventile. Ein Stahlbolzen von 23 mm verbindet jeden mit seinem Pleuel.',
      purpose:
        'Der Gasdruck drückt auf den Boden und geht durch den Bolzen ins Pleuel. Die Mulde lenkt den Strahl des Einspritzventils zur Zündkerze. Bei hoher Last kühlen Ölstrahlen den Kolben von unten.',
      note: 'Der Bolzen hat eine Schicht, die fast so hart ist wie Diamant. Er gleitet direkt im Pleuel, ohne Buchse aus Bronze. Der Diesel verbrennt seinen Kraftstoff in einer viel tieferen Mulde.',
      wear: [
        ['Klappern im kalten Zustand, das verschwindet', 'zu viel Spiel zwischen Schaft und Bohrung.'],
        ['Gebrochener Steg zwischen zwei Ringen', 'Klopfen, oft bei niedriger Drehzahl und vollem Ladedruck.'],
      ],
    },
    rings: {
      name: 'Kolbenringe',
      material: 'Stahl und Gusseisen, Ölring aus drei Teilen',
      what: 'Drei Ringe in Nuten um jeden Kolben. Die oberen beiden sind 1,2 und 1,5 mm hoch und dichten das Gas ab. Der unterste ist 2 mm hoch und streift Öl ab.',
      purpose:
        'Der Gasdruck gelangt hinter den oberen Ring und presst ihn an die Bohrung, darum dichtet er bei Volllast am besten. Die Ringe geben auch viel Wärme des Kolbens an den Block und sein Kühlmittel weiter.',
      note: 'Frühe Versionen dieser Motorenfamilie waren für ihren Ölverbrauch bekannt. Diese Generation hat einen Ölring aus drei Teilen: zwei dünne Stahlringe und eine Feder, die beide an die Bohrung drückt.',
      wear: [
        ['Der Ölstand sinkt schnell', 'der Ölring sitzt durch Ölkohle fest.'],
        ['Schwache Kompression in einem Zylinder', 'gebrochener Ring, verschlissene Bohrung oder undichtes Ventil.'],
      ],
    },
    rods: {
      name: 'Pleuel',
      material: 'Geschmiedeter Stahl, großes Auge gecrackt',
      what: 'Vier Pleuel, 144 mm von Auge zu Auge. Das große Auge wird bei der Herstellung absichtlich in zwei Teile gebrochen, darum passen Pleuel und Deckel ohne jeden Spalt zusammen.',
      purpose:
        'Sie machen aus dem Auf und Ab der Kolben eine Drehung. Bei hohem Ladedruck ist der Druck der Verbrennung viel stärker als der Zug am oberen Totpunkt. Das obere Auge ist deshalb unten breit.',
      note: 'Das obere Auge hat die Form eines Keils: schmal über dem Bolzen, wo kaum etwas zieht, und breit darunter, wo das Gas drückt. Das spart Gewicht an der Stelle, die am stärksten schwingt.',
      wear: [
        ['Klopfen im Takt der Drehzahl', 'verschlissene Pleuellager. Nicht weiterfahren.'],
        ['Kupfer im Ölfilter', 'die oberste Schicht einer Lagerschale ist abgetragen.'],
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
    },
    gasket: {
      name: 'Zylinderkopfdichtung',
      material: 'Stahllagen mit Sicken um die Bohrungen',
      what: 'Ein dünnes Blech zwischen Block und Zylinderkopf mit vier großen Löchern für die Bohrungen und kleinen für Kühlmittel und Öl.',
      purpose:
        'Sie hält Verbrennungsgas, Kühlmittel und Öl getrennt. Zehn Schrauben pressen sie zusammen. Um jede Bohrung läuft eine erhabene Sicke, die wie eine Feder wirkt. So bleibt sie dicht, auch wenn der Druck den Kopf ein wenig anhebt.',
      note: 'Zwischen zwei Bohrungen bleiben nur 5,5 mm Metall, und der Ladedruck belastet diesen Streifen zusätzlich. Ein Motor, der einmal überhitzt war, versagt meist zuerst an dieser Stelle.',
      wear: [
        ['Weißer Rauch und sinkender Kühlmittelstand', 'Kühlmittel läuft in einen Zylinder.'],
        ['Rauer Lauf auf zwei benachbarten Zylindern', 'die Dichtung ist zwischen ihnen durchgebrannt.'],
      ],
    },
    head: {
      name: 'Zylinderkopf',
      material: 'Aluminiumguss mit eingegossenem Abgaskrümmer',
      what: 'Das Gussteil aus Aluminium über dem Block. Es trägt 16 Ventile, vier Zündkerzen und vier Einspritzventile. Der Abgaskrümmer gehört dazu: Alle vier Kanäle enden in einem Flansch.',
      purpose:
        'Seine Unterseite bildet die Dächer der Brennräume. Die Kanäle der Zylinder 1 und 4 vereinen sich im Gussteil, ebenso die von 2 und 3. So stört ein Druckstoß nicht den nächsten.',
      note: 'Kühlmittel umströmt die Abgaskanäle. Es kühlt das Gas vor dem Turbolader, darum braucht der Motor bei Volllast keinen zusätzlichen Kraftstoff zum Kühlen. Nach dem Kaltstart wärmt dieselbe Hitze den Motor schnell auf.',
      wear: [
        ['Kühlmittel im Öl oder Öl im Kühlmittel', 'ein Riss oder eine undichte Dichtung.'],
        [
          'Ruckeln und rauer Leerlauf im kalten Zustand',
          'Ablagerungen an den Einlassventilen, die kein Benzin abwäscht.',
        ],
      ],
    },
    valves: {
      name: 'Ventile, Federn & Schlepphebel',
      material: 'Stahl, Auslassventile mit Natrium gefüllt',
      what: 'Vier Ventile pro Zylinder: zwei mit 34 mm für den Einlass und zwei mit 28 mm für den Auslass. Jedes hat eine Feder und einen kleinen Schlepphebel mit Rolle.',
      purpose:
        'Der Nocken drückt auf die Rolle, und der Hebel öffnet das Ventil um 10 mm. Die Feder schließt es wieder. Natrium in den hohlen Auslassventilen schmilzt, schwappt auf und ab und trägt Wärme in den Schaft.',
      note: 'Ein Ende jedes Hebels ruht auf einem kleinen Hydraulikelement, das mit Öldruck jedes Spiel ausgleicht. Darum müssen die Ventile nie eingestellt werden. Beim BMW stellt eine Werkstatt sie mit Plättchen ein.',
      wear: [
        ['Ticken für einige Sekunden nach dem Start', 'ein Hydraulikelement hat sein Öl verloren.'],
        ['Aussetzer und niedrige Kompression', 'ein verbranntes Auslassventil oder eine gebrochene Feder.'],
      ],
    },
    cams: {
      name: 'Nockenwellen',
      material: 'Stahl, Schiebestücke auf der Auslassseite',
      what: 'Zwei hohle Wellen, halb so schnell wie die Kurbelwelle. Die Einlasswelle ist einfach. Die Auslasswelle trägt vier Schiebestücke mit zwei Sätzen von Nocken.',
      purpose:
        'Die Nocken öffnen die Ventile. Bei niedriger Drehzahl wandern die Schiebestücke 7 mm auf der Welle, und ein kleinerer Nocken übernimmt. Dann bläst das Abgas eines Zylinders nicht mehr in den nächsten, und der Turbolader spricht früher an.',
      note: 'Audi nennt das Valvelift. Ein Stift fällt in eine spiralförmige Nut, und die drehende Welle verschiebt das Stück selbst. Ein zusätzlicher Nocken hinten treibt die Hochdruckpumpe an.',
      wear: [
        ['Weniger Leistung und ein Fehlercode für den Ventilhub', 'ein Schiebestück oder ein Steller klemmt.'],
        ['Ticken im Takt der halben Drehzahl', 'verschlissener Nocken oder verschlissene Rolle.'],
      ],
    },
    cover: {
      name: 'Zylinderkopfhaube',
      material: 'Aluminiumdruckguss',
      what: 'Der Deckel über den Nockenwellen. Er ist zugleich die obere Hälfte ihrer Lager. Acht Magnete für den Ventilhub neigen sich über die Auslassseite, und hinten sitzt die Vakuumpumpe.',
      purpose:
        'Er hält die Nockenwellen gegen die Kraft der Ventilfedern unten und das Öl im Motor. Die vier Zündspulen sitzen in der Rinne in der Mitte. Die Vakuumpumpe versorgt den Bremskraftverstärker.',
      note: 'Bei den meisten Motoren lässt sich dieser Deckel leicht abnehmen. Hier trägt er die Nockenwellen, darum wird er zusammen mit dem Kopf bearbeitet und mit flüssigem Dichtmittel statt mit einer Gummidichtung abgedichtet.',
      wear: [
        ['Geruch nach verbranntem Öl', 'das Dichtmittel oder die Vakuumpumpe leckt auf heiße Teile.'],
        ['Hartes Bremspedal', 'die Vakuumpumpe ist verschlissen.'],
      ],
    },
    separator: {
      name: 'Ölabscheider',
      material: 'Gespritzter Kunststoff',
      what: 'Ein flacher schwarzer Kasten oben auf dem Motor. Er enthält enge, gewundene Kanäle, eine breite Membran und zwei Ausgänge für das gereinigte Gas.',
      purpose:
        'Etwas Gas strömt immer an den Kolbenringen vorbei und nimmt Ölnebel mit. Die Kanäle verwirbeln das Gas, das Öl prallt an die Wände und läuft zurück. Das Gas wird im Motor noch einmal verbrannt.',
      note: 'Ein Turbomotor braucht zwei Wege: ins Saugrohr, solange dort Unterdruck herrscht, und zum Eingang des Turboladers bei Ladedruck. Ventile im Inneren wählen den richtigen.',
      wear: [
        ['Pfeifen im Leerlauf, Öldeckel lässt sich schwer abheben', 'die Membran ist gerissen und lässt Luft ein.'],
        ['Öl in den Ansaugrohren', 'die Kanäle sind mit Ölschlamm verstopft.'],
      ],
    },
    ignition: {
      name: 'Zündspulen & Zündkerzen',
      material: 'Stabzündspulen, Kerzen mit feinen Elektroden',
      what: 'Vier Zündspulen, jede direkt auf ihre Zündkerze gesteckt. Die Kerzen sitzen in Rohren in der Mitte des Zylinderkopfs.',
      purpose:
        'Jede Spule macht aus den 12 V des Autos etwa 30.000 V. Der Funke springt kurz bevor der Kolben oben ankommt, damit der Druck am höchsten ist, wenn der Kolben schon wieder nach unten geht.',
      note: 'Dichte, aufgeladene Luft macht es dem Funken schwerer. Der Abstand an der Kerze ist deshalb klein, und die Kerzen werden öfter gewechselt als bei einem Motor ohne Turbolader.',
      wear: [
        ['Schütteln bei Vollgas', 'eine Spule mit Riss oder eine verschlissene Zündkerze.'],
        ['Motorleuchte blinkt', 'Aussetzer. Unverbrannter Kraftstoff kann den Katalysator schmelzen.'],
      ],
    },
    fuel: {
      name: 'Direkteinspritzung',
      material: 'Stahlleiste, Hochdruckpumpe, vier Einspritzventile',
      what: 'Eine Pumpe hinten auf der Haube, eine dicke Stahlleiste und vier Einspritzventile, die von der Einlassseite direkt in die Brennräume reichen.',
      purpose:
        'Die Auslassnockenwelle treibt die Pumpe mit vier Hüben pro Umdrehung an. Sie bringt den Kraftstoff auf etwa 200 bar. Jedes Ventil spritzt dann in wenigen Tausendstelsekunden feine Strahlen in den Zylinder. Der verdunstende Kraftstoff kühlt die Luft.',
      note: 'Weil der Kraftstoff die Luft erst im Zylinder kühlt, verträgt der Motor mehr Ladedruck, bevor er klopft. Manche Versionen haben vier weitere Ventile im Saugrohr. Der Diesel braucht bis zu 2.000 bar.',
      wear: [
        ['Langes Anlassen bei heißem Motor', 'die Pumpe oder ein Einspritzventil hält den Druck nicht.'],
        ['Öl riecht nach Benzin', 'ein undichtes Einspritzventil oder eine verschlissene Dichtung in der Pumpe.'],
      ],
    },
    intake: {
      name: 'Saugrohr & Drosselklappe',
      material: 'Gespritzter Kunststoff, Drosselklappe aus Aluminium',
      what: 'Ein Kunststoffkasten mit vier kurzen, gebogenen Rohren, an den Kopf geschraubt. Die Drosselklappe sitzt unter seinem vorderen Ende. Vor jedem Einlasskanal wartet eine Klappe.',
      purpose:
        'Verdichtete und gekühlte Luft kommt durch die Drosselklappe herauf und verteilt sich auf die vier Zylinder. Bei geringer Last schließt ein kleiner Unterdruckmotor die Klappen. Dann überschlägt sich die Luft im Zylinder und mischt sich besser mit dem Kraftstoff.',
      note: 'Hier genügt eine Drosselklappe, weil vor allem der Turbolader die Luftmenge bestimmt. Der BMW hat sechs, je eine direkt vor jedem Zylinder, damit er so schnell wie möglich auf das Pedal reagiert.',
      wear: [
        ['Fehlercode für die Saugrohrklappen', 'verschlissene Welle oder klemmender Unterdruckmotor.'],
        ['Zischen beim Beschleunigen', 'ein undichter Ladeluftschlauch an der Drosselklappe.'],
      ],
    },
    turbo: {
      name: 'Turbolader',
      material: 'Turbine aus Stahlguss, Verdichter aus Aluminium',
      what: 'Zwei Räder auf einer Welle, direkt an den Zylinderkopf geschraubt. Das Abgas treibt das hintere Rad an, das vordere saugt Luft an und verdichtet sie.',
      purpose:
        'Heißes Abgas dreht die Welle mit weit über 100.000 U/min. Der Verdichter bringt mehr Luft in die Zylinder, damit mehr Kraftstoff verbrennen kann. Öl und Kühlmittel fließen durch das mittlere Gehäuse und schützen die Lager.',
      note: 'Sein Stahl verträgt Gas bis 950 °C. Ein Elektromotor bewegt das Wastegate, eine Klappe, die Gas an der Turbine vorbeileitet. Nach dem Kaltstart kann sie ganz öffnen, um den Katalysator zu heizen.',
      wear: [
        ['Rasseln beim Gaswegnehmen', 'verschlissene Wastegate-Klappe oder ihr Gestänge.'],
        ['Heulen und blauer Rauch', 'verschlissene Lager. Die Welle hat zu viel Spiel.'],
      ],
    },
    exhaust: {
      name: 'Katalysator & Abgasrohr',
      material: 'Keramikkern in Edelstahl',
      what: 'Ein Stahltopf, der direkt hinter dem Turbolader steht. Innen sitzt ein Keramikkern mit Tausenden feinen Kanälen. Ein Rohr führt von dort nach hinten.',
      purpose:
        'Der Kern ist mit Edelmetallen beschichtet. An dieser Oberfläche werden Kohlenmonoxid, unverbrannter Kraftstoff und Stickoxide zu Kohlendioxid, Wasser und Stickstoff. Eine Lambdasonde sitzt vor dem Kern und eine dahinter.',
      note: 'Ein Katalysator arbeitet nur, wenn er heiß ist, ab ungefähr 300 °C. Direkt hinter dem Turbolader ist es bald nach dem Start so weit. Der BMW hat zwei davon, je einen für drei Zylinder.',
      wear: [
        ['Klappern bei bestimmten Drehzahlen', 'der Keramikkern ist gebrochen.'],
        ['Leistungsverlust bei hoher Drehzahl', 'geschmolzene Kanäle stauen das Gas, oft nach Aussetzern.'],
      ],
    },
    chain: {
      name: 'Steuerketten & Nockenwellenversteller',
      material: 'Drei Zahnketten, Stahlräder, Kunststoffschienen',
      what: 'Drei Ketten vorn am Motor. Die längste treibt beide Nockenwellen an, die zweite die Ausgleichswellen und die kürzeste die Ölpumpe.',
      purpose:
        'Sie halten Ventile und Ausgleichswellen genau im Takt der Kolben. Spanner drücken auf die Schienen und nehmen das Spiel auf. In jedem Nockenwellenrad sitzt ein Versteller, der die Welle mit Öldruck etwas früher oder später stellt.',
      note: 'Frühe Versionen dieser Motorenfamilie waren für einen schwachen Kettenspanner bekannt. Dieser hat einen stärkeren Spanner und Schienen mit weniger Reibung. Beide Nockenwellen sind verstellbar, nicht nur die für den Einlass.',
      wear: [
        ['Rasseln für eine Sekunde nach dem Kaltstart', 'der Spanner verliert sein Öl oder die Kette ist gelängt.'],
        [
          'Fehlercode für die Stellung von Nocken- und Kurbelwelle',
          'gelängte Kette. Prüfen lassen, bevor sie überspringt.',
        ],
      ],
    },
    timingcase: {
      name: 'Steuergehäusedeckel',
      material: 'Unten Aluminiumdruckguss, oben Kunststoff',
      what: 'Zwei Deckel über den Ketten vorn am Motor. Der obere trägt vor jeder Nockenwelle einen Magneten, der untere hält den vorderen Dichtring der Kurbelwelle.',
      purpose:
        'Sie halten das Öl der Ketten im Motor. Die beiden Magnete drücken auf die Ölventile in der Mitte der Versteller. Mit ihnen bestimmt das Steuergerät, wie früh die Ventile öffnen und schließen.',
      note: 'Der obere Deckel ist aus leichtem Kunststoff und lässt sich für einen Blick auf die Kette abnehmen. Der untere ist mit flüssigem Dichtmittel abgedichtet, das nach jedem Ausbau sorgfältig entfernt und erneuert werden muss.',
      wear: [
        ['Öl vorn am Motor', 'der Dichtring der Kurbelwelle oder das Dichtmittel ist undicht.'],
        ['Öl im Stecker eines Magneten', 'seine Dichtung ist defekt.'],
      ],
    },
    cooling: {
      name: 'Kühlmittelpumpe & Drehschieber',
      material: 'Kunststoffgehäuse, zwei drehende Walzen',
      what: 'Ein Modul an der Seite des Blocks mit der Pumpe, zwei Drehschiebern und ihrem Elektromotor. Es ersetzt den üblichen Thermostat.',
      purpose:
        'Ein kleiner Zahnriemen am hinteren Ende einer Ausgleichswelle treibt die Pumpe an. Die Walzen haben Fenster, und ihre Stellung bestimmt, ob das Kühlmittel zum Kühler, zur Heizung oder zum Ölkühler fließt oder stillsteht.',
      note: 'Nach dem Kaltstart bewegt sich das Kühlmittel kaum, so wird der Motor schnell warm. Später stellt das Steuergerät zwischen 85 °C und 107 °C ein: heiß zum Sparen, kühler für volle Leistung.',
      wear: [
        ['Pfütze oder rosa Kruste unter dem Saugrohr', 'das Modul leckt. Das ist ein bekannter Fehler.'],
        ['Motor wird langsam warm oder zu heiß', 'ein Drehschieber klemmt.'],
      ],
    },
    accessory: {
      name: 'Riementrieb',
      material: 'Keilrippenriemen, Stahlscheiben, Gummidämpfer',
      what: 'Ein einziger Keilrippenriemen vorn am Motor. Die Scheibe der Kurbelwelle treibt den Generator und den Klimakompressor an. Eine Rolle mit Feder hält ihn straff.',
      purpose:
        'Der Generator lädt die Batterie, der Kompressor kühlt das Auto. Die Scheibe der Kurbelwelle ist auch ein Dämpfer: Ihr schwerer Kranz sitzt auf einem Gummiring und beruhigt das Verdrehen der Welle.',
      note: 'Es gibt nur wenige Scheiben, weil die Kühlmittelpumpe hinten einen eigenen Riemen hat und die Lenkung elektrisch unterstützt wird. Der BMW braucht zwei Riemen für seine Nebenaggregate.',
      wear: [
        ['Quietschen nach dem Start', 'verschlissener Riemen oder schwacher Spanner.'],
        ['Eiernde Riemenscheibe', 'der Gummi im Dämpfer hat sich gelöst.'],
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
    },
    oilfilter: {
      name: 'Ölfilter & Ölkühler',
      material: 'Aluminiumhalter, Wechselfilter, Plattenkühler',
      what: 'Ein Aluminiumhalter auf der Einlassseite. Er trägt den Ölfilter, den Ölkühler, den Generator und den Klimakompressor.',
      purpose:
        'Alles Öl von der Pumpe geht zuerst durch den Filter und dann durch den Kühler. Dort gibt es seine Wärme durch dünne Platten an das Kühlmittel ab. Öl und Kühlmittel fließen abwechselnd durch die Spalte und berühren sich nie.',
      note: 'Der Filter steht auf dem Kopf und wird sauber von oben gewechselt. Ein Ventil im selben Halter kann die Ölstrahlen unter den Kolben abschalten, das spart der Pumpe Arbeit.',
      wear: [
        ['Öl an der Seite des Blocks', 'die Dichtung unter dem Halter leckt.'],
        ['Öl im Kühlmittel', 'eine Platte im Kühler ist gerissen.'],
      ],
    },
    pan: {
      name: 'Ölwanne',
      material: 'Oben Aluminium, unten Kunststoff',
      what: 'Die Wanne besteht aus zwei Teilen: einem Aluminiumrahmen am Block und darunter einer leichten Schale aus Kunststoff mit der Ablassschraube.',
      purpose:
        'Sie speichert mehrere Liter Öl, aus denen die Pumpe saugt. Der Aluminiumrahmen ist auch mit den Lagerdeckeln verschraubt und versteift den ganzen Motor. Rippen verhindern, dass der Kunststoff dröhnt.',
      note: 'Die Kunststoffschale spart etwa 1 kg. Auch ihre Ablassschraube ist aus Kunststoff und öffnet mit einer Vierteldrehung. Sie wird bei jedem Ölwechsel erneuert.',
      wear: [
        ['Tropfen unter dem Motor nach dem Ölwechsel', 'die alte Ablassschraube wurde wieder verwendet.'],
        ['Öl an der Fuge zum Block', 'das Dichtmittel hat sich gelöst.'],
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
    starter: {
      name: 'Anlasser',
      material: 'Elektromotor mit Planetengetriebe',
      what: 'Ein kleiner, starker Elektromotor neben dem Schwungrad, auf der Auslassseite. An ihm sitzt ein Magnetschalter mit dicken Anschlüssen.',
      purpose:
        'Der Magnetschalter schiebt ein kleines Zahnrad in die Zähne des Schwungrads und schließt den Hauptkontakt. Dann dreht der Elektromotor den Motor mit etwa 250 U/min, bis er selbst läuft, und das kleine Rad zieht sich zurück.',
      note: 'In Autos, die an der Ampel abschalten, startet er den Motor viel öfter als früher. Darum hat er stärkere Lager, Bürsten und Zahnräder.',
      wear: [
        ['Nur ein Klicken', 'schwache Batterie oder verschlissene Kontakte im Magnetschalter.'],
        ['Surren, ohne den Motor zu drehen', 'das kleine Zahnrad greift nicht ein.'],
      ],
    },
    harness: {
      name: 'Kabelbaum',
      material: 'Kupferleitungen, Kunststoffhülle, abgedichtete Stecker',
      what: 'Gebündelte Leitungen, die 37 Sensoren, Ventile, Spulen und Motoren mit dem Steuergerät verbinden. Zweige laufen über die Spulen, am Turbolader entlang und über und unter den Einlasskanälen.',
      purpose:
        'Er bringt die Signale zum Steuergerät und trägt dessen Befehle in Tausendstelsekunden zurück. Die Batteriekabel von Anlasser und Generator sind viel dicker, denn dort können Hunderte Ampere fließen.',
      note: 'Allein die acht Magnete für den Ventilhub brauchen sechzehn Leitungen. Darum hat dieser kleine Motor mehr Stecker als der BMW mit sechs Zylindern. Im Auto sitzt das Steuergerät in einem Kasten in der Nähe. Hier ist es hinten am Zylinderkopf gezeigt.',
      wear: [
        ['Fehlercode für einen gesunden Sensor', 'korrodierter Kontakt oder ein Bruch der Leitung in ihrer Isolierung'],
        ['Aussetzer bei feuchtem Wetter', 'Wasser in einem Stecker mit beschädigter Dichtung'],
        ['Mehrere Fehler zugleich', 'lockerer Massepunkt oder ein durchgescheuerter Zweig'],
      ],
    },
  },
  wiring,
};

export default text;
