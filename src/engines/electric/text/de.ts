import type { ElectricText } from '../catalog';
import { wiring } from './wiring/de';

const text: ElectricText = {
  name: 'Antriebseinheit für Elektroautos',
  tagline: 'Motor, Leistungselektronik und Getriebe eines Elektroautos in einem Gehäuse.',
  specs: [
    ['Spitzenleistung', '150 kW'],
    ['Max. Drehmoment', '310 Nm'],
    ['Höchstdrehzahl', '16.000 U/min'],
    ['Pole / Nuten', '8 / 48'],
    ['Übersetzung', '10,13 : 1'],
  ],
  subsystems: { all: 'Alle', rotating: 'Rotor & Getriebe', topend: 'Stator', fuel: 'Elektronik', block: 'Gehäuse' },
  noteTitle: 'Elektroantrieb',
  primer: {
    title: 'So dreht sich ein Elektroantrieb',
    steps: [
      ['Schalten.', 'Der Wechselrichter macht aus dem Gleichstrom der Batterie drei Wechselströme.'],
      [
        'Feld.',
        'Die drei Ströme erreichen ihr Maximum nacheinander, daher wandert das Magnetfeld des Stators im Kreis.',
      ],
      ['Zug.', 'Die Magnete im Rotor werden vom Feld mitgezogen und drehen sich im Gleichtakt mit ihm.'],
      [
        'Getriebe.',
        'Zwei Zahnradpaare machen den Rotor etwa zehnmal langsamer und erhöhen sein Drehmoment im selben Maß.',
      ],
    ],
    noteTitle: 'Warum es keinen Schalthebel gibt',
    note: 'Der Motor liefert seine vollen 310 Nm schon aus dem Stand und dreht trotzdem bis 16.000 U/min. Das deckt jedes Tempo ab, daher genügt eine feste Übersetzung. Rückwärts dreht sich einfach das Feld andersherum.',
    hint: 'Schalte „Röntgen“ ein und klicke auf „Starten“, um das Feld zu sehen: Rote Zähne sind Nordpole, blaue Zähne Südpole.',
  },
  parts: {
    housing: {
      name: 'Motorgehäuse',
      material: 'Aluminium-Druckguss',
      what: 'Das Hauptgussteil. Sein rundes Rohr umschließt den Motor, und die flache Wand an einem Ende ist zugleich eine Hälfte des Getriebegehäuses.',
      purpose:
        'Es hält den Stator gegen das volle Motormoment fest, führt alle drei Wellen in einer Flucht und leitet die Kräfte über Gummilager ins Auto. Außerdem schließt es die Kühlkanäle nach außen ab.',
      note: 'Der Dieselblock muss brennendem Gas mit 160 bar und mehr standhalten. Hier brennt nichts, daher genügt dünnes Aluminium. Die Rippen sorgen für Steifigkeit und Ruhe.',
      wear: [
        ['Kühlmittelstand sinkt ohne sichtbares Leck', 'Riss im Gehäuse oder defekte Dichtung am Kühlmantel.'],
        ['Schlag beim Gasgeben oder Loslassen', 'verschlissene Gummilager.'],
      ],
    },
    jacket: {
      name: 'Kühlmantel',
      material: 'Aluminiumhülse, Gummidichtungen',
      what: 'Eine Hülse zwischen Stator und Gehäuse. Außen laufen acht Kanäle mit kleinen Stiften herum, durch die das Kühlmittel fließt.',
      purpose:
        'Der Stator ist in die Hülse eingepresst. So gelangt die Wärme aus Kupfer und Eisen über engen Metallkontakt ins Kühlmittel. Die Stifte verwirbeln die Strömung und vergrößern die Oberfläche.',
      note: 'Der Diesel verwandelt mehr als die Hälfte des Kraftstoffs in Wärme. Dieser Motor verliert im besten Fall nur etwa 5 %, doch Magnete und Isolierung vertragen viel weniger Hitze als ein Motorblock.',
      wear: [
        [
          'Weniger Leistung an langen Steigungen',
          'schlechter Durchfluss, oft durch Luft im System oder eine schwache Pumpe.',
        ],
        ['Isolationswarnung im Display', 'Kühlmittel ist durch eine Dichtung an die Wicklung gelangt.'],
      ],
    },
    stator: {
      name: 'Statorblechpaket',
      material: 'Elektroblech, geschichtet, 0,3 mm dick',
      what: 'Der Eisenteil, der um den Rotor herum stillsteht. Hunderte dünne Bleche bilden ein Rohr mit 48 Nuten an der Innenseite.',
      purpose:
        'Es führt das Magnetfeld der Wicklung zum Rotor. Die Zähne zwischen den Nuten nehmen die Drehkraft auf und geben sie über den Kühlmantel an das Gehäuse weiter.',
      note: 'Das Feld durchläuft bis zu 1.067 Perioden pro Sekunde. In massivem Eisen entstünden starke Wirbelströme und viel Wärme. Dünne, isoliert beschichtete Bleche halten sie klein.',
      wear: [
        [
          'Hohes Pfeifen, das sich mit der Drehzahl ändert',
          'oft normal, aber lauter als früher heißt: Das Blechpaket ist lose.',
        ],
        ['Eine heiße Stelle im Motor', 'beschädigte Isolierung zwischen den Blechen.'],
      ],
    },
    windings: {
      name: 'Hairpin-Wicklung',
      material: 'Flacher Kupferlackdraht, Nutpapier',
      what: 'Steife Kupferstäbe, gebogen wie Haarnadeln. Sie werden von einer Seite durch die Nuten gesteckt und auf der anderen verdreht und paarweise verschweißt.',
      purpose:
        'Sie führen die drei Ströme, die das Feld erzeugen. Die Stäbe bilden drei Gruppen, eine je Phase, gleichmäßig um den Stator verteilt. Öl aus der hohlen Welle kühlt ihre Enden.',
      note: 'Flache Stäbe füllen eine Nut viel besser als runder Draht. So passt mehr Kupfer hinein, und es entsteht weniger Wärme. Die Wicklung macht die Arbeit der Kolben, aber nichts daran bewegt sich.',
      wear: [
        ['Plötzlicher Ausfall mit Fehlermeldung', 'Kurzschluss zwischen zwei Wicklungen.'],
        ['Langsam sinkender Isolationswert', 'nach Jahren durch Hitze und Vibration gealterter Lack.'],
      ],
    },
    rotor: {
      name: 'Rotorblechpaket',
      material: 'Elektroblech, geschichtet',
      what: 'Die Eisentrommel, die sich im Stator dreht. Sie besteht aus sechs kurzen Paketen, und Taschen unter der Oberfläche halten die Magnete.',
      purpose:
        'Sie leitet das Feld der Magnete nach außen, über einen Luftspalt von nur 0,8 mm. Der Zug an ihrem Rand, rundherum, ist das Drehmoment des Motors.',
      note: 'Jedes Paket ist gegenüber dem vorigen um 1,25° verdreht. Das gleicht den Zug der Statorzähne aus, und der Motor läuft sanft an. Der V2 gibt in zwei Umdrehungen nur zwei einzelne Stöße.',
      wear: [
        ['Schleifgeräusch', 'der Rotor berührt den Stator, meist nach einem Lagerschaden.'],
        ['Vibration, die mit der Drehzahl wächst', 'Unwucht im Rotor.'],
      ],
    },
    magnets: {
      name: 'Dauermagnete',
      material: 'Neodym, Eisen und Bor, vernickelt',
      what: '96 flache Blöcke in den Taschen des Rotors. An jedem der acht Pole bilden zwei Reihen ein V, Nord- und Südpole wechseln sich ab.',
      purpose:
        'Sie geben dem Rotor ein starkes eigenes Feld, das keinen Strom braucht. Das Feld des Stators zieht sie mit, sodass sich der Rotor genau im Gleichtakt dreht.',
      note: 'Die V-Form hat zwei Aufgaben. Sie bündelt das Feld am Pol und lässt Eisenwege frei, an denen der Stator zusätzlich ziehen kann. Das bringt Drehmoment und spart teure Magnete.',
      wear: [
        ['Weniger Drehmoment nach starker Überhitzung', 'die Magnete haben dauerhaft an Kraft verloren.'],
        ['Klappern oder Schäden im Motor', 'ein gerissener Magnet hat sich gelöst.'],
      ],
    },
    shaft: {
      name: 'Rotorwelle & erstes Zahnrad',
      material: 'Gehärteter Stahl, Endscheiben aus Aluminium',
      what: 'Eine hohle Welle durch die Mitte des Rotors. An einem Ende ist ein Zahnrad mit 23 Zähnen eingearbeitet, zwei Scheiben halten das Paket zusammen.',
      purpose:
        'Sie übernimmt das Drehmoment vom Rotor und gibt es an das Getriebe weiter. Durch ihre Mitte fließt Öl, kühlt den Rotor und spritzt aus kleinen Bohrungen auf die Wicklung.',
      note: 'Bei 16.000 U/min zählt die kleinste Unwucht. Die kleinen Bohrungen am Rand der Scheiben gleichen sie aus. Der Diesel hört bei etwa einem Drittel dieser Drehzahl auf.',
      wear: [
        ['Heulen unter Last', 'verschlissene oder ausgebrochene Zähne am ersten Zahnrad.'],
        ['Klicken beim Lastwechsel', 'zu viel Spiel zwischen den Zahnrädern.'],
      ],
    },
    bearings: {
      name: 'Rotorlager',
      material: 'Stahlringe, Keramikkugeln, Messingkäfige',
      what: 'Drei Kugellager, je eines an den Enden des Motors und eines hinter dem ersten Zahnrad, dazu ein Kupferring mit feinen Borsten.',
      purpose:
        'Sie halten den Rotor genau in der Mitte seines engen Luftspalts. Der Borstenring leitet Streuspannung von der Welle zum Gehäuse ab.',
      note: 'Das schnelle Schalten des Wechselrichters kann winzige Funken durch ein Lager schicken. Keramikkugeln leiten nicht, und der Ring bietet einen leichteren Weg. Ein Verbrennungsmotor kennt dieses Problem nicht.',
      wear: [
        ['Brummen, das mit der Drehzahl steigt', 'verschlissene Laufbahnen, oft mit feinen Riffeln durch Streuströme.'],
        ['Metallabrieb im Öl', 'ein Lager zerfällt.'],
      ],
    },
    resolver: {
      name: 'Rotorlagesensor',
      material: 'Elektroblech, Kupferspulen',
      what: 'Eine Stahlscheibe mit vier sanften Wellen am Ende der Rotorwelle. Sie dreht sich in einem festen Ring mit zwölf kleinen Spulen.',
      purpose:
        'Die Wellen verändern beim Drehen das Signal der Spulen. Daraus kennt der Wechselrichter jederzeit den Winkel des Rotors und kann das Feld genau davor legen.',
      note: 'Er macht die Arbeit des Kurbelwellensensors im Diesel, muss aber viel genauer sein. Schon ein kleiner Winkelfehler kostet Drehmoment und Reichweite.',
      wear: [
        ['Ruckeln oder gar kein Antrieb', 'gebrochenes Kabel oder loser Stecker am Sensor.'],
        ['Weniger Leistung nach einer Reparatur', 'der Nullwinkel des Sensors wurde nicht neu eingestellt.'],
      ],
    },
    endcover: {
      name: 'Lagerschild',
      material: 'Aluminium-Druckguss, Stahlschrauben',
      what: 'Der gerippte Deckel am freien Ende des Motors. Die runde schwarze Kappe in seiner Mitte schützt den Lagesensor.',
      purpose:
        'Er trägt eines der Rotorlager und schließt den Motor gegen Wasser und Staub ab. Die Rippen halten den Lagersitz steif, damit der Luftspalt gleichmäßig bleibt.',
      note: 'Der Diesel hat an seinem freien Ende den Steuertrieb mit Riemen, Rädern und Pumpe. Dieser Motor hat keine Nockenwellen, daher genügt ein einfacher Deckel.',
      wear: [
        ['Öl oder Feuchtigkeit am Rand', 'defekter Dichtring.'],
        ['Brummen an diesem Ende des Motors', 'ausgeschlagener Lagersitz.'],
      ],
    },
    gearcase: {
      name: 'Getriebedeckel',
      material: 'Aluminium-Druckguss',
      what: 'Die äußere Hälfte des Getriebegehäuses. Sie hat Sitze für drei Wellen, eine Dichtung um die Radwelle sowie Schrauben zum Füllen und Ablassen.',
      purpose:
        'Sie hält die äußeren Wellenenden gegen die Kräfte, die die Zahnräder auseinanderdrücken, und hält das Öl im Gehäuse. Die Rippen leiten diese Kräfte zu den Schrauben am Rand.',
      note: 'Ohne Motorlärm hört man im Auto jedes Heulen der Zahnräder. Die Rippen sind so gesetzt, dass die große ebene Fläche nicht wie eine Trommel klingt.',
      wear: [
        ['Öl rund um die Radwelle', 'verschlissener Wellendichtring.'],
        ['Öl entlang der Fuge', 'schadhafte Dichtmasse oder lose Schrauben.'],
      ],
    },
    reduction: {
      name: 'Zwischenwelle',
      material: 'Einsatzgehärteter Stahl, Kegelrollenlager',
      what: 'Eine Welle mit einem großen Zahnrad mit 67 Zähnen, einem kleinen mit 21 Zähnen und dazwischen dem geschlitzten Rad der Parksperre.',
      purpose:
        'Das große Rad nimmt die Leistung vom Rotor auf und dreht mit etwa einem Drittel seiner Drehzahl. Das kleine gibt sie langsamer und mit mehr Drehmoment an die Achse weiter.',
      note: 'Schräge Zähne greifen allmählich ineinander und sind daher leise, schieben die Welle aber zur Seite. Beide Räder sind gleich geneigt, sodass sich die Schübe teilweise aufheben.',
      wear: [
        ['Heulen bei einer bestimmten Geschwindigkeit', 'verschlissene Zahnflanken.'],
        ['Rumpeln, das dem Tempo folgt', 'verschlissene Rollenlager.'],
      ],
    },
    differential: {
      name: 'Achsantrieb & Differenzial',
      material: 'Gehärtete Stahlzahnräder, Korb aus Gusseisen',
      what: 'Das größte Zahnrad, mit 73 Zähnen, an einen Korb geschraubt. Vier Kegelräder im Korb verbinden es mit den beiden Radwellen.',
      purpose:
        'Es gibt bis zu etwa 3.100 Nm an die Räder. In Kurven fährt das äußere Rad einen längeren Weg, und die Kegelräder lassen es schneller drehen, während beide Räder weiter ziehen.',
      note: 'Beide Getriebestufen zusammen ergeben 10,13 : 1. Jedes Auto mit einer angetriebenen Achse braucht ein Differenzial, elektrisch oder nicht. Beim Diesel sitzt es im separaten Getriebe.',
      wear: [
        ['Schlag beim Anfahren', 'zu viel Spiel in den Kegelrädern.'],
        ['Heulen beim Ausrollen', 'verschlissenes Achsrad oder lose Lager.'],
      ],
    },
    parklock: {
      name: 'Parksperre',
      material: 'Klinke aus Schmiedestahl, elektrischer Steller',
      what: 'Ein Hebel mit einem Zahn neben dem geschlitzten Rad der Zwischenwelle. Ein kleiner Elektromotor auf dem Gehäuse bewegt ihn.',
      purpose:
        'In Stellung P schiebt der Motor einen Kegel unter den Hebel, und dessen Zahn fällt in einen Schlitz. Das blockiert Getriebe und Räder. Eine Feder wartet, falls ein Zahn im Weg ist.',
      note: 'Ein geparktes Auto mit Verbrennungsmotor hält auch ein eingelegter Gang, weil die Verdichtung bremst. Ein stromloser Motor dreht fast frei, daher braucht dieser Antrieb eine echte Sperre.',
      wear: [
        [
          'Auto rollt nach dem Einlegen von P noch etwas',
          'normal bis zum nächsten Schlitz. Am Hang die Parkbremse nutzen.',
        ],
        ['Ratschendes Geräusch', 'die Sperre wurde eingelegt, als das Auto noch rollte.'],
      ],
    },
    outputs: {
      name: 'Radwellen',
      material: 'Gehärteter Stahl, Gummidämpfer',
      what: 'Eine kurze Welle auf der Getriebeseite und eine lange, die am Motor vorbeiläuft. Jede endet in einem Topf für ein Schiebegelenk.',
      purpose:
        'Sie bringen das Drehmoment vom Differenzial zu den Gelenken der Antriebswellen, die den Rädern auf und ab folgen. Der Halter am Motor stützt die lange Welle.',
      note: 'Dank der langen Welle sind beide Antriebswellen gleich lang. Bei ungleichen würde das starke Drehmoment aus dem Stand die Lenkung zur Seite ziehen.',
      wear: [
        ['Klicken in engen Kurven', 'verschlissenes Gelenk, oft nach einer gerissenen Manschette.'],
        ['Brummen am Halter', 'verschlissenes Stützlager.'],
      ],
    },
    oilpump: {
      name: 'Ölpumpe, Filter & Kühler',
      material: 'Aluminium, Stahlplatten, Papierfilter',
      what: 'Eine kleine elektrische Pumpe unter dem Motor, daneben ein Schraubfilter und ein Kühler aus gestapelten Stahlplatten.',
      purpose:
        'Die Pumpe fördert Öl zu den Zahnrädern, durch die Rotorwelle und auf die Enden der Wicklung. Im Kühler gibt das Öl seine Wärme an das Kühlmittel ab.',
      note: 'Die Pumpe läuft nur so schnell wie nötig, das spart Reichweite. Beim Diesel hängt sie an der Kurbelwelle und dreht immer mit. Dieses Öl trifft nie auf Ruß oder Kraftstoff und bleibt jahrelang sauber.',
      wear: [
        ['Überhitzungswarnung bei starker Belastung', 'schwache Pumpe oder verstopfter Filter.'],
        ['Milchiges Öl', 'durch ein Leck im Kühler gelangt Kühlmittel ins Öl.'],
      ],
    },
    busbars: {
      name: 'Phasenschienen & Stromsensoren',
      material: 'Kupferschienen, Kunststoffisolierung',
      what: 'Drei Kupferschienen, die von den Leistungsmodulen hinunter in den Motor führen. Jede läuft durch einen schwarzen Ring, der ihren Strom misst.',
      purpose:
        'Sie führen bis zu mehrere Hundert Ampere auf dem kürzesten Weg. Die Sensoren melden der Steuerplatine tausendfach pro Sekunde, wie viel Strom wirklich fließt.',
      note: 'Weil der Wechselrichter auf dem Motor sitzt, sind keine langen Kabel nötig. Das spart Kupfer und hält Funkstörungen im Metallgehäuse.',
      wear: [
        ['Fehlermeldung und weniger Leistung', 'defekter Stromsensor.'],
        ['Schmorspuren an einer Schraube', 'lose Verbindung, die unter Last heiß wird.'],
      ],
    },
    invertercase: {
      name: 'Wechselrichtergehäuse',
      material: 'Aluminium-Druckguss',
      what: 'Die Wanne auf dem Motor, in der die Leistungselektronik sitzt. Kühlmittel fließt durch ihren Boden, unter den Leistungsmodulen.',
      purpose:
        'Sie führt die Wärme der Elektronik ab, hält Wasser von der Hochspannung fern und schirmt das Autoradio vom schnellen Schalten im Inneren ab.',
      note: 'Das Kühlmittel kommt zuerst hierher und fließt dann zum Motor, denn die Elektronik muss kühler bleiben. Beim Diesel braucht das Steuergerät gar keine Flüssigkeitskühlung.',
      wear: [
        ['Isolationswarnung nach Regen oder Wäsche', 'Wasser ist durch eine Dichtung oder die Entlüftung gelangt.'],
        ['Leistung sinkt kurz nach dem Losfahren', 'verstopfte Kühlkanäle unter den Modulen.'],
      ],
    },
    powermodules: {
      name: 'Leistungsmodule',
      material: 'Siliziumkarbid-Chips auf Keramik und Kupfer',
      what: 'Drei flache schwarze Blöcke, einer je Phase. Jeder enthält einen oberen und einen unteren Schalter aus kleinen Chips.',
      purpose:
        'Sie schalten die Batteriespannung etwa 10.000-mal pro Sekunde ein und aus. Über die Länge der Pulse formen sie einen glatten Wechselstrom für den Motor.',
      note: 'Sie ersetzen Einspritzdüsen und Drosselklappe: Das Pedal ändert nur, wie lange die Schalter geschlossen bleiben. Beim Bremsen schicken dieselben Schalter Strom zurück in die Batterie.',
      wear: [
        ['Plötzlicher Stillstand mit Fehlermeldung', 'ein Schalter ist defekt, der Wechselrichter hat abgeschaltet.'],
        ['Fehler nur bei Hitze', 'gerissenes Lot oder schlechter Wärmekontakt unter einem Modul.'],
      ],
    },
    capacitor: {
      name: 'Zwischenkreiskondensator',
      material: 'Metallisierte Kunststofffolie, Kupferanschlüsse',
      what: 'Der große schwarze Block hinter den Leistungsmodulen, zwischen ihnen und der Batterie. Zwei dunkle Ringe am Eingang halten Störungen zurück.',
      purpose:
        'Er speichert etwas Energie direkt neben den Schaltern und liefert ihre scharfen Stromstöße. Batterie und lange Kabel sehen dadurch nur einen gleichmäßigen Strom.',
      note: 'Er macht für den Strom, was das Schwungrad für einen Kolbenmotor macht: Er glättet die Stöße. Er bleibt nach dem Abschalten geladen und muss vor jeder Arbeit entladen werden.',
      wear: [
        ['Pfeifen und nachlassende Leistung', 'gealterter Kondensator mit weniger Kapazität.'],
        ['Fehler direkt nach dem Einschalten', 'die Spannung baut sich nicht wie erwartet auf.'],
      ],
    },
    controlboard: {
      name: 'Steuerplatine',
      material: 'Glasfaserplatine, Leiterbahnen aus Kupfer',
      what: 'Die grüne Platine über den Leistungsmodulen. In der Mitte sitzt der Prozessor, an einer Kante sechs Treiber für die Schalter.',
      purpose:
        'Sie liest Pedal, Rotorwinkel und Ströme, berechnet das beste Feld und sagt jedem Schalter, wann er schließen soll. Kleine Transformatoren halten die Hochspannung vom Prozessor fern.',
      note: 'Das Steuergerät des Diesels entscheidet einmal je Einspritzung. Diese Platine korrigiert den Strom tausendfach pro Sekunde und fängt ein durchdrehendes Rad ab, bevor man es merkt.',
      wear: [
        ['Mehrere Fehlermeldungen ohne Zusammenhang', 'Feuchtigkeit oder Korrosion am Stecker.'],
        ['Antrieb lässt sich nicht einschalten', 'defekte Platine oder abgebrochenes Software-Update.'],
      ],
    },
    invertercover: {
      name: 'Wechselrichterdeckel',
      material: 'Aluminiumguss, Gummidichtung',
      what: 'Der gerippte Deckel mit dem gelben Warnschild. Rundum läuft eine Dichtung, und eine kleine Entlüftung lässt Luft durch, aber kein Wasser.',
      purpose:
        'Er schützt die Elektronik vor Wasser, Staub und Funkstörungen. Die Entlüftung gleicht den Luftdruck aus, wenn sich das Innere erwärmt und abkühlt.',
      note: 'Hinter diesem Deckel liegen lebensgefährliche 400 V an. Nur Fachleute dürfen ihn öffnen, nachdem die Batterie getrennt und die Spannungsfreiheit geprüft ist. Bei den anderen Motoren liegt unter den Deckeln nur heißes Öl.',
      wear: [
        ['Kondenswasser unter dem Deckel', 'verstopfte Entlüftung oder beschädigte Dichtung.'],
        ['Störungen im Radio', 'schlechter Kontakt zwischen Deckel und Gehäuse.'],
      ],
    },
    connectors: {
      name: 'Hochvoltkabel & Stecker',
      material: 'Kupfer, orange Silikonisolierung',
      what: 'Zwei dicke orange Kabel von der Batterie mit ihrem Stecker und vorne ein kleiner schwarzer Stecker für Signale und 12 V.',
      purpose:
        'Die orangen Kabel bringen bis zu etwa 400 A Gleichstrom. Der schwarze Stecker verbindet den Antrieb mit den anderen Steuergeräten des Autos.',
      note: 'Orange bedeutet im Auto immer Hochspannung. Der Stecker enthält einen Sicherheitskontakt: Wird er gezogen, schaltet die Batterie ab. Diese Kabel treten an die Stelle der Kraftstoffleitung.',
      wear: [
        ['Isolationswarnung', 'durchgescheuertes Kabel oder Wasser im Stecker.'],
        ['Geschmolzener Kunststoff am Stecker', 'ein loser Kontakt ist überhitzt.'],
      ],
    },
    coolant: {
      name: 'Kühlmittelschläuche',
      material: 'Gummi mit Gewebe, Stahlschellen',
      what: 'Drei Schläuche: einer vom Kühler zum Wechselrichter, einer von dort hinunter zum Motor und einer zurück zum Kühler.',
      purpose:
        'Sie führen das Kühlmittel nacheinander durch beide Kreise. Weil sie biegsam sind, gleichen sie die Bewegung des Antriebs in seinen Gummilagern aus.',
      note: 'Das Kühlmittel bleibt bei etwa 65 °C, deutlich unter den 90 °C des Diesels. Im Winter kann eine Wärmepumpe diese Wärme für den Innenraum nutzen.',
      wear: [
        ['Kühlmittelpfütze unter dem Auto', 'verhärteter Schlauch oder lose Schelle.'],
        ['Gluckern nach einer Reparatur', 'Luft ist im Kreislauf geblieben.'],
      ],
    },
    harness: {
      name: 'Kabelbaum des Antriebs',
      material: 'Kupferleitungen, Wellrohr aus Kunststoff, abgedichtete Stecker',
      what: 'Das Bündel dünner Leitungen, das den Wechselrichter mit Sensoren, Ölpumpe, Parksperre und Auto verbindet. Es beginnt am schwarzen Stecker vorn und läuft an einer Seite entlang.',
      purpose:
        'Er führt Signale und 12 V, niemals Hochvolt. Die dicken orangen Kabel nehmen einen eigenen Weg, weil ihr schnell wechselnder Strom die schwachen Signale stören würde. Das Wellrohr hält die Leitungen von Kanten und bewegten Teilen fern.',
      note: 'Hier muss kein Funke und keine Einspritzung getaktet werden, daher ist der Kabelbaum kürzer als beim Diesel. Ein Sensor zählt mehr als alle anderen: Ohne den Rotorwinkel kann der Motor nicht drehen.',
      wear: [
        ['Antrieb setzt auf Bodenwellen aus', 'durchgescheuerte Leitung oder loser Pin, oft am Rotorlagesensor.'],
        [
          'Mehrere Sensoren fallen zugleich aus',
          'gemeinsame Masseleitung unterbrochen oder Wasser im schwarzen Stecker.',
        ],
        ['Grüner Belag auf den Pins', 'Wasser ist durch eine beschädigte Steckerdichtung gelangt.'],
      ],
    },
  },
  wiring,
};

export default text;
