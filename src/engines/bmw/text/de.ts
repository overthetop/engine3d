import type { BmwText } from '../catalog';
import { wiring } from './wiring/de';

const text: BmwText = {
  name: 'BMW S54 Reihensechszylinder',
  tagline: 'Der Benziner des M3 E46: sechs Drosselklappen, 8.000 U/min und kein Turbolader.',
  specs: [
    ['Hubraum', '3.246 cm³'],
    ['Bohrung × Hub', '87 × 91 mm'],
    ['Verdichtung', '11,5 : 1'],
    ['Leistung', '343 PS bei 7.900/min'],
    ['Zündfolge', '1-5-3-6-2-4'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Luft',
    block: 'Block',
  },
  noteTitle: 'Besonders am S54',
  primer: {
    title: 'So zündet ein drehfreudiger Sechszylinder',
    steps: [
      [
        'Ansaugen.',
        'Der Kolben saugt Luft durch seine eigene Drosselklappe an, ein Einspritzventil gibt Kraftstoff dazu.',
      ],
      ['Verdichten.', 'Das Gemisch wird 11,5:1 verdichtet, nahe an der Grenze für Benzin.'],
      ['Arbeiten.', 'Ein Funke zündet es. Alle 120° Kurbelwinkel ist der nächste Zylinder an der Reihe.'],
      ['Ausstoßen.', 'Das Gas geht durch ein eigenes Rohr hinaus, im Takt mit seinen Nachbarn.'],
    ],
    noteTitle: 'Warum er so ruhig läuft',
    note: 'Die Kolben 1 und 6, 2 und 5, 3 und 4 bewegen sich paarweise. Ihre Kräfte heben sich vollständig auf, darum braucht ein Reihensechser selbst bei 8.000 U/min keine Ausgleichswellen.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  parts: {
    block: {
      name: 'Motorblock aus Gusseisen',
      material: 'Grauguss, Bohrungen direkt im Eisen gehont',
      what: 'Das Rückgrat des Motors. Er enthält sechs Bohrungen in einer Reihe, nur 91 mm voneinander entfernt, das Kühlmittel darum herum und sieben Wände, die die Kurbelwelle tragen.',
      purpose:
        'Die Verbrennung drückt den Zylinderkopf nach oben und die Kurbelwelle nach unten. Der Block hält beide zusammen: Die Kraft läuft von den Kopfschrauben durch die sieben Wände in die Hauptlagerdeckel. Das Kühlmittel führt die Wärme der Bohrungen ab.',
      note: 'Die meisten sportlichen Motoren haben einen Block aus Aluminium. Dieser ist aus Eisen und wiegt etwa 48 kg, bleibt aber bei 8.000 U/min steif. Bei 87 mm Bohrung und 91 mm Abstand bleiben nur 4 mm Eisen zwischen zwei Zylindern.',
      wear: [
        [
          'Blauer Rauch nach langem Schiebebetrieb',
          'Verschlissene Bohrungen oder festsitzende Kolbenringe lassen Öl durch.',
        ],
        ['Kühlmittelverlust ohne Pfütze', 'defekte Kopfdichtung oder ein Riss zwischen zwei Bohrungen.'],
      ],
    },
    crank: {
      name: 'Kurbelwelle',
      material: 'Geschmiedeter Stahl, gehärtete Lagerzapfen',
      what: 'Eine geschmiedete Welle mit sechs Kröpfungen, paarweise um 120° versetzt, und zwölf Gegengewichten. Sieben Hauptlager mit 60 mm Durchmesser tragen sie.',
      purpose:
        'Die Pleuel drücken auf Kröpfungen, die 45,5 mm neben der Mitte liegen. Dieser Hebel macht aus ihrer Kraft Drehmoment. Die Gegengewichte entlasten die Hauptlager. Das Drehmoment geht hinten über das Schwungrad hinaus.',
      note: 'Eine lange Welle verdreht sich bei jedem Arbeitstakt ein wenig. Bei hoher Drehzahl kann daraus eine gefährliche Schwingung werden, darum sitzt vorn in der Riemenscheibe ein Dämpfer. Die kurze Kurbelwelle des V2 braucht keinen.',
      wear: [
        ['Tiefes Klopfen unter Last', 'verschlissene Pleuel- oder Hauptlager. Motor abstellen und Öldruck prüfen.'],
        ['Metallflitter im Öl', 'Eine Lagerschale löst sich auf.'],
      ],
    },
    caps: {
      name: 'Hauptlagerdeckel',
      material: 'Stahl, je zwei Schrauben',
      what: 'Sieben Deckel, die die Lager der Kurbelwelle von unten schließen. Jeder hält eine halbe Lagerschale und wird von zwei langen Schrauben gehalten.',
      purpose:
        'Sie halten die Kurbelwelle an ihrem Platz, wenn die Verbrennung sie nach unten drückt. Ein Ölfilm unter Druck trägt die Welle, sodass Metall kein Metall berührt. Die Schrauben spannen so stark, dass sich die Fuge nie öffnet.',
      note: 'Das sechste Lager von vorn hat zusätzlich Anlaufscheiben auf beiden Seiten. Sie verhindern, dass sich die Kurbelwelle in Längsrichtung verschiebt, wenn der Fahrer die Kupplung tritt.',
      wear: [
        ['Niedriger Öldruck im heißen Leerlauf', 'Das Lagerspiel ist zu groß geworden.'],
        ['Kurbelwelle lässt sich längs verschieben', 'verschlissene Anlaufscheiben am sechsten Lager.'],
      ],
    },
    pistons: {
      name: 'Kolben',
      material: 'Aluminiumguss, Schaft mit Graphit beschichtet',
      what: 'Sechs leichte Kolben von je etwa 470 g. Vier Taschen im Boden machen den Ventilen Platz, und ein hohler Stahlbolzen verbindet jeden Kolben mit seinem Pleuel.',
      purpose:
        'Der Gasdruck wirkt auf den Kolbenboden und geht durch den Bolzen ins Pleuel. Der kurze Schaft führt den Kolben in der Bohrung. Die Wärme geht über die Ringe ab und über Öl, das von unten an den Kolben gespritzt wird.',
      note: 'Bei 8.000 U/min hält jeder Kolben 267 Mal pro Sekunde an und fährt wieder los, im Schnitt mit 24 m pro Sekunde. Darum ist er so leicht. Der Diesel dreht nur etwa halb so hoch.',
      wear: [
        ['Klappern im kalten Zustand, das verschwindet', 'zu viel Spiel zwischen Schaft und Bohrung.'],
        ['Löcher oder geschmolzene Kanten am Boden', 'Klopfen oder ein zu mageres Gemisch.'],
      ],
    },
    rings: {
      name: 'Kolbenringe',
      material: 'Stahl und Gusseisen, zwei zum Dichten, einer für das Öl',
      what: 'Drei Ringe in Nuten rund um jeden Kolben. Die oberen beiden sind 1,2 und 1,5 mm hoch und dichten das Gas ab, der unterste ist 2 mm hoch und streift Öl ab.',
      purpose:
        'Der Gasdruck gelangt hinter den obersten Ring und presst ihn an die Bohrung. So dichtet er am besten, wenn die Last am höchsten ist. Die Ringe geben auch viel Wärme des Kolbens an den Block und sein Kühlmittel weiter.',
      note: 'Schmale Ringe wiegen wenig und flattern bei hoher Drehzahl nicht. Der Diesel hat höhere und stärkere, denn er muss bei viel niedrigerer Drehzahl etwa den doppelten Druck abdichten.',
      wear: [
        ['Ölverbrauch und blauer Rauch', 'Der Ölring ist verschlissen oder durch Ölkohle festgesetzt.'],
        ['Schwache Verdichtung in einem Zylinder', 'gebrochener Ring, verschlissene Bohrung oder undichtes Ventil.'],
      ],
    },
    rods: {
      name: 'Pleuel',
      material: 'Geschmiedeter Stahl, großes Auge gecrackt',
      what: 'Sechs schlanke Pleuel, 139 mm von Auge zu Auge. Das große Auge wird bei der Herstellung absichtlich gebrochen, damit Stange und Deckel wie zwei Hälften eines Steins zusammenpassen.',
      purpose:
        'Sie machen aus dem Auf und Ab der Kolben eine Drehung. Bei der Verbrennung werden sie gestaucht. Bei hoher Drehzahl ist der Zug am oberen Umkehrpunkt noch stärker, und die beiden Schrauben müssen ihn halten.',
      note: 'Die Pleuellager sind die bekannteste Schwachstelle dieses Motors. Viele Besitzer lassen sie vorsorglich erneuern, lange bevor etwas zu hören ist.',
      wear: [
        ['Leichtes Klopfen bei 2.000 bis 3.000 U/min', 'verschlissene Pleuellager. Nicht weiterfahren.'],
        ['Kupfer im Ölfilter', 'Die oberste Schicht einer Lagerschale ist abgetragen.'],
      ],
    },
    gasket: {
      name: 'Zylinderkopfdichtung',
      material: 'Mehrere Stahllagen, Brennraumringe um die Bohrungen',
      what: 'Ein dünnes Blech zwischen Block und Zylinderkopf, mit sechs großen Löchern für die Bohrungen und kleinen für Kühlmittel und Öl.',
      purpose:
        'Sie hält Verbrennungsgas, Kühlmittel und Öl voneinander getrennt. Die Schrauben des Zylinderkopfs pressen sie zusammen. Die Ringe um die Bohrungen sind etwas dicker, damit der Druck dort am höchsten ist, wo das heiße Gas drinnen bleiben muss.',
      note: 'Der Steg zwischen zwei Bohrungen ist nur 4 mm breit, die Dichtung hat dort also sehr wenig Fläche. Ein Motor, der einmal überhitzt war, wird meist zuerst an dieser Stelle undicht.',
      wear: [
        ['Weißer Rauch und sinkender Kühlmittelstand', 'Kühlmittel läuft in einen Zylinder.'],
        ['Unruhiger Lauf zweier benachbarter Zylinder', 'Die Dichtung ist zwischen ihnen durchgebrannt.'],
      ],
    },
    head: {
      name: 'Zylinderkopf',
      material: 'Aluminiumguss, einteilig',
      what: 'Das Gussteil aus Aluminium über dem Block. Auf einer Seite kommt Luft herein, auf der anderen geht das Abgas hinaus. Er trägt 24 Ventile, beide Nockenwellen und sechs Zündkerzen.',
      purpose:
        'Seine Unterseite bildet das Dach der sechs Brennräume, nach beiden Seiten geneigt wie ein Zelt. Die Zündkerze sitzt genau in der Mitte, so hat die Flamme in jede Richtung einen gleich kurzen Weg.',
      note: 'Das Kühlmittel fließt quer durch den Kopf, von der heißen Auslassseite zur Einlassseite. So bekommt jeder Zylinder gleich kühles Kühlmittel. Dann verlässt es den Kopf durch drei Öffnungen unter den Drosselklappen.',
      wear: [
        ['Kühlmittel im Öl oder Öl im Kühlmittel', 'ein Riss oder eine undichte Dichtung.'],
        ['Kopf nicht mehr plan', 'Überhitzung. BMW erlaubt kein Planfräsen.'],
      ],
    },
    valves: {
      name: 'Ventile, Federn & Schlepphebel',
      material: 'Stahl, Auslassventile mit Natrium gefüllt',
      what: 'Vier Ventile pro Zylinder, zwei mit 35 mm für den Einlass und zwei mit 30,5 mm für den Auslass. Jedes hat zwei Federn und einen kleinen Schlepphebel zwischen Ventil und Nocken.',
      purpose:
        'Der Nocken drückt auf den Hebel, und der Hebel öffnet das Ventil um 12 mm. Die Federn schließen es wieder. Das Natrium in den hohlen Auslassventilen schmilzt und schwappt auf und ab. So trägt es Wärme vom Teller zum Schaft.',
      note: 'Die Hebel wiegen viel weniger als die Tassenstößel vieler anderer Motoren, daher folgen die Ventile den Nocken auch bei 8.000 U/min. Dafür muss ihr Spiel geprüft und mit kleinen Plättchen eingestellt werden.',
      wear: [
        ['Ticken oben am Motor', 'zu viel Spiel. Die Plättchen müssen gemessen werden.'],
        ['Leistungsverlust bei Höchstdrehzahl', 'Müde Federn lassen die Ventile flattern.'],
      ],
    },
    cams: {
      name: 'Nockenwellen',
      material: 'Hohles Gusseisen, gehärtete Nocken',
      what: 'Zwei hohle Wellen mit je zwölf Nocken, gehalten von sieben Lagern. Die eine öffnet die Einlassventile, die andere die Auslassventile.',
      purpose:
        'Die Kette dreht sie genau mit der halben Drehzahl der Kurbelwelle. Die Form der Nocken bestimmt, wie weit und wie lange jedes Ventil öffnet. Feine Rillen in den Nocken bringen Öl zu den Schlepphebeln.',
      note: 'Beide Nockenwellen lassen sich bei laufendem Motor verdrehen: die für den Einlass um 60° Kurbelwinkel, die für den Auslass um 45°. Ein Rad am hinteren Ende jeder Welle zeigt einem Sensor ihre Stellung.',
      wear: [
        ['Unruhiger Leerlauf und Ticken', 'verschlissene Nocken oder Hebel, oft durch altes Öl.'],
        ['Fehlercode für einen Nockenwellensensor', 'Schmutz am Sensor oder ein beschädigtes Rad.'],
      ],
    },
    cover: {
      name: 'Ventildeckel',
      material: 'Metallguss, schwarzer Schrumpflack',
      what: 'Der Deckel über den Nockenwellen. Zwischen seinen beiden Wölbungen verläuft eine Rinne, in der die sechs Zündspulen sitzen. Vorn wird das Öl eingefüllt.',
      purpose:
        'Er hält das Öl drinnen und Schmutz und Wasser draußen. Gas, das an den Kolbenringen vorbeikommt, sammelt sich darunter, durchläuft einen Ölabscheider und wird im Motor noch einmal verbrannt.',
      note: 'Im Auto verdeckt eine Kunststoffblende die Spulen. Hier ist sie weggelassen, damit du die Spulen und ihre Leitungen sehen kannst.',
      wear: [
        ['Geruch nach verbranntem Öl', 'Die Deckeldichtung leckt auf den heißen Auspuff.'],
        ['Öl in den Zündkerzenschächten', 'Ein Dichtring um ein Kerzenrohr ist hart geworden.'],
      ],
    },
    ignition: {
      name: 'Zündspulen & Zündkerzen',
      material: 'Stabzündspulen, Kerzen mit zwei Masseelektroden',
      what: 'Sechs schlanke Zündspulen, jede direkt auf ihre Zündkerze gesteckt. Die Kerzen sitzen in Rohren in der Mitte des Zylinderkopfs.',
      purpose:
        'Jede Spule macht aus den 12 V des Autos etwa 30.000 V. Der Funke springt kurz bevor der Kolben oben ankommt, damit der Druck am höchsten ist, wenn der Kolben schon wieder abwärts geht.',
      note: 'Jeder Zylinder hat seine eigene Spule, daher kann das Steuergerät die Zündung für jeden einzeln ändern. Auch der V2 hat Zündkerzen, der Diesel aber nicht: Dort entzündet die heiße Luft den Kraftstoff.',
      wear: [
        ['Schütteln unter Last', 'eine Spule mit Riss oder eine verschlissene Zündkerze.'],
        ['Fehler kommt nach neuer Kerze wieder', 'Öl im Kerzenschacht greift den Gummi der Spule an.'],
      ],
    },
    fuel: {
      name: 'Kraftstoffleiste & Einspritzventile',
      material: 'Stahlleiste, sechs Ventile mit je vier Löchern',
      what: 'Eine eckige Leiste, die am Motor entlangläuft und sechs Einspritzventile versorgt. Jedes spritzt in den Einlass seines Zylinders, kurz hinter der Drosselklappe.',
      purpose:
        'Die Pumpe im Tank hält den Kraftstoff auf 5 bar. Die Ventile öffnen einmal pro Arbeitsspiel und spritzen vier feine Strahlen auf die heißen Einlassventile. Dort verdampft der Kraftstoff, bevor er in den Zylinder gelangt.',
      note: 'Der Diesel braucht bis zu 2.000 bar, weil er direkt in heiße, verdichtete Luft spritzt. Hier reichen 5 bar, denn der Kraftstoff hat auf dem Weg hinein Zeit, sich mit der Luft zu mischen.',
      wear: [
        ['Langes Anlassen nach einer Pause', 'Der Druck fällt, weil ein Einspritzventil tropft.'],
        ['Ein Zylinder läuft zu mager', 'ein verstopftes Einspritzventil.'],
      ],
    },
    throttles: {
      name: 'Sechs Einzeldrosselklappen',
      material: 'Aluminiumdruckguss, Klappen aus Messing',
      what: 'Sechs kurze Rohre mit je einer runden Klappe, eines pro Zylinder. Alle sechs drehen sich gemeinsam an einer Welle, die ein Elektromotor bewegt. Im Leerlauf liefert ein eigenes Ventil die Luft.',
      purpose:
        'Die Klappen bestimmen, wie viel Luft der Motor bekommt, und damit seine Leistung. Sie sitzen direkt vor den Einlassventilen. Dazwischen bleibt kaum Luft, die die Antwort verzögern könnte.',
      note: 'Die meisten Motoren haben eine Drosselklappe für alle Zylinder, weit weg von den Ventilen. Mit sechs Klappen antwortet der Motor sofort auf das Pedal. Der Elektromotor öffnet alle in etwa 0,11 s vollständig.',
      wear: [
        ['Unruhiger Leerlauf', 'Die Klappen laufen nicht mehr gleich und müssen synchronisiert werden.'],
        ['Weniger Leistung und eine Warnleuchte', 'verschlissene Zahnräder im Drosselklappenmotor.'],
      ],
    },
    funnels: {
      name: 'Ansaugtrichter',
      material: 'Kunststoff, hier als poliertes Metall gezeigt',
      what: 'Sechs Trichter, die Luft aus dem Luftsammler ziehen. Im echten Motor sind sie in ihn eingeformt. Hier sind sie einzeln gezeigt, damit du sie sehen kannst.',
      purpose:
        'Die weite, runde Öffnung lässt die Luft ohne Wirbel einströmen. Öffnet ein Ventil, läuft eine Welle mit Unterdruck das Rohr hinauf und kommt als Überdruck zurück. Der schiebt zusätzliche Luft in den Zylinder.',
      note: 'Die Länge des Rohrs bestimmt, bei welcher Drehzahl diese Welle am meisten hilft. Hier ist es kurz, das passt zu hohen Drehzahlen. Gummimanschetten verbinden Trichter und Drosselklappen und halten Vibrationen fern.',
      wear: [
        ['Zischen und hoher Leerlauf', 'Eine gerissene Manschette zieht Falschluft.'],
        ['Schwacher Durchzug trotz gesundem Motor', 'Eine Manschette ist von ihrer Drosselklappe gerutscht.'],
      ],
    },
    plenum: {
      name: 'Luftsammler',
      material: 'Gespritzter Kunststoff, einteilig',
      what: 'Der große schwarze Kasten neben dem Zylinderkopf. Die Luft vom Filter kommt vorn herein, vorbei am Luftmassenmesser, und verteilt sich auf sechs Zylinder.',
      purpose:
        'Er ist ein Vorrat an ruhiger Luft. Während ein Zylinder ansaugt, gleicht der Kasten den Sog aus, und der nächste findet denselben Druck vor. So bekommen alle sechs Zylinder gleich viel Luft.',
      note: 'Ein Turbomotor wie der Diesel presst seine Luft hinein und braucht ein stabiles Saugrohr aus Metall. Dieser Motor saugt frei an, darum genügt leichter Kunststoff, und der bleibt auch kühler.',
      wear: [
        ['Pfeifen im Leerlauf', 'eine undichte Stelle am Kasten oder an seinen Schläuchen.'],
        ['Öl im Kasten', 'Der Abscheider für das Kurbelgehäusegas ist verschlissen.'],
      ],
    },
    exhaust: {
      name: 'Abgaskrümmer & Katalysatoren',
      material: 'Rohre aus Edelstahl, Katalysatoren aus Keramik',
      what: 'Zwei Krümmer, die je drei fast gleich lange Rohre zusammenführen. Direkt darunter sitzen zwei Katalysatoren, und von dort führen zwei Rohre nach hinten.',
      purpose:
        'Die Rohre halten die Stöße benachbarter Zylinder getrennt. In der Röntgenansicht kannst du sie sehen: Jede Dreiergruppe zündet alle 240°, so hilft jeder Stoß, den nächsten herauszuziehen. Dann reinigen die Katalysatoren das Gas.',
      note: 'Weil die Katalysatoren so nah am Motor sitzen, sind sie in Sekunden heiß und arbeiten früh. Der Diesel treibt mit demselben Gas stattdessen einen Turbolader an.',
      wear: [
        ['Klappern bei bestimmten Drehzahlen', 'ein loses Hitzeschutzblech oder ein gebrochener Katalysatorkern.'],
        ['Ticken im kalten Zustand, das verschwindet', 'ein Riss oder eine undichte Dichtung am Flansch.'],
      ],
    },
    chain: {
      name: 'Steuerkette',
      material: 'Zweireihige Rollenkette, Stahlräder, Nylonschienen',
      what: 'Eine Kette mit zwei Reihen Rollen vorn am Motor. Sie läuft von der Kurbelwelle hinauf zu beiden Nockenwellen, geführt von Schienen und gestrafft von einem Kettenspanner.',
      purpose:
        'Sie dreht die Nockenwellen mit halber Drehzahl der Kurbelwelle und hält Ventile und Kolben im Takt. Öldruck und eine Feder drücken den Spanner gegen die lose Seite, damit die Kette nicht überspringt.',
      note: 'Ein Zahnriemen wäre leiser, müsste aber regelmäßig ersetzt werden. Diese Kette hält normalerweise so lange wie der Motor. Ihre Räder sind über die Zahnräder der VANOS mit den Nockenwellen verbunden.',
      wear: [
        ['Kurzes Rasseln nach dem Start', 'Der Kettenspanner verliert sein Öl.'],
        [
          'Steuerzeiten stimmen nicht',
          'verschlissene Schienen oder gelängte Kette. Ventile und Kolben können sich treffen.',
        ],
      ],
    },
    timingcase: {
      name: 'Steuergehäuse',
      material: 'Aluminiumdruckguss',
      what: 'Der hohe Deckel vorn am Motor. Er schließt den Raum der Steuerkette und trägt die Kühlmittelpumpe und den Thermostat.',
      purpose:
        'Er hält das Öl der Kette drinnen. Unten tritt das vordere Ende der Kurbelwelle durch einen Dichtring aus Gummi. Rippen verhindern, dass die große flache Wand brummt.',
      note: 'Die Nebenaggregate sind direkt vorn am Motor verschraubt, darum muss das Gehäuse steif sein. Oben endet es hinter der VANOS-Einheit, die ein eigenes Gehäuse hat.',
      wear: [
        ['Öl auf den Riemen', 'Der Dichtring der Kurbelwelle leckt.'],
        ['Öl am Rand des Gehäuses', 'eine verhärtete Dichtung.'],
      ],
    },
    vanos: {
      name: 'Doppel-VANOS-Einheit',
      material: 'Aluminiumgehäuse, Öl mit 100 bar',
      what: 'Die Einheit vorn am Zylinderkopf, die beide Nockenwellen bei laufendem Motor verdreht. Oben sitzen vier Magnetventile, und auf der Auslassseite hängt ein Druckspeicher.',
      purpose:
        'Öl schiebt einen Kolben, und der Kolben verschiebt ein schräg verzahntes Zahnrad. Das verdreht die Nockenwelle gegen ihr Kettenrad. Die Ventile öffnen früher oder später, für Drehmoment unten und Leistung oben.',
      note: 'Andere Systeme arbeiten mit normalem Öldruck. Dieses hat eine eigene Pumpe, angetrieben von der Auslassnockenwelle, die 100 bar erzeugt. So verstellt es die Nockenwellen in Bruchteilen einer Sekunde.',
      wear: [
        ['Rasseln im Leerlauf', 'verschlissene Zähne oder Spiel in den Zahnrädern.'],
        ['Schwacher Durchzug unter 4.000 U/min', 'Verhärtete Dichtungen lassen den Druck entweichen.'],
      ],
    },
    cooling: {
      name: 'Kühlmittelpumpe & Thermostat',
      material: 'Aluminiumdruckguss, Stahlrohr',
      what: 'Die Pumpe vorn, daneben das Gehäuse des Thermostats und ein langes Rohr, das das heiße Kühlmittel aus dem Zylinderkopf sammelt.',
      purpose:
        'Die Pumpe drückt Kühlmittel in den Block. Von dort steigt es zur Auslassseite des Kopfs und fließt quer zur Einlassseite. Der Thermostat öffnet bei 80 °C und schickt es dann zum Kühler.',
      note: 'Ein Motor für hohe Drehzahlen erzeugt viel Wärme, darum öffnet sein Thermostat früh. Der V2 hat gar kein Kühlmittel: Er gibt seine Wärme direkt an den Fahrtwind ab.',
      wear: [
        ['Temperatur steigt im Stau', 'eine verschlissene Pumpe oder ein Thermostat, der geschlossen bleibt.'],
        ['Kühlmittel tropft vorn', 'Die Dichtung an der Pumpenwelle ist verschlissen.'],
      ],
    },
    accessory: {
      name: 'Riementrieb',
      material: 'Keilrippenriemen, Stahlscheiben, Gummidämpfer',
      what: 'Zwei Keilrippenriemen vorn. Der lange treibt Kühlmittelpumpe, Generator und Servopumpe an, der kurze den Kompressor der Klimaanlage.',
      purpose:
        'Eine Scheibe auf der Kurbelwelle bewegt sie alle. In ihr sitzt ein Gummiring, der auch die Drehschwingungen der Kurbelwelle beruhigt. Eine Rolle an einem gefederten Arm hält den langen Riemen straff.',
      note: 'Bei diesem Motor liefert der Generator nur Strom für Anlasser und Licht. In den Elektroantrieben auf dieser Seite übernimmt das eine große Batterie, und einen Riemen gibt es dort nicht.',
      wear: [
        ['Quietschen bei Nässe', 'ein verschlissener Riemen oder ein schwacher Spanner.'],
        ['Gummikrümel hinter der Scheibe', 'Der Dämpfer löst sich auf. Sofort ersetzen.'],
      ],
    },
    oilpump: {
      name: 'Zweistufige Ölpumpe',
      material: 'Aluminiumdruckguss, eigener Kettentrieb',
      what: 'Eine doppelte Pumpe in der Ölwanne, angetrieben über eine kleine Kette von der Kurbelwelle. Eine Stufe versorgt den Motor. Die andere saugt den vorderen Teil der Wanne leer.',
      purpose:
        'Die große Stufe saugt Öl aus dem tiefen Ende der Wanne und drückt es durch den Filter zu allen Lagern. Die kleine saugt vorn Öl ab und schickt es zurück ins tiefe Ende.',
      note: 'In schnellen Kurven oder beim harten Bremsen schwappt das Öl nach vorn, und eine normale Pumpe würde Luft saugen. Die zweite Stufe verhindert das. So laufen die Lager auch auf der Rennstrecke nie trocken.',
      wear: [
        ['Öllampe flackert in Kurven', 'zu wenig Öl oder ein loses Saugrohr.'],
        ['Bei jeder Drehzahl zu wenig Druck', 'verschlissene Pumpe oder verschlissene Lager.'],
      ],
    },
    oilfilter: {
      name: 'Ölfilter & Thermostat',
      material: 'Aluminiumdruckguss, Papierfilter',
      what: 'Ein stehendes Gehäuse auf der Einlassseite mit einem Papierfilter darin. Ein Thermostat am Fuß entscheidet, ob das Öl durch den Kühler geht.',
      purpose:
        'Alles Öl von der Pumpe geht durch den Filter, bevor es ein Lager erreicht. Ist das Öl heißer als 95 °C, öffnet der Thermostat den Weg zu einem eigenen Kühler hinter der vorderen Stoßstange.',
      note: 'Der S54 braucht ungewöhnlich dickes Öl, 10W-60, dessen Film auch bei großer Hitze hält. Solange das Öl kalt ist, bitten orange Leuchten am Drehzahlmesser den Fahrer, die Drehzahl niedrig zu halten.',
      wear: [
        ['Öl am Fuß des Gehäuses', 'eine verhärtete Dichtung zum Block.'],
        ['Metallteilchen im Papier', 'verschlissene Lager. Motor prüfen lassen.'],
      ],
    },
    pan: {
      name: 'Ölwanne',
      material: 'Aluminiumguss mit Kühlrippen',
      what: 'Die Wanne unter dem Motor, in der das Öl liegt. Vorn, wo die Vorderachse verläuft, ist sie flach, hinten ist sie tief.',
      purpose:
        'Aus allen Lagern tropft Öl zurück in sie, beruhigt sich und gibt seine Luftblasen ab. Die Rippen außen geben Wärme ab und versteifen die Wanne. Die Ablassschraube sitzt an der tiefsten Stelle.',
      note: 'Der V2 hat sein Öl in einem Gehäuse zusammen mit dem Getriebe. Hier ist das Getriebe getrennt und hat eigenes Öl, die beiden vermischen sich also nie.',
      wear: [
        ['Tropfen unter dem Auto', 'eine lose Ablassschraube oder eine beschädigte Dichtung.'],
        ['Ölstand fällt schnell', 'nach einem Aufsetzer auf der Straße nach einem Riss suchen.'],
      ],
    },
    flywheel: {
      name: 'Zweimassenschwungrad & Kupplung',
      material: 'Stahl, lange Federn in Fett',
      what: 'Zwei schwere Scheiben hintereinander, verbunden durch lange Federn. An der hinteren ist die Kupplung verschraubt, um die vordere liegt ein Zahnkranz für den Anlasser.',
      purpose:
        'Es trägt die Kurbelwelle von einem Arbeitstakt zum nächsten. Die Federn schlucken die kleinen Stöße der Verbrennung, bevor sie das Getriebe erreichen. Die Kupplung verbindet Motor und Getriebe oder trennt sie.',
      note: 'Ein Sechszylinder zündet dreimal pro Umdrehung und braucht weniger Schwungmasse als der V2 mit seinen zwei ungleichen Takten. So dreht er leichter hoch. Ein Zahnrad davor meldet dem Steuergerät den Kurbelwinkel.',
      wear: [
        ['Klopfen beim Abstellen', 'verschlissene Federn im Schwungrad.'],
        ['Drehzahl steigt, aber das Auto wird nicht schneller', 'Die Kupplung rutscht.'],
      ],
    },
    starter: {
      name: 'Anlasser',
      material: 'Elektromotor mit Planetengetriebe, 1,4 kW',
      what: 'Ein kleiner Elektromotor unter den Drosselklappen. Sein kleines Zahnrad greift nur dann in den Zahnkranz des Schwungrads, wenn der Motor gestartet wird.',
      purpose:
        'Ein Magnetschalter schiebt zuerst das Zahnrad vor und schaltet dann den Strom ein. Der Anlasser dreht den Motor mit etwa 200 U/min, schnell genug für die ersten Zündungen. Danach federt das Zahnrad zurück.',
      note: 'Mit 11,5:1 lässt sich dieser Motor leichter durchdrehen als der Diesel mit seinen 16:1. Die Elektroantriebe auf dieser Seite brauchen keinen Anlasser, denn sie ziehen aus dem Stand.',
      wear: [
        ['Ein Klick und sonst nichts', 'schwache Batterie oder verschlissene Kontakte im Magnetschalter.'],
        ['Surren, ohne dass der Motor dreht', 'Das Zahnrad erreicht das Schwungrad nicht.'],
      ],
    },
    harness: {
      name: 'Kabelbaum',
      material: 'Kupferleitungen, Kunststoffhülle, abgedichtete Stecker',
      what: 'Gebündelte Leitungen, die 34 Sensoren, Ventile, Spulen und Motoren mit dem Steuergerät verbinden. Ein Zweig läuft über die Spulen, einer an den Einspritzventilen entlang und je einer an beiden Seiten hinunter.',
      purpose:
        'Er bringt die Signale zum Steuergerät und trägt dessen Befehle in Tausendstelsekunden zurück. Die Batteriekabel von Anlasser und Generator sind viel dicker, denn dort können Hunderte Ampere fließen.',
      note: 'Sechs Drosselklappen, vier VANOS-Ventile und vier Lambdasonden brauchen viel mehr Leitungen als der V2. Im Auto sitzt das Steuergerät in einem Kasten neben dem Motor. Hier ist es am Zylinderkopf gezeigt.',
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
