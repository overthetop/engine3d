import type { SubmarineText } from '../catalog';
import { wiring } from './wiring/de';

const text: SubmarineText = {
  name: 'U-Boot-Diesel mit Gegenkolben',
  tagline: 'Ein Zweitakter mit zwei Kolben in jedem Zylinder, zwei Kurbelwellen und ohne Zylinderköpfe.',
  specs: [
    ['Hubraum', '157 l'],
    ['Bohrung × Hub', '200 × 2 × 250 mm'],
    ['Zylinder / Kolben', '10 / 20'],
    ['Leistung', '1.600 PS bei 720 U/min'],
    ['Zündfolge', '1-8-7-3-5-9-4-2-10-6'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinder',
    fuel: 'Luft & Kraftstoff',
    block: 'Gestell & Systeme',
  },
  noteTitle: 'Im U-Boot',
  primer: {
    title: 'So teilen sich zwei Kolben einen Zylinder',
    steps: [
      ['Verdichten.', 'Beide Kolben laufen aufeinander zu und pressen die Luft zwischen ihren Böden zusammen.'],
      ['Arbeiten.', 'Kraftstoff spritzt von beiden Seiten ein, verbrennt und treibt die Kolben auseinander.'],
      ['Ausstoßen.', 'Der untere Kolben gibt seine Schlitze zuerst frei, und das verbrannte Gas strömt hinaus.'],
      [
        'Spülen.',
        'Der obere Kolben gibt die Luftschlitze frei, und das Gebläse spült den Zylinder von oben nach unten durch.',
      ],
    ],
    noteTitle: 'Warum eine Kurbelwelle vorauseilt',
    note: 'Die untere Kurbelwelle läuft der oberen um 12° voraus. Die Auslassschlitze öffnen deshalb zuerst und schließen auch zuerst, sodass der Rest der Frischluft im Zylinder eingeschlossen wird.',
    hint: 'Schalte „Röntgen“ und „Starten“ ein, um zu sehen, wie sich die Kolben treffen. Wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  parts: {
    block: {
      name: 'Motorgestell',
      material: 'Geschweißte Stahlbleche',
      what: 'Ein hoher Kasten aus geschweißten Stahlblechen, der den ganzen Motor trägt. Unten und oben sitzt je ein Kurbelgehäuse, dazwischen eine schmale Taille für die Zylinder.',
      purpose:
        'Der Gasdruck drückt die beiden Kurbelwellen auseinander. Das Gestell hält sie zusammen, seine Bleche werden also bei jedem Arbeitstakt auf Zug belastet. Querwände tragen elf Hauptlager je Welle.',
      note: 'Eine Schweißkonstruktion ist leichter als ein Gussblock und verträgt Stöße besser. Die schmale Taille lässt Platz für Luft- und Abgaskanäle, denn der Motor muss zwischen die gewölbten Wände des Rumpfs passen.',
      wear: [
        [
          'Feiner Ölaustritt entlang einer Schweißnaht',
          'Riss in der Naht. Sie muss ausgeschliffen und neu geschweißt werden.',
        ],
        [
          'Lager verschleißen entlang der Welle ungleich',
          'das Gestell ist verzogen, oder die Fußschrauben sind locker.',
        ],
      ],
    },
    crank: {
      name: 'Untere Kurbelwelle',
      material: 'Geschmiedeter Stahl, gehärtete Zapfen',
      what: 'Die untere der beiden Kurbelwellen, mehr als 3 m lang. Zehn Kröpfungen im Abstand von 36° tragen die unteren Pleuel. Ihr hinteres Ende treibt den Generator an.',
      purpose:
        'Sie macht aus dem Druck der zehn unteren Kolben eine Drehbewegung, übernimmt über den Vertikaltrieb die Leistung der oberen Kurbelwelle und gibt alles an den Generator weiter.',
      note: 'Weil diese Welle 12° vorauseilt, laufen ihre Kolben schon auseinander, wenn der Druck am höchsten ist. Sie liefert daher deutlich mehr als die Hälfte der Leistung.',
      wear: [
        ['Metallspäne im Ölfilter', 'ein Haupt- oder Pleuellager löst sich auf. Motor abstellen.'],
        ['Klopfen bei jeder Umdrehung', 'zu viel Spiel an einem Hubzapfen.'],
      ],
    },
    uppercrank: {
      name: 'Obere Kurbelwelle & Steuerkette',
      material: 'Geschmiedeter Stahl, Rollenkette',
      what: 'Die zweite Kurbelwelle, kopfüber ganz oben im Motor. Die Kette und das große Zahnrad an ihrem vorderen Ende treiben die Nockenwellen und das Gebläse an.',
      purpose:
        'Sie nimmt den Druck der zehn oberen Kolben auf. Ein Teil dieser Leistung treibt Gebläse und Einspritzpumpen. Der Rest geht über den Vertikaltrieb nach unten zur unteren Welle.',
      note: 'Sie dreht entgegengesetzt zur unteren Welle und läuft ihr 12° hinterher. Bei einem gewöhnlichen Motor säße hier ein Zylinderkopf, der nichts weiter täte, als den Druck zu halten.',
      wear: [
        ['Rasseln vorn am Motor', 'die Steuerkette hat sich gelängt.'],
        ['Niedriger Öldruck nur an den oberen Lagern', 'verstopfter Ölkanal oder verschlissene obere Lager.'],
      ],
    },
    rods: {
      name: 'Untere Pleuel',
      material: 'Geschmiedeter Stahl, Bronzebuchsen, Lagerschalen im großen Auge',
      what: 'Zehn Pleuel mit I-Querschnitt zwischen den unteren Kolben und der unteren Kurbelwelle. Das große Auge ist geteilt und wird von vier Schrauben zusammengehalten.',
      purpose:
        'Sie leiten den Druck der Kolben nach unten auf die Hubzapfen. Ein Kanal in jedem Pleuel bringt Öl zum Kolbenbolzen und weiter zum heißen Kolbenboden.',
      note: 'Beim Zweitakter belastet der Gasdruck das Pleuel bei jeder Umdrehung, es steht also fast immer unter Druck. Die Schrauben am großen Auge haben es leichter als im Viertakter.',
      wear: [
        ['Klopfen, das beim Abschalten eines Zylinders nachlässt', 'verschlissenes Pleuellager dieses Zylinders.'],
        ['Blaue Verfärbung am kleinen Auge', 'Ölmangel am Kolbenbolzen.'],
      ],
    },
    upperrods: {
      name: 'Obere Pleuel',
      material: 'Geschmiedeter Stahl, Bronzebuchsen, Lagerschalen im großen Auge',
      what: 'Zehn Pleuel, die an der oberen Kurbelwelle hängen. Sie haben dieselbe Form wie die unteren, arbeiten aber kopfüber.',
      purpose:
        'Sie leiten den Druck der oberen Kolben an die obere Kurbelwelle. Zugleich steuern sie die Luftschlitze, denn die Kolben, die sie führen, öffnen und schließen sie.',
      note: 'Um im engen Maschinenraum einen Kolben zu ziehen, baut die Mannschaft die obere Kurbelwelle aus und hebt ihn nach oben heraus. Beim V2 müssen nur Kopf und Zylinder herunter.',
      wear: [
        ['Leichtes Klopfen weit oben im Motor', 'verschlissenes oberes Pleuellager.'],
        ['Öl auf dem unteren Kolben', 'ein verschlissenes oberes Lager schleudert zu viel Öl ab.'],
      ],
    },
    pistons: {
      name: 'Untere Kolben',
      material: 'Gusseisen, verzinnt, ölgekühlt',
      what: 'Zehn lange Kolben, jeder mit vier Verdichtungsringen nahe dem Boden und zwei Ölringen am Schaft. Der Kolbenboden hat eine flache Mulde.',
      purpose:
        'Sie nehmen den Gasdruck auf und öffnen am Ende des Hubs die Auslassschlitze. Der lange Schaft hält diese Schlitze verdeckt, solange der Kolben oben steht.',
      note: 'Diese Kolben werden heißer als die oberen, weil das gesamte verbrannte Gas an ihrer Kante vorbeiströmt. Öl, das innen an den Boden gespritzt wird, führt die Wärme ab.',
      wear: [
        [
          'Dunkler Abgasrauch bei normaler Last',
          'verschlissene oder festsitzende Ringe oder durch Ölkohle verengte Schlitze.',
        ],
        ['Blanke Fressspuren am Schaft', 'Überhitzung oder zu wenig Öl.'],
      ],
    },
    upperpistons: {
      name: 'Obere Kolben',
      material: 'Gusseisen, verzinnt, ölgekühlt',
      what: 'Zehn weitere Kolben, die kopfüber in denselben Zylindern hängen. Ihre Böden treffen die unteren fast in der Mitte der Laufbuchse.',
      purpose:
        'Sie bilden die andere Wand des Brennraums und arbeiten als Ventile für die Frischluft. Zwei Hübe von 250 mm wirken zusammen wie ein einziger von 500 mm.',
      note: 'Mit einem zweiten Kolben statt eines Kopfes geht keine Wärme in einen gekühlten Deckel verloren, und kein Ventil kann verbrennen oder muss eingestellt werden. Das spart Wartung fern vom Hafen.',
      wear: [
        ['Ölnebel im Luftkasten', 'verschlissene Ölringe an den oberen Kolben.'],
        ['Ein Zylinder zündet spät oder schwach', 'gebrochene Verdichtungsringe und geringe Verdichtung.'],
      ],
    },
    liners: {
      name: 'Zylinderlaufbuchsen',
      material: 'Legiertes Gusseisen, aufgepresster Kühlmantel aus Stahl',
      what: 'Zehn offene Rohre mit je einer Reihe Schlitze nahe den Enden: oben Luftschlitze, unten größere Auslassschlitze. Um die Mitte liegt ein gerippter Kühlmantel.',
      purpose:
        'Sie führen beide Kolben und halten den Druck dazwischen. Die Öffnungen an den Seiten sind für die zwei Einspritzdüsen und das Anlassluftventil. Kühlwasser umströmt die heißeste Zone.',
      note: 'Die Luftschlitze sind schräg geschnitten, deshalb dreht sich die Luft auf dem Weg nach unten und schiebt das verbrannte Gas vor sich her. Der Diesel und der V2 brauchen dafür Ventile.',
      wear: [
        ['Kühlwasser im Öl', 'gerissene Laufbuchse oder undichte Manteldichtung.'],
        ['Langsam steigende Abgastemperatur', 'Ölkohle setzt die Auslassschlitze zu. Sie müssen ausgekratzt werden.'],
      ],
    },
    verticaldrive: {
      name: 'Vertikaltrieb',
      material: 'Stahlwelle, gehärtete Kegelräder, Federkupplung',
      what: 'Eine senkrechte Welle hinter dem letzten Zylinder mit je einem Kegelrad an den Enden. In der Mitte verbindet eine Kupplung mit Schraubenfedern ihre zwei Hälften.',
      purpose:
        'Er koppelt beide Kurbelwellen bei gleicher Drehzahl mit 12° Versatz und bringt die Leistung der oberen nach unten zum Generator. Die Federn schlucken Drehschwingungen.',
      note: 'Diese Welle ersetzt den Steuertrieb zwischen Kurbelwelle und Nockenwellen eines gewöhnlichen Motors, überträgt aber Hunderte PS statt nur einiger weniger.',
      wear: [
        ['Brummen hinten am Motor', 'ausgebrochene Zähne an einem Kegelrad.'],
        ['Rasseln nur bei niedriger Drehzahl', 'gebrochene Federn in der Kupplung.'],
      ],
    },
    coupling: {
      name: 'Elastische Kupplung & Törnrad',
      material: 'Naben aus geschmiedetem Stahl, Lamellen aus Federstahl',
      what: 'Zwei Flansche mit einem Paket dünner Stahllamellen dazwischen, am hinteren Ende der unteren Kurbelwelle verschraubt. Der Zahnkranz trägt auf der Stirnseite eine Gradteilung.',
      purpose:
        'Sie überträgt das volle Drehmoment auf den Generator, während sich die Lamellen leicht biegen und kleine Fluchtungsfehler ausgleichen. An den Zähnen dreht die Mannschaft den Motor zur Wartung.',
      note: 'Vom Motor führt keine Welle zum Propeller. Der Motor kann mit seiner besten Drehzahl laufen, egal was das Boot gerade macht, und dort stehen, wo Platz ist.',
      wear: [
        ['Feiner roter Staub um die Schrauben', 'die Flansche arbeiten gegeneinander. Schrauben prüfen.'],
        ['Schwingungen, die mit der Drehzahl zunehmen', 'gerissene Lamellen oder schlechte Ausrichtung.'],
      ],
    },
    armature: {
      name: 'Generatoranker',
      material: 'Elektroblech, Kupferstäbe, Kupferkommutator',
      what: 'Der drehende Teil des Generators: ein genuteter Stahlkern voller Kupferstäbe, ein Lüfter und ein Kommutator aus vielen einzelnen Kupferlamellen.',
      purpose:
        'Seine Stäbe schneiden durch das Feld der Pole und erzeugen Strom. Der Kommutator macht daraus Gleichstrom, mit dem sich die Batterien laden lassen.',
      note: 'Batterien brauchen Gleichstrom, und unter Wasser sind sie die einzige Energiequelle. Darum nutzt das Boot keinen einfacheren Wechselstromgenerator.',
      wear: [
        ['Schwarze Streifen auf dem Kupfer', 'verschlissene Bürsten oder ein unrunder Kommutator.'],
        ['Brandgeruch', 'die Isolierung überhitzt durch Überlast oder blockierte Kühlluft.'],
      ],
    },
    generator: {
      name: 'Generatorgehäuse & Feld',
      material: 'Stahljoch, Feldspulen aus Kupfer, Kohlebürsten',
      what: 'Ein schwerer Stahlring mit acht Magnetpolen im Inneren. Hinten stehen Bürsten rund um den Kommutator, oben sitzt ein Luftkühler.',
      purpose:
        'Die Spulen auf den Polen erzeugen das Magnetfeld. Die Kohlebürsten nehmen etwa 1.100 kW vom Kommutator ab und speisen damit die Elektromotoren oder die Batterien.',
      note: 'Der Generator ist geschlossen, seine Luft läuft im Kreis durch einen wassergekühlten Kühler. Salzige, feuchte Luft aus dem Maschinenraum würde die Isolierung zerstören.',
      wear: [
        ['Funken an den Bürsten', 'verschlissene Bürsten, schwache Federn oder schmutziger Kommutator.'],
        ['Steigende Temperatur bei normaler Last', 'der Luftkühler ist auf der Seewasserseite verstopft.'],
      ],
    },
    blower: {
      name: 'Spülgebläse-Gehäuse',
      material: 'Aluminiumguss',
      what: 'Das große Gehäuse an der Vorderseite, oben mit Lufteinlass und Schalldämpfer. Zwei Kanäle führen von seiner Unterseite zu den Luftkästen auf beiden Seiten.',
      purpose:
        'Es saugt Luft an und leitet sie mit leicht erhöhtem Druck zu den Zylindern. Der breite Teil zum Motor hin deckt auch die Zahnräder und die Steuerkette ab.',
      note: 'Ein Zweitakter hat keinen Ansaugtakt und kann ohne Gebläse nicht atmen. Der Diesel kann ohne Hilfe seines Turboladers starten, dieser Motor würde gar nicht laufen.',
      wear: [
        ['Ölfilm in den Luftkanälen', 'undichte Wellendichtungen zwischen Räderkasten und Gebläse.'],
        ['Luftdruck niedriger als normal', 'verstopfter Einlass oder zu großes Rotorspiel.'],
      ],
    },
    rotors: {
      name: 'Gebläserotoren & Zahnräder',
      material: 'Aluminiumrotoren, gehärtete Stahlzahnräder',
      what: 'Zwei Rotoren mit je drei Flügeln, die gegeneinander drehen. Ein Zahnradpaar hält sie im Takt, und die obere Kurbelwelle treibt sie mit doppelter Drehzahl an.',
      purpose:
        'Jeder Flügel trägt eine Portion Luft außen am Gehäuse entlang und schiebt sie in den Auslass. Die Rotoren berühren sich nie und brauchen deshalb kein Öl.',
      note: 'Bei voller Drehzahl laufen sie mit 1.440 U/min. Anders als ein Turbolader, der von Abgasenergie lebt, nehmen sie ihre Leistung vom Motor, liefern dafür aber Luft ab der ersten Umdrehung.',
      wear: [
        ['Schabendes Geräusch', 'verschlissene Lager, die Rotoren berühren sich.'],
        ['Heulen, das lauter wird', 'verschlissene Gleichlaufräder. Als Nächstes schlagen die Rotoren aneinander.'],
      ],
    },
    receiver: {
      name: 'Luftkästen',
      material: 'Geschweißtes Aluminiumblech',
      what: 'Zwei lange Kästen entlang der oberen Motorhälfte, einer auf jeder Seite. Runde Deckel geben Zugang zu den Luftschlitzen jedes Zylinders.',
      purpose:
        'Sie speichern die Luft des Gebläses und verteilen sie gleichmäßig auf alle zehn Zylinder. Ihr Volumen glättet die Druckstöße, die beim Öffnen jeder Schlitzreihe entstehen.',
      note: 'Die Luft erreicht jede Laufbuchse von allen Seiten zugleich und strömt so als gleichmäßiger Ring ein. Durch die Deckel prüft die Mannschaft Ringe und Schlitze, ohne den Motor zu zerlegen.',
      wear: [
        ['Ölpfütze am Boden', 'verschlissene obere Ölringe oder Gebläsedichtungen. Das Öl kann sich entzünden.'],
        ['Ruß im Inneren', 'Abgas schlägt zurück, weil die Auslassschlitze zugesetzt sind.'],
      ],
    },
    injectors: {
      name: 'Einspritzdüsen & Leitungen',
      material: 'Düsen aus gehärtetem Stahl, dickwandige Stahlrohre',
      what: 'Zwanzig Einspritzdüsen, zwei je Zylinder, die sich in der Mitte der Laufbuchse gegenüberstehen. Kurze, dicke Leitungen verbinden jede mit ihrer eigenen Pumpe.',
      purpose:
        'Sie spritzen Kraftstoff in den flachen Raum zwischen den Kolbenböden. Federbelastete Nadeln öffnen erst bei hohem Druck, sodass der Kraftstoff zu feinem Nebel zerstäubt.',
      note: 'Ohne Kopf kann nichts in der Mitte des Brennraums sitzen, der Kraftstoff kommt also von den Seiten. Fällt eine Düse aus, arbeitet der Zylinder mit der anderen weiter.',
      wear: [
        ['Rauch und Klopfen an einem Zylinder', 'tropfende Düse oder hängende Nadel.'],
        ['Kraftstoff in der Leckleitung', 'verschlissene Nadelführung.'],
      ],
    },
    pumps: {
      name: 'Einspritzpumpen & Nockengehäuse',
      material: 'Aluminiumgehäuse, geläppte Stahlkolben',
      what: 'Zwanzig Einzelpumpen hängen in zwei Reihen unter den Gehäusen der Nockenwellen. Entlang jeder Reihe läuft eine dünne Regelstange.',
      purpose:
        'Jede Pumpe misst den Kraftstoff für eine Düse ab und drückt ihn im richtigen Moment in die Leitung. Die Regelstange dreht alle Pumpenkolben gemeinsam und bestimmt so die Menge.',
      note: 'Der Vierzylinder-Diesel auf dieser Seite hat eine Pumpe und ein gemeinsames Rail für alle Zylinder. Hier hat jede Düse ihre eigene Pumpe, ein Defekt legt also nur eine von zwanzig still.',
      wear: [
        ['Ungleiche Abgastemperaturen', 'die Pumpen fördern verschieden viel. An der Regelstange abgleichen.'],
        ['Schwankende Drehzahl bei geringer Last', 'die Regelstange klemmt.'],
      ],
    },
    camshafts: {
      name: 'Nockenwellen & Stößel',
      material: 'Gehärteter Stahl',
      what: 'Zwei Nockenwellen, eine auf jeder Seite, mit je zehn schmalen Nocken. Unter jedem Nocken sitzt ein Rollenstößel, der eine Einspritzpumpe betätigt.',
      purpose:
        'Die Nocken bestimmen, wann jeder Zylinder seinen Kraftstoff bekommt. Die Kette treibt beide Wellen mit Kurbelwellendrehzahl an, weil ein Zweitakter bei jeder Umdrehung zündet.',
      note: 'Diese Nocken bewegen keine Ventile, sondern nur Pumpen. In einem Viertakter wie dem V2 dreht die Nockenwelle halb so schnell wie die Kurbelwelle.',
      wear: [
        ['Ein Zylinder zündet spät', 'verschlissener Nocken oder verschlissene Rolle.'],
        ['Lautes Ticken auf einer Seite', 'zu viel Spiel an einem Stößel.'],
      ],
    },
    exhaust: {
      name: 'Abgassammler',
      material: 'Doppelwandiger Stahl, wassergekühlt',
      what: 'Zwei Sammler entlang der unteren Motorhälfte, ein Abschnitt je Zylinder. Hinten steigt jeder in ein Rohr auf, das aus dem Rumpf führt.',
      purpose:
        'Sie sammeln das verbrannte Gas aus den unteren Schlitzen. Kühlwasser fließt zwischen den doppelten Wänden und hält die Außenseite so kühl, dass man sie anfassen kann.',
      note: 'In einem geschlossenen Boot würden heiße Rohre den Maschinenraum aufheizen und könnten Öl entzünden. Über Wasser entweicht das Gas durch Ventile, die vor jedem Tauchgang dicht schließen müssen.',
      wear: [
        ['Weißer Dampf im Abgas', 'die Innenwand ist durchgerostet und lässt Wasser ein.'],
        ['Ein Fühler zeigt mehr an als die anderen', 'dieser Zylinder bekommt zu viel Kraftstoff oder zu wenig Luft.'],
      ],
    },
    startair: {
      name: 'Anlassluftanlage',
      material: 'Stahlrohr, Bronzeventile',
      what: 'Ein blaues Rohr entlang einer Seite mit einem Rückschlagventil an jedem Zylinder und einem Hauptventil mit rotem Handrad vorn.',
      purpose:
        'Druckluft drückt die Kolben in Zündfolge auseinander und dreht den Motor, bis er zündet. Danach schließen die Rückschlagventile und halten das brennende Gas aus dem Rohr.',
      note: 'Ein elektrischer Anlasser für einen Motor dieser Größe wäre riesig. Ein U-Boot hat immer Druckluft an Bord, weil es damit seine Tauchtanks ausbläst.',
      wear: [
        ['Rohr an einem Zylinder heiß', 'undichtes Rückschlagventil. Vor dem nächsten Start instand setzen.'],
        ['Motor ruckt, dreht aber nicht durch', 'zu wenig Luftdruck oder ein klemmendes Ventil.'],
      ],
    },
    covers: {
      name: 'Kurbelgehäusetüren',
      material: 'Aluminiumguss mit Gummidichtungen',
      what: 'Verschraubte Türen auf beiden Seiten, je fünf unten und fünf oben. Die unteren tragen runde, rote Überdruckventile.',
      purpose:
        'Sie halten das Öl im Motor und geben Zugang zu jedem Lager. Entzündet sich Ölnebel im Kurbelgehäuse, öffnen die Überdruckventile und lassen den Druck heraus.',
      note: 'Auf See kann niemand den Motor herausheben, deshalb muss jedes Lager durch eine Tür erreichbar sein. Einen Automotor baut man dafür aus oder dreht ihn um.',
      wear: [
        ['Öl tropft von einer Kante', 'verhärtete Dichtung oder lockere Schrauben.'],
        [
          'Überdruckventil steht offen',
          'ein heißes Lager hat den Ölnebel entzündet. Keine Tür öffnen, bevor der Motor abgekühlt ist.',
        ],
      ],
    },
    topcover: {
      name: 'Obere Haube',
      material: 'Aluminiumguss',
      what: 'Eine gewölbte Haube über der oberen Kurbelwelle mit fünf Klappdeckeln, Haltestangen und einer Entlüftung hinten.',
      purpose:
        'Sie schließt das obere Kurbelgehäuse und fängt das Öl auf, das die oberen Lager abschleudern. Es läuft durch Kanäle im Gestell zurück in die Wanne.',
      note: 'Bei anderen Motoren sitzt an dieser Stelle der Ventildeckel. Hier liegt eine vollständige Kurbelwelle darunter, darum wird die Haube bei jeder großen Reparatur abgehoben.',
      wear: [
        ['Ölnebel aus der Entlüftung', 'verschlissene Kolbenringe lassen Gas ins Kurbelgehäuse.'],
        ['Öl entlang der Fuge', 'beschädigte Dichtung oder lockere Haubenschrauben.'],
      ],
    },
    pan: {
      name: 'Ölwanne',
      material: 'Geschweißter Stahl',
      what: 'Eine tiefe Wanne mit schrägen Seiten unter dem ganzen Motor. Querbleche unterteilen das Öl, und auf beiden Seiten sitzen Ablassdeckel.',
      purpose:
        'Sie sammelt das Öl aus beiden Kurbelgehäusen, damit die Pumpe es wieder ansaugen kann. Die Querbleche verhindern, dass das Öl an ein Ende schwappt.',
      note: 'Ein U-Boot taucht und steigt in steilem Winkel. Ohne die Bleche liefe das ganze Öl zum Bug oder zum Heck, und die Pumpe würde Luft ansaugen.',
      wear: [
        ['Milchiges Öl', 'Wasser dringt ein, oft über eine Laufbuchsendichtung oder den Ölkühler.'],
        ['Ölstand steigt von selbst', 'Kraftstoff oder Wasser gelangt ins Öl.'],
      ],
    },
    gearcase: {
      name: 'Vorderer Räderkasten, Regler & Anzeigen',
      material: 'Aluminiumguss, Stahlgestänge',
      what: 'Ein flaches Gehäuse am vorderen Ende der unteren Kurbelwelle. Darauf steht der Drehzahlregler mit Stangen zu beiden Pumpenreihen, darüber eine Anzeigetafel.',
      purpose:
        'Seine Zahnräder treiben die Pumpen für Wasser und Öl an. Der Regler erfasst die Drehzahl und bewegt die Regelstangen, damit der Motor bei wechselnder Last die eingestellte Drehzahl hält.',
      note: 'Fällt die elektrische Last plötzlich weg, würde der Motor in Sekunden durchgehen. Der Regler nimmt sofort Kraftstoff weg, und die Mannschaft liest das Ergebnis an den Anzeigen ab.',
      wear: [
        ['Drehzahl schwankt auf und ab', 'schmutziges Regleröl oder Spiel im Gestänge.'],
        ['Heulen an der Vorderseite', 'verschlissene Pumpenräder.'],
      ],
    },
    waterpumps: {
      name: 'Wasserpumpen',
      material: 'Gusseisen, für Seewasser Bronze',
      what: 'Zwei Kreiselpumpen am vorderen Räderkasten. Die dunkle fördert Frischwasser, die bronzene Seewasser. Zahnräder treiben beide mit doppelter Kurbelwellendrehzahl an.',
      purpose:
        'Frischwasser läuft im Kreis durch Laufbuchsen und Abgassammler. Seewasser strömt durch die Kühler, übernimmt die Wärme und trägt sie über Bord.',
      note: 'Seewasser würde den Motor zerfressen und gelangt deshalb nie hinein. Die beiden Kreisläufe treffen sich nur an den dünnen Wänden der Kühler. Der Diesel gibt seine Wärme dagegen an die Luft ab.',
      wear: [
        ['Salz im Frischwasser', 'undichtes Kühlerrohr.'],
        ['Wasser tropft an der Welle', 'verschlissene Packung. Ein paar Tropfen sind normal, ein Strahl nicht.'],
      ],
    },
    oilpump: {
      name: 'Ölpumpe & Ölfilter',
      material: 'Aluminiumgehäuse, Stahlzahnräder',
      what: 'Eine Zahnradpumpe vorn unter der Kurbelwelle. Ein kurzes Rohr verbindet sie mit dem stehenden Siebfilter daneben.',
      purpose:
        'Sie saugt Öl aus der Wanne und drückt es durch den Filter zu den Lagern beider Kurbelwellen. Dasselbe Öl kühlt alle zwanzig Kolben von innen.',
      note: 'Das Öl muss mehr als 1,5 m zur oberen Kurbelwelle hinaufsteigen. Vor dem Start füllt eine separate Hand- oder Elektropumpe die Lager, damit sie nie trocken laufen.',
      wear: [
        ['Öldruck sinkt, wenn der Motor warm wird', 'verschlissene Pumpenräder oder Lager.'],
        ['Druckabfall am Filter', 'er ist verstopft. Vor dem Reinigen nach Metall darin suchen.'],
      ],
    },
    harness: {
      name: 'Motorkabelbaum',
      material: 'Kupferleitungen, ölfeste Gummischläuche, verschraubte Metallstecker',
      what: 'Die Kabel, die Fühler und Kontakte des Motors mit einer Alarmtafel neben den Anzeigen verbinden. Der Hauptstrang liegt auf dem Abgassammler und führt nach hinten bis zum Generator.',
      purpose:
        'Er bringt Temperaturen und Warnungen zur Tafel, dazu Drehzahl und Generatorstrom in den Fahrstand des Bootes. Gummischläuche halten Öl und salzige, feuchte Luft fern.',
      note: 'Nichts hier steuert den Motor. Das Jet-Triebwerk steht ohne seinen Computer still, dieser Motor aber startet mit Druckluft, spritzt über Nocken ein und hält die Drehzahl mit Fliehgewichten. Ohne Strom fehlen nur die Warnungen.',
      wear: [
        ['Eine Temperatur bleibt auf null', 'ein gebrochener Draht oder eine lose Klemme.'],
        ['Alarme, die bei Seegang kommen und gehen', 'Ein Schlauch ist durchgescheuert, und ein Draht berührt Metall.'],
      ],
    },
  },
  wiring,
};

export default text;
