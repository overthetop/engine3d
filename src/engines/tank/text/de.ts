import type { TankText } from '../catalog';
import { wiring } from './wiring/de';

const text: TankText = {
  name: 'V12-Panzerdiesel',
  tagline: 'Zwölf Zylinder und zwei Turbolader bewegen 60 Tonnen durch offenes Gelände.',
  specs: [
    ['Hubraum', '44,9 l'],
    ['Bohrung × Hub', '165 × 175 mm'],
    ['Leistung', '1.100 kW'],
    ['Ventile', '48, vier Nockenw.'],
    ['Zündabstand', '30° / 90°'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Luft',
    block: 'Block & Öl',
  },
  noteTitle: 'Im Panzer',
  primer: {
    title: 'So teilen sich zwölf Zylinder die Arbeit',
    steps: [
      ['Ansaugen.', 'Die Turbolader drücken gekühlte Luft in den Zylinder.'],
      ['Verdichten.', 'Der Kolben presst die Luft zusammen, bis sie heiß genug ist, um Kraftstoff zu zünden.'],
      ['Arbeiten.', 'Kraftstoff wird eingespritzt und verbrennt. Im Mittel sind drei Zylinder in diesem Takt.'],
      ['Ausstoßen.', 'Das verbrannte Gas strömt aus und treibt die Turbine seiner Bank an.'],
    ],
    noteTitle: 'Warum die Abstände ungleich sind',
    note: 'Zwölf Zylinder würden gleichmäßig alle 60° zünden, wenn die Bänke 60° auseinanderstünden. Hier sind es 90°, weil ein flacherer Motor in eine flachere Wanne passt. Die Abstände wechseln daher zwischen 30° und 90°.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  parts: {
    block: {
      name: 'Kurbelgehäuse & Zylinderbänke',
      material: 'Grauguss, einteilig, lackiert',
      what: 'Ein großes Gussteil, das Kurbelgehäuse und beide Zylinderbänke bildet. Es trägt die Kurbelwelle in sieben Lagerstühlen und nimmt zwölf einzelne Laufbuchsen auf.',
      purpose:
        'Jeder Arbeitstakt drückt einen Kopf nach außen und die Kurbelwelle nach unten. Die Lagerstühle nehmen die Zugkraft dazwischen auf. Kühlmittel füllt den Raum zwischen den zwei Platten, die die Buchsen halten, und die Motorlager stützen das Drehmoment an der Wanne ab.',
      note: 'Mit etwa 1,3 m ist dieser Block fast dreimal so lang wie der Pkw-Diesel auf dieser Seite. Die verschraubten Deckel an den Seiten öffnen den Kühlmittelraum, damit ihn eine Werkstatt reinigen kann.',
      wear: [
        ['Kühlmittel sickert aus den Seitendeckeln', 'verhärtete Dichtungen oder Korrosion an der Dichtfläche.'],
        ['Risse neben einem Hauptlager', 'Überlast nach einem Lagerschaden; der Block muss ersetzt werden.'],
      ],
    },
    crank: {
      name: 'Kurbelwelle',
      material: 'Geschmiedeter legierter Stahl, nitrierte Zapfen',
      what: 'Eine geschmiedete Welle mit sechs um 120° versetzten Kröpfungen und sieben Hauptlagerzapfen. Jede Kröpfung trägt zwei Pleuel, eines von jeder Bank.',
      purpose:
        'Die Pleuelkraft greift 87,5 mm neben der Mitte an und dreht die Welle. Die Kröpfungen sind spiegelbildlich angeordnet, sodass sich die Kräfte der Kolben über die Motorlänge aufheben. Das Drehmoment tritt hinten aus.',
      note: 'Auch der V2 auf dieser Seite hat zwei Pleuel auf einem Zapfen, aber nur eine Kröpfung, und er schüttelt sich. Sechs gespiegelte Kröpfungen machen den V12 zu einer der laufruhigsten Bauarten.',
      wear: [
        ['Metall in den Ölfiltern', 'verschlissene Lagerschalen; Motor abstellen, bevor der Zapfen leidet.'],
        ['Sinkender Öldruck im Leerlauf', 'das Lagerspiel an den Hubzapfen ist gewachsen.'],
      ],
    },
    caps: {
      name: 'Hauptlagerdeckel',
      material: 'Schmiedestahl, Schalen aus Bleibronze',
      what: 'Sieben Deckel unter der Kurbelwelle. Jeder wird von zwei großen Schrauben von unten und je einer von beiden Seiten gehalten und trägt eine halbe Lagerschale.',
      purpose:
        'Die Deckel nehmen den Druck der Arbeitstakte nach unten auf. Die Querschrauben verbinden sie mit den Wänden des Kurbelgehäuses, damit sich der untere Teil des Motors nicht verbiegt und die Schalen rund bleiben.',
      note: 'Der Pkw-Diesel hält jeden Deckel nur mit zwei Schrauben. Hier drückt das Gas auf die vierfache Kolbenfläche, deshalb sind die Deckel zusätzlich quer verschraubt.',
      wear: [
        ['Schweres Klopfen unter Volllast', 'verschlissene Schalen oder ein loser Deckel.'],
        ['Schalen nur an einer Kante abgenutzt', 'das Kurbelgehäuse hat sich verzogen, oft nach Überhitzung.'],
      ],
    },
    rods: {
      name: 'Pleuelstangen',
      material: 'Schmiedestahl, schräg geteilt, Bronzebuchse',
      what: 'Zwölf Pleuel mit I-Profil und 324 mm Mittenabstand. Je zwei sitzen nebeneinander auf einem Hubzapfen, darum steht eine Bank etwas weiter vorn.',
      purpose:
        'Sie leiten die Gaskraft von den Kolbenbolzen zu den Hubzapfen und ziehen die Kolben am Ende des Ausstoßens zurück. Öl erreicht die großen Augen durch Bohrungen in der Kurbelwelle.',
      note: 'Das große Auge ist schräg geteilt. Bei gerader Teilung wäre es breiter, und das Pleuel ließe sich nicht mehr nach oben durch die 165-mm-Bohrung ziehen.',
      wear: [
        ['Klopfen im Takt der Drehzahl', 'verschlissene Pleuellagerschalen.'],
        ['Gebrochene Pleuelschraube', 'Überdrehzahl am steilen Hang oder eine zweimal verwendete Schraube.'],
      ],
    },
    pistons: {
      name: 'Kolben mit flacher Mulde',
      material: 'Geschmiedetes Aluminium, beschichtetes Hemd',
      what: 'Zwölf Kolben für die 165-mm-Bohrungen. Eine breite, flache Mulde mit erhöhter Mitte im Kolbenboden gibt den Kraftstoffstrahlen Raum zum Verbrennen.',
      purpose:
        'Der Gasdruck auf den Boden gelangt über den Kolbenbolzen zum Pleuel. Öldüsen kühlen die Unterseite, und die Ringe leiten weitere Wärme an die Laufbuchse. Das Hemd führt den Kolben und nimmt die Seitenkraft auf.',
      note: 'Jeder Kolben verdrängt 3,7 Liter, fast doppelt so viel wie der ganze Pkw-Diesel auf dieser Seite. In einem so breiten Zylinder mischt der Strahl selbst die Luft, darum ist die Mulde flacher als bei kleinen Motoren.',
      wear: [
        ['Blauer Rauch und steigender Kurbelgehäusedruck', 'verschlissene Ringe oder ein gefressener Kolben.'],
        ['Loch oder geschmolzene Kante im Boden', 'ein tropfender Injektor oder eine verstopfte Öldüse.'],
      ],
    },
    rings: {
      name: 'Kolbenringe',
      material: 'Verchromter Stahl, Ölring mit Feder',
      what: 'Zwei Verdichtungsringe und ein Ölring in den Nuten jedes Kolbens. Sie sind aufgespreizt dargestellt, damit man ihre Stöße sieht.',
      purpose:
        'Der Gasdruck presst die Verdichtungsringe an die Laufbuchse, sie dichten also mit steigender Last stärker. Der Ölring streift überschüssiges Öl zurück in die Wanne. Gemeinsam führen sie viel Wärme vom Kolbenboden ab.',
      note: 'Staub ist der Feind dieser Ringe. Ein Panzer atmet Luft voller Sand, und schon ein kleines Leck im Luftfilter kann die Ringe in sehr kurzer Zeit verschleißen.',
      wear: [
        ['Leistungsverlust und schlechtes Starten', 'verschlissene Ringe; Kompression aller Zylinder vergleichen.'],
        ['Hoher Ölverbrauch nach Wüstenfahrten', 'Staub ist durch den Luftfilter gelangt.'],
      ],
    },
    liners: {
      name: 'Nasse Zylinderlaufbuchsen',
      material: 'Schleuderguss, gehonte Bohrung',
      what: 'Zwölf austauschbare Rohre, in denen die Kolben laufen. Jedes hängt oben mit einem Bund im Block, unten dichten drei Gummiringe ab.',
      purpose:
        'Das Kühlmittel berührt die Außenseite direkt, die Wärme hat also einen kurzen Weg. Der Kopf klemmt den Bund und hält die Buchse fest. Die Gummiringe halten das Kühlmittel vom Öl darunter fern.',
      note: 'Der Pkw-Diesel hat keine Buchsen, seine Zylinder sind direkt in den Block gebohrt. Hier braucht ein verschlissener Zylinder nur eine neue Buchse und keinen neuen Motor. Das zählt bei Reparaturen fern vom Werk.',
      wear: [
        ['Kühlmittel im Öl', 'ein undichter Ring am unteren Ende.'],
        ['Narben auf der Außenseite', 'Kavitation durch Schwingungen; Kühlmittelzusatz prüfen.'],
      ],
    },
    heads: {
      name: 'Einzelzylinderköpfe',
      material: 'Aluminiumguss, Ventilsitze aus Stahl',
      what: 'Zwölf einzelne Köpfe, einer je Zylinder. Jeder enthält vier Ventile mit Führungen und Sitzen und in der Mitte den Injektor.',
      purpose:
        'Jeder Kopf verschließt seinen Zylinder und leitet die Gaskraft in sechs lange Stehbolzen. Luft tritt vom V her ein, Abgas verlässt ihn außen. Kühlmittel steigt aus dem Block durch den Kopf und kühlt die Sitze.',
      note: 'Dank einzelner Köpfe kann die Besatzung einen beschädigten Zylinder öffnen, ohne die anderen anzurühren. Der Pkw-Diesel hat nur einen Kopf, dort öffnet jede Reparatur alle Zylinder.',
      wear: [
        ['Blasen im Kühlmittelbehälter', 'Gas dringt an einer Kopfdichtung vorbei.'],
        ['Ein kalter Auslasskanal', 'dieser Zylinder zündet nicht; Injektor und Ventile prüfen.'],
      ],
    },
    valves: {
      name: 'Ventile, Federn & Tassenstößel',
      material: 'Hitzebeständiger Stahl, Federstahl',
      what: 'Achtundvierzig Ventile, je Zylinder zwei für den Einlass und zwei für den Auslass. Eine Tasse deckt jede Feder ab, und der Nocken drückt direkt darauf.',
      purpose:
        'Der Nocken drückt Tasse und Ventil bis zu 14 mm nach unten, die Feder schließt sie wieder. Geschlossene Ventile geben ihre Wärme an den Sitz ab, daher ist sauberer Kontakt vor allem am Auslass wichtig.',
      note: 'Zwischen Nocken und Ventil sitzt kein Kipphebel. Der V2 auf dieser Seite braucht dafür Stoßstangen und Kipphebel. Weniger Teile bedeuten weniger Verschleiß und weniger Einstellarbeit.',
      wear: [
        ['Ticken aus einer Bank', 'zu viel Spiel an einer Tasse.'],
        ['Geringe Kompression in einem Zylinder', 'ein verbranntes Ventil oder eine gebrochene Feder.'],
      ],
    },
    cams: {
      name: 'Vier Nockenwellen',
      material: 'Einsatzgehärteter Stahl, Aluminiumlager',
      what: 'Zwei Wellen über jeder Bank, eine für die Einlass- und eine für die Auslassventile. Jede hat zwölf Nocken und läuft in sieben Lagern.',
      purpose:
        'Die Wellen drehen halb so schnell wie die Kurbelwelle. Die Form des Nockens bestimmt, wie weit und wie lange sein Ventil öffnet. Die Lagerdeckel halten die Wellen gegen die Kraft der Ventilfedern.',
      note: 'Beide Bänke haben gleich geformte Nocken. Ein Zahnrad vorn dreht die zwei Wellen einer Bank in dieselbe Richtung, während sich das Paar im Pkw-Diesel gegenläufig dreht.',
      wear: [
        ['Ausgebrochene Nocken', 'zu wenig Öl nach langer Standzeit.'],
        ['Schwacher Zylinder trotz gutem Injektor', 'ein abgenutzter Nocken öffnet das Ventil nicht mehr ganz.'],
      ],
    },
    covers: {
      name: 'Nockenwellendeckel',
      material: 'Aluminiumguss, lackiert',
      what: 'Ein langer Deckel über den Nockenwellen jeder Bank. Durch sechs Schächte ragen die Injektoren. Rechts sitzt der Öleinfüllstutzen, links die Entlüftung.',
      purpose:
        'Die Deckel halten den Ölnebel drinnen und den Staub draußen. Sie tragen wenig Last, müssen aber auf heißen Köpfen dicht bleiben, die sich beim Erwärmen bewegen. Gummiringe dichten die Injektorschächte ab.',
      note: 'Der Pkw-Diesel hat einen Deckel über seiner einen Zylinderreihe. Hier zeigen beide Deckel zum geöffneten Motorraum des Panzers, sodass ein Mechaniker von oben herankommt.',
      wear: [
        ['Öl auf der heißen Auslassseite', 'eine undichte Dichtung; wegen Brandgefahr rasch beheben.'],
        ['Pfeifen aus der Entlüftung', 'der Druck im Kurbelgehäuse ist zu hoch.'],
      ],
    },
    gears: {
      name: 'Steuerräder',
      material: 'Geschliffener, gehärteter Stahl',
      what: 'Eine Reihe von Zahnrädern vorn am Motor, von der Kurbelwelle bis zu den Nockenwellen beider Bänke. Riemen oder Kette gibt es nicht.',
      purpose:
        'Die 36 Zähne der Kurbelwelle treiben Räder mit 72 Zähnen an, das halbiert die Drehzahl. Kleinere Räder auf denselben Wellen tragen die Bewegung die Bänke hinauf. Die Steuerzeiten bleiben genau, denn Zahnräder längen sich nicht.',
      note: 'Der Pkw-Diesel nutzt einen Zahnriemen, der nach Plan ersetzt werden muss. Zahnräder sind teurer und lauter, halten im Panzer aber oft so lange wie der Motor.',
      wear: [
        ['Heulen, das mit der Drehzahl steigt', 'verschlissene Zähne oder ein müdes Radlager.'],
        ['Metallflitter an der vorderen Ablassschraube', 'ausgebrochene Zahnflanken.'],
      ],
    },
    timingcase: {
      name: 'Rädergehäuse',
      material: 'Aluminiumguss, lackiert',
      what: 'Das große Y-förmige Gehäuse vorn am Motor. Es deckt die Zahnräder ab, runde Deckel verschließen die Enden ihrer Wellen.',
      purpose:
        'Es stützt die äußeren Enden der Radwellen und hält sie parallel, damit sich die Last auf die Zähne verteilt. Abgeschleudertes Öl sammelt sich darin und läuft zurück in die Wanne.',
      note: 'Das Gehäuse trägt auch die zwei Kühlmittelpumpen. Alles, was Antrieb braucht, sitzt an dieser einen Seite. So bleiben die Flanken des Motors in der engen Wanne frei.',
      wear: [
        ['Öl vorn an der Kurbelwelle', 'ein verschlissener Wellendichtring.'],
        ['Öl entlang der Gehäusekante', 'lose Schrauben oder eine beschädigte Dichtung.'],
      ],
    },
    damper: {
      name: 'Schwingungsdämpfer',
      material: 'Stahlgehäuse, loser Ring in Silikonöl',
      what: 'Eine schwere Scheibe am vorderen Ende der Kurbelwelle. In ihrem dichten Gehäuse schwimmt ein Stahlring in zähem Silikonöl.',
      purpose:
        'Jeder Arbeitstakt verdreht die lange Kurbelwelle ein wenig. Der schwimmende Ring bleibt hinter diesen schnellen Bewegungen zurück, und das Öl zwischen Ring und Gehäuse wandelt sie in Wärme um.',
      note: 'Eine Welle für zwölf Zylinder ist lang und verdreht sich stärker als die kurze des V2. Ohne Dämpfer könnte sie bei einer kritischen Drehzahl brechen.',
      wear: [
        ['Beulen am Gehäuse', 'der Ring kann sich nicht mehr bewegen; Dämpfer ersetzen.'],
        ['Gebrochene Schrauben vorn', 'der Dämpfer ist defekt, die Schwingungen sind gestiegen.'],
      ],
    },
    waterpumps: {
      name: 'Kühlmittelpumpen & Rohre',
      material: 'Aluminiumgehäuse, Stahlrohre',
      what: 'Zwei Kreiselpumpen vorn am Rädergehäuse, eine je Bank. Ein Rohr an der Seite des Blocks versorgt sechs Zylinder.',
      purpose:
        'Die Pumpen drücken Kühlmittel unten in den Kühlmantel jedes Zylinders. Es steigt um die Buchse und durch den Kopf auf und fließt dann zu den Kühlern. Sechs kurze Abzweige geben jedem Zylinder den gleichen Anteil.',
      note: 'Rund ein Viertel der Kraftstoffenergie landet im Kühlmittel. Im Panzer müssen große Lüfter Luft durch gepanzerte Gitter saugen, um diese Wärme loszuwerden.',
      wear: [
        ['Kühlmittel tropft von der Pumpe', 'eine verschlissene Wellendichtung.'],
        ['Eine Bank heißer als die andere', 'ein verstopftes Rohr oder ein beschädigtes Pumpenrad.'],
      ],
    },
    intake: {
      name: 'Saugrohre & Lufttrichter',
      material: 'Aluminiumguss, Gummimuffen',
      what: 'Zwei Saugrohre im V, je eines neben jeder Reihe von Einlasskanälen. Der Trichter hinten führt beiden Turboladern Außenluft zu.',
      purpose:
        'Verdichtete, gekühlte Luft strömt vom Ladeluftkühler in die Saugrohre, die sie auf je sechs Zylinder verteilen. Gummimuffen an den Kanälen lassen Köpfe und Rohre arbeiten, ohne dass etwas reißt.',
      note: 'Bei voller Leistung schluckt der Motor mehr als 1 m³ Luft pro Sekunde. Alles muss zuerst durch die großen Staubfilter des Panzers. Einem Auto genügt ein flacher Filter.',
      wear: [
        ['Zischen bei Volllast und schwarzer Rauch', 'eine gerissene Muffe lässt Ladeluft entweichen.'],
        ['Feiner Staub im Trichter', 'ein Leck hinter den Luftfiltern; sofort prüfen.'],
      ],
    },
    cooler: {
      name: 'Ladeluftkühler',
      material: 'Aluminiumlamellen und Flachrohre',
      what: 'Ein Paket dünner Lamellen zwischen den Bänken. Heiße Luft von den Turboladern tritt hinten ein und vorn aus.',
      purpose:
        'Beim Verdichten wird die Luft etwa 200 °C heiß. Kühlmittel in den Flachrohren bringt sie unter 100 °C. Kühlere Luft ist dichter, also passt mehr davon in die Zylinder, und mehr Kraftstoff kann verbrennen.',
      note: 'Ein Auto kühlt seine Ladeluft meist mit dem Fahrtwind an der Front. Im Panzer fehlt dieser Platz, darum arbeitet dieser Kühler mit Kühlmittel und füllt den leeren Raum im V.',
      wear: [
        ['Hohe Abgastemperatur', 'mit Öl und Staub zugesetzte Lamellen.'],
        ['Weißer Rauch und Kühlmittelverlust', 'ein undichtes Rohr lässt Kühlmittel in die Ansaugluft.'],
      ],
    },
    injectionpump: {
      name: 'Reiheneinspritzpumpe',
      material: 'Aluminiumgehäuse, gehärtete Stahlkolben',
      what: 'Eine lange Pumpe unten im V mit zwölf kleinen Kolben, den Plungern, einer je Zylinder. Am hinteren Ende sitzt ein Regler.',
      purpose:
        'Eine Nockenwelle im Inneren hebt jeden Plunger einmal je zwei Kurbelwellenumdrehungen. Er presst den Kraftstoff auf mehrere Hundert bar und schickt ihn zum Injektor. Der Regler bestimmt die Menge und begrenzt die Drehzahl.',
      note: 'Der Pkw-Diesel speichert Kraftstoff im Common Rail, und Elektronik steuert die Einspritzung. Diese Pumpe erledigt beides mechanisch, der Motor läuft also auch ohne Computer.',
      wear: [
        ['Unrunder Leerlauf', 'Plunger, die unterschiedliche Mengen fördern.'],
        ['Drehzahl schwankt auf und ab', 'eine klemmende Regelstange oder ein verschlissener Regler.'],
      ],
    },
    injectors: {
      name: 'Injektoren & Einspritzleitungen',
      material: 'Stahlkörper, dickwandige Stahlleitungen',
      what: 'Zwölf Injektoren, jeder senkrecht in der Mitte seines Kopfes. Zu jedem führt eine Stahlleitung von der Pumpe im V.',
      purpose:
        'Der Kraftstoffdruck hebt die Nadel in der Spitze, und der Kraftstoff tritt durch feine Löcher als Nebel aus. Sinkt der Druck, schließt eine Feder die Nadel. Eine weiche Leitung oben führt die kleine Leckmenge zurück.',
      note: 'Druckwellen brauchen Zeit auf dem Weg durch die Leitungen. In einem echten Motor sind alle zwölf gleich lang, und die kurzen machen Umwege. Hier sind sie vereinfacht.',
      wear: [
        ['Klopfen und grauer Rauch', 'eine Nadel, die nicht mehr sauber schließt.'],
        ['Kraftstoffstrahl an einer Leitung', 'ein Schwingungsriss. Hände weg: Der Strahl kann die Haut durchdringen.'],
      ],
    },
    turbos: {
      name: 'Zwei Turbolader',
      material: 'Turbine aus Nickellegierung, Verdichter aus Aluminium',
      what: 'Ein Turbolader hinter jeder Bank. Die Turbine sitzt außen, wo das Abgas ankommt, der Verdichter innen neben dem Lufttrichter.',
      purpose:
        'Abgas treibt die Turbine auf bis zu etwa 70.000 U/min. Der Verdichter auf derselben Welle presst Luft auf rund 3 bar und schickt sie zum Ladeluftkühler. Das steigert die Motorleistung auf mehr als das Doppelte.',
      note: 'Zwei kleinere Turbolader kommen schneller auf Drehzahl als ein großer, der Panzer fährt also früher an. Jeder muss nur sechs Zylinder versorgen.',
      wear: [
        ['Blauer Rauch nach dem Leerlauf', 'verschlissene Wellendichtungen lassen Öl durch.'],
        ['Schleifgeräusch beim Auslaufen', 'ein Rad streift am Gehäuse; die Lager sind verschlissen.'],
      ],
    },
    exhaust: {
      name: 'Abgaskrümmer',
      material: 'Hitzebeständiger Stahlguss, Stahlbälge',
      what: 'Ein Krümmer außen an jeder Bank, aus drei Abschnitten. Bewegliche Faltenbälge verbinden sie, und ein Rohr führt zum Turbolader.',
      purpose:
        'Die Abschnitte sammeln bis zu etwa 750 °C heißes Gas aus sechs Zylindern. Heißes Metall dehnt sich, auf dieser Länge um einige Millimeter. Die Bälge gleichen das aus, damit kein Flansch abreißt.',
      note: 'Dem Pkw-Diesel genügt ein einziges kurzes Gussteil. Die Bleche über den Rohren halten im geschlossenen Motorraum die Strahlungswärme von Kraftstoffleitungen und Lack fern.',
      wear: [
        ['Rußspuren neben einem Flansch', 'eine undichte Dichtung oder eine lose Schraube.'],
        ['Gerissene Bälge', 'zu viele Wärmewechsel oder ein gebrochener Halter.'],
      ],
    },
    flywheel: {
      name: 'Schwungrad & Kupplungsnabe',
      material: 'Schmiedestahl, gehärteter Zahnkranz',
      what: 'Eine Stahlscheibe von etwa 500 mm am hinteren Ende der Kurbelwelle. Außen trägt sie Zähne, in der Mitte treibt eine verzahnte Hülse das Getriebe an.',
      purpose:
        'Ihre Masse glättet den ungleichmäßigen Schub der Arbeitstakte. Der Anlasser dreht den Motor über die 132 Zähne des Zahnkranzes. Die Keilverzahnung gibt das volle Drehmoment weiter und lässt sich zum Ausbau des Getriebes auseinanderziehen.',
      note: 'Bei zwölf Zylindern ist der Schub schon recht gleichmäßig. Das Schwungrad ist deshalb leicht für einen Motor dieser Größe, und er dreht schnell hoch.',
      wear: [
        ['Mahlendes Geräusch beim Start', 'beschädigte Zähne am Zahnkranz.'],
        ['Schlag beim Lastwechsel', 'verschlissene Keilverzahnung.'],
      ],
    },
    flywheelcase: {
      name: 'Schwungradgehäuse',
      material: 'Aluminiumguss, verrippt und lackiert',
      what: 'Ein rundes Gehäuse hinten, das das Schwungrad umschließt. Sein Flansch hat 24 Schrauben für das Getriebe, und zwei Füße stützen den Motor.',
      purpose:
        'Es verbindet Motor und Getriebe zu einer steifen Einheit und hält ihre Wellen in einer Flucht. Die Füße tragen das hintere Gewicht und stützen das Drehmoment ab. Ein kleines Fenster oben zeigt die Einstellmarken.',
      note: 'Im Panzer werden Motor, Getriebe und Kühler oft als ein Block herausgehoben, dem Triebwerksblock. Eine geübte Besatzung tauscht ihn in etwa einer Stunde.',
      wear: [
        ['Öl an der Unterkante', 'ein undichter hinterer Kurbelwellendichtring.'],
        ['Lose Schrauben am Flansch', 'nicht fluchtende Wellen oder starke Schwingungen.'],
      ],
    },
    pan: {
      name: 'Trockensumpf-Ölwanne',
      material: 'Geschweißtes Stahlblech, lackiert',
      what: 'Der flache untere Deckel des Kurbelgehäuses. An beiden Enden hat er eine Mulde mit Ablassschraube, und er enthält kaum Öl.',
      purpose:
        'Öl aus Lagern und von den Kolben tropft hinein und läuft zur tieferen Mulde. Pumpen fördern es sofort in einen eigenen Tank. Die Rippen versteifen das Blech gegen Schwingungen.',
      note: 'Ein Panzer erklimmt Steigungen von 60 %. In einer normalen Wanne liefe das Öl an ein Ende, und die Pumpe liefe trocken. Diese Bauart macht den Motor außerdem flacher.',
      wear: [
        ['Ölstand im Tank sinkt ständig', 'eine Saugpumpe lässt das Öl in der Wanne.'],
        ['Beulen von unten', 'prüfen, ob ein Ansaugrohr versperrt ist.'],
      ],
    },
    oilpump: {
      name: 'Ölpumpen & Ansaugrohre',
      material: 'Aluminiumgehäuse, Stahlzahnräder',
      what: 'Zwei Zahnradpaare in einem Gehäuse unter dem vorderen Ende der Kurbelwelle. Rohre reichen zu einem Sieb in der Mulde an jedem Ende der Wanne.',
      purpose:
        'Das Öl wandert außen um die Zahnräder, in den Lücken zwischen Zähnen und Gehäuse. Die Pumpen leeren beide Mulden und drücken gefiltertes Öl mit etwa 5 bar zu den Lagern.',
      note: 'Dem Pkw-Diesel genügt ein Ansaugrohr in einer tiefen Wanne. Zwei Rohre versorgen diesen Motor bergauf wie bergab, denn eines liegt immer am tiefen Ende.',
      wear: [
        ['Druck fällt am Hang', 'ein verstopftes Sieb an einem Ende.'],
        ['Druck baut sich nach dem Start langsam auf', 'verschlissene Zahnräder oder ein klemmendes Ventil.'],
      ],
    },
    filters: {
      name: 'Ölfilter',
      material: 'Stahlgehäuse, gefaltetes Papier',
      what: 'Vier Filter nebeneinander an einem Halter links am Motor. Alles Öl für die Lager läuft durch sie hindurch.',
      purpose:
        'Das Papier hält feine Teilchen zurück, die die Lager zerkratzen würden. Vier Filter teilen sich den Durchfluss und halten so länger. Sind sie verstopft, lässt ein Ventil das Öl vorbei, denn schmutziges Öl ist besser als keines.',
      note: 'Der Pkw-Diesel hat einen einzigen, viel kleineren Filter. Dieser Motor bewegt ein Vielfaches an Öl, und ein Teil davon führt auch Wärme von den Kolben ab.',
      wear: [
        ['Druckwarnung nach dem Kaltstart', 'zähes Öl oder verstopfte Filter.'],
        ['Glitzern im alten Filter', 'Lagermetall; vor der Weiterfahrt die Ursache suchen.'],
      ],
    },
    starter: {
      name: 'Anlasser',
      material: 'Stahlgehäuse, Kupferwicklungen',
      what: 'Ein 24-Volt-Elektromotor unten rechts, vor dem Schwungradgehäuse. Ein Untersetzungsgetriebe in seiner Nase dreht das kleine Ritzel.',
      purpose:
        'Drückt der Fahrer den Knopf, schiebt ein Magnet das Ritzel in den Zahnkranz, und der Anlasser dreht den Motor mit etwa 100 U/min. Einige Sekunden lang zieht er viele Hundert Ampere.',
      note: 'Zwölf große Zylinder lassen sich gegen die Verdichtung nur schwer drehen. Manche Panzer starten auch mit Druckluft, wenn die Batterien leer oder eingefroren sind.',
      wear: [
        ['Klicken ohne Drehen', 'schwache Batterien oder verbrannte Schaltkontakte.'],
        ['Heulen nach dem Start', 'das Ritzel verlässt den Zahnkranz nicht.'],
      ],
    },
    harness: {
      name: 'Motorkabelbaum',
      material: 'Kupferleitungen, Gummischläuche, verschraubte Metallstecker',
      what: 'Das Leitungsbündel, das Sensoren, Magnete und Heizungen des Motors mit einem Klemmenkasten an der Stirnseite verbindet. Je ein Arm läuft an den Seiten entlang, einer durch das V.',
      purpose:
        'Er führt die Messwerte zu den Instrumenten des Fahrers und geschalteten Strom zurück zu Anlasser, Heizungen und Stoppmagnet. Gummischläuche und Metallstecker halten Wasser, Öl und Staub fern.',
      note: 'Zwischen diesen Leitungen sitzt kein Computer. Der Pkw-Diesel läuft nicht ohne seinen Kabelbaum, dieser Motor dagegen selbst dann, wenn alle Leitungen durchtrennt sind, denn Pumpe und Regler arbeiten mechanisch.',
      wear: [
        ['Ein Instrument bleibt auf null', 'Leitung gebrochen oder Überwurfring am Stecker lose.'],
        ['Alle Instrumente zeigen zugleich falsch an', 'schlechte Masse im Klemmenkasten.'],
        ['Grüner Belag auf den Klemmen', 'Wasser ist eingedrungen, oft nach einer Wasserdurchfahrt.'],
      ],
    },
  },
  wiring,
};

export default text;
