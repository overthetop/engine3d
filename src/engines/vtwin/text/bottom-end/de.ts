import type { VTwinText } from '../../catalog';

export const bottomEnd = {
  rightcase: {
    name: 'Rechte Kurbelgehäusehälfte',
    material: 'Aluminiumguss mit Lagerringen aus Stahl',
    what: 'Die Hälfte auf der Nockenseite. Sie trägt die rechte Welle der Schwungscheiben, und ihr offener Steuerraum nimmt Nockenwelle, Entlüfterrad und Antrieb der Ölpumpe auf.',
    purpose:
      'Sie hält die Kurbelwelle rechts, die Stößel und je die Hälfte der Zylinderauflagen. Schrauben an ihren Füßen leiten die Kräfte des Motors in den Rahmen.',
    note: 'Motor und Getriebe dieses Motorrads sind zwei getrennte Einheiten. Bei den anderen Motoren hier trägt ein einziger Block die Zylinder, dieses Gehäuse ist in der Mitte geteilt.',
    wear: [
      ['Öl schwitzt an der Fuge', 'alte Dichtmasse oder eine verkratzte Fläche.'],
      ['Rumpeln im Takt der Drehzahl', 'ein verschlissener Lagerring im Gehäuse.'],
    ],
    service: ['S&S dichtet die Fuge mit Three Bond 1194 ab. In die Ölkanäle darf keine Dichtmasse gelangen.'],
  },
  leftcase: {
    name: 'Linke Kurbelgehäusehälfte',
    material: 'Aluminiumguss mit Lagerringen aus Stahl',
    what: 'Die Hälfte auf der Antriebsseite. Ihre runde Fläche trägt die Lichtmaschine, dahinter sitzen die zwei Kegelrollenlager der Kurbelwelle.',
    purpose:
      'Sie nimmt den Zug der Primärkette auf. Ein Abstreifer im Inneren holt Öl von den Schwungscheiben, damit sie sich nicht hindurchwühlen müssen.',
    note: 'Der Kurbelwellensensor sitzt vorn unten in einer Bohrung, die es bei älteren Motoren dieser Art nicht gab.',
    wear: [
      ['Öl hinter der Lichtmaschine', 'ein verschlissener Wellendichtring.'],
      ['Kurbelwelle lässt sich seitlich bewegen', 'verschlissene Kegelrollenlager oder Lagerringe.'],
    ],
    service: [
      'Abstand zwischen Schwungscheibe und Abstreifer: 0,008–0,010 Zoll (0,203–0,254 mm).',
      'Axialspiel der Kurbelwelle in den Kegelrollenlagern: 0,001–0,005 Zoll (0,025–0,127 mm).',
    ],
  },
  casebolts: {
    name: 'Gehäuseschrauben',
    material: 'Verzinkter Stahl',
    what: 'Acht Schrauben, die beide Gehäusehälften um die Schwungscheiben zusammenziehen.',
    purpose:
      'Sie halten die Hälften fest, während beide Kolben an der Kurbelwelle drücken und ziehen. Gleichmäßiger Zug hält die Lager in einer Flucht.',
    note: 'S&S gibt die Reihenfolge vor, und die kleine Schraube zwischen den Zylindern kommt zuletzt. Bei einem Block aus einem Stück ist das anders.',
    wear: [
      ['Öl entlang der Naht', 'lose Schrauben.'],
      ['Kurbelwelle dreht nach dem Zusammenbau schwer', 'Schrauben ungleich oder in falscher Reihenfolge angezogen.'],
    ],
    service: [
      'Stehbolzen und Schrauben 5/16 Zoll: 18 ft-lb (24 Nm). Die Schraube 1/4 Zoll in der Mitte: 120 in-lb (14 Nm). Quelle: Anleitung 510-0243 für die Schwungscheiben.',
      'Das Handbuch von 2021 nennt 18–20 ft-lb (24–27 Nm) für 5/16 Zoll und 12–15 ft-lb (16–20 Nm) für 1/4 Zoll.',
    ],
  },
  caseplugs: {
    name: 'Stopfen & Öldruckschalter',
    material: 'Verzinkter Stahl, Messing',
    what: 'Der magnetische Ablassstopfen unten, der Stopfen der Markierungsbohrung links und der Öldruckschalter hinter den Stößeln.',
    purpose:
      'Der Magnet fängt Stahlabrieb. Durch die Bohrung sieht man die Marke auf der Schwungscheibe. Der Schalter lässt eine Lampe leuchten, wenn der Öldruck fällt.',
    note: 'Das meiste Öl ist in einem eigenen Tank. Hier kommt also wenig heraus, aber der Magnet zeigt früh, was im Inneren vorgeht.',
    wear: [
      ['Stahlspäne am Magneten', 'Verschleiß an Zahnrädern, Rollen oder Nocken.'],
      ['Öllampe flackert im Leerlauf', 'dünnes Öl oder eine verschlissene Pumpe.'],
    ],
    service: [
      'Den Magneten nach den ersten 500 Meilen prüfen.',
      'Den Ablassstopfen nicht bis zum Anschlag eindrehen. S&S verlangt einen Spalt von 1/16 Zoll.',
      'Stopfen der Markierungsbohrung: 120 in-lb (14 Nm), mit Montagepaste.',
    ],
  },
  crank: {
    name: 'Schwungscheiben & Kurbelzapfen',
    material: 'Geschmiedeter Stahl, verpresst',
    what: 'Zwei schwere Scheiben an einem Kurbelzapfen. Eine Welle treibt die Primärkette an, die andere den Steuerraum.',
    purpose:
      'Sie machen aus dem Druck beider Kolben eine Drehung und speichern genug davon für die lange Pause zwischen zwei Arbeitstakten.',
    note: 'Beide Pleuel teilen sich einen Zapfen, deshalb lässt sich der Motor nicht ganz auswuchten. Die linke Scheibe hat am Rand 32 Plätze für Zähne. Zwei bleiben für den Sensor leer.',
    wear: [
      ['Neue Vibrationen', 'die Scheiben haben sich auf dem Zapfen verdreht.'],
      ['Tiefes Klopfen bei niedriger Drehzahl', 'verschlissene Rollen am Kurbelzapfen.'],
    ],
    service: [
      'Durchmesser der Schwungscheiben: 8,25 Zoll (209,55 mm).',
      'Rundlauf am Lager: 0,0005–0,001 Zoll (0,013–0,025 mm), verschlissen höchstens 0,006 Zoll (0,152 mm).',
    ],
  },
  rods: {
    name: 'Gabel- & Innenpleuel',
    material: 'Geschmiedeter Stahl',
    what: 'Zwei Pleuel auf einem Kurbelzapfen. Das untere Ende des hinteren ist eine Gabel, und das vordere läuft zwischen ihren Zinken.',
    purpose: 'Sie leiten die Kraft der Kolben zum Kurbelzapfen. Oben trägt eine Bronzebuchse den Kolbenbolzen.',
    note: 'Weil ein Pleuel im anderen sitzt, stehen beide Zylinder in einer Ebene. Beim V12 des Panzers sitzen die beiden Pleuel stattdessen nebeneinander.',
    wear: [
      ['Klopfen beim Gasgeben', 'Spiel am unteren Ende.'],
      ['Leises Rasseln im Leerlauf', 'eine verschlissene Buchse am Kolbenbolzen.'],
    ],
    service: [
      'Seitenspiel am Kurbelzapfen: 0,006–0,036 Zoll (0,152–0,914 mm), verschlissen höchstens 0,040 Zoll (1,016 mm).',
      'Kolbenbolzen in seiner Buchse: 0,0005–0,001 Zoll (0,013–0,025 mm), verschlissen höchstens 0,002 Zoll (0,051 mm).',
    ],
  },
  rodbearings: {
    name: 'Rollen am Kurbelzapfen',
    material: 'Gehärteter Stahl in Käfigen',
    what: 'Drei Reihen Stahlrollen zwischen dem Kurbelzapfen und den beiden Pleueln.',
    purpose:
      'Sie rollen, wo andere Motoren gleiten. Darum genügt ihnen der Ölnebel, den die Schwungscheiben umherschleudern.',
    note: 'Autos haben hier dünne Lagerschalen, die auf Drucköl schwimmen. Rollen verzeihen wenig Öl, aber wenn sie versagen, muss man die Schwungscheiben auseinanderpressen.',
    wear: [
      ['Klopfen aus der Motormitte', 'Grübchen an Rollen oder Zapfen.'],
      ['Stahlabrieb am Ablassstopfen', 'eine Oberfläche, die ausbricht.'],
    ],
    service: [
      'Spiel am Kurbelzapfen: 0,0010–0,0012 Zoll (0,025–0,030 mm), verschlissen höchstens 0,0020 Zoll (0,051 mm).',
    ],
  },
  pins: {
    name: 'Kolbenbolzen',
    material: 'Gehärteter Stahl, hohl',
    what: 'Ein hohler Bolzen in jedem Kolben, an beiden Enden von einem Drahtring gehalten.',
    purpose:
      'Er verbindet Kolben und Pleuel und lässt das Pleuel schwingen. Er ist schwimmend gelagert, dreht sich also in beiden und verschleißt gleichmäßig.',
    note: 'Bei Volllast trägt jeder Bolzen den Druck eines Kolbens, der breiter als 10 cm ist. Das ist mehr Fläche als bei jedem Automotor hier.',
    wear: [
      ['Leises Doppelklopfen im Leerlauf', 'Spiel in der Buchse.'],
      ['Tiefe Riefe im Zylinder', 'ein Ring, der herausgesprungen ist.'],
    ],
  },
  pistons: {
    name: 'Kolben',
    material: 'Geschmiedetes Aluminium',
    what: 'Zwei breite Kolben mit flacher Wölbung und Taschen für die Ventile im Boden.',
    purpose:
      'Sie nehmen den Druck des brennenden Gases auf. Der Schaft führt sie, und die Ringe dichten ab und leiten Wärme an den Zylinder.',
    note: 'Mit Luftkühlung werden sie heißer als in einem Motor mit Wasser. Darum haben sie mehr Spiel in der Bohrung und sind kalt manchmal zu hören.',
    wear: [
      ['Rasseln, das beim Warmwerden nachlässt', 'verschlissene Kolbenschäfte.'],
      ['Leistungsverlust nach scharfer Fahrt bei Hitze', 'ein Kolben, der gefressen hat.'],
    ],
    service: [
      'Bohrung: 4 1/8 Zoll (104,775 mm). Hub: 4 5/8 Zoll (117,475 mm).',
      'Spiel in der Bohrung: 0,0020–0,0026 Zoll (0,051–0,066 mm), verschlissen höchstens 0,0055 Zoll (0,140 mm).',
    ],
  },
  rings: {
    name: 'Kolbenringe',
    material: 'Beschichteter Stahl',
    what: 'Zwei dünne Verdichtungsringe und ein dreiteiliger Ölring in jedem Kolben.',
    purpose: 'Die oberen zwei halten das Gas über dem Kolben. Der unterste streift Öl zurück ins Kurbelgehäuse.',
    note: 'Auf den ersten Meilen laufen die Ringe ein. S&S lässt einen neuen Motor zwischen kurzen Fahrten abkühlen, weil kein Wasser die Wärme abführt.',
    wear: [
      ['Blauer Rauch', 'verschlissene oder festsitzende Ölringe.'],
      ['Öl im Luftfilter', 'Gas, das an den Ringen vorbeikommt.'],
    ],
    service: [
      'Stoßspiel der Verdichtungsringe: 0,017–0,026 Zoll (0,432–0,660 mm), verschlissen höchstens 0,030 Zoll (0,762 mm).',
      'Stoßspiel der Ölringlamellen: 0,010–0,040 Zoll (0,254–1,016 mm), verschlissen höchstens 0,050 Zoll (1,270 mm).',
    ],
  },
  timken: {
    name: 'Kegelrollenlager',
    material: 'Gehärteter Stahl',
    what: 'Zwei Lager Rücken an Rücken auf der linken Welle der Schwungscheiben.',
    purpose:
      'Sie tragen das linke Ende der Kurbelwelle und verhindern auch, dass sie seitlich wandert. Die Kegel stehen gegeneinander.',
    note: 'Ein Distanzring zwischen ihnen legt das Spiel fest. Bei Autos übernimmt meist eine dünne Anlaufscheibe die seitliche Führung.',
    wear: [
      ['Rumpeln auf der Antriebsseite', 'Grübchen an den Rollen.'],
      ['Kurbelwelle wandert hin und her', 'zu viel Spiel.'],
    ],
    service: ['Axialspiel: 0,001–0,005 Zoll (0,025–0,127 mm).'],
  },
  shaftseal: {
    name: 'Wellendichtring & Distanzring',
    material: 'Gummilippe, gehärteter Stahlring',
    what: 'Ein Dichtring auf der linken Welle und der Ring, auf dem seine Lippe läuft.',
    purpose: 'Er hält das Öl des Kurbelgehäuses von Lichtmaschine und Primärantrieb fern, der sein eigenes Öl hat.',
    note: 'Ist er undicht, kann der Motor Öl in den Primärantrieb drücken oder von dort ansaugen. Dann steigt ein Stand, während der andere fällt.',
    wear: [
      ['Ölstand im Primärantrieb ändert sich', 'eine verschlissene Lippe.'],
      ['Dichtring ist bald wieder undicht', 'eine Rille im Distanzring.'],
    ],
  },
  pinionbearing: {
    name: 'Rechtes Hauptlager',
    material: 'Stahlrollen in Bronzekäfig',
    what: 'Ein Kranz aus Rollen zwischen der rechten Welle der Schwungscheiben und einem Stahlring im Gehäuse.',
    purpose:
      'Er trägt das rechte Ende der Kurbelwelle. Die Welle kann sich darin etwas längs bewegen, wenn die Wärme das Aluminiumgehäuse dehnt.',
    note: 'Ringe und Rollen sind auf Tausendstel Zoll aufeinander abgestimmt. Das ist Arbeit für eine Motorenwerkstatt, ein Teil aus dem Regal genügt nicht.',
    wear: [
      ['Sinkender Öldruck bei Hitze', 'Verschleiß an der Welle.'],
      ['Rumpeln auf der Nockenseite', 'verschlissene Rollen.'],
    ],
    service: ['Spiel: 0,0004–0,0010 Zoll (0,010–0,025 mm), verschlissen höchstens 0,0020 Zoll (0,051 mm).'],
  },
  oiljets: {
    name: 'Kolbenspritzdüsen',
    material: 'Messing und Stahl',
    what: 'Zwei kleine Düsen im Kurbelgehäuse, je eine unter jedem Kolben.',
    purpose: 'Sie spritzen Öl an die Unterseite der Kolben und führen Wärme ab, wo keine Kühlluft hinkommt.',
    note: 'Ohne Wasser übernimmt das Öl einen guten Teil der Kühlung. Die Autos mit Turbolader auf dieser Seite haben solche Düsen aus demselben Grund.',
    wear: [
      ['Ein Kolben frisst auf einer Seite', 'eine verstopfte Düse.'],
      ['Zu wenig Öldruck im Leerlauf', 'ein Ventil in der Düse, das offen bleibt.'],
    ],
    service: ['Schrauben: 25 in-lb (2,8 Nm).'],
  },
  studs: {
    name: 'Zylinder-Stehbolzen',
    material: 'Hochfester Stahl',
    what: 'Acht lange Stehbolzen im Kurbelgehäuse, vier für jeden Zylinder.',
    purpose: 'Sie reichen durch den Zylinder bis in den Kopf. So spannen sie beide zugleich gegen das Kurbelgehäuse.',
    note: 'Aluminium dehnt sich bei Wärme stärker als Stahl. Die Bolzen sind lang, damit sie sich mitstrecken können und trotzdem fest halten.',
    wear: [
      ['Öl am Fuß eines Zylinders', 'ein loser Stehbolzen.'],
      ['Bolzen kommt mit der Mutter heraus', 'Schraubensicherung fehlt.'],
    ],
    service: ['Drehmoment: 10 ft-lb (14 Nm), mit Schraubensicherung 272.'],
  },
  basegaskets: {
    name: 'Fußdichtungen',
    material: 'Beschichtetes Blech',
    what: 'Eine dünne Dichtung und zwei Passhülsen unter jedem Zylinder.',
    purpose:
      'Sie dichten den Zylinder gegen das Kurbelgehäuse ab, wo Öl aus dem Kopf zurückläuft. Die Hülsen halten den Zylinder an seinem Platz.',
    note: 'Diese Fuge bekommt nur Ölnebel ab, keinen Verbrennungsdruck. Trotzdem werden alte Motoren dieser Art gerade hier oft undicht.',
    wear: [
      ['Öl an den unteren Rippen', 'eine ermüdete Dichtung.'],
      ['Die Undichtigkeit kommt wieder', 'ein Zylinder, der sich wegen loser Bolzen bewegt.'],
    ],
  },
  cylinders: {
    name: 'Zylinder',
    material: 'Aluminium mit Eisenlaufbuchse',
    what: 'Zwei verrippte Zylinder im Winkel von 45°, jeder mit einer Laufbuchse aus Eisen.',
    purpose: 'Sie führen die Kolben und geben ihre Wärme über zwölf Reihen Kühlrippen an den Fahrtwind ab.',
    note: 'Die Füße der Laufbuchsen sind zueinander hin ausgeschnitten, weil der lange Hub keinen Platz lässt. Bei den Autos auf dieser Seite sind die Bohrungen von Wasser umgeben.',
    wear: [
      ['Überhitzung im Stau', 'zu wenig Fahrtwind oder Schmutz zwischen den Rippen.'],
      ['Blauer Rauch und schwache Kompression', 'verschlissene oder verkratzte Bohrungen.'],
    ],
    service: [
      'S&S verlangt, die Bohrung mit Spannplatten an beiden Enden zu honen, angezogen wie der echte Kopf.',
      'Der Hubraum beträgt 124 Kubikzoll, etwa 2.026 cm³.',
    ],
  },
  headgaskets: {
    name: 'Zylinderkopfdichtungen',
    material: 'Beschichtetes Stahlblech',
    what: 'Eine dünne Dichtung zwischen jedem Zylinder und seinem Kopf.',
    purpose: 'Sie dichtet das heiße Gas in der Bohrung ab, und daneben den Rückweg des Öls ins Kurbelgehäuse.',
    note: 'Jeder Zylinder hat seine eigene, und Kühlmittel gibt es nicht. Ein Leck pfeift oder qualmt deshalb nur, es überhitzt den Motor nicht.',
    wear: [
      ['Zwitschern unter Last', 'Gas, das am Rand austritt.'],
      ['Öl zwischen Kopf und Zylinder', 'ein Leck an der Rücklaufbohrung.'],
    ],
  },
} satisfies Partial<VTwinText['parts']>;
