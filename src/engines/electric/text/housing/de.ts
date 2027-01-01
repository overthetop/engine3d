import type { ElectricText } from '../../catalog';

export const housing = {
  housing: {
    name: 'Statorgehäuse',
    material: 'Aluminium-Druckguss',
    what: 'Ein glattes Aluminiumrohr um den Stator. In seiner Wand laufen lange Kühlkanäle von einem Ende zum anderen.',
    purpose:
      'Es hält den Stator gegen das volle Drehmoment und gibt dessen Wärme an das Kühlmittel ab. Die Deckel an beiden Enden lenken das Kühlmittel um und schließen die Kanäle.',
    note: 'Der Block eines Diesels muss brennendes Gas aushalten. Hier brennt nichts, deshalb genügt ein dünnes Rohr, dessen Wand vor allem kühlt.',
    wear: [
      ['Kühlmittelstand sinkt ohne sichtbares Leck', 'eine undichte Fuge an einem der beiden Rohrenden.'],
      ['Isolationswarnung im Kombiinstrument', 'Kühlmittel hat die Wicklung erreicht.'],
    ],
    service: ['Wartungsplan von Volkswagen: Kühlmittelstand und Frostschutz alle 2 Jahre prüfen.'],
  },
  tiebolts: {
    name: 'Zuganker',
    material: 'Stahl',
    what: 'Lange Schrauben außen am Statorgehäuse. Sie reichen vom Lagerschild am freien Ende bis zum Zwischengehäuse am Getriebe.',
    purpose:
      'Sie spannen drei Gussteile zusammen wie ein Sandwich. Ihr Zug hält die abgedichteten Fugen geschlossen und beide Rotorlager in einer Linie.',
    note: 'Ein Verbrennungsmotor hält so seinen Zylinderkopf fest. Hier müssen die Schrauben nur abdichten und Drehmoment aufnehmen, keinen Verbrennungsdruck.',
    wear: [
      ['Feuchte Linie am Ende des Statorgehäuses', 'verlorene Spannung oder beschädigte Dichtmasse.'],
      ['Weiße Kruste um einen Schraubenkopf', 'Salzwasser zwischen Stahl und Aluminium.'],
    ],
  },
  shield: {
    name: 'Lagerschild',
    material: 'Aluminium-Druckguss',
    what: 'Der Deckel am freien Ende des Motors. Er trägt ein Rotorlager und hat eine tiefe Kammer für alle elektrischen Anschlüsse.',
    purpose:
      'Er zentriert den Rotor im Stator und leitet Kühlmittel vom Wechselrichter in das Gehäuse. Durch den Hals oben kommen die drei Phasenschienen.',
    note: 'Früher saß in so einem Deckel nur ein Lager. Hier ersetzt er auch ein Kabel: Wechselrichter und Motor sind direkt verbunden, ohne orange Phasenleitungen außen.',
    wear: [
      ['Heulen, das mit dem Tempo steigt', 'ein verschlissenes Lager in diesem Deckel.'],
      ['Isolationswarnung nach Arbeiten am Wechselrichter', 'eine nicht wieder richtig abgedichtete Fuge.'],
    ],
    service: [
      'Volkswagen SSP 811213: Waren Wechselrichter und Motor getrennt, ist beim Zusammenbau eine Dichtheitsprüfung nötig.',
    ],
  },
  shieldcover: {
    name: 'Anschlussdeckel',
    material: 'Aluminium-Druckguss',
    what: 'Der Deckel über der Kammer im Lagerschild. Dahinter liegen die Phasenanschlüsse und die Stecker der beiden Motorsensoren.',
    purpose:
      'Er hält Wasser, Staub und Finger von Hochvolt-Teilen fern. Öffne ihn erst, wenn eine Fachkraft das System abgeschaltet und Spannungsfreiheit gemessen hat.',
    note: 'Am Verbrennungsmotor verdeckt so ein Deckel den Zahnriemen. Hier verdeckt er bis zu 450 V, die ohne jede Warnung töten können.',
    wear: [
      ['Feuchtigkeit in der Kammer', 'eine alte oder gerissene Dichtraupe.'],
      ['Spuren einer früheren Reparatur', 'erst die Geschichte des Autos klären, dann weiterarbeiten.'],
    ],
    service: [
      'Volkswagen SSP 811213: Deckel über Hochvolt-Teilen haben codierte Schrauben und dürfen im normalen Service nicht geöffnet werden.',
    ],
  },
  sealant: {
    name: 'Dichtmasse',
    material: 'Silikonkautschuk',
    what: 'Dünne schwarze Raupen in den Fugen an beiden Enden des Statorgehäuses und unter dem Anschlussdeckel.',
    purpose:
      'Sie ersetzen Dichtungen aus Papier oder Gummi. Die Paste füllt die Fuge, härtet an der Luft aus und hält Kühlmittel innen und Wasser außen.',
    note: 'Ein Roboter legt so eine Raupe schnell und genau. Von Hand müssen beide Flächen vorher sauber, trocken und fettfrei sein.',
    wear: [
      ['Schwitzendes Kühlmittel an einer Fuge', 'eine Lücke in der Raupe oder alte Reste darunter.'],
      ['Lose Silikonfäden im Inneren', 'zu viel Dichtmasse.'],
    ],
    service: ['Zerlegung eines ID.4 durch Munro: Zwischen den Gehäusen sitzt Dichtmasse statt fertiger Dichtungen.'],
  },
  midcase: {
    name: 'Zwischengehäuse',
    material: 'Aluminium-Druckguss',
    what: 'Das Gussteil zwischen Motor und Zahnrädern. Eine Seite schließt das Statorgehäuse, die andere ist das halbe Getriebegehäuse.',
    purpose:
      'Es hält das mittlere Rotorlager und je ein Lager der Getriebewellen. Das Kühlmittel verlässt den Motor durch den Anschluss oben.',
    note: 'Bei älteren Elektromotoren ist das Getriebe angeschraubt. Hier teilen sich beide eine Wand. Das spart Gewicht und hält die Wellen kurz.',
    wear: [
      ['Öl im Motor', 'eine verschlissene Dichtung um die Rotorwelle in dieser Wand.'],
      ['Risse an einem Haltefuß', 'ein harter Stoß oder ein verschlissenes Gummilager.'],
    ],
  },
  coolantlink: {
    name: 'Kühlmittel-Steckrohr',
    material: 'Aluminium, Gummidichtungen',
    what: 'Ein kurzes Rohr mit zwei Dichtringen zwischen Wechselrichter und Lagerschild. Man sieht es erst, wenn der Wechselrichter abgenommen ist.',
    purpose:
      'Es leitet das Kühlmittel von der Elektronik hinunter in den Motor. Die Gummiringe gleichen kleine Bewegungen und Toleranzen aus.',
    note: 'Ein Diesel braucht dafür mehrere Schläuche. Hier stecken die beiden Gehäuse ineinander, also kann sich keine Schelle lösen.',
    wear: [
      ['Pfütze zwischen Wechselrichter und Motor', 'ein eingeschnittener Dichtring.'],
      ['Kühlmittelstand sinkt nach Arbeiten am Wechselrichter', 'ein Ring wurde verdreht oder zweimal verwendet.'],
    ],
  },
  inlet: {
    name: 'Kühlmittel-Zulauf',
    material: 'Gummischlauch, Stahlschellen',
    what: 'Der Schlauch, der kühle Flüssigkeit von der Front des Autos zum Anschluss am Wechselrichter bringt.',
    purpose:
      'Er versorgt zuerst die Elektronik, denn sie verträgt am wenigsten Hitze. Danach kühlt dieselbe Flüssigkeit den Motor.',
    note: 'Im Schlauch eines Verbrennungsmotors ist die Flüssigkeit fast kochend heiß. Dieser Kreis bleibt viel kühler, doch Luft darin schadet genauso.',
    wear: [
      ['Leistung fällt an langen Steigungen', 'Luft im Kreislauf, ein geknickter Schlauch oder eine schwache Pumpe.'],
      ['Süßlicher Geruch oder farbige Tropfen', 'lose Schelle oder rissiger Schlauch.'],
    ],
    service: [
      'Zerlegung eines ID.4 durch Munro: Das Kühlmittel fließt erst durch den Wechselrichter, dann durch Lagerschild und Motor.',
    ],
  },
  outlet: {
    name: 'Kühlmittel-Ablauf',
    material: 'Kunststoffbogen, Gummischlauch',
    what: 'Ein schwarzer Bogen oben auf dem Zwischengehäuse mit dem Schlauch, der das warme Kühlmittel zurückführt.',
    purpose:
      'Er leitet die Wärme von Wechselrichter und Motor ab. Das Auto kann sie nutzen oder vorn im Kühler abgeben.',
    note: 'Er sitzt hoch. So steigen Luftblasen im Motor zu ihm auf und verschwinden mit dem Strom, statt sich über der Wicklung zu sammeln.',
    wear: [
      ['Gluckern nach dem Befüllen', 'noch Luft im Kreislauf.'],
      ['Riss am Fuß des Bogens', 'spröder Kunststoff oder ein unachtsam angesetzter Hebel.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
