import type { ShipText } from '../catalog';
import { wiring } from './wiring/de';

const text: ShipText = {
  name: 'Zweitakt-Schiffsdiesel',
  tagline: 'Ein langsamer Riese, der den Propeller eines Frachters direkt dreht, ohne Getriebe.',
  specs: [
    ['Hubraum', '2.356 l'],
    ['Bohrung × Hub', '500 × 2.000 mm'],
    ['Leistung', '8.500 kW bei 127/min'],
    ['Gewicht', 'etwa 210 t'],
    ['Zündfolge', '1-5-3-4-2-6'],
  ],
  subsystems: { all: 'Alle', rotating: 'Triebwerk', topend: 'Zylinder', fuel: 'Kraftstoff & Luft', block: 'Gestell' },
  noteTitle: 'Typisch Schiffsmotor',
  primer: {
    title: 'So schaffen zwei Takte die Arbeit von vier',
    steps: [
      [
        'Verdichten.',
        'Der steigende Kolben verschließt die Luftschlitze, dann schließt das Auslassventil. Die eingeschlossene Luft wird heiß.',
      ],
      [
        'Arbeiten.',
        'Kraftstoff wird nahe dem oberen Totpunkt eingespritzt, entzündet sich selbst und treibt den Kolben 2 m nach unten.',
      ],
      ['Ausstoßen.', 'Zuerst öffnet das Ventil im Deckel, und das Gas strömt zum Turbolader.'],
      ['Spülen.', 'Der Kolben gibt die Schlitze frei. Frische Luft schiebt das restliche Abgas nach oben hinaus.'],
    ],
    noteTitle: 'Jede Umdrehung ein Arbeitstakt',
    note: 'Der Viertakt-Diesel auf dieser Seite zündet jeden Zylinder einmal in zwei Umdrehungen. Dieser Motor zündet bei jeder Umdrehung, braucht aber ein Gebläse für den Gaswechsel, weil kein Takt zum Atmen übrig bleibt.',
    hint: 'Schalte „Röntgen“ und „Starten“ ein und sieh, wie die Luft aus den Schlitzen aufsteigt. Wähle dann ein Teil, um zu sehen, was es tut.',
  },
  parts: {
    frame: {
      name: 'Ständer & Kreuzkopfführungen',
      material: 'Geschweißtes Stahlblech, bearbeitete Gleitbahnen',
      what: 'Das hohe, A-förmige Mittelteil des Motors. Es steht auf der Grundplatte, trägt die Zylinder und hat je Zylinder zwei Türen, durch die ein Mensch steigen kann.',
      purpose:
        'Innen führen ebene Gleitbahnen die Kreuzköpfe gerade auf und ab und nehmen die Seitenkraft der Pleuelstangen auf. Der Ständer umschließt außerdem das Triebwerk öldicht und trägt hinten den Kettenkasten der Nockenwelle.',
      note: 'Ein Automotor hat kein solches Teil, denn seine Kolben stützen sich an den Zylinderwänden ab. Die runden roten Deckel sind Sicherheitsventile: Sie öffnen, falls Ölnebel im Kurbelraum explodiert, und schließen sofort, damit keine Luft nachströmt.',
      wear: [
        [
          'Ölnebelalarm',
          'ein Lager oder Gleitschuh läuft heiß. Drehzahl senken und keine Tür öffnen, bevor alles abgekühlt ist.',
        ],
        ['Risse an den Schweißnähten der Führungen', 'lose Zuganker lassen das Gestell arbeiten.'],
      ],
    },
    bedplate: {
      name: 'Grundplatte & Ölwanne',
      material: 'Geschweißte Stahlträger, Lagerstühle aus Stahlguss',
      what: 'Das Fundament des Motors: zwei lange Träger, unter jedem Hauptlager durch einen Querträger verbunden. Es ist mit dem Doppelboden des Schiffs verschraubt.',
      purpose:
        'Sie trägt die Kurbelwelle und das Gewicht von allem darüber. Die Querträger nehmen die Zündkraft auf und leiten sie in die Zuganker. Das Öl aller Lager fällt in die Wanne und läuft in einen Tank im Schiff.',
      note: 'Das Öl bleibt nicht wie beim Auto im Motor. Mehrere Kubikmeter lagern in einem Tank darunter. Die Passstücke unter den Füßen werden einzeln angepasst, damit die Kurbelwelle völlig gerade liegt.',
      wear: [
        ['Lose Fundamentschrauben', 'verschlissene Passstücke oder Vibration; nachziehen und Ausrichtung messen.'],
        ['Kurbelwangen atmen beim Drehen', 'die Grundplatte ist verzogen oder ein Hauptlager verschlissen.'],
      ],
    },
    crank: {
      name: 'Kurbelwelle & Druckbund',
      material: 'Geschmiedete Stahlkröpfungen, auf die Zapfen geschrumpft',
      what: 'Eine Welle mit sechs Kröpfungen im Abstand von 60°. Jede ist aus einem Stück geschmiedet und auf die Grundzapfen geschrumpft. Die große Scheibe hinten ist der Druckbund.',
      purpose:
        'Sie macht aus dem Druck der Pleuelstangen Drehmoment und gibt es direkt an den Propeller weiter. Der Propeller schiebt über dieselbe Welle zurück, und der Druckbund leitet diese Kraft in die Grundplatte. So fährt das Schiff.',
      note: 'Der Kurbelradius beträgt 1.000 mm, darum legen die Kolben 2 m zurück. In Wirklichkeit dreht die Welle nur mit 127/min. Ein langsamer, großer Propeller ist am sparsamsten, und dieser Motor treibt ihn ohne Getriebe an.',
      wear: [
        [
          'Markierungen am Schrumpfsitz fluchten nicht mehr',
          'die Kröpfung ist auf dem Zapfen gerutscht, oft nach einem Start mit Wasser im Zylinder.',
        ],
        ['Riefen in den Zapfen', 'Schmutz im Öl; Filter und Separatoren prüfen.'],
      ],
    },
    mains: {
      name: 'Hauptlager & Drucklager',
      material: 'Stahldeckel, Lagerschalen mit Weißmetall',
      what: 'Sieben Deckel schließen die Hauptlager von oben, jeder mit vier Stehbolzen. Dahinter sitzt am hinteren Ende das Drucklager mit einem Ring aus Kippsegmenten.',
      purpose:
        'Ein Ölfilm, von oben durch jeden Deckel gespeist, trennt Welle und Schalen. Die Drucksegmente kippen leicht, sodass ein Ölkeil entsteht, der den ganzen Schub des Propellers trägt.',
      note: 'Im Automotor halten die Deckel die Kurbelwelle von unten und nehmen die Zündkraft auf. Hier liegt die Welle in der Grundplatte und drückt nach unten, die Deckel halten sie nur in Position.',
      wear: [
        ['Ein Lager wird wärmer', 'Schaden an der Schale oder zu wenig Öl. Sofort die Drehzahl senken.'],
        ['Weißmetallflitter in der Ölwanne', 'eine Schale löst sich auf; die Lager neben den Flittern öffnen.'],
      ],
    },
    rods: {
      name: 'Pleuelstangen',
      material: 'Geschmiedeter Stahl, Weißmetalllager',
      what: 'Sechs Stangen zwischen Kreuzkopf und Kurbelzapfen, jede mit etwa 2 m Abstand der Lagermitten. Beide Enden sind teilbar, sodass sie ohne Anheben der Kurbelwelle ausgebaut werden können.',
      purpose:
        'Das untere Ende folgt dem Kurbelzapfen auf seiner Kreisbahn, das obere geht nur auf und ab. Die Stange überträgt die volle Kolbenkraft und leitet durch eine Bohrung im Schaft Öl zum Kurbelzapfen.',
      note: 'Im Zweitakter steht bei jeder Umdrehung Gasdruck über dem Kolben. Die Stange wird deshalb fast immer gedrückt und kaum je gezogen. Ihre Lagerschrauben haben es leichter als im Viertakter.',
      wear: [
        ['Klopfen bei niedriger Drehzahl', 'zu viel Spiel im Kreuzkopf- oder Kurbelzapfenlager.'],
        [
          'Verschmiertes Weißmetall im oberen Lager',
          'zu niedriger Öldruck. Dieses Lager schwingt nur und dreht nie ganz herum, darum ist sein Ölfilm dünn.',
        ],
      ],
    },
    crossheads: {
      name: 'Kreuzköpfe & Gleitschuhe',
      material: 'Zapfen aus geschmiedetem Stahl, poliert; Schuhe mit Weißmetall',
      what: 'Ein dicker Stahlzapfen mit einem Gleitschuh an jedem Ende. Die Kolbenstange steht auf ihm, die Pleuelstange hängt an ihm.',
      purpose:
        'Er ist das Gelenk zwischen gerader und schwingender Bewegung. Die Schuhe gleiten in den Führungen des Ständers und nehmen die Seitenkraft der schrägen Pleuelstange auf. Die Kolbenstange bewegt sich daher nur gerade auf und ab.',
      note: 'Das ist der wichtigste Unterschied zum Auto- oder Lkw-Motor. Weil der Kolben nicht an die Wand gedrückt wird, darf der Hub viermal so groß sein wie die Bohrung, und die Laufbuchsen halten viele Jahre.',
      wear: [
        ['Heißes Kreuzkopflager', 'schlechte Ölversorgung oder Riefen im Zapfen.'],
        ['Schuhe klopfen in den Führungen', 'verschlissenes Weißmetall hat das Spiel vergrößert.'],
      ],
    },
    pistons: {
      name: 'Kolben, Ringe & Kolbenstangen',
      material: 'Krone aus hitzefestem Stahl, Hemd aus Gusseisen, verchromte Ringe',
      what: 'Sechs Kolben mit 500 mm Durchmesser, jeder mit vier Ringen und an eine lange polierte Stange geschraubt. Die Stange verbindet den Kolben mit dem Kreuzkopf darunter.',
      purpose:
        'Bei etwa 150 bar drückt das Gas mit rund 300 Tonnen auf jede Krone. Die Kraft geht gerade durch die Stange nach unten. Öl steigt durch die hohle Stange auf, kühlt die Krone von unten und fließt zurück.',
      note: 'Das Hemd ist kurz, denn es trägt keine Seitenkraft. Vergleiche ihn mit dem Reihenvierzylinder: Dessen Kolben wird vom Hemd geführt und schwingt auf einem Bolzen im Kolben selbst.',
      wear: [
        [
          'Gebrochene oder feste Ringe, durch die Schlitze sichtbar',
          'zu wenig Zylinderöl oder Ablagerungen aus dem Kraftstoff.',
        ],
        ['Ausgebrannte Mulde in der Krone', 'ein Einspritzventil trifft immer dieselbe Stelle.'],
      ],
    },
    stuffing: {
      name: 'Kolbenstangen-Stopfbuchsen',
      material: 'Gehäuse aus Gusseisen, Ringsegmente aus Bronze und Stahl',
      what: 'Sechs geteilte Gehäuse im Boden zwischen Zylindern und Kurbelraum. Federn drücken Ringe aus Segmenten um jede Kolbenstange.',
      purpose:
        'Die oberen Ringe halten Spülluft und Schmutz aus dem Zylinder vom Kurbelraum fern. Die unteren streifen Öl von der Stange ab und schicken es zurück nach unten, damit es nicht im Luftraum verloren geht.',
      note: 'Diese Wand teilt den Motor in einen schmutzigen oberen und einen sauberen unteren Teil. Das Öl im Kurbelraum kommt nie mit verbranntem Kraftstoff in Berührung und hält deshalb Jahre, anders als im Auto.',
      wear: [
        ['Viel Öl aus dem Ablauf der Buchse', 'verschlissene Abstreifringe.'],
        ['Luft bläst in den Kurbelraum', 'verschlissene Dichtringe oder eine Stange mit Riefen.'],
      ],
    },
    jacket: {
      name: 'Zylinderblock & Nockenwellengehäuse',
      material: 'Gusseisen, zu einem langen Kasten verschraubt',
      what: 'Der Kasten auf dem Ständer, der die sechs Laufbuchsen hält. Das lange Gehäuse an seiner Seite enthält die Nockenwelle. Durch Öffnungen auf der anderen Seite strömt Luft ein.',
      purpose:
        'Sein Innenraum ist mit verdichteter Spülluft gefüllt. Sie wartet am unteren Ende der Laufbuchsen, bis die Kolben die Schlitze freigeben. Die Zuganker pressen den Kasten gegen die Zündkraft nach unten.',
      note: 'Am Boden dieses Raums sammeln sich Öl und Ruß aus den Zylindern. Bläst heißes Gas an einem Kolben vorbei, können sie Feuer fangen. Darum gibt es Temperaturfühler und regelmäßige Reinigung.',
      wear: [
        [
          'Steigende Temperatur im Spülluftraum',
          'ein Spülluftbrand. Drehzahl senken, Kraftstoff für diesen Zylinder abstellen und Abstand zu den Türen halten.',
        ],
        ['Dicker schwarzer Schlamm', 'zu viel Zylinderöl oder Gas, das an den Ringen vorbeibläst.'],
      ],
    },
    tierods: {
      name: 'Zuganker',
      material: 'Hochfester geschmiedeter Stahl',
      what: 'Vierzehn fast 6 m lange Stahlstangen von der Unterseite der Grundplatte bis zur Oberkante des Zylinderblocks, auf beiden Seiten jedes Hauptlagers.',
      purpose:
        'Jede Zündung will die Zylinder von der Kurbelwelle abheben. Beim Anziehen werden die Stangen gedehnt. So pressen sie Grundplatte, Ständer und Zylinder zusammen, und die geschweißten Teile spüren nie einen Zug.',
      note: 'Im Automotor erledigen das kurze Schrauben für Kopf und Lagerdeckel. Hier dehnen hydraulische Pressen die Stangen um mehrere Millimeter, bevor die Muttern von Hand beigedreht werden.',
      wear: [
        ['Bewegung oder Rostpulver zwischen Grundplatte und Ständer', 'die Anker haben ihre Spannung verloren.'],
        ['Gebrochener Anker', 'Vibration; die Abstützungen entlang der Stange waren lose.'],
      ],
    },
    liners: {
      name: 'Laufbuchsen & Spülschlitze',
      material: 'Legierter Grauguss, gehont',
      what: 'Sechs lange Rohre, in denen die Kolben laufen. Nahe dem unteren Ende liegt ein Kranz schräger Schlitze, und nur das heiße obere Ende hat einen Kühlmantel.',
      purpose:
        'Die Buchse führt die Ringe und hält dem Druck stand. Ist der Kolben fast unten, strömt Luft durch die Schlitze, bekommt durch ihre Schräge Drall und schiebt das verbrannte Gas nach oben zum Auslassventil.',
      note: 'Schmierstutzen aus Messing geben bei jedem Hub frisches Zylinderöl in die Wand. Es wird nur einmal benutzt und bindet auch Säure aus dem Schwefel im Kraftstoff. Das Gas strömt nur in eine Richtung, das heißt Gleichstromspülung.',
      wear: [
        ['Matte, schwammartige Stellen', 'Säurekorrosion; anderes Zylinderöl verwenden oder mehr davon geben.'],
        ['Tiefe senkrechte Riefen', 'harte Katalysatorkörner aus schlecht gereinigtem Kraftstoff.'],
      ],
    },
    covers: {
      name: 'Zylinderdeckel',
      material: 'Geschmiedeter Stahl mit Kühlwasserbohrungen',
      what: 'Sechs dicke Stahlscheiben, die die Zylinder oben verschließen. Jede hat eine große Öffnung für das Auslassventil und kleinere für Einspritz- und Anlassventile.',
      purpose:
        'Acht lange Stehbolzen halten jeden Deckel gegen den Gasdruck. Die Mulde an der Unterseite ist der Brennraum. Wasser fließt durch Bohrungen dicht an der heißen Fläche und verlässt den Deckel durch das Rohr oben.',
      note: 'Jeder Zylinder hat einen eigenen Deckel. So lässt sich einer abheben und ein Kolben ziehen, während die anderen geschlossen bleiben. Der Reihenvierzylinder hat einen Kopf für alle vier Zylinder.',
      wear: [
        ['Gas zischt an der Fuge', 'beschädigter Dichtring oder ungleich gespannte Stehbolzen.'],
        ['Schwankender Druck im Kühlwasser', 'durch einen Riss gelangt Gas ins Wasser.'],
      ],
    },
    valves: {
      name: 'Auslassventile',
      material: 'Teller aus Nickellegierung, Schaft aus Stahl, Luftkolben aus Aluminium',
      what: 'Ein großes Ventil in der Mitte jedes Zylinders, der Teller misst etwa 290 mm. Ein kleiner Kolben nahe dem Schaftende gehört zur Luftfeder.',
      purpose:
        'Öldruck drückt das Ventil etwa 80 mm weit auf. Druckluft unter dem kleinen Kolben hebt es wieder zu. Danach presst der Gasdruck im Zylinder den Teller fest auf seinen Sitz.',
      note: 'Einlassventile gibt es nicht, denn die Luft kommt durch die Schlitze. Kleine Flügel am Schaft lassen das ausströmende Gas das Ventil jedes Mal etwas drehen, so verschleißt der Sitz gleichmäßig.',
      wear: [
        ['Hohe Abgastemperatur an einem Zylinder', 'ein verbrannter, undichter Sitz.'],
        ['Ventil dreht sich nicht mehr', 'beschädigte Flügel oder ein klemmender Schaft.'],
      ],
    },
    cages: {
      name: 'Auslassventilgehäuse',
      material: 'Gusseisen, wassergekühlt, gehärteter Sitz',
      what: 'Sechs Gehäuse auf den Deckeln. Die untere Hälfte leitet das Gas seitlich zum Sammler. Die obere enthält die Luftfeder und den Hydraulikzylinder.',
      purpose:
        'Sie führen den Ventilschaft und lenken das Gas vom Zylinder zum Abgassammler. Vier Stehbolzen pressen jedes Gehäuse in seinen Deckel. Kühlwasser schützt die Schaftführung vor dem etwa 400 °C heißen Gas.',
      note: 'Das ganze Gehäuse wird mit seinem Ventil als Einheit herausgehoben und durch ein überholtes ersetzt, oft in wenigen Stunden im Hafen. Das geht viel schneller als Arbeit am Kopf eines Automotors.',
      wear: [
        ['Hämmern beim Schließen des Ventils', 'die Luftfeder verliert Luft.'],
        ['Öl tritt oben aus', 'verschlissene Dichtungen im Hydraulikzylinder.'],
      ],
    },
    camshaft: {
      name: 'Nockenwelle',
      material: 'Stahlwelle mit aufgeschrumpften, gehärteten Nocken',
      what: 'Eine lange Welle an der Seite des Motors mit zwei Nocken je Zylinder: einer für das Auslassventil und einer für die Einspritzpumpe.',
      purpose:
        'Jeder Nocken hebt im richtigen Moment eine Rolle. Der Auslassnocken steigt etwa 115° nach dem oberen Totpunkt an und hält das Ventil bis etwa 250° offen. Der Kraftstoffnocken hebt seine Pumpe rund um den Totpunkt.',
      note: 'Sie dreht so schnell wie die Kurbelwelle, im Viertakter dagegen halb so schnell. Hier ist jede Umdrehung ein voller Zyklus. Neuere Schiffsmotoren ersetzen die Nockenwelle durch computergesteuerte Ventile.',
      wear: [
        ['Grübchen oder Abplatzer am Nocken', 'zu wenig Öl oder eine Rolle, die nicht mehr dreht.'],
        ['Ein Zylinder zündet zu früh oder zu spät', 'sein Nocken ist auf der Welle gerutscht.'],
      ],
    },
    actuators: {
      name: 'Hydraulischer Ventilantrieb',
      material: 'Stahlzylinder, dickwandige Ölrohre',
      what: 'Sechs Ölpumpen über der Nockenwelle. Von jeder steigt ein kräftiges Rohr auf und führt im Bogen zur Oberseite eines Auslassventils.',
      purpose:
        'Der Nocken hebt die Rolle und den Kolben darüber. Dieser schiebt Öl durch das Rohr, und das Öl drückt das Auslassventil auf. Das wirkt wie eine Stoßstange aus Flüssigkeit.',
      note: 'Ältere Motoren hatten echte Stoßstangen und schwere Kipphebel. Öl ist leichter, drückt das Ventil ohne Seitenkraft gerade nach unten und kommt um Ecken. Der V2 auf dieser Seite hat noch Stoßstangen.',
      wear: [
        ['Ventil öffnet spät oder nicht ganz', 'Luft im Öl oder ein undichter Kolben.'],
        ['Öl an den Rohrverbindungen', 'ein beschädigter Kegelsitz; nicht einfach unter Druck nachziehen.'],
      ],
    },
    pumps: {
      name: 'Einspritzpumpen',
      material: 'Gehäuse aus Gusseisen, Plunger aus gehärtetem Stahl',
      what: 'Sechs Pumpen über der Nockenwelle, eine je Zylinder. Die blanken isolierten Rohre daneben bringen heißen Kraftstoff, und die dünne Welle davor stellt die Menge ein.',
      purpose:
        'Der Kraftstoffnocken treibt einen Plunger nach oben und erhöht den Druck auf mehrere Hundert bar. Der Regler dreht die Regelwelle und die Plunger und bestimmt so, wie viel von jedem Hub gefördert wird.',
      note: 'Viele Schiffe verbrennen Schweröl, das kalt beinahe fest ist. Erst weit über 100 °C ist es dünn genug zum Einspritzen. Deshalb sind die Rohre isoliert, und der Kraftstoff bleibt in Bewegung.',
      wear: [
        ['Sinkender Druck in einem Zylinder', 'ein verschlissener Plunger oder ein undichtes Saugventil.'],
        ['Plunger klemmt nach einem Kraftstoffwechsel', 'die Temperatur hat sich zu schnell geändert.'],
      ],
    },
    injectors: {
      name: 'Einspritzventile & Hochdruckrohre',
      material: 'Düsen aus Werkzeugstahl, dicke Stahlrohre',
      what: 'Zwei Einspritzventile in jedem Deckel, auf beiden Seiten des Auslassventils, mit den Stahlrohren, die ihnen Kraftstoff von der Pumpe bringen.',
      purpose:
        'Der Pumpendruck hebt eine Nadel gegen eine Feder, und Kraftstoff sprüht durch wenige feine Löcher in die wirbelnde Luft. Sie ist so heiß, dass er sich sofort entzündet.',
      note: 'Das Ventil in der Mitte lässt keinen Platz für einen zentralen Injektor wie beim Reihenvierzylinder. Stattdessen folgen zwei Strahlen von der Seite dem Drall. Sie dürfen weder Wand noch Kolben berühren.',
      wear: [
        ['Rauch und ein heißer Zylinder', 'eine tropfende Düse oder verschlissene Spritzlöcher.'],
        ['Alarm für Leckkraftstoff', 'ein gerissenes Innenrohr; der äußere Mantel hat den Kraftstoff aufgefangen.'],
      ],
    },
    startair: {
      name: 'Druckluft-Anlassanlage',
      material: 'Stahlrohre, Bronzeventile, Steuerleitungen aus Kupfer',
      what: 'Ein dickes Luftrohr mit einem Abzweig zu jedem Deckel, das Hauptventil mit rotem Handrad und ein Verteiler am vorderen Ende der Nockenwelle.',
      purpose:
        'Luft mit bis zu 30 bar drückt die Kolben nach unten, die den oberen Totpunkt gerade überschritten haben. Der Verteiler öffnet die Ventile in Zündfolge, bis der Motor schnell genug für die Selbstzündung dreht.',
      note: 'Kein elektrischer Anlasser könnte 210 t Motor drehen. Weil sich die Nockenwellensteuerung umstellen lässt, startet dieselbe Luft den Motor auch rückwärts, und das Schiff fährt ohne Getriebe zurück.',
      wear: [
        [
          'Heißes Abzweigrohr im Betrieb',
          'ein undichtes Anlassventil. Diesen Zylinder stilllegen: Öl im Rohr könnte explodieren.',
        ],
        ['Motor bleibt in einer Stellung stehen und startet nicht', 'ein Anlassventil klemmt.'],
      ],
    },
    scavenge: {
      name: 'Spülluftsammler & Ladeluftkühler',
      material: 'Geschweißter Stahl; Kühlerrohre aus Kupferlegierung',
      what: 'Ein langer Luftbehälter entlang der Zylinder. Der eckige Kasten unter dem Turbolader ist der Kühler, und die zwei blauen Elektromotoren treiben Hilfsgebläse an.',
      purpose:
        'Beim Verdichten erhitzt der Turbolader die Luft auf etwa 180 °C. Seewasser kühlt sie auf rund 40 °C, so passt mehr Luft in jeden Zylinder. Der Sammler verteilt sie gleichmäßig auf alle sechs.',
      note: 'Bei niedriger Drehzahl reicht das Abgas für den Turbolader nicht aus. Ein Zweitakter kann selbst keine Luft ansaugen, darum springen die Gebläse an. Sie laufen bis etwa zu einem Drittel der vollen Leistung.',
      wear: [
        ['Luft zu warm', 'Schmutz innen oder außen an den Kühlerrohren.'],
        [
          'Wasser im Sammler',
          'ein verstopfter Ablauf oder ein undichtes Rohr; Wasser wäscht das Öl von den Laufbuchsen.',
        ],
      ],
    },
    exhaust: {
      name: 'Abgassammler',
      material: 'Stahl, isoliert unter blanken Blechen',
      what: 'Der große silberne Behälter oben am Motor. Ein Kompensator verbindet ihn mit jedem Ventilgehäuse, und ein weites Rohr führt zur Turbine.',
      purpose:
        'Jeder Zylinder stößt sein Gas in einem plötzlichen Schwall aus. Der Behälter gleicht das aus, sodass die Turbine gleichmäßig angeströmt wird. Die Faltenbälge geben nach, wenn der heiße Behälter länger wird.',
      note: 'Automotoren haben enge Krümmer, damit die Druckstöße stark bleiben. Hier ist gleichmäßiger Druck besser. Nach der Turbine ist das Gas noch warm genug, um in einem Kessel Dampf für das Schiff zu erzeugen.',
      wear: [
        ['Ruß an einem Kompensator', 'ein Riss durch Hitze und Vibration.'],
        ['Ungleiche Anzeigen der Thermometer', 'ein Zylinder bekommt zu viel oder zu wenig Kraftstoff.'],
      ],
    },
    turbo: {
      name: 'Turbolader',
      material: 'Gasgehäuse aus Gusseisen, Verdichtergehäuse aus Aluminium',
      what: 'Die große Maschine neben dem Motor. Das Gas tritt hinten ein und durch den eckigen Kanal aus. Die Luft kommt durch den gerippten Schalldämpfer vorn.',
      purpose:
        'Er nutzt die Restenergie des Abgases, um Luft mit etwa dem dreifachen Normaldruck in den Motor zu pressen. Die Luft strömt durch den Kühler nach unten in den Spülluftsammler.',
      note: 'Ohne diese Luft könnte der Motor nicht laufen, denn ein Zweitakter muss gespült werden. Die Maschine ist höher als ein Mensch und tut doch dasselbe wie der handgroße Turbo des Reihenvierzylinders.',
      wear: [
        [
          'Lautes Bellen aus dem Schalldämpfer',
          'Pumpen: Schmutz in Kühler, Filter oder Schlitzen stört die Luftströmung.',
        ],
        ['Sinkende Drehzahl bei gleicher Last', 'Ablagerungen auf der Turbine; bei niedriger Last im Betrieb waschen.'],
      ],
    },
    rotor: {
      name: 'Turboladerläufer',
      material: 'Schaufeln aus Nickellegierung, geschmiedete Welle, gefrästes Aluminiumrad',
      what: 'Eine Welle mit einem Turbinenrad mit 36 Schaufeln hinten und einem Verdichterrad vorn. „Röntgen“ zeigt sie im Gehäuse.',
      purpose:
        'Das Abgas strömt längs der Welle und dreht die Turbinenschaufeln. Das Verdichterrad saugt Luft längs der Welle an und schleudert sie mit hoher Geschwindigkeit nach außen. Das Spiralgehäuse macht daraus Druck.',
      note: 'In Wirklichkeit dreht er mehr als 100-mal so schnell wie die Kurbelwelle. Die Turbine arbeitet wie in einem kleinen Strahltriebwerk mit einzelnen Schaufeln. Ein Auto-Turbo hat ein einteiliges Rad, das seitlich angeströmt wird.',
      wear: [
        ['Vibration', 'ungleiche Ablagerungen oder eine beschädigte Schaufel stören das Gleichgewicht.'],
        ['Läufer steht kurz nach dem Motor still', 'verschlissene Lager; er sollte noch Minuten nachlaufen.'],
      ],
    },
    chain: {
      name: 'Kettentrieb der Nockenwelle',
      material: 'Gehärtete Stahlkette, Führungsschienen mit Gummibelag',
      what: 'Eine Zweifach-Rollenkette hinten zwischen Kurbelwelle und Nockenwelle. Beide Räder haben 28 Zähne. Lange Schienen führen die geraden Abschnitte.',
      purpose:
        'Sie dreht die Nockenwelle im Takt der Kurbelwelle, obwohl beide mehr als 4 m auseinander liegen. Der Gummi auf den Schienen beruhigt die Kette, die sonst schwingen und schlagen würde.',
      note: 'Gleich große Räder ergeben gleiche Drehzahl, denn im Zweitakter gehört zu jeder Umdrehung der Kurbelwelle eine der Nockenwelle. Im Reihenvierzylinder drehen die Nockenwellen halb so schnell.',
      wear: [
        ['Rasseln bei niedriger Drehzahl', 'eine lose Kette; nach Herstellermaß spannen.'],
        ['Alle Zylinder zünden spät', 'die Kette ist durch Verschleiß länger geworden.'],
      ],
    },
    wheel: {
      name: 'Törnrad & Törnmaschine',
      material: 'Stahlrad, Zahnräder aus Bronze und Stahl, Elektromotor',
      what: 'Ein Zahnrad mit 2,5 m Durchmesser am hinteren Ende der Kurbelwelle, mit dem ersten Stück der Propellerwelle. Daneben steht die elektrische Törnmaschine.',
      purpose:
        'Bei Wartung greift das kleine Ritzel ein und dreht den Motor sehr langsam, eine Umdrehung in mehreren Minuten. Die Marken zeigen den Kurbelwinkel. Dahinter wird die Propellerwelle angeschraubt.',
      note: 'Es sieht aus wie ein Schwungrad mit Anlasser, ist aber keines von beiden. Propeller und schweres Triebwerk sorgen für ruhigen Lauf, und gestartet wird mit Luft. Bei eingerücktem Ritzel lässt sich der Motor nicht starten.',
      wear: [
        ['Start ist gesperrt', 'die Törnmaschine ist noch eingerückt; diese Sperre schützt sie.'],
        ['Hoher Motorstrom beim Törnen', 'etwas klemmt, oder in einem Zylinder steht Wasser.'],
      ],
    },
    gallery: {
      name: 'Laufbühnen & Treppen',
      material: 'Verzinkte Stahlgitterroste, lackierte Stahlgeländer',
      what: 'Laufstege mit Geländern auf zwei Ebenen, durch steile Treppen verbunden. Die Geländer sind 1,1 m hoch und zeigen, wie groß der Motor ist.',
      purpose:
        'Von der oberen Ebene erreicht die Besatzung Einspritzpumpen, Ventile und Deckel, von der unteren die Türen des Kurbelraums. Die Konsolen sind am Motor verschraubt, darum bewegen sich die Stege mit ihm.',
      note: 'Kein anderer Motor auf dieser Seite braucht Treppen. Auf einem echten Schiff führen die Bühnen ganz herum. Hier bleibt die Abgasseite offen, damit du die Maschine sehen kannst.',
      wear: [
        ['Klappernder Gitterrost', 'fehlende Klammern.'],
        [
          'Rutschige Stufen',
          'austretendes Öl. Leck suchen: Öl auf heißen Flächen ist die häufigste Ursache für Maschinenraumbrände.',
        ],
      ],
    },
    harness: {
      name: 'Motorkabelbaum',
      material: 'Kupferleitungen, ölfeste Gummischläuche, Stahlschrank',
      what: 'Die Kabel, die einen Schaltschrank an der Vorderseite mit allen Sensoren, Motoren und Ventilen verbinden. Ein Zweig läuft am Fuß des Ständers, einer hinter den Zylindern und einer unter dem Nockenwellengehäuse.',
      purpose:
        'Er bringt Messwerte zum Schrank und Befehle zurück zu Regler, Ventilen und Gebläsen. Alle paar Schritte hält ihn eine Schelle, denn dieser Motor schüttelt langsam, aber kräftig und läuft wochenlang ohne Pause.',
      note: 'Das Steuergerät des Autodiesels bestimmt den Zeitpunkt jeder Einspritzung. Hier tut das die Nockenwelle, und die Leitungen legen nur die Kraftstoffmenge fest. Fallen sie aus, kann die Besatzung den Motor direkt daneben von Hand fahren.',
      wear: [
        ['Ein Messwert springt an den Anschlag', 'gebrochene Leitung oder lose Klemme.'],
        ['Mehrere Alarme zugleich', 'durchgebrannte Sicherung oder Wasser im Schrank.'],
        ['Harte, rissige Schläuche auf der Abgasseite', 'Hitze von blankem Metall in der Nähe.'],
      ],
    },
  },
  wiring,
};

export default text;
