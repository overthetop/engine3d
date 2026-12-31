import type { M47Text } from '../catalog';
import { wiring } from './wiring/de';

const text: M47Text = {
  name: 'BMW M47 (204D4)',
  tagline: 'Der M47TU2D20, der Zweiliter-Diesel aus X3 2.0d und 320d: 150 PS dank Turbolader und Common Rail.',
  specs: [
    ['Hubraum', '1.995 cm³'],
    ['Bohrung × Hub', '84 × 90 mm'],
    ['Verdichtung', '17 : 1'],
    ['Leistung', '150 PS bei 4.000/min'],
    ['Drehmoment', '330 Nm bei 2.000/min'],
  ],
  subsystems: { all: 'Alle', rotating: 'Rotierend', topend: 'Zylinderkopf', fuel: 'Kraftstoff & Luft', block: 'Block' },
  noteTitle: 'Das Besondere am M47',
  primer: {
    title: 'Wie dieser Diesel zündet',
    steps: [
      ['Ansaugen.', 'Der Turbolader drückt reine Luft in den Zylinder. Zwei getrennte Kanäle versetzen sie in Drall.'],
      ['Verdichten.', 'Der Kolben presst die Luft 17:1 zusammen. Sie wird weit heißer als 500 °C.'],
      [
        'Arbeiten.',
        'Kraftstoff wird eingespritzt und entzündet sich selbst. Alle 180° folgt der nächste Zylinder, in der Reihenfolge 1-3-4-2.',
      ],
      ['Ausstoßen.', 'Das Gas treibt den Turbolader an. Ein Teil strömt durch einen Kühler zurück in die Ansaugluft.'],
    ],
    noteTitle: 'Was Common Rail bedeutet',
    note: 'Eine Pumpe hält ein gemeinsames Rohr mit Kraftstoff bei bis zu 1.600 bar gefüllt. Die Injektoren müssen nur noch öffnen, jederzeit und mehrmals pro Hub. Eine kleine Menge vor der Haupteinspritzung macht den Motor leiser.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  parts: {
    block: {
      name: 'Motorblock aus Gusseisen',
      material: 'Grauguss, Bohrungen direkt im Block',
      what: 'Das Rückgrat des Motors. Er enthält vier Bohrungen mit 84 mm, das Kühlmittel darum herum und fünf Wände, die die Kurbelwelle tragen. Der Code 204D4 kennzeichnet diese Version.',
      purpose:
        'Die Verbrennung drückt den Zylinderkopf nach oben und die Kurbelwelle nach unten. Der Block hält beide zusammen: Die Kraft läuft von den Kopfschrauben durch die fünf Wände in die Lagerdeckel. Das Kühlmittel führt die Wärme der Bohrungen ab.',
      note: 'Die größeren Sechszylinder-Diesel derselben Familie sind genauso gebaut. Eisen ist schwer, verträgt aber den hohen Druck eines Diesels ohne eigene Laufbuchsen. Die Schürze reicht weit unter die Kurbelwelle und macht den Block steif.',
      wear: [
        [
          'Blauer Rauch und steigender Ölverbrauch',
          'verschlissene Bohrungen oder festsitzende Kolbenringe lassen Öl durch.',
        ],
        ['Kühlmittelverlust ohne Pfütze', 'defekte Kopfdichtung oder ein Riss im Zylinderkopf.'],
      ],
    },
    crank: {
      name: 'Kurbelwelle',
      material: 'Geschmiedeter Stahl, gehärtete Lagerzapfen',
      what: 'Die Welle im unteren Teil des Blocks. Sie hat vier Kröpfungen und fünf Hauptlager. Eine ihrer Wangen trägt einen Zahnkranz, der die Ausgleichswellen antreibt.',
      purpose:
        'Die Pleuel drücken auf die Kröpfungen und drehen die Welle, einmal je zwei Hübe. Jede Wange hat ein Gegengewicht. Das hintere Ende dreht das Schwungrad, das vordere die Ketten und den Riemen.',
      note: 'Die Kröpfungen liegen 45 mm neben der Achse, das ist der halbe Hub von 90 mm. Zylinder 1 und 4 steigen gemeinsam, ebenso 2 und 3. Die Lager sind breit, denn ein Diesel drückt stärker als ein Benziner.',
      wear: [
        ['Dumpfes Klopfen unter Last', 'verschlissene Haupt- oder Pleuellager; zuerst den Öldruck messen.'],
        ['Quietschen und Zittern von vorn', 'der Gummi in der Riemenscheibe hat sich gelöst.'],
      ],
    },
    caps: {
      name: 'Hauptlagerdeckel',
      material: 'Gusseisen, Schrauben M10, Dreischicht-Lagerschalen',
      what: 'Fünf Deckel unter der Kurbelwelle, jeder mit zwei Schrauben. Zusammen mit den Wänden des Blocks umschließen sie die Hauptlager.',
      purpose:
        'Jede Verbrennung drückt die Kurbelwelle nach unten, und die Deckel halten sie fest. Die Welle berührt die Schalen nicht: Sie schwimmt auf einem Ölfilm, dünner als ein Haar, den die Ölpumpe versorgt.',
      note: 'An dieselben Deckel ist von unten das Gehäuse der Ausgleichswellen geschraubt. Die Schrauben werden beim Anziehen gedehnt, daher braucht es nach jedem Ausbau neue.',
      wear: [
        ['Niedriger Öldruck im heißen Leerlauf', 'die Spalte in den Lagern sind größer geworden.'],
        ['Kupferfarbe auf den Lagerschalen', 'die weiche obere Schicht ist abgetragen.'],
      ],
    },
    pistons: {
      name: 'Kolben',
      material: 'Aluminium, beschichtetes Hemd, Stahlbolzen',
      what: 'Vier Kolben mit einer tiefen Mulde im Boden und vier flachen Taschen für die Ventile. Ein Stahlbolzen verbindet jeden mit seinem Pleuel.',
      purpose:
        'Das Gas drückt auf den Kolbenboden, und die Kraft geht durch den Bolzen ins Pleuel. Der Kraftstoff verbrennt in der Mulde. Ihr Kegel in der Mitte lenkt den Strahl um, sodass er sich mit der Luft mischt.',
      note: 'Bei einem Benziner wäre die Mulde flach, und die Flamme liefe durch den ganzen Brennraum. Hier ist die Mulde der Brennraum: Ganz oben berührt der Kolben fast den Zylinderkopf.',
      wear: [
        ['Klappern im kalten Zustand, das verschwindet', 'zu viel Spiel zwischen Hemd und Bohrung.'],
        ['Geschmolzener Rand der Mulde', 'ein Injektor, der tropft oder zu viel einspritzt.'],
      ],
    },
    rings: {
      name: 'Kolbenringe',
      material: 'Stahl und Gusseisen, Ölring mit Feder',
      what: 'Drei Ringe in Nuten rund um jeden Kolben. Die beiden oberen dichten das Gas ab, der unterste streift das Öl von der Bohrung.',
      purpose:
        'Der Gasdruck gelangt hinter den obersten Ring und presst ihn an die Bohrung, daher dichtet er unter Volllast am besten. Die Ringe geben auch viel Wärme des Kolbens an den Block weiter.',
      note: 'Ein Diesel entzündet seinen Kraftstoff nur mit heißer, stark verdichteter Luft. Sind die Ringe undicht, bleibt die Luft zu kühl. Verschlissene Ringe zeigen sich darum zuerst durch schlechtes Starten an kalten Morgen.',
      wear: [
        ['Schweres Starten mit weißem Rauch', 'wenig Kompression oder Glühkerzen, die nicht heizen.'],
        ['Ölnebel aus dem Einfüllstutzen', 'Gas gelangt an den Ringen vorbei ins Kurbelgehäuse.'],
      ],
    },
    rods: {
      name: 'Pleuel',
      material: 'Schmiedestahl, gecrackter Deckel, Bronzebuchse',
      what: 'Vier Pleuel, von Mitte zu Mitte 136 mm lang, verbinden die Kolben mit der Kurbelwelle. Das große Auge ist geteilt, damit es um den Kurbelzapfen passt.',
      purpose:
        'Jedes Pleuel gibt den Druck seines Kolbens an die Kurbelwelle weiter und macht aus Auf und Ab eine Drehung. Kurz vor dem Ende des Ausstoßens muss es ziehen, weil es den Kolben abbremst.',
      note: 'Das große Auge entsteht aus einem Stück und wird dann aufgebrochen. Die beiden rauen Flächen passen nur zueinander und rutschen nie. Darum darf man die Deckel nie untereinander tauschen.',
      wear: [
        ['Hartes Klopfen im Takt der Drehzahl', 'zu viel Spiel in einem Pleuellager.'],
        ['Ein Kolben steht tiefer als die anderen', 'ein verbogenes Pleuel, oft nach Wasser in der Ansaugung.'],
      ],
    },
    balancers: {
      name: 'Ausgleichswellen & Ölpumpe',
      material: 'Stahlwellen in einem Aluminiumgehäuse',
      what: 'Eine Baugruppe unter der Kurbelwelle, in der Ölwanne. Zwei Wellen mit einseitigen Gewichten liegen nebeneinander. Davor sitzt die Ölpumpe mit ihrer eigenen kleinen Kette.',
      purpose:
        'Alle vier Kolben halten im selben Moment an, und das schüttelt den Motor zweimal pro Umdrehung. Die Wellen drehen doppelt so schnell wie die Kurbelwelle, gegeneinander, und halten dagegen. Die Pumpe versorgt alle Lager mit Öl.',
      note: 'Der Audi auf dieser Seite trägt seine beiden Wellen im Block und treibt sie per Kette an. Hier dreht sie ein Zahnrad auf der Kurbelwelle direkt. Beim Einbau müssen sie nach den Markierungen eingestellt werden.',
      wear: [
        ['Summen, das mit der Drehzahl steigt', 'verschlissene Zahnräder oder Lager der Ausgleichswellen.'],
        ['Öllampe im Leerlauf', 'wenig Öl, ein verstopftes Sieb oder eine müde Pumpe.'],
      ],
    },
    gasket: {
      name: 'Zylinderkopfdichtung',
      material: 'Mehrere Lagen beschichteter Federstahl',
      what: 'Eine dünne Stahldichtung zwischen Block und Zylinderkopf. Sie hat runde Öffnungen für die Bohrungen und kleine für Öl, Kühlmittel und Schrauben.',
      purpose:
        'Sie trennt drei Dinge, die sich nicht mischen dürfen: brennendes Gas, Öl und Kühlmittel. Geprägte Sicken um jede Bohrung wirken wie Federn und dichten weiter, wenn sich der heiße Kopf ein winziges Stück hebt.',
      note: 'Die Dichtung gibt es in mehreren Dicken. Die Werkstatt misst, wie weit die Kolben aus dem Block ragen, und wählt eine aus. Der Luftspalt über dem Kolben bestimmt die Verdichtung von 17:1.',
      wear: [
        ['Weißer Rauch und fehlendes Kühlmittel', 'Kühlmittel dringt in einen Zylinder ein.'],
        ['Harte Kühlmittelschläuche bei kaltem Motor', 'Gas dringt ins Kühlmittel ein.'],
      ],
    },
    head: {
      name: 'Zylinderkopf',
      material: 'Aluminiumguss, Ventilsitze aus Stahl',
      what: 'Der Deckel aller vier Zylinder. Er enthält die Kanäle, 16 Ventile, beide Nockenwellen und in der Mitte jedes Zylinders den Injektor.',
      purpose:
        'Er hält den Druck der Verbrennung und lässt die Gase hinein und hinaus. Die Luft strömt von der Einlass- zur Auslassseite, und Kühlmittel fließt dicht an den heißen Stellen zwischen den Ventilen.',
      note: 'Die Ventile stehen senkrecht und das Dach ist flach, weil der Kraftstoff im Kolben verbrennt. Jeder Zylinder hat zwei verschieden geformte Einlasskanäle. Zusammen lassen sie die Luft um den Injektor kreisen.',
      wear: [
        ['Blasen im Ausgleichsbehälter', 'eine defekte Dichtung oder ein Riss im Kopf.'],
        ['Ölige, rußige Kruste um einen Injektor', 'sein Kupferring ist undicht; bald ersetzen.'],
      ],
    },
    valves: {
      name: 'Ventile & Rollenschlepphebel',
      material: 'Hitzefester Stahl, Hebel aus Stahlblech',
      what: '16 Ventile, je Zylinder zwei für die Luft und zwei für das Abgas. Zwischen Ventil und Nocken liegt ein Hebel mit Rolle, den an einem Ende ein Hydroelement trägt.',
      purpose:
        'Der Nocken drückt auf die Rolle, und der Hebel öffnet das Ventil. Die Feder schließt es wieder. Das Hydroelement gleicht mit Öldruck jedes Spiel aus, sodass nichts eingestellt werden muss.',
      note: 'Alle 16 Ventile sind gleich, mit Tellern von 25,9 mm. Bei den meisten Motoren sind die Einlassventile größer. Die Rollen sparen Kraftstoff, denn Rollen kostet weniger Kraft als Gleiten.',
      wear: [
        ['Ticken von oben nach dem Start', 'ein Hydroelement hat sein Öl verloren.'],
        ['Ein Zylinder ohne Kompression', 'ein verbogenes oder verbranntes Ventil, oft nach Kettenschaden.'],
      ],
    },
    cams: {
      name: 'Nockenwellen',
      material: 'Stahlwellen mit gehärteten Nocken',
      what: 'Zwei Wellen im Zylinderkopf, eine über den Einlass- und eine über den Auslassventilen. Vorn verbinden sie zwei gleich große Zahnräder.',
      purpose:
        'Jede Welle dreht sich einmal, während die Kurbelwelle zwei Umdrehungen macht. Ihre acht Nocken öffnen die Ventile im richtigen Moment. Die Kette treibt nur eine der Wellen an, und die Zahnräder drehen die andere in Gegenrichtung.',
      note: 'Die Zahnräder ersparen eine breite Kette um beide Nockenwellen, wie sie die Benziner auf dieser Seite haben. Das vordere Ende der Auslassnockenwelle dreht auch die Vakuumpumpe für die Bremsen.',
      wear: [
        ['Weniger Leistung und stetiges Ticken', 'ein abgenutzter Nocken öffnet sein Ventil weniger weit.'],
        ['Fehlercode für Nocken- und Kurbelwelle', 'eine gelängte Kette hat die Steuerzeiten verschoben.'],
      ],
    },
    cover: {
      name: 'Zylinderkopfhaube',
      material: 'Aluminiumguss mit Gummidichtung',
      what: 'Der Deckel über den Nockenwellen. Er trägt den Öleinfülldeckel und einen Abscheider für Ölnebel. Die Injektoren stehen in einer Rinne in seiner Mitte.',
      purpose:
        'Er hält das Öl drinnen und den Schmutz draußen. Etwas Gas gelangt immer an den Kolben vorbei. Der Abscheider schleudert das Öl heraus, bevor ein Schlauch dieses Gas in die Ansaugluft führt.',
      note: 'Im Auto liegt eine Kunststoffabdeckung mit Schaum darüber und dämpft das Geräusch. Ein verstopfter Abscheider ist ein bekannter Schwachpunkt: Dann baut sich innen Druck auf und presst Öl an den Dichtungen heraus.',
      wear: [
        ['Öllecks an mehreren Stellen zugleich', 'ein verstopfter Abscheider erhöht den Druck.'],
        ['Öl in den Ladeluftschläuchen', 'der Abscheider fängt den Nebel nicht mehr auf.'],
      ],
    },
    injectors: {
      name: 'Injektoren & Kraftstoffrail',
      material: 'Gehärteter Stahl, Rail und Leitungen aus Schmiedestahl',
      what: 'Vier Injektoren stehen senkrecht in der Mitte der Zylinder. Kurze Stahlleitungen verbinden sie mit dem Rail, einem dicken Rohr auf der Einlassseite.',
      purpose:
        'Das Rail speichert Kraftstoff bei bis zu 1.600 bar, sodass jeder Injektor denselben Druck vorfindet. Ein kleines Magnetventil lässt die Nadel steigen, und der Kraftstoff sprüht durch winzige Löcher in die Mulde.',
      note: 'Der erste M47 hatte eine Verteilerpumpe, die den Druck für jeden Zylinder neu erzeugte. Beim Common Rail hängt der Druck nicht mehr von der Drehzahl ab. Die zwei Einspritzungen pro Hub sind zeitlich frei wählbar.',
      wear: [
        ['Unrunder Leerlauf und Klopfen', 'ein Injektor spritzt zu viel ein; die Rücklaufmengen vergleichen.'],
        [
          'Langes Anlassen bei warmem Motor',
          'ein Injektor lässt Kraftstoff zurücklaufen, der Raildruck bleibt niedrig.',
        ],
      ],
    },
    hpump: {
      name: 'Hochdruckpumpe',
      material: 'Aluminiumgehäuse, Stahlkolben',
      what: 'Die Pumpe auf der Einlassseite, hinter dem Kettenkasten. Drei Pumpenkolben stehen sternförmig um eine Welle.',
      purpose:
        'Ein Exzenter auf der Welle schiebt die Kolben nacheinander nach außen. Sie pressen den Kraftstoff ins Rail. Ein Dosierventil am Eingang lässt nur so viel hinein, wie gebraucht wird.',
      note: 'Die Pumpe sitzt mitten im Kettentrieb: Eine Kette kommt von der Kurbelwelle herauf, die nächste führt weiter zur Nockenwelle. Der Kraftstoff schmiert sie auch, darum ruiniert sie schlechter Diesel.',
      wear: [
        ['Motor geht unter Volllast aus', 'die Pumpe oder ein verstopfter Kraftstofffilter hält den Druck nicht.'],
        ['Metallglitzern im Kraftstofffilter', 'die Pumpe verschleißt und gefährdet die Injektoren.'],
      ],
    },
    glow: {
      name: 'Glühkerzen',
      material: 'Heizstab in einem Stahlkörper',
      what: 'Vier schlanke Heizstäbe, einer je Zylinder. Sie sind unter den Einlasskanälen in den Kopf geschraubt, und ihre Spitzen ragen in den Brennraum.',
      purpose:
        'Beim Kaltstart entzieht das Metall der Luft zu viel Wärme. Die Spitzen glühen mit etwa 1.000 °C und helfen den ersten Einspritzungen beim Zünden. Sie bleiben eine Weile an, damit der Motor rund läuft.',
      note: 'Ein Benziner braucht seine Zündkerzen für jede Verbrennung. Ein warmer Diesel braucht gar keine Glühkerzen, darum fällt eine defekte oft erst auf, wenn der Winter kommt.',
      wear: [
        ['Schütteln und Rauch nach dem Kaltstart', 'eine oder mehrere Kerzen heizen nicht mehr.'],
        ['Die Kerze lässt sich nicht lösen', 'sie ist festgebrannt; Motor erwärmen und Geduld haben.'],
      ],
    },
    intake: {
      name: 'Saugrohr mit Drallklappen',
      material: 'Schwarzer Kunststoff, Klappenwelle aus Stahl',
      what: 'Ein langer Kunststoffkasten neben dem Kopf mit zwei Kanälen je Zylinder. In einem Kanal jedes Paares sitzt eine kleine Klappe. Eine Welle dreht alle vier.',
      purpose:
        'Es verteilt die gekühlte Luft gleichmäßig auf die Zylinder. Bei niedriger Drehzahl schließen die Klappen einen Kanal, und alle Luft strömt durch den anderen. So kreist sie schneller, und der Kraftstoff verbrennt mit weniger Ruß.',
      note: 'Diese Klappen sind das gefürchtetste Teil des Motors. Bricht eine Schraube oder Klappe ab, fällt sie in den Zylinder und zerstört Kolben und Ventile. Viele Besitzer lassen sie ausbauen und die Löcher verschließen.',
      wear: [
        ['Klappern oder plötzliches lautes Klopfen', 'eine lose Klappe; den Motor sofort abstellen.'],
        ['Öl an den Kanälen, weniger Leistung', 'verschlissene Klappenwellen und dicker Ruß innen.'],
      ],
    },
    egr: {
      name: 'Abgasrückführung & Kühler',
      material: 'Edelstahl, Ventilgehäuse aus Aluminium',
      what: 'Ein Rohr führt vom Abgaskrümmer vorn um den Motor, durch einen kleinen Kühler, zu einem Ventil vor dem Saugrohr.',
      purpose:
        'Bei wenig Last lässt das Ventil etwas Abgas zurück. Dieses Gas brennt nicht mehr, daher bleibt die Flamme kühler und bildet weniger Stickoxide. Der Kühler gibt die Wärme an das Kühlmittel ab.',
      note: 'Das Ventil wird mit Unterdruck bewegt, nicht mit einem Elektromotor wie bei neueren Motoren. Ruß aus dem Abgas trifft hier auf Ölnebel aus dem Kurbelgehäuse. Beides bildet eine klebrige Kruste, die den Weg verengt.',
      wear: [
        ['Schwarzer Rauch und träge Reaktion', 'das Ventil klemmt durch Ruß in offener Stellung.'],
        ['Motor wird langsam warm', 'ein undichtes Ventil oder ein Thermostat, der offen bleibt.'],
      ],
    },
    turbo: {
      name: 'Turbolader',
      material: 'Turbine aus Gusseisen, Verdichter aus Aluminium',
      what: 'Turbine und Verdichter auf einer Welle, unter dem Abgaskrümmer. Ein Ring beweglicher Schaufeln umgibt das Turbinenrad. Vorn kommt das Rohr vom Luftfilter an.',
      purpose:
        'Das Abgas dreht die Turbine, bis zu 200.000-mal in der Minute. Der Verdichter auf derselben Welle presst mehr Luft in den Motor. Mit mehr Luft kann mehr Kraftstoff verbrennen.',
      note: 'Bei niedriger Drehzahl schließen die Schaufeln, sodass das Gas schneller auf das Rad trifft. Bei hoher öffnen sie. Darum stehen schon bei 2.000/min 330 Nm bereit. Der Audi hat stattdessen ein festes Gehäuse und eine Klappe.',
      wear: [
        ['Pfeifen oder Heulen und blauer Rauch', 'verschlissene Lager; Öl gelangt in die Ansaugluft.'],
        ['Volle Leistung erst nach Neustart', 'die Schaufeln klemmen durch Ruß, der Ladedruck schießt über.'],
      ],
    },
    exhaust: {
      name: 'Abgaskrümmer',
      material: 'Hitzefester Guss mit Faltenbälgen',
      what: 'Ein Sammelrohr auf der Seite des Kopfes, die dem Einlass gegenüberliegt. Es nimmt das Abgas aller vier Zylinder auf und führt es hinunter zum Turbolader.',
      purpose:
        'Kurze Wege halten das Gas heiß und schnell, sodass mehr von seiner Energie die Turbine erreicht. Zwei Faltenbälge lassen das Rohr beim Erhitzen länger werden, ohne an seinen Schrauben zu reißen.',
      note: 'Am vorderen Ende zweigt das Rohr für die Abgasrückführung ab. Dieselabgas ist kühler als das eines Benziners, aber nach einer langen Bergfahrt glüht der Krümmer trotzdem dunkelrot.',
      wear: [
        ['Ticken bei kaltem Motor, Abgasgeruch', 'ein Riss oder eine undichte Dichtung.'],
        ['Rußspuren neben einem Flansch', 'dort tritt Gas aus; vielleicht ist ein Stehbolzen gerissen.'],
      ],
    },
    chain: {
      name: 'Steuerketten',
      material: 'Rollenketten aus Stahl, Führungen aus Kunststoff',
      what: 'Zwei Ketten hintereinander: eine von der Kurbelwelle hinauf zur Hochdruckpumpe und eine von dort zu einer Nockenwelle. Eine dritte, kleinere treibt die Ölpumpe an.',
      purpose:
        'Sie halten Ventile und Kolben im Takt. Von Rad zu Rad sinkt die Drehzahl, bis die Nockenwelle halb so schnell dreht wie die Kurbelwelle. Spanner drücken die Führungen gegen die lose Seite.',
      note: 'Diese Version hat ihre Ketten vorn, wo man sie erreichen kann. Beim Nachfolger verlegte BMW sie auf die Seite des Schwungrads, und eine verschlissene Kette wurde zu einer sehr teuren Reparatur.',
      wear: [
        ['Schaben oder Rasseln von vorn', 'eine längere Kette oder gebrochene Führungen.'],
        ['Kurzes Rasseln nach dem Start', 'ein Spanner hat seinen Öldruck verloren.'],
      ],
    },
    timingcase: {
      name: 'Kettenkasten & Vakuumpumpe',
      material: 'Aluminiumguss',
      what: 'Der Deckel über den Ketten vorn am Motor. Ganz oben sitzt die runde Vakuumpumpe am Ende der Auslassnockenwelle.',
      purpose:
        'Der Kasten hält das Öl drinnen und trägt den Dichtring der Kurbelwelle. Die Pumpe saugt Luft aus dem Bremskraftverstärker, sodass ein leichter Tritt genügt, um das Auto anzuhalten.',
      note: 'Ein Diesel hat keine Drosselklappe, die Unterdruck erzeugt, und braucht deshalb diese Pumpe. Derselbe Unterdruck bewegt die Schaufeln des Turboladers, das Rückführventil und die Drallklappen.',
      wear: [
        ['Hartes Bremspedal', 'eine schwache Pumpe oder ein gerissener Unterdruckschlauch.'],
        ['Öl tropft hinter der Riemenscheibe', 'der Dichtring der Kurbelwelle ist hart geworden.'],
      ],
    },
    cooling: {
      name: 'Kühlmittelpumpe & Thermostat',
      material: 'Aluminiumgehäuse, Pumpenrad aus Kunststoff',
      what: 'Die Pumpe sitzt vorn am Motor und wird vom Riemen gedreht. Daneben liegt der Thermostat, ein Ventil, das sich bei Wärme von selbst öffnet.',
      purpose:
        'Die Pumpe treibt das Kühlmittel um die Bohrungen und durch den Kopf. Der Thermostat hält den Weg zum Kühler geschlossen, bis das Kühlmittel etwa 88 °C erreicht hat. So wird der Motor schnell warm.',
      note: 'Ein Diesel verschwendet weniger Wärme als ein Benziner und wird langsam warm. Schließt der Thermostat nicht mehr, wird er im Winter auf der Autobahn vielleicht nie richtig warm und verbraucht mehr.',
      wear: [
        ['Temperatur bleibt beim Fahren niedrig', 'der Thermostat schließt nicht mehr.'],
        ['Tropfen oder weiße Kruste unter der Pumpe', 'ihre Wellendichtung ist verschlissen.'],
      ],
    },
    accessory: {
      name: 'Riementrieb & Nebenaggregate',
      material: 'Keilrippenriemen, Scheiben aus Stahl und Kunststoff',
      what: 'Ein Keilrippenriemen dreht vorn den Generator, die Kühlmittelpumpe, die Lenkhilfepumpe und den Kompressor der Klimaanlage.',
      purpose:
        'Der Riemen nimmt seine Kraft von der Scheibe auf der Kurbelwelle. Eine Rolle an einem Federarm hält ihn straff. Der schwere Kranz der Scheibe sitzt auf Gummi und beruhigt die Drehschwingungen der Welle.',
      note: 'Die harten, einzelnen Stöße eines Diesels verdrehen die Kurbelwelle stärker als bei einem Benziner. Der Gummi in der Scheibe arbeitet hier schwer und altert. Löst er sich, steht auch der Riemen still.',
      wear: [
        ['Quietschen nach dem Kaltstart', 'ein verschlissener Riemen oder ein schwacher Spanner.'],
        ['Der Kranz der Riemenscheibe eiert', 'der Gummi hat sich gelöst; bald ersetzen.'],
      ],
    },
    oilfilter: {
      name: 'Ölfilter & Ölkühler',
      material: 'Aluminiumgehäuse, Papiereinsatz',
      what: 'Ein stehendes Gehäuse auf der Einlassseite mit einem Papierfilter. Der Plattenstapel daneben kühlt das Öl mit Kühlmittel.',
      purpose:
        'Alles Öl von der Pumpe strömt durch den Filter, bevor es die Lager erreicht. Ist das Papier verstopft, lässt ein Ventil das Öl daran vorbei. Schmutziges Öl ist besser als keines.',
      note: 'Man wechselt den Filter von oben, indem man den Deckel abschraubt, und niemand muss unter das Auto kriechen. Nach dem Kaltstart wird das Kühlmittel zuerst warm und hilft dann, das Öl zu wärmen.',
      wear: [
        ['Öl läuft unter dem Gehäuse herab', 'eine hart gewordene Dichtung am Deckel oder am Block.'],
        ['Öl im Ausgleichsbehälter', 'der Ölkühler ist innen undicht.'],
      ],
    },
    pan: {
      name: 'Ölwanne',
      material: 'Aluminiumguss mit Kühlrippen',
      what: 'Die Wanne unter dem Block. Sie fasst etwa 5,5 Liter Öl und umschließt die Ausgleichswellen. Hier beginnt das Rohr für den Ölmessstab.',
      purpose:
        'Das Öl läuft hierher zurück, gibt Wärme ab und beruhigt sich, bis die Pumpe es wieder ansaugt. Der steife Guss stützt außerdem Block und Getriebe.',
      note: 'Bei vier angetriebenen Rädern wie im X3 führt hier eine Vorderachswelle vorbei. Dessen Wanne ist anders geformt als die des 320d mit Hinterradantrieb. Dieses Modell zeigt eine einfache Wanne.',
      wear: [
        ['Öltropfen am Rand', 'eine undichte Dichtung oder ein Riss nach einem Bordstein.'],
        ['Ölstand steigt zwischen den Wechseln', 'Kraftstoff gelangt ins Öl; bald wechseln.'],
      ],
    },
    flywheel: {
      name: 'Zweimassenschwungrad',
      material: 'Stahl und Gusseisen mit langen Federn',
      what: 'Zwei schwere Scheiben am hinteren Ende der Kurbelwelle, verbunden durch lange, gebogene Federn. Der äußere Rand trägt die Zähne für den Anlasser.',
      purpose:
        'Die erste Scheibe glättet die Stöße der Zylinder. Die Federn schlucken den Rest, sodass das Getriebe kaum etwas davon spürt. Die Kupplung drückt auf die hintere Fläche.',
      note: 'Nur vier kräftige Stöße auf zwei Umdrehungen würden die Zahnräder laut rasseln lassen. Darum gehörten Diesel zu den ersten Autos mit so einem Schwungrad. Bei einem Automatikgetriebe tritt eine dünne Scheibe an seine Stelle.',
      wear: [
        ['Rasseln im Leerlauf, das beim Kuppeln aufhört', 'verschlissene Federn im Schwungrad.'],
        ['Harter Schlag beim Abstellen', 'zu viel Spiel zwischen den beiden Scheiben.'],
      ],
    },
    starter: {
      name: 'Anlasser',
      material: 'Stahl, Kupferwicklungen, kleine Zahnräder',
      what: 'Ein Elektromotor hinten neben dem Schwungrad. Sein kleines Zahnrad greift nur beim Starten in die Zähne des Schwungrads.',
      purpose:
        'Ein Magnetschalter schiebt das kleine Zahnrad vor und schaltet den Strom ein. Dann dreht der Motor den Diesel, bis er von selbst läuft. Ein Getriebe im Inneren macht den schnellen Motor langsam und stark.',
      note: 'Luft 17:1 zu verdichten kostet viel Kraft, darum braucht ein Diesel einen stärkeren Anlasser und eine größere Batterie als ein gleich großer Benziner.',
      wear: [
        ['Nur ein Klicken', 'schwache Batterie, schlechter Kontakt oder verschlissener Magnetschalter.'],
        ['Er dreht, aber der Motor steht', 'das kleine Zahnrad greift nicht mehr ein.'],
      ],
    },
    harness: {
      name: 'Motorkabelbaum',
      material: 'Kupferleitungen im Kunststoffschlauch',
      what: 'Alle Leitungen des Motors samt dem Steuergerät, zu dem sie führen. Von überall melden Sensoren, und das Steuergerät antwortet an Ventile und Injektoren.',
      purpose:
        'Das Steuergerät liest Pedal und Sensoren und entscheidet dann, wie viel Kraftstoff jeder Zylinder wann bekommt. Es steuert auch den Ladedruck, die Drallklappen und die Abgasrückführung.',
      note: 'Ein Diesel hat keine Zündspulen, darum ist sein Kabelbaum einfacher als der der Benziner hier. Im Auto sitzt das Steuergerät in einem trockenen Kasten neben dem Motor. Hier liegt es hinter dem Kopf, damit die Leitungen kurz bleiben.',
      wear: [
        ['Fehler, der kommt und geht', 'eine durchgescheuerte Leitung oder ein loser Stecker bei den Injektoren.'],
        ['Mehrere Sensoren fallen zugleich aus', 'ihre gemeinsame 5-V-Versorgung hat einen Kurzschluss.'],
      ],
    },
  },
  wiring,
};

export default text;
