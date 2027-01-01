import type { VTwinText } from '../catalog';
import { wiring } from './wiring/de';

const text: VTwinText = {
  name: 'Luftgekühlter V2',
  tagline: 'Ein Cruiser-Benzinmotor mit Zündfunken, Drosselklappe und Kühlrippen.',
  specs: [
    ['Hubraum', '1.274 cm³'],
    ['Bohrung × Hub', '96 × 88 mm'],
    ['Verdichtung', '9,5 : 1'],
    ['Ventile', '4, Stoßstangen'],
    ['Zündabstand', '308° / 412°'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Zündung',
    block: 'Gehäuse & Antrieb',
  },
  noteTitle: 'Typisch Benziner und Motorrad',
  cylinderNames: ['Vorn', 'Hinten'],
  primer: {
    title: 'So zündet ein V2-Benziner',
    steps: [
      ['Ansaugen.', 'Der Kolben saugt Luft an, die schon mit Kraftstoff gemischt ist.'],
      ['Verdichten.', 'Das Gemisch wird nur 9,5:1 verdichtet, damit es nicht zu früh zündet.'],
      ['Arbeiten.', 'Ein Funke zündet das Gemisch, kurz bevor der Kolben oben ankommt.'],
      ['Ausstoßen.', 'Der Kolben schiebt das verbrannte Gas in die Rohre.'],
    ],
    noteTitle: 'Warum er ungleichmäßig klingt',
    note: 'Beide Pleuel sitzen auf einem Kurbelzapfen, und die Zylinder stehen 52° auseinander. Zwischen den Arbeitstakten liegen deshalb abwechselnd 308° und 412° Kurbelwinkel. Das ergibt den stolpernden Takt.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  parts: {
    cases: {
      name: 'Kurbel- & Getriebegehäuse',
      material: 'Aluminium-Druckguss, Lagereinsätze aus Stahl',
      what: 'Zwei Aluminiumhälften, in der Mitte verschraubt. Der runde vordere Teil trägt die Kurbelwelle, der hintere das Getriebe, und auf den zwei schrägen Flächen oben sitzen die Zylinder.',
      purpose:
        'Das Gehäuse ist das Rückgrat des Motors und oft auch des Motorrads. Es leitet die Kurbelwellenkräfte von Lager zu Lager, hält die Zylinder mit langen Stehbolzen und ist direkt am Rahmen verschraubt.',
      note: 'Beim Motorrad teilen sich Motor und Getriebe ein Gehäuse, das spart Länge und Gewicht. Der Diesel hat ein separates Getriebe, und sein Eisenblock muss etwa den dreifachen Verbrennungsdruck aushalten.',
      wear: [
        ['Öl schwitzt an der Gehäusefuge', 'defekte Dichtmasse oder poröser Guss.'],
        ['Tiefes Rumpeln im Takt der Drehzahl', 'verschlissene Hauptlager im Gehäuse.'],
      ],
    },
    crank: {
      name: 'Kurbelwelle & Schwungscheiben',
      material: 'Geschmiedeter Stahl, verpresst',
      what: 'Zwei schwere Stahlscheiben, verbunden durch einen Kurbelzapfen. Wellenstümpfe auf beiden Seiten treiben Kupplung und Nockenwelle an. Die Scheiben sind Kurbelwangen und Schwungrad zugleich.',
      purpose:
        'Beide Kolben drücken auf denselben Zapfen. Die Scheiben speichern genug Energie, um die Welle über die lange Pause zwischen den Arbeitstakten zu tragen, und ihre Form gleicht einen Teil des Kolbengewichts aus.',
      note: 'Die Welle ist verpresst, daher können ungeteilte Pleuel auf Rollenlagern laufen. Ein schmaler V2 mit gemeinsamem Zapfen lässt sich nicht ganz auswuchten. Das gibt dem Motor sein kräftiges Pulsieren.',
      wear: [
        [
          'Vibrationen, die mit der Zeit zunehmen',
          'die Schwungscheiben haben sich auf dem Zapfen verdreht und laufen unrund.',
        ],
        ['Dumpfes Klopfen bei niedriger Drehzahl', 'verschlissene Rollen am Kurbelzapfen.'],
      ],
    },
    rods: {
      name: 'Gabel- & Innenpleuel',
      material: 'Geschmiedeter Stahl, Rollenlager mit Käfig',
      what: 'Zwei Pleuel auf einem gemeinsamen Kurbelzapfen. Der Fuß des einen ist wie eine Gabel geteilt, der andere sitzt zwischen den Zinken.',
      purpose:
        'Sie machen aus der geraden Kolbenbewegung eine Drehung. Weil ein Pleuel im anderen sitzt, liegen beide Zylinder genau in einer Linie, ohne seitlichen Versatz.',
      note: 'Der Spitzendruck liegt in diesem Motor bei 50–60 bar. Die Pleuel sind deshalb schlanker als beim Diesel, dessen Pleuel 160 bar oder mehr aushalten.',
      wear: [
        ['Klopfen beim Gasgeben', 'Rollen oder Laufbahnen des Pleuellagers sind verschlissen.'],
        ['Leichtes Rasseln im Leerlauf', 'verschlissene Kolbenbolzenbuchse.'],
      ],
    },
    pistons: {
      name: 'Kolben & Kolbenbolzen',
      material: 'Aluminiumguss, beschichtete Schäfte',
      what: 'Zwei breite, kurze Kolben mit fast ebenem Boden. Flache Taschen lassen Platz für die Ventile. Der dunkle Schaft ist eine reibungsarme Beschichtung.',
      purpose:
        'Sie nehmen den Druck des brennenden Gemischs auf und geben ihn über den Kolbenbolzen an das Pleuel weiter. Der Schaft führt den Kolben gerade in der Bohrung, während das Pleuel hin- und herschwenkt.',
      note: 'Der Boden ist fast eben, weil der Brennraum im Kopf liegt. Beim Diesel ist es umgekehrt: ein ebener Kopf und eine tiefe Mulde im Kolben.',
      wear: [
        [
          'Klingeln unter Last',
          'das Gemisch explodiert, statt zu brennen. Richtige Oktanzahl tanken und auf Überhitzung prüfen.',
        ],
        ['Riefen am Kolbenschaft', 'Überhitzung, oft durch langsames Fahren bei Hitze.'],
      ],
    },
    rings: {
      name: 'Kolbenringe',
      material: 'Stahl oben, Eisen in der Mitte, dreiteiliger Ölring',
      what: 'Drei geschlitzte Ringe pro Kolben: zwei für Gas und einer für Öl. Sie sind gespreizt dargestellt, damit man die Ringstöße sieht.',
      purpose:
        'Sie dichten das brennende Gas über dem Kolben ab, streifen Öl nach unten und leiten die Kolbenwärme zum gerippten Zylinder.',
      note: 'Ein luftgekühlter Zylinder dehnt sich stärker und ungleichmäßiger aus als ein wassergekühlter. Die Ringstöße sind daher größer, und etwas Ölverbrauch ist normal.',
      wear: [
        ['Blauer Rauch beim Gasgeben', 'verschlissene oder festsitzende Ringe.'],
        ['Öl im Luftfilter', 'Gas strömt an den Ringen vorbei und trägt Öl aus der Entlüftung.'],
      ],
    },
    cylinders: {
      name: 'Gerippte Zylinder',
      material: 'Aluminiumrippen, um Eisenbuchsen gegossen',
      what: 'Zwei einzelne Zylinder hintereinander, jeder um 26° aus der Senkrechten geneigt. Dünne Rippen umgeben eine Eisenlaufbuchse.',
      purpose:
        'Jeder Zylinder führt seinen Kolben und hält den Gasdruck. Die Rippen geben der Wärme etwa zehnmal mehr Fläche zur vorbeiströmenden Luft. Lange Stehbolzen klemmen Zylinder und Kopf auf das Gehäuse.',
      note: 'Es gibt weder Wassermantel noch Kühler noch Pumpe. Der hintere Zylinder steht in der warmen Luft des vorderen und läuft immer heißer. Der Diesel führt seine Wärme über Kühlmittel ab.',
      wear: [
        ['Leistungsverlust bei Hitze', 'Überhitzung. Rippen sauber halten und langen Leerlauf vermeiden.'],
        ['Öl am Zylinderfuß', 'undichte Fußdichtung.'],
      ],
    },
    heads: {
      name: 'Zylinderköpfe',
      material: 'Wärmebehandeltes Aluminium, eingepresste Ventilsitze',
      what: 'Ein geripptes Gussteil pro Zylinder. Jedes enthält einen kleinen Brennraum, zwei Kanäle, zwei Ventilsitze und ein Zündkerzenloch. Die Einlasskanäle liegen sich im V gegenüber.',
      purpose:
        'Der Kopf schließt den Zylinder und formt die Verbrennung. Ein schmaler ebener Rand um den Brennraum drückt das Gemisch nach innen, wenn der Kolben ankommt. Das verwirbelt es und beschleunigt die Flamme.',
      note: 'Der Brennraum liegt im Kopf, die Zündkerze an seinem Rand. Beim Diesel ist der Kopf eben, und der Injektor sitzt in der Mitte.',
      wear: [
        ['Ticken am Auslass bei kaltem Motor', 'undichte Auslassdichtung.'],
        ['Ausgerissenes Zündkerzengewinde', 'in weichem Aluminium zu fest angezogen. Kerze immer von Hand ansetzen.'],
      ],
    },
    valves: {
      name: 'Ventile, Federn & Kipphebel',
      material: 'Edelstahlventile, doppelte Stahlfedern, geschmiedete Hebel',
      what: 'Zwei Ventile pro Zylinder, ein großes für den Einlass und ein kleineres für den Auslass. Jedes hat zwei Federn und einen Kipphebel auf einer Stahlwelle.',
      purpose:
        'Eine Stoßstange hebt ein Ende des Kipphebels, das andere drückt das Ventil auf. Der Hebel vergrößert die Bewegung um etwa 1,4. Die Federn schließen das Ventil wieder.',
      note: 'Luft und Kraftstoff strömen gemeinsam durch das Einlassventil. Zwei große Ventile passen zu gemütlichen Drehzahlen. Der Diesel hat vier kleine pro Zylinder, betätigt von obenliegenden Nockenwellen über kurze Hebel.',
      wear: [
        ['Lautes Ticken an einem Zylinder', 'verschlissene Kipphebelbuchse oder defekter Stößel.'],
        ['Patschen zurück in den Einlass', 'verbranntes oder klemmendes Einlassventil.'],
      ],
    },
    rockercovers: {
      name: 'Kipphebeldeckel',
      material: 'Verchromtes Aluminium',
      what: 'Die polierten Kästen oben auf jedem Zylinder. Sie umschließen die Kipphebel und die oberen Enden der Stoßstangen.',
      purpose:
        'Sie halten Öl an den Kipphebeln und Geräusche im Inneren. Die untere Hälfte trägt auch die Kipphebelwellen und nimmt so die Kraft der Ventilfedern auf.',
      note: 'Beim Motorrad ist der Motor sichtbar, daher sind die Deckel gestaltet und nicht nur dicht. Der Diesel versteckt seinen schlichten Deckel unter der Haube.',
      wear: [
        ['Öl läuft über die Kühlrippen', 'defekte Deckeldichtung.'],
        ['Klopfen unter einem Deckel', 'lose Kipphebelwelle oder trockener Kipphebel.'],
      ],
    },
    cams: {
      name: 'Nockenwelle, Stößel & Stoßstangen',
      material: 'Gehärtete Stahlnocken, Rollenstößel, Leichtmetallstangen',
      what: 'Eine kurze Nockenwelle mit vier Nocken, direkt über der Kurbelwelle. Darauf laufen vier Rollenstößel, und vier lange Stoßstangen reichen hinauf zu den Kipphebeln.',
      purpose:
        'Ein Zahnrad auf der Kurbelwelle dreht die Nockenwelle mit halber Drehzahl. Jeder Nocken hebt einen Stößel, die Stoßstange trägt die Bewegung an den Rippen vorbei nach oben, und der Kipphebel öffnet das Ventil.',
      note: 'Die tief liegende Nockenwelle macht den Motor niedriger und leicht zu warten. Die Stoßstangen erhöhen die bewegte Masse und begrenzen die Drehzahl auf etwa 5.500 U/min.',
      wear: [
        ['Klappern nach dem Start, das verschwindet', 'Öl ist aus den Hydrostößeln gelaufen.'],
        ['Wenig Leistung und ständiges Ticken', 'verschlissener Nocken oder verschlissene Stößelrolle.'],
      ],
    },
    camcover: {
      name: 'Nockenwellendeckel & Stoßstangenrohre',
      material: 'Verchromtes Aluminium und Stahl',
      what: 'Der glänzende Deckel auf der rechten Motorseite mit vier schlanken Rohren hinauf zu den Köpfen.',
      purpose:
        'Der Deckel lagert das äußere Ende der Nockenwelle und dichtet den Rädertrieb ab. Die Rohre halten die Stoßstangen im Öl, und das Rücklauföl aus den Köpfen fließt in ihnen nach unten.',
      note: 'Sichtbare Stoßstangenrohre sind das Markenzeichen des klassischen V2. Der Diesel hat keine Stoßstangen, denn seine Nockenwellen sitzen direkt über den Ventilen.',
      wear: [
        ['Öl am Fuß eines Rohrs', 'platt gedrückter O-Ring.'],
        ['Singen, das mit der Drehzahl steigt', 'zu wenig Spiel im Nockenwellenantrieb.'],
      ],
    },
    oilpump: {
      name: 'Ölpumpe & Ölfilter',
      material: 'Aluminiumgehäuse, Stahlrotoren, verchromter Filter',
      what: 'Eine zweistufige Rotorpumpe am Ende der Kurbelwelle und vorn ein Schraubfilter, den die Luft kühlen kann.',
      purpose:
        'Eine Stufe versorgt Lager und Stößel mit Drucköl. Die größere zweite Stufe pumpt das benutzte Öl in einen separaten Tank zurück, damit die schweren Schwungscheiben nie darin planschen.',
      note: 'Das ist eine Trockensumpfschmierung. Sie erlaubt eine niedrige Bauweise mit viel Bodenfreiheit, und das Öl übernimmt einen großen Teil der Kühlung. Beim Diesel tropft das Öl einfach in die Wanne.',
      wear: [
        ['Öl tritt aus der Entlüftung aus', 'die Rückförderstufe ist schwach, Öl sammelt sich im Gehäuse.'],
        ['Niedriger Öldruck bei Hitze', 'verschlissene Rotoren oder durch Hitze dünnes Öl.'],
      ],
    },
    fuel: {
      name: 'Drosselklappe & Luftfilter',
      material: 'Aluminiumgehäuse, Messingklappe, Baumwollfilter',
      what: 'Der runde Luftfilter, ein Gehäuse mit einer Drosselklappe, ein Y-förmiger Krümmer zwischen den Zylindern und zwei kleine Einspritzdüsen.',
      purpose:
        'Mehr Gas lässt mehr Luft hinein. Die Düsen geben passend Kraftstoff dazu, sodass das Gemisch nahe bei 14,7 Teilen Luft zu 1 Teil Kraftstoff nach Gewicht bleibt. Es bildet sich in den Kanälen vor den Ventilen.',
      note: 'Ein Benziner regelt seine Leistung, indem er die Luft drosselt. Der Diesel atmet immer voll ein und ändert nur die Kraftstoffmenge. Diese Düsen arbeiten mit etwa 4 bar, nicht mit 2.000.',
      wear: [
        ['Schwankender Leerlauf', 'Falschluft an den Krümmerdichtungen.'],
        ['Müder, rußiger Lauf', 'verstopfter Luftfilter oder tropfende Einspritzdüse.'],
      ],
    },
    ignition: {
      name: 'Zündkerzen & Zündspule',
      material: 'Nickel- oder Iridiumelektroden, Keramikisolator',
      what: 'Eine Zündkerze pro Zylinder, über dicke Kabel von einer Spule zwischen den Zylindern versorgt.',
      purpose:
        'Die Spule wandelt die Batteriespannung in 20.000 V oder mehr um. Diese Spannung springt an der Kerzenspitze über den kleinen Spalt und zündet das Gemisch, etwa 10–35° bevor der Kolben oben ankommt.',
      note: 'Das ist der größte Unterschied zum Diesel. Benzin darf sich nicht selbst entzünden, deshalb bleibt die Verdichtung niedrig, und der Funke bestimmt den genauen Zündzeitpunkt.',
      wear: [
        ['Aussetzer bei feuchtem Wetter', 'rissiges Zündkabel oder rissiger Kerzenstecker.'],
        ['Weiße, blasige Kerzenspitze', 'zu mageres Gemisch oder zu heißer Lauf.'],
      ],
    },
    exhaust: {
      name: 'Auspuffrohre',
      material: 'Verchromter Stahl, nahe den Auslässen angelaufen',
      what: 'Zwei getrennte Rohre, die von den Köpfen nach unten schwingen und rechts nach hinten laufen. Die gold-blaue Färbung nahe den Auslässen kommt von der Hitze.',
      purpose:
        'Sie führen das verbrannte Gas ab. Jeder Stoß zieht eine Unterdruckwelle nach sich, und die Rohrlänge ist so gewählt, dass diese Welle bei normalem Fahrtempo hilft, den Zylinder zu leeren.',
      note: 'Benzinabgas ist heißer als Dieselabgas, bis etwa 900 °C. Einen Turbolader gibt es hier nicht, diese Energie geht also als Wärme und Klang verloren.',
      wear: [
        ['Knallen beim Gaswegnehmen', 'Falschluft an der Auslassdichtung.'],
        ['Tiefblaue Färbung weit hinten am Rohr', 'mageres Gemisch oder späte Zündung.'],
      ],
    },
    primary: {
      name: 'Primärkette, Kupplung & Lichtmaschine',
      material: 'Gehärtete Stahlkette, Faser-Reibscheiben, Kupferwicklungen',
      what: 'Der Antrieb auf der linken Seite. Eine Kette verbindet Kurbelwelle und Kupplung, die Lichtmaschine sitzt hinter dem Kettenrad der Kurbelwelle.',
      purpose:
        'Die Kette überträgt das Drehmoment mit etwa halber Motordrehzahl auf die Kupplung. Diese ist ein Scheibenpaket, das eine Feder zusammendrückt: Beim Ziehen des Hebels trennt es sich. Magnete, die um Spulen kreisen, laden die Batterie.',
      note: 'Eine Motorradkupplung läuft im Öl und nutzt viele kleine Scheiben, um schmal zu bleiben. Der Diesel im Auto hat eine große trockene Scheibe am Schwungrad.',
      wear: [
        ['Schlagen oder Surren bei langsamer Fahrt', 'lose Primärkette.'],
        ['Drehzahl steigt, Tempo nicht', 'verschlissene Kupplungsscheiben oder falsches Öl.'],
      ],
    },
    primarycover: {
      name: 'Primärdeckel',
      material: 'Poliertes Aluminium',
      what: 'Der lange polierte Deckel auf der linken Seite über Kette, Kupplung und Lichtmaschine. Eine kleine runde Platte gibt Zugang zur Kupplung.',
      purpose:
        'Er hält das Ölbad für Kette und Kupplung und schützt vor den bewegten Teilen. Motorkräfte trägt er nicht.',
      note: 'Der Primärantrieb hat hier eigenes Öl, getrennt von Motor- und Getriebeöl. Beim Automotor gibt es kein entsprechendes Teil.',
      wear: [
        ['Öl unter der linken Seite', 'undichte Deckeldichtung oder Ablassschraube.'],
        ['Kupplung trennt kalt schlecht', 'zu viel Öl oder falsche Sorte.'],
      ],
    },
    gearbox: {
      name: 'Fünfganggetriebe',
      material: 'Einsatzgehärtete Stahlräder, Aluminium-Schaltwalze',
      what: 'Zwei Wellen mit fünf Zahnradpaaren, die immer im Eingriff sind, eine Schaltwalze mit Nuten und Gabeln und die Riemenscheibe für den Endantrieb.',
      purpose:
        'Jeder Tritt auf den Schalthebel dreht die Walze um einen Schritt. Ihre Nuten bewegen die Gabeln, die ein Radpaar mit seiner Welle verriegeln. Ein kleiner Gang erhöht das Drehmoment, ein großer lässt den Motor langsamer drehen.',
      note: 'Man kann immer nur einen Gang hoch- oder herunterschalten. Das Getriebe sitzt im Motorgehäuse, der Diesel im Auto dagegen ist an ein separates Getriebe geschraubt.',
      wear: [
        ['Gang springt unter Last heraus', 'verschlissene Schaltklauen oder verbogene Gabel.'],
        ['Heulen in nur einem Gang', 'Grübchen an den Zähnen dieses Radpaars.'],
      ],
    },
    starter: {
      name: 'Anlasser',
      material: 'Verchromtes Stahlgehäuse, Kupferwicklungen',
      what: 'Ein kleiner Elektromotor hinter dem hinteren Zylinder, über dem Getriebe. Sein Ritzel greift in den Zahnkranz am Kupplungskorb.',
      purpose:
        'Er dreht den Kupplungskorb und über die Primärkette die Kurbelwelle. Ein Magnetschalter schiebt zuerst das Ritzel in Eingriff und zieht es zurück, sobald der Motor läuft.',
      note: 'Er braucht etwa 1,2 kW. Der Anlasser des Diesels braucht etwa 2 kW, weil er gegen 16:1 statt 9,5:1 Verdichtung arbeitet.',
      wear: [
        ['Klicken, aber kein Durchdrehen', 'schwache Batterie oder verschlissene Kontakte im Magnetschalter.'],
        ['Kratzen beim Anlassen', 'verschlissene Zähne an Ritzel oder Kranz.'],
      ],
    },
    harness: {
      name: 'Motorkabelbaum',
      material: 'Kupferleitungen, Wellrohr aus Kunststoff, abgedichtete Stecker',
      what: 'Das Leitungsbündel, das das Motorsteuergerät mit allen Sensoren und Aktoren verbindet. Ein Arm steigt zwischen den Zylindern zur Drosselklappe auf, einer läuft nach hinten zum Getriebe und einer hinab zum Kurbelgehäuse.',
      purpose:
        'Er führt Signale von wenigen Volt in die eine Richtung und Befehle in die andere. Wellrohr und Schellen halten die Leitungen von heißen Rippen, Auspuffrohren und Primärtrieb fern und verhindern, dass Vibrationen sie durchscheuern.',
      note: 'Am Motorrad lässt sich wenig verstecken, deshalb folgt der Kabelbaum dem V und den Gehäusekanten. Der Diesel braucht mehr Stromkreise, für Glühkerzen, Raildruckregelung und Abgasrückführung.',
      wear: [
        ['Ein Fehler, der mit den Vibrationen kommt und geht', 'durchgescheuerte Leitung oder loser Pin im Stecker.'],
        ['Mehrere Sensoren fallen zugleich aus', 'gemeinsame Versorgung oder Masse unterbrochen.'],
        [
          'Grüner Belag auf den Pins',
          'Wasser ist durch eine beschädigte Steckerdichtung gelangt, oft nach dem Hochdruckreiniger.',
        ],
      ],
    },
  },
  wiring,
};

export default text;
