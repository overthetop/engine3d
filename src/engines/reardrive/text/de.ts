import type { RearDriveText } from '../catalog';
import { wiring } from './wiring/de';

const text: RearDriveText = {
  name: 'Tesla-Heckantrieb',
  tagline:
    'Nach dem Vorbild des Heckantriebs von Model 3 und Model Y: ölgekühlter Motor, Getriebe und Wechselrichter in einer Reihe.',
  specs: [
    ['Spitzenleistung', '200 kW'],
    ['Spitzendrehmoment', '400 Nm'],
    ['Höchstdrehzahl', '18.000 U/min'],
    ['Pole / Nuten', '6 / 54'],
    ['Übersetzung', '9,04 : 1'],
  ],
  subsystems: { all: 'Alle', rotating: 'Rotor & Räder', topend: 'Stator', fuel: 'Elektronik', block: 'Gehäuse & Öl' },
  noteTitle: 'In diesem Antrieb',
  primer: {
    title: 'Von der Batterie zu den Rädern',
    steps: [
      ['Schalten.', '24 Module aus Siliziumkarbid machen aus dem Gleichstrom der Batterie drei Wechselströme.'],
      ['Feld.', 'Die Ströme fließen durch 54 Nuten im Stator und erzeugen ein Magnetfeld, das sich dreht.'],
      ['Ziehen.', 'Das Feld zieht die Magnete des Rotors mit und auch das Eisen dazwischen.'],
      ['Zahnräder.', 'Zwei Zahnradpaare machen den Rotor neunmal langsamer und sein Drehmoment entsprechend größer.'],
    ],
    noteTitle: 'Warum durch diesen Motor Öl fließt',
    note: 'Die meisten Motoren geben ihre Wärme nach außen an einen Wassermantel ab. Hier fließt Öl direkt durch den Stahl des Stators, spritzt auf das Kupfer und strömt durch den Rotor. So schafft ein kleiner Motor 200 kW.',
    hint: 'Schalte „Röntgen“ und „Starten“ ein: Du siehst das Feld in Rot und Blau, das Öl in Gold und die Ströme in den drei Schienen.',
  },
  parts: {
    gearcase: {
      name: 'Getriebegehäuse',
      material: 'Aluminiumdruckguss, Gummilager',
      what: 'Das Gussteil in der Mitte. An einer Seite ist der Motor angeschraubt, innen drehen sich die Zahnräder. Zwei Arme mit Gummilagern halten es im Auto.',
      purpose:
        'Es hält die drei Wellen in einer Flucht und leitet die Kräfte von Motor und Zahnrädern ins Auto. Ölpumpe, Filter und Wärmetauscher sitzen an seiner Unterkante.',
      note: 'Alles andere hängt an diesem Teil: der Motor auf der einen Seite, der Wechselrichter auf der anderen. Der andere Elektroantrieb auf dieser Seite trägt seinen Wechselrichter oben auf dem Motor.',
      wear: [
        ['Schlag beim Drücken oder Loslassen des Pedals', 'verschlissene Gummilager.'],
        ['Öl an der Trennfuge', 'undichte Dichtmasse oder lockere Schrauben.'],
      ],
    },
    motorcase: {
      name: 'Motorgehäuse',
      material: 'Aluminiumdruckguss',
      what: 'Ein schlichtes Rohr um den Stator. Außen kreuzen sich dünne Rippen wie ein Netz, und ein Schraubenkranz verbindet es mit dem Getriebegehäuse.',
      purpose:
        'Es hält den Stator gegen die vollen 400 Nm fest und schließt die Ölkanäle nach außen ab. Die gekreuzten Rippen versteifen es in jede Richtung und halten es leise.',
      note: 'In dieser Wand gibt es keine Kühlkanäle, denn das Öl im Stator übernimmt die Kühlung. Das macht das Gehäuse dünner und einfacher als eines mit Wassermantel.',
      wear: [
        ['Ölfilm unter dem Motor', 'defekte Dichtung an einem Rohrende.'],
        ['Lautes Heulen bei einer Drehzahl', 'lockere Schrauben lassen das Gehäuse schwingen.'],
      ],
    },
    endcover: {
      name: 'Motordeckel',
      material: 'Aluminiumdruckguss, Stahlschrauben',
      what: 'Der gewölbte Deckel am freien Ende des Motors. Seine Rippen gabeln sich zum Rand hin, und ein Arm trägt das dritte Lager.',
      purpose:
        'Er hält das hintere Rotorlager und einen Teil des Gewichts. Der runde Verschluss in der Mitte deckt den Lagesensor ab.',
      note: 'Mit drei weit entfernten Lagern lässt sich der Antrieb kaum verdrehen. Das ist wichtig, denn das volle Drehmoment ist im Bruchteil einer Sekunde nach dem Tritt aufs Pedal da.',
      wear: [
        ['Brummen an diesem Motorende', 'ausgeschlagener Lagersitz.'],
        ['Öl am runden Verschluss', 'defekter Dichtring.'],
      ],
    },
    stator: {
      name: 'Statorblechpaket',
      material: 'Gestapelte Elektrobleche',
      what: 'Der Eisenteil, der fest um den Rotor steht. Innen hat er 54 Nuten für das Kupfer, nahe der Außenseite 54 kleine Kanäle für Öl.',
      purpose:
        'Er führt das Magnetfeld zum Rotor, und seine Zähne nehmen die Drehkraft auf. Das Öl tritt an der Rille in der Mitte ein und fließt durch die Kanäle zu beiden Enden.',
      note: 'Das Öl berührt den Stahl genau dort, wo die Wärme entsteht. Der Stator misst nur 225 mm im Durchmesser und 134 mm in der Länge, etwa wie ein Kochtopf.',
      wear: [
        ['Weniger Leistung an langen Steigungen', 'Ölkanäle durch Schmutz oder altes Öl verstopft.'],
        ['Hohes Pfeifen, das mit dem Tempo wechselt', 'oft normal, wird es aber lauter, ist das Blechpaket locker.'],
      ],
    },
    windings: {
      name: 'Wicklungen',
      material: 'Runder Kupferlackdraht, Schnur, Papier',
      what: 'Bündel aus dünnem rundem Kupferdraht, die durch die Nuten laufen und an beiden Enden umbiegen. Schnur hält sie zusammen, Harz macht sie hart.',
      purpose:
        'Sie führen die drei Ströme, die das Drehfeld erzeugen. Drei dicke Enden in orangen Hüllen führen zum Wechselrichter. Öl spritzt auf die Bögen, die heißeste Stelle im Motor.',
      note: 'Viele dünne Drähte leiden bei hoher Drehzahl weniger unter den schnellen Strömen als wenige dicke Stäbe. Der andere Elektroantrieb hier nutzt flache Hairpins, wie auch neuere Ausführungen dieses Motors.',
      wear: [
        ['Plötzlich kein Antrieb, dazu eine Fehlermeldung', 'Kurzschluss zwischen zwei Drähten.'],
        ['Langsam sinkender Isolationswert', 'Lack durch Hitze und Vibration gealtert.'],
      ],
    },
    oilrings: {
      name: 'Ölsprühringe',
      material: 'Hitzebeständiger Kunststoff',
      what: 'Zwei leichte Kunststoffringe, je einer an jedem Ende des Stators. Kleine Düsen rundum zeigen nach innen auf das Kupfer.',
      purpose:
        'Sie fangen das Öl auf, das aus den Kanälen des Stators kommt, und sprühen es gleichmäßig auf die Wickelköpfe. Von dort tropft es ab und fließt zur Pumpe zurück.',
      note: 'Kunststoff leitet keinen Strom und darf deshalb nah am Kupfer unter Hochspannung sitzen. Ohne die Ringe liefe das Öl an einer Seite herab, und die oberen Wicklungen blieben trocken.',
      wear: [
        ['Überhitzungswarnung trotz genug Öl', 'verstopfte Düsen.'],
        ['Kunststoffteile im Filter', 'gebrochener Ring.'],
      ],
    },
    rotor: {
      name: 'Rotorblechpaket',
      material: 'Gestapelte Elektrobleche',
      what: 'Die Eisentrommel, die sich im Stator dreht. Sie besteht aus vier kurzen Paketen, und breite Schlitze unter der Oberfläche halten die Magnete.',
      purpose:
        'Sie führt das Feld der Magnete über einen Luftspalt von nur 0,7 mm. Der Zug an ihrem Umfang ist das Drehmoment des Motors.',
      note: 'Etwa die Hälfte der Arbeit leistet das bloße Eisen: Die Schlitze lassen Wege frei, die sich von selbst nach dem Feld ausrichten. Jedes Paket ist um 1,67° weitergedreht, damit der Motor sanft anläuft.',
      wear: [
        ['Schleifgeräusch', 'der Rotor berührt den Stator, meist nach einem Lagerschaden.'],
        ['Vibration, die mit dem Tempo zunimmt', 'der Rotor hat eine Unwucht.'],
      ],
    },
    magnets: {
      name: 'Permanentmagnete',
      material: 'Neodym, Eisen und Bor',
      what: 'Achtundvierzig flache Magnete, je zwei als breites V an jedem der sechs Pole, in vier Paketen. Jeder ist aus dünnen Scheiben verklebt.',
      purpose:
        'Sie geben dem Rotor ein starkes Feld, das keinen Strom braucht. So verliert der Motor bei gleichmäßiger Fahrt wenig Energie. Das Feld des Stators zieht sie mit.',
      note: 'Dünne verklebte Scheiben stoppen Wirbelströme, die einen massiven Magneten erhitzen würden. Zu viel Hitze schwächt einen Magneten für immer, deshalb kühlt Öl den Rotor von innen.',
      wear: [
        ['Weniger Drehmoment nach starker Überhitzung', 'die Magnete haben dauerhaft an Kraft verloren.'],
        ['Klappern oder Schäden im Motor', 'ein gebrochener Magnet hat sich gelöst.'],
      ],
    },
    shaft: {
      name: 'Rotorwelle & erstes Zahnrad',
      material: 'Gehärteter legierter Stahl, Endscheiben aus Aluminium',
      what: 'Eine weite Hohlwelle, im Rotor 70 mm dick. In ein Ende ist ein Zahnrad mit 31 schrägen Zähnen geschnitten.',
      purpose:
        'Sie gibt das Drehmoment des Rotors an das Getriebe weiter. Durch ihre Mitte fließt Öl, nimmt Wärme der Magnete auf und spritzt aus kleinen Löchern auf die Wicklungen.',
      note: 'Bei 18.000 U/min bewegt sich der Rand des Rotors mit etwa 500 km/h. Die kleinen Löcher in den Endscheiben dienen zum Auswuchten. Der Diesel auf dieser Seite schafft ein Viertel dieser Drehzahl.',
      wear: [
        ['Heulen unter Last', 'verschlissene oder ausgebrochene Zähne am ersten Zahnrad.'],
        ['Klicken beim Lastwechsel', 'zu viel Spiel im Getriebe.'],
      ],
    },
    bearings: {
      name: 'Rotorlager',
      material: 'Stahlringe, Keramikkugeln, Messingkäfige',
      what: 'Drei Kugellager: je eines an jedem Motorende und eines hinter dem ersten Zahnrad. Neben dem hinteren sitzt ein Kupferring mit feinen Borsten.',
      purpose:
        'Sie halten den Rotor in der Mitte des Luftspalts, der dünner ist als eine Kreditkarte. Die Borsten leiten Streuspannung von der Welle ins Gehäuse ab.',
      note: 'Frühe Antriebe dieser Art brauchten oft neue Lager, weil der Wechselrichter kleine Funken hindurchschickte. Keramikkugeln leiten keinen Strom und lösen das Problem.',
      wear: [
        [
          'Brummen oder Knurren, das mit dem Tempo steigt',
          'verschlissene Laufbahnen, oft mit feinen Riffeln durch Streuströme.',
        ],
        ['Metallstaub im Öl', 'ein Lager löst sich auf.'],
      ],
    },
    resolver: {
      name: 'Rotorlagesensor',
      material: 'Elektroblech, Kupferspulen',
      what: 'Eine Stahlscheibe mit drei Wellen am Ende der Welle. Sie dreht sich in einem festen Ring mit zwölf kleinen Spulen.',
      purpose:
        'Die Wellen verändern das Signal der Spulen. Daraus kennt der Wechselrichter jederzeit den Winkel des Rotors und kann das Feld genau davor setzen.',
      note: 'Für jedes Polpaar gibt es eine Welle, also wiederholt sich das Signal genau so oft wie der Strom. Der Sensor hat keine Kontakte, und nichts an ihm verschleißt.',
      wear: [
        ['Ruckeln oder gar kein Antrieb', 'Kabelbruch oder lockerer Stecker am Sensor.'],
        ['Weniger Leistung nach einer Reparatur', 'der Nullwinkel des Sensors wurde nicht neu eingestellt.'],
      ],
    },
    gearcover: {
      name: 'Getriebedeckel',
      material: 'Aluminiumdruckguss',
      what: 'Die zweite Hälfte des Getriebegehäuses. Außen hat sie einen eben gefrästen Rahmen für den Wechselrichter und einen offenen Sitz für eine Antriebswelle.',
      purpose:
        'Er hält die äußeren Enden der Wellen und das Öl im Getriebe. Der Rahmen schließt auch den Kühlkanal des Wechselrichters von unten.',
      note: 'Ein ovaler Tunnel führt durch beide Hälften. Hier laufen die Kupferschienen zum Motor, dicht an den Zahnrädern, aber vom Öl getrennt.',
      wear: [
        ['Öl an der Antriebswelle', 'verschlissener Wellendichtring.'],
        ['Kühlmittel unter dem Wechselrichter', 'beschädigte Dichtung am Rahmen.'],
      ],
    },
    countershaft: {
      name: 'Zwischenwelle',
      material: 'Einsatzgehärteter Stahl, Kegelrollenlager',
      what: 'Eine Hohlwelle mit einem großen Zahnrad mit 81 Zähnen und einem kleinen mit 24 Zähnen. Sie sitzt zwischen Rotor und Achse.',
      purpose:
        'Das große Rad wird vom Rotor angetrieben und dreht 2,6-mal langsamer. Das kleine gibt die Kraft an den Achsantrieb weiter, langsamer und mit mehr Drehmoment.',
      note: 'Schräge Zähne laufen leise, drücken aber zur Seite. Beide Räder sind gleich geneigt, sodass sich die Kräfte teils aufheben. Ohne Motorgeräusch würde man selbst kleine Fehler hören.',
      wear: [
        ['Heulen bei einer bestimmten Geschwindigkeit', 'verschlissene Zahnflanken.'],
        ['Rumpeln, das dem Fahrtempo folgt', 'verschlissene Rollenlager.'],
      ],
    },
    differential: {
      name: 'Achsantrieb & Differenzial',
      material: 'Gehärtete Stahlzahnräder, Korb aus Gusseisen',
      what: 'Das größte Zahnrad, mit 83 Zähnen, an einen Korb geschraubt. Sechs Kegelräder darin verbinden es mit den beiden Antriebswellen.',
      purpose:
        'Es gibt den Rädern bis zu etwa 3.600 Nm. In der Kurve legt das äußere Rad mehr Weg zurück. Die Kegelräder lassen es schneller drehen, während beide weiter ziehen.',
      note: 'Hier teilen sich vier kleine Kegelräder die Last statt der zwei im anderen Elektroantrieb auf dieser Seite. Eine Parksperre gibt es nicht: In Stellung P halten elektrische Bremsen die Hinterräder.',
      wear: [
        ['Schlag beim Anfahren', 'zu viel Spiel in den Kegelrädern.'],
        ['Heulen beim Ausrollen', 'verschlissener Achsantrieb oder lockere Lager.'],
      ],
    },
    baffle: {
      name: 'Ölleitschale',
      material: 'Hitzebeständiger Kunststoff',
      what: 'Eine leichte Kunststoffschale um das große Rad des Achsantriebs. Offen ist sie nur dort, wo das kleine Zahnrad eingreift.',
      purpose:
        'Sie verhindert, dass das große Rad im Öl planscht, was Reichweite kosten würde. Das Öl, das die Zähne abschleudern, läuft an der Schale entlang zu den oberen Lagern.',
      note: 'Ein Zahnrad, das durch Öl watet, wirkt wie ein Rührer und macht aus Energie Wärme. Dieses einfache Teil spart auf jeder Fahrt Energie und wiegt fast nichts.',
      wear: [
        ['Klappern oder Schleifen nahe den Rädern', 'lose oder gebrochene Schale.'],
        ['Etwas höherer Verbrauch', 'zu viel Öl nach einer Wartung wirkt, als fehlte die Schale.'],
      ],
    },
    outputs: {
      name: 'Antriebswellen & Gelenke',
      material: 'Gehärteter Stahl, Gummimanschetten',
      what: 'Zwei Wellen, die zu den Hinterrädern führen, hier kurz abgeschnitten. Jede beginnt mit einem Gelenk unter einer gefalteten Gummimanschette.',
      purpose:
        'Sie bringen das Drehmoment zu den Rädern. Die Gelenke lassen die Wellen schwenken und ihre Länge ändern, wenn die Räder über Unebenheiten auf und ab gehen.',
      note: 'Der Motor liegt neben der Achse, nicht auf ihr, daher läuft eine Welle dicht am Motorgehäuse vorbei. So bleibt der Antrieb flach, und darüber ist Platz für den Kofferraum.',
      wear: [
        ['Klicken oder Schütteln bei voller Leistung', 'verschlissenes Gelenk.'],
        ['Fett an der Innenseite des Rads', 'gerissene Gummimanschette.'],
      ],
    },
    oilpump: {
      name: 'Elektrische Ölpumpe',
      material: 'Aluminium, Stahl, Kunststoffstecker',
      what: 'Eine kleine Pumpe mit eigenem Elektromotor und eigener Elektronik, unter dem Motor an das Getriebegehäuse geschraubt.',
      purpose:
        'Sie pumpt dieselben wenigen Liter Öl immer im Kreis: durch Filter und Wärmetauscher, dann durch Stator und Rotor und über die Zahnräder.',
      note: 'Sie läuft nur so schnell wie nötig, auch wenn das Auto steht. Die Pumpe des Diesels hängt an der Kurbelwelle und dreht sich, ob Öl gebraucht wird oder nicht.',
      wear: [
        ['Überhitzungswarnung bei harter Fahrt', 'schwache Pumpe.'],
        ['Summen bei stehendem Auto', 'normal, solange das Öl noch heiß ist.'],
      ],
    },
    heatexchanger: {
      name: 'Wärmetauscher & Ölfilter',
      material: 'Gelötete Aluminiumplatten, Stahldose, Papier',
      what: 'Ein Stapel dünner Platten an der Seite und daneben die schwarze Dose des Ölfilters.',
      purpose:
        'Öl fließt in jedem zweiten Spalt zwischen den Platten, Kühlmittel in den anderen. Die Wärme geht durch das dünne Metall, ohne dass sich beide mischen. Der Filter hält Metallstaub der Zahnräder zurück.',
      note: 'Im Winter geht es auch umgekehrt: Der Motor kann absichtlich Wärme erzeugen, und das Kühlmittel bringt sie zur Batterie oder in den Innenraum.',
      wear: [
        ['Milchiges Öl', 'durch ein Leck zwischen den Platten gerät Kühlmittel ins Öl.'],
        ['Öldruckwarnung', 'verstopfter Filter.'],
      ],
    },
    phasebars: {
      name: 'Phasenschienen & Stromsensoren',
      material: 'Kupfer, orange Isolierung, Eisenringe',
      what: 'Drei flache Kupferschienen, die vom Wechselrichter an den Zahnrädern vorbei zum Motor führen. Zwei davon stecken in schwarzen Eisenringen.',
      purpose:
        'Sie führen die drei Wechselströme, bei voller Leistung viele Hundert Ampere. Die Ringe messen den Strom, ohne die Schiene zu berühren.',
      note: 'Zwei Sensoren genügen für drei Schienen: Die Summe der Ströme ist immer null, also berechnet die Platine den dritten. Mit „Röntgen“ siehst du sie pulsieren.',
      wear: [
        ['Fehlermeldung und weniger Leistung', 'defekter Stromsensor.'],
        ['Schmorspuren an einer Schraube', 'lockere Verbindung, die unter Last heiß wird.'],
      ],
    },
    invertercase: {
      name: 'Wechselrichtergehäuse',
      material: 'Aluminiumdruckguss',
      what: 'Die flache Wanne am Ende des Getriebegehäuses. Ihr Boden trägt unten 240 ovale Stifte, die vom Kühlmittel umspült werden.',
      purpose:
        'Es trägt die Elektronik und führt ihre Wärme ab. Die Stifte sitzen genau unter den Leistungsmodulen und geben dem Kühlmittel mehr Fläche.',
      note: 'Zwölf Schrauben halten es, dazu eine Dichtung, die nur einmal verwendet werden darf. Der ganze Wechselrichter lässt sich tauschen, ohne Motor oder Getriebe zu öffnen.',
      wear: [
        ['Isolationswarnung nach Regen oder Wäsche', 'Wasser ist durch eine Dichtung oder die Entlüftung gedrungen.'],
        ['Leistung sinkt kurz nach dem Losfahren', 'zu wenig Kühlmittel oder Luft an den Stiften.'],
      ],
    },
    sicmodules: {
      name: 'Siliziumkarbid-Module',
      material: 'Chips aus Siliziumkarbid, Kupfer, schwarzes Harz',
      what: 'Vierundzwanzig kleine schwarze Module in zwei Reihen. Für jede Phase verbinden vier nebeneinander mit Plus und vier mit Minus.',
      purpose:
        'Sie schalten die Batteriespannung tausende Male pro Sekunde ein und aus. Die Länge der Pulse formt die drei glatten Ströme für den Motor. Beim Bremsen schicken sie Strom zurück.',
      note: 'Siliziumkarbid verliert beim Schalten viel weniger Energie als gewöhnliches Silizium. Diese Art Auto nutzte es als erste in großer Zahl, und viele kleine Module verteilen die Wärme besser als drei große.',
      wear: [
        ['Plötzlicher Stillstand mit Fehlermeldung', 'ein Modul ist defekt, der Wechselrichter hat abgeschaltet.'],
        ['Fehler nur bei Hitze', 'schlechter Wärmekontakt unter einem Modul.'],
      ],
    },
    busbars: {
      name: 'Stromschienen des Wechselrichters',
      material: 'Kupferblech, Isolierfolie',
      what: 'Zwei dünne Kupferbleche übereinander mit oranger Folie dazwischen und drei breite Schienen, die zu den Phasenschienen führen.',
      purpose:
        'Die Bleche bringen Plus und Minus vom Kondensator zu allen 24 Modulen. Die breiten Schienen sammeln den Strom jeder Phase und geben ihn an den Motor weiter.',
      note: 'Der Strom in den beiden Blechen fließt in entgegengesetzte Richtungen, sodass sich ihre Magnetfelder aufheben. Das verhindert Spannungsspitzen, die die Module zerstören könnten.',
      wear: [
        ['Weniger Leistung und Brandgeruch', 'überhitzte Schweißverbindung.'],
        ['Isolationswarnung', 'beschädigte Folie zwischen den Blechen.'],
      ],
    },
    capacitor: {
      name: 'Zwischenkreiskondensator',
      material: 'Metallisierte Kunststofffolie, Kupferanschlüsse',
      what: 'Der lange schwarze Block neben den Modulen mit einer Reihe von Kupferanschlüssen. Er speichert 550 µF bei bis zu 430 V.',
      purpose:
        'Er liefert die scharfen Strompulse, die die Module brauchen. So sehen die Batterie und ihre langen Kabel nur einen gleichmäßigen Strom.',
      note: 'Er glättet Strom, wie ein Schwungrad die Takte eines Motors glättet. Nach dem Abschalten bleibt er geladen und muss entladen werden, bevor hier jemand arbeitet.',
      wear: [
        ['Pfeifen und sinkende Leistung', 'gealterter Kondensator mit weniger Kapazität.'],
        ['Fehler gleich nach dem Einschalten', 'die Spannung baut sich nicht wie erwartet auf.'],
      ],
    },
    controlboard: {
      name: 'Steuerplatine',
      material: 'Leiterplatte aus Glasfaser, Kupferbahnen',
      what: 'Die grüne Platine über den Modulen. Der Prozessor sitzt auf der freien Seite, sechs Treiber mit kleinen Trafos genau über den Modulen, die sie schalten.',
      purpose:
        'Sie liest Pedal, Rotorwinkel und Ströme und berechnet tausende Male pro Sekunde das beste Feld. Jeder Treiber schaltet vier Module im selben Augenblick.',
      note: 'Ihr seltsamer Umriss lässt Platz für den Kondensator und die Schrauben. Fast alles sitzt auf dieser einen Platine, das spart Stecker und Kabel, die ausfallen könnten.',
      wear: [
        ['Mehrere Fehlermeldungen ohne Zusammenhang', 'Feuchtigkeit oder Korrosion am Stecker.'],
        ['Antrieb lässt sich nicht einschalten', 'defekte Platine oder abgebrochenes Software-Update.'],
      ],
    },
    invertercover: {
      name: 'Wechselrichterdeckel',
      material: 'Aluminiumguss, Gummidichtung',
      what: 'Der dunkle Deckel mit dem gelben Warnzeichen. Seine Rippen laufen wie ein Fächer von der Ecke mit der Entlüftung aus.',
      purpose:
        'Er schützt die Elektronik vor Wasser und Staub und hält Funkstörungen zurück. Die Entlüftung gleicht den Luftdruck aus, wenn es innen warm und wieder kalt wird.',
      note: 'Hinter diesem Deckel liegen 350 V an, die töten können. Nur geschulte Leute dürfen ihn öffnen, nachdem sie die Batterie getrennt und die Spannungsfreiheit geprüft haben.',
      wear: [
        ['Kondenswasser unter dem Deckel', 'verstopfte Entlüftung oder beschädigte Dichtung.'],
        ['Funkstörungen', 'schlechter Kontakt zwischen Deckel und Gehäuse.'],
      ],
    },
    connectors: {
      name: 'Hochvoltkabel & Stecker',
      material: 'Kupfer, orange Silikonisolierung',
      what: 'Zwei dicke orange Kabel von der Batterie mit ihrem Stecker und ein kleiner schwarzer Stecker für Signale und 12 V.',
      purpose:
        'Die orangen Kabel bringen bis zu etwa 600 A Gleichstrom und nehmen ihn beim Bremsen wieder mit. Der schwarze Stecker verbindet den Wechselrichter mit dem übrigen Auto.',
      note: 'Orange bedeutet im Auto immer Hochspannung. Eine kleine Sprengladung kann die Batterie nach einem Unfall in Tausendstelsekunden abtrennen.',
      wear: [
        ['Isolationswarnung', 'durchgescheuertes Kabel oder Wasser im Stecker.'],
        ['Geschmolzener Kunststoff am Stecker', 'lockerer Kontakt, der überhitzt ist.'],
      ],
    },
    coolant: {
      name: 'Kühlmittelschläuche',
      material: 'Gummi mit Gewebe, Stahlschellen',
      what: 'Drei Schläuche: einer zum Wechselrichter, einer von dort hinunter zum Wärmetauscher und einer zurück zum Kühler.',
      purpose:
        'Sie führen das Kühlmittel erst an der Elektronik und dann am Öl vorbei. Weil sie biegsam sind, machen sie die Bewegung des Antriebs in seinen Gummilagern mit.',
      note: 'Kühlmittel gelangt nie in Motor oder Getriebe, dort fließt nur Öl. Deshalb genügen drei Schläuche, und ein Leck kann die Wicklungen nicht erreichen.',
      wear: [
        ['Kühlmittelpfütze unter dem Auto', 'verhärteter Schlauch oder lockere Schelle.'],
        ['Gluckern nach einer Reparatur', 'Luft ist im Kreislauf geblieben.'],
      ],
    },
    harness: {
      name: 'Kabelbaum des Antriebs',
      material: 'Kupferleitungen, Wellrohr aus Kunststoff, abgedichtete Stecker',
      what: 'Das Bündel dünner Leitungen, das den Wechselrichter mit Sensoren, Ölpumpe und Auto verbindet. Es beginnt am schwarzen Stecker oben auf dem Wechselrichter, läuft am Motor entlang bis zum Motordeckel und unter dem Motor hindurch zur Pumpe.',
      purpose:
        'Er führt Signale und 12 V, niemals Hochvolt. Die dicken orangen Kabel nehmen einen eigenen Weg, weil ihr schnell wechselnder Strom die schwachen Signale stören würde. Das Wellrohr hält die Leitungen von Kanten und heißem Metall fern.',
      note: 'Außen gibt es nur wenige Leitungen, denn die Sensoren für Strom, Spannung und Module sitzen direkt neben der Steuerplatine. Der Diesel auf dieser Seite braucht für Einspritzdüsen und Abgas einen viel größeren Kabelbaum.',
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
