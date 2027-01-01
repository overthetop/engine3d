import type { BmwText } from '../../catalog';

export const fuelAir = {
  coils: {
    name: 'Zündspulen',
    material: 'Sechs Stabzündspulen',
    what: 'Sechs schlanke Spulen im Kanal des Ventildeckels, jede direkt auf ihre Zündkerze gesteckt.',
    purpose:
      'Jede macht aus den 12 V des Autos etwa 30.000 V für einen Funken, genau dann, wenn ihr Zylinder ihn braucht.',
    note: 'Jeder Zylinder hat seine eigene Spule, so kann das Steuergerät die Zündung für jeden einzeln ändern. Der Diesel braucht keine: Dort zündet die heiße Luft den Kraftstoff.',
    wear: [
      ['Schütteln unter Last', 'Spule mit Riss. Zwei tauschen und sehen, ob der Fehler mitwandert.'],
      ['Fehler kehrt nach neuer Kerze zurück', 'Öl im Schacht schädigt das Gummi.'],
    ],
    service: ['Zum Ausbau die Lasche des Steckers anheben, die Spule etwas drehen und gerade nach oben ziehen.'],
  },
  plugs: {
    name: 'Zündkerzen',
    material: 'Zwei Masseelektroden',
    what: 'Sechs Kerzen in der Mitte der Brennräume, am Boden tiefer Schächte.',
    purpose:
      'Der Funke springt kurz bevor der Kolben oben ist. So erreicht der Druck seinen Höchstwert, wenn der Kolben schon abwärts läuft.',
    note: 'Der Funke kann zwischen zwei Elektroden wählen, darum verschleißen sie langsamer als eine einzelne.',
    wear: [
      ['Aussetzer und Schütteln', 'verschlissene oder gerissene Kerze.'],
      ['Weiße Spitze mit Blasen', 'Der Zylinder läuft zu mager oder zu heiß.'],
    ],
    service: [
      'BMWs Schulungsunterlage nennt die NGK DCPR8EKP.',
      'Die Schächte vorher mit Druckluft ausblasen, damit nichts in den Zylinder fällt.',
    ],
  },
  injectors: {
    name: 'Einspritzventile',
    material: 'Sechs Ventile mit je vier Löchern',
    what: 'Sechs Magnetventile über den Einlasskanälen, zwischen Kraftstoffleiste und Drosselklappen.',
    purpose:
      'Jedes spritzt einmal pro Arbeitsspiel auf die heißen Einlassventile. Dort verdampft der Kraftstoff, bevor er in den Zylinder gelangt.',
    note: 'Der Diesel braucht bis zu 2.000 bar, weil er direkt in heiße, verdichtete Luft einspritzt. Hier reichen 5 bar.',
    wear: [
      ['Langes Orgeln nach einer Pause', 'Ein Einspritzventil tropft.'],
      ['Ein Zylinder zu mager', 'verstopftes Einspritzventil.'],
    ],
    service: [
      'Beide Gummiringe jedes Ventils erneuern und mit etwas Öl benetzen.',
      'Der Kraftstoffdruck beträgt 5 bar. Vor dem Öffnen der Leiste abbauen.',
    ],
  },
  rail: {
    name: 'Kraftstoffleiste',
    material: 'Metallrohr, kein Rücklauf',
    what: 'Ein Vierkantrohr, das am Motor entlangläuft und die sechs Einspritzventile versorgt.',
    purpose:
      'Sie gibt allen Einspritzventilen den gleichen Druck. Ihr Volumen glättet die kleinen Stöße beim Öffnen und Schließen.',
    note: 'Kraftstoff fließt nur hinein und nie zurück. Der Regler sitzt mit dem Filter unter dem Auto, darum erwärmt der heiße Motor den Tank nicht.',
    wear: [
      ['Geruch nach Kraftstoff', 'undichter Ring an einem Einspritzventil.'],
      ['Schwacher Durchzug bei hoher Drehzahl', 'Kraftstoffdruck und Filter prüfen.'],
    ],
    service: [
      'Druck: 5 bar.',
      'Der Regler ist Teil des Kraftstofffilters unter dem linken Vordersitz, und auch der Prüfanschluss sitzt dort.',
    ],
  },
  throttles: {
    name: 'Sechs Einzeldrosselklappen',
    material: 'Aluminium-Druckguss, Klappen aus Messing',
    what: 'Sechs kurze Rohre mit je einer runden Klappe, eins für jeden Zylinder, an die Einlassseite des Kopfs geschraubt.',
    purpose:
      'Die Klappen bestimmen, wie viel Luft der Motor bekommt und damit seine Leistung. Zwischen ihnen und den Ventilen ist kaum Luft, die die Antwort verzögert.',
    note: 'Die meisten Motoren haben eine Drosselklappe weit weg von den Ventilen. Mit sechs antwortet der Motor sofort auf das Pedal.',
    wear: [
      ['Unruhiger Leerlauf', 'Die Klappen laufen nicht mehr gleich.'],
      ['Zischen', 'Falschluft an einem Flansch oder einer Manschette.'],
    ],
    service: [
      'Nach einer Reparatur müssen alle sechs synchronisiert werden, damit jeder Zylinder im Leerlauf gleich viel Luft bekommt.',
      'Offene Kanäle sofort abdecken.',
    ],
  },
  linkage: {
    name: 'Drosselklappengestänge',
    material: 'Stahlwelle, Stangen mit Kugelköpfen',
    what: 'Eine lange Welle unter den Drosselklappen mit einem Hebel und einer kleinen Stange für jede von ihnen.',
    purpose:
      'Der Motor dreht die Welle, und die Stangen öffnen alle sechs Klappen zugleich. An jeder zieht eine Feder zurück auf zu.',
    note: 'Die Einstellschrauben an den Hebeln bringen die sechs Klappen in Gleichlauf. Sie dienen nur dem Synchronisieren, nicht der Leerlaufdrehzahl.',
    wear: [
      ['Unruhiger Leerlauf, der kommt und geht', 'verschlissene Gelenke.'],
      ['Klappen schließen langsam', 'Schmutz an der Welle.'],
    ],
    service: ['Die Einstellschrauben nur anfassen, wenn sich die Luft jedes Zylinders messen lässt.'],
  },
  throttlemotor: {
    name: 'Drosselklappensteller',
    material: 'Elektromotor mit Getriebe',
    what: 'Ein Elektromotor mit flachem Getriebegehäuse, unter den Drosselklappen der Zylinder 4 und 5.',
    purpose: 'Er dreht die gemeinsame Welle nach dem Befehl des Steuergeräts. Einen Seilzug vom Pedal gibt es nicht.',
    note: 'Er öffnet alle Klappen in etwa 0,11 s ganz. Die Sport-Taste macht das Pedal empfindlicher, der Motor bleibt derselbe.',
    wear: [
      ['Weniger Leistung und eine Warnleuchte', 'verschlissene Kunststoffzahnräder.'],
      ['Fehlercode zur Klappenstellung', 'Die beiden Sensoren widersprechen sich.'],
    ],
    service: [
      'Er ist erst bei abgenommenem Luftsammler erreichbar.',
      'Nach einem Austausch muss das Steuergerät die Anschläge neu lernen.',
    ],
  },
  idlevalve: {
    name: 'Leerlaufsteller',
    material: 'Drehschieber mit Elektromotor',
    what: 'Ein kleines Ventil unter den Drosselklappen der Zylinder 2 und 3, mit einem Schlauch zum Luftsammler und einem zum Luftrohr.',
    purpose:
      'Im Leerlauf sind die sechs Klappen zu. Dieses Ventil lässt gerade so viel Luft an ihnen vorbei, dass die Drehzahl hält.',
    note: 'Bei einer einzigen Drosselklappe kann die Klappe das selbst. Sechs Klappen lassen sich nicht fein genug stellen.',
    wear: [
      ['Motor geht an der Ampel aus', 'Der Schieber klemmt.'],
      ['Leerlauf zu hoch', 'Falschluft an einem der beiden Schläuche.'],
    ],
    service: ['Reinigen hilft oft. Nichts in den Elektromotor tropfen lassen.'],
  },
  airpipe: {
    name: 'Leerlaufluftrohr',
    material: 'Kunststoffrohr mit sechs Schläuchen',
    what: 'Ein Rohr über den Drosselklappen mit je einem kurzen Schlauch für jede von ihnen.',
    purpose:
      'Es verteilt die Luft des Leerlaufstellers gleichmäßig auf die sechs Zylinder, hinter ihre geschlossenen Klappen.',
    note: 'Hier zählt schon ein kleiner Riss: Im Leerlauf lebt der ganze Motor von der Luft aus diesem Rohr.',
    wear: [
      ['Hoher oder unruhiger Leerlauf', 'gerissener Schlauch.'],
      ['Pfeifen nach einer Reparatur', 'Ein Schlauch wurde nicht aufgesteckt.'],
    ],
    service: ['Bei abgenommenem Luftsammler alle sechs Schläuche prüfen. Hitze macht sie spröde.'],
  },
  boots: {
    name: 'Ansaugmanschetten',
    material: 'Gummi mit Stahlschellen',
    what: 'Sechs Gummimanschetten zwischen Luftsammler und Drosselklappen, mit einer Schelle an jedem Ende.',
    purpose: 'Sie dichten die Verbindungen ab und halten Schwingungen des Motors vom Luftsammler fern.',
    note: 'BMW verwendet Schellen, die nur einmal passen. Eine Spezialzange kneift sie zu, und zum Ausbau werden sie aufgeschnitten.',
    wear: [
      ['Zischen und hoher Leerlauf', 'Eine gerissene Manschette zieht Falschluft.'],
      ['Schwacher Durchzug', 'Eine Manschette ist abgerutscht.'],
    ],
    service: [
      'Jedes Mal neue Schellen einbauen.',
      'Die Manschetten wurden im Oktober 2004 geändert. Alte und neue vor dem Mischen vergleichen.',
    ],
  },
  plenum: {
    name: 'Luftsammler',
    material: 'Geformter Kunststoff, ein Stück',
    what: 'Der große schwarze Kasten neben dem Zylinderkopf. Die Luft tritt vorn ein und verteilt sich auf sechs Zylinder.',
    purpose:
      'Er ist ein Vorrat ruhiger Luft. Saugt ein Zylinder an, gleicht der Kasten den Sog aus, und der nächste findet den gleichen Druck.',
    note: 'Ein Turbomotor wie der Diesel braucht ein kräftiges Saugrohr aus Metall. Dieser Motor saugt frei, darum genügt leichter Kunststoff, der auch kühler bleibt.',
    wear: [
      ['Pfeifen im Leerlauf', 'Leck am Kasten oder an seinen Schläuchen.'],
      ['Öl im Kasten', 'Der Ölabscheider ist verbraucht.'],
    ],
    service: [
      'Er muss für die meisten Arbeiten auf dieser Seite ab: Drosselklappen, Einspritzventile, Leerlaufsteller und Anlasser.',
      'Er ruht auf drei Gummilagern.',
    ],
  },
  funnels: {
    name: 'Ansaugtrichter',
    material: 'Kunststoff, hier als poliertes Metall gezeigt',
    what: 'Sechs Trichter im Luftsammler. Im echten Motor sind sie angeformt und lassen sich nicht ausbauen.',
    purpose:
      'Die weite Öffnung lässt die Luft ohne Wirbel einströmen. Eine Druckwelle im Rohr schiebt dann zusätzliche Luft in den Zylinder.',
    note: 'Die Länge des Rohrs entscheidet, bei welcher Drehzahl diese Welle am meisten hilft. Hier ist es kurz, passend für hohe Drehzahlen.',
    wear: [
      ['Schwacher Durchzug bei sauberem Motor', 'Etwas verstopft eine Öffnung.'],
      ['Klappern im Luftsammler', 'ein loses Teil, das in keinen Zylinder gelangen darf.'],
    ],
    service: [
      'Sie sind nur zur Erklärung einzeln gezeigt. Ein beschädigter Trichter bedeutet einen neuen Luftsammler.',
    ],
  },
  inlet: {
    name: 'Ansaug-Faltenbalg',
    material: 'Gummi mit zwei Schellen',
    what: 'Das gefaltete Gummirohr zwischen Luftmassenmesser und Luftsammler.',
    purpose:
      'Es führt die gemessene Luft zum Motor. Dank der Falten kann sich der Motor bewegen, während der Luftfilter stillsteht.',
    note: 'Alle Luft ist hier schon gezählt. Luft, die durch einen Riss eindringt, ist es nicht, und das Gemisch wird zu mager.',
    wear: [
      ['Rauer Leerlauf und Fehlercodes für mageres Gemisch', 'Riss zwischen den Falten.'],
      ['Pfeifen unter Last', 'lockere Schelle.'],
    ],
    service: ['Die Falten auseinanderbiegen und mit einer Lampe hineinsehen. Risse verstecken sich am Grund.'],
  },
  airmeter: {
    name: 'Luftmassenmesser',
    material: 'Kunststoffgehäuse, beheizter Film',
    what: 'Ein kurzes Rohr hinter dem Luftfilter mit einem Gitter vorn und einem Sensor im Luftstrom.',
    purpose:
      'Ein beheizter Film gibt Wärme an die vorbeiströmende Luft ab. Daraus weiß das Steuergerät, wie viel Kraftstoff es zugeben muss.',
    note: 'Er misst Masse, nicht Volumen. Kalte, dichte Luft zählt mehr, so stimmt das Gemisch im Winter und auf dem Berg.',
    wear: [
      ['Weniger Leistung ohne Fehlercode', 'verschmutzter Film.'],
      ['Motor läuft mit abgezogenem Stecker besser', 'Der Sensor ist verbraucht.'],
    ],
    service: ['Den Film nie berühren und nicht mit Druckluft anblasen.'],
  },
  frontmanifold: {
    name: 'Vorderer Abgaskrümmer',
    material: 'Edelstahl, unten der Katalysator',
    what: 'Drei Rohre, die das Gas der Zylinder 1 bis 3 in einen Katalysator führen.',
    purpose:
      'Die Rohre sind fast gleich lang, darum stören sich die Druckstöße nicht. Jede Dreiergruppe zündet alle 240°.',
    note: 'Der Katalysator sitzt so nah am Motor, dass er in Sekunden heiß ist. Der Diesel treibt mit demselben Gas stattdessen einen Turbolader an.',
    wear: [
      ['Rasseln bei bestimmten Drehzahlen', 'lockeres Hitzeblech oder gebrochener Kern im Katalysator.'],
      ['Ticken im kalten Zustand, das nachlässt', 'Riss oder undichte Dichtung.'],
    ],
    service: [
      'Muttern M7 halten ihn an Stehbolzen im Kopf. Am Vortag mit Rostlöser einsprühen.',
      'Je eine Lambdasonde sitzt vor und nach dem Katalysator.',
    ],
  },
  rearmanifold: {
    name: 'Hinterer Abgaskrümmer',
    material: 'Edelstahl, unten der Katalysator',
    what: 'Drei Rohre, die das Gas der Zylinder 4 bis 6 in den zweiten Katalysator führen.',
    purpose:
      'Er arbeitet wie der vordere. Die beiden Hälften des Auspuffs bleiben bis zu den Rohren unter dem Auto getrennt.',
    note: 'Im Röntgenbild sieht man die Druckstöße. Zylinder 1 bis 3 und 4 bis 6 wechseln sich ab, in der Folge 1-5-3-6-2-4.',
    wear: [
      ['Fehlercode für einen Katalysator', 'die beiden Sonden dahinter vergleichen.'],
      ['Abgasgeruch im Auto', 'Leck an einem Flansch.'],
    ],
    service: [
      'Wenn der Platz fehlt, zuerst den vorderen Krümmer abnehmen.',
      'Die Lambdasonden kennzeichnen, denn ihre Stecker sehen gleich aus.',
    ],
  },
  exhaustgaskets: {
    name: 'Krümmerdichtungen',
    material: 'Stahlblech',
    what: 'Dünne Dichtungen zwischen dem Kopf und den Flanschen der Krümmer.',
    purpose: 'Sie dichten das heiße Gas ab, während sich Kopf und Krümmer beim Warmwerden verschieden stark dehnen.',
    note: 'Sie werden einmal flach gepresst und federn nicht zurück. Gebrauchte lecken, auch wenn sie gut aussehen.',
    wear: [
      ['Ticken im kalten Zustand, das nachlässt', 'Eine Dichtung leckt, bis sich das Metall gedehnt hat.'],
      ['Schwarzer Ruß an einem Kanal', 'Dort ist Gas ausgetreten.'],
    ],
    service: ['Jedes Mal erneuern. Die Flächen am Kopf reinigen, ohne das Aluminium zu zerkratzen.'],
  },
} satisfies Partial<BmwText['parts']>;
