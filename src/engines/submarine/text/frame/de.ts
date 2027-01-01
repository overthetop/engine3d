import type { SubmarineText } from '../../catalog';

export const frame = {
  block: {
    name: 'Motorgestell',
    material: 'Geschweißte Stahlbleche',
    what: 'Ein hoher geschweißter Kasten mit einem Kurbelraum unten, einem zweiten oben und den Zylindern dazwischen.',
    purpose:
      'Der Gasdruck drückt die beiden Kurbelwellen auseinander. Das Gestell hält sie zusammen, seine Bleche werden bei jedem Arbeitstakt gestreckt.',
    note: 'Decks teilen es in fünf Räume: unterer Kurbelraum, Abgas, Einspritzung, Luft und oberer Kurbelraum. Geschweißtes Blech hält Stöße besser aus als ein Gussblock.',
    wear: [
      ['Öl sickert an einer Schweißnaht', 'ein Riss. Er muss ausgeschliffen und neu geschweißt werden.'],
      ['Lager verschleißen ungleich entlang der Welle', 'verzogenes Gestell oder lose Fundamentschrauben.'],
    ],
    service: ['NUREG/CR-4590 bestätigt für diesen Motor einen einteiligen, geschweißten Block.'],
  },
  topcover: {
    name: 'Obere Haube',
    material: 'Stahlblech',
    what: 'Das lange, gewölbte Dach des Motors. Es schließt den oberen Kurbelraum auf ganzer Länge.',
    purpose:
      'Es hält das Öl der oberen Kurbelwelle im Motor. Auch das Öl der oberen Kolben sammelt sich hier und läuft nach unten ab.',
    note: 'Bei einem Motor mit Zylinderköpfen säßen hier Ventile. Dieser hat eine ganze Kurbelwelle unter dem Dach.',
    wear: [
      ['Öl außen am Gestell', 'verhärtete Dichtung oder lose Schrauben.'],
      ['Ölnebel an der Fuge', 'das Gebläse hält den Kurbelraum nicht mehr unter Unterdruck.'],
    ],
  },
  toplids: {
    name: 'Schaudeckel',
    material: 'Stahlblech, Gummidichtung',
    what: 'Fünf flache Deckel in der Schräge der Haube, jeder mit Griff und einer Reihe Schrauben.',
    purpose: 'Durch sie prüft man die oberen Kurbelzapfen und Lager, ohne die ganze Haube abzuheben.',
    note: 'An die unteren Lager kommt man durch Türen in der Seite. Die oberen liegen über Kopfhöhe und brauchen diese Deckel.',
    wear: [
      ['Öl läuft die Haube hinunter', 'eine Dichtung wurde nicht erneuert.'],
      ['Pfeifen an einem Deckel', 'Luft wird an einer alten Dichtung vorbei angesaugt.'],
    ],
  },
  covers: {
    name: 'Kurbelraumtüren',
    material: 'Stahlblech, federbelastete Ventile',
    what: 'Türen an beiden Seiten des unteren Kurbelraums, eine je Zylinder. Jede trägt ein rotes Entlastungsventil.',
    purpose:
      'Sie öffnen den Weg zu den unteren Kurbelzapfen und Grundlagern. Explodiert Ölnebel, lassen die roten Ventile den Druck heraus und schließen sofort wieder.',
    note: 'Das Schließen ist so wichtig wie das Öffnen: Frische Luft nach dem ersten Schlag kann eine zweite Explosion auslösen.',
    wear: [
      ['Ölnebel bläst aus einem Ventil', 'ein Lager oder Kolben läuft heiß. Motor abstellen.'],
      ['Öl tropft von einer Tür', 'beschädigte Dichtung.'],
    ],
    service: [
      'Merkblatt 2.2 der US-Marine: Nach dem Verdacht einer Kurbelraumexplosion mindestens 30 Minuten lang nichts öffnen, auch nicht den Ölpeilstab ziehen.',
    ],
  },
  sidecovers: {
    name: 'Deckel des Einspritzraums',
    material: 'Stahlblech, Schnellverschlüsse',
    what: 'Große Platten über den Abgasdeckeln. Jede schließt den Einspritzraum von zwei Zylindern.',
    purpose: 'Dahinter liegen Einspritzpumpen, Kraftstoffleitungen und Düsen sowie die Anlass- und Sicherheitsventile.',
    note: 'Schnellverschlüsse statt Schrauben sparen Zeit, denn diesen Raum öffnet man am häufigsten.',
    wear: [
      ['Geruch nach Kraftstoff', 'ein Leck im Raum. Brandgefahr, denn das heiße Abgas strömt direkt darunter.'],
      ['Deckel klappert', 'loser Verschluss.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Kraftstoff, der hier austritt, ist eine Brandgefahr. Vor dem nächsten Start beheben.',
    ],
  },
  drivecover: {
    name: 'Deckel des Vertikaltriebs',
    material: 'Stahlblech',
    what: 'Hohe, schmale Deckel auf beiden Seiten des Gestells am Generatorende.',
    purpose: 'Sie führen zu der Welle, die beide Kurbelwellen verbindet, und zu ihrer Federkupplung in der Mitte.',
    note: 'Andere Motoren haben hier ein Schwungradgehäuse. Hinter diesem Deckel steht eine mannshohe Getriebewelle.',
    wear: [
      ['Öl an der Unterkante', 'verschlissene Dichtung.'],
      ['Metallstaub an der Innenseite', 'verschlissene Zähne oder Lager im Vertikaltrieb.'],
    ],
  },
  frontcover: {
    name: 'Stirndeckel',
    material: 'Stahlblech',
    what: 'Die hohe Platte am Bedienende. Sie trägt Anzeigen, Hebel und den Anlassluftverteiler.',
    purpose:
      'Sie schließt den oberen Kurbelraum und die Steuerkette nach vorn ab und hält die Dichtungen der durchgehenden Wellen.',
    note: 'Fast alles, was die Mannschaft bedient, ist daran befestigt. Deshalb müssen zuerst viele kleine Teile herunter.',
    wear: [
      ['Öl unter der Regelwelle des Kraftstoffs', 'verschlissener Wellendichtring.'],
      ['Öl tropft an den Schrauben', 'Deckel ohne Dichtmasse montiert.'],
    ],
    service: [
      'Bericht der Küstenwache 1978 (Ausführung mit Turbolader): Die meisten Lecks vorn ließen sich mit Dichtmasse und sorgfältiger Montage beheben. Am häufigsten versagte die Dichtung der Kraftstoff-Regelwelle.',
      'Solange dieser Deckel sitzt, lässt sich die obere Kurbelwelle nicht ausbauen.',
    ],
  },
  accover: {
    name: 'Deckel des Hilfsantriebs',
    material: 'Gusseisen',
    what: 'Ein flacher Kasten am Fuß des Bedienendes, an dem die Pumpen und der Regler sitzen.',
    purpose: 'Er deckt die Zahnräder am Ende der unteren Kurbelwelle ab und führt die Pumpenwellen genau zu ihnen.',
    note: 'Durch einen kleinen Handlochdeckel sieht man die Zahnräder, ohne den Kasten abzunehmen.',
    wear: [
      ['Singen, das mit der Drehzahl steigt', 'Zahnräder mit zu viel oder zu wenig Spiel.'],
      ['Öl an einem Pumpenflansch', 'beschädigte Wellendichtung der Pumpe.'],
    ],
  },
  pan: {
    name: 'Ölwanne',
    material: 'Geschweißter Stahl',
    what: 'Eine tiefe Wanne unter der ganzen Länge des Motors, mit schrägem Boden.',
    purpose: 'Sie sammelt das Öl, das aus Lagern und Kolben zurückläuft. Von hier saugt die Pumpe es wieder an.',
    note: 'Querbleche halten das Öl zurück, wenn das Boot taucht oder steigt. Sonst schösse es an ein Ende.',
    wear: [
      ['Ölstand steigt von selbst', 'Kühlwasser oder Kraftstoff gelangt ins Öl.'],
      ['Öl schäumt', 'zu hoher Stand, die Kurbeln tauchen ein.'],
    ],
    service: [
      'Bericht der Küstenwache 1978 (Ausführung mit Turbolader): Ein niedrigerer Ölstand, markiert für die normale Neigung des Schiffs, senkte den Ölverbrauch auf etwa die Hälfte.',
    ],
  },
  holdbolts: {
    name: 'Fundamentschrauben',
    material: 'Hochfester Stahl, Passstücke',
    what: 'Lange Schrauben an beiden Kanten des Gestells, jede mit einem eingepassten Stahlblock darunter.',
    purpose: 'Sie pressen den Motor auf sein Fundament im Boot und fangen die Stöße von See und nahen Explosionen auf.',
    note: 'Jeder Block wird einzeln auf Maß geschliffen, damit das lange Gestell ohne Verspannung aufliegt.',
    wear: [
      ['Mutter lässt sich leicht drehen', 'gelängte Schraube.'],
      ['Rostfarbener Staub neben einem Block', 'der Block arbeitet und verschleißt.'],
    ],
  },
  suction: {
    name: 'Ölsaugrohr',
    material: 'Stahl, gelochtes Sieb',
    what: 'Ein Rohr von der Ölpumpe in die Wanne. Es endet in einem langen Siebrohr.',
    purpose: 'Es führt Öl aus der ruhigen Mitte der Wanne zur Pumpe und hält groben Schmutz zurück.',
    note: 'Das lange Sieb saugt über eine große Fläche. Auch im geneigten Boot bleibt es vom Öl bedeckt.',
    wear: [
      ['Öldruck zittert', 'Luft dringt an einem Flansch ein.'],
      ['Druck sinkt langsam über Tage', 'verstopftes Sieb.'],
    ],
  },
  lowercaps: {
    name: 'Untere Grundlagerdeckel',
    material: 'Geschmiedeter Stahl',
    what: 'Stahlbrücken unter der unteren Kurbelwelle, eine an jedem Grundlager.',
    purpose:
      'Sie tragen die Welle von unten. Das Gas drückt sie hinab, also nehmen diese Deckel die volle Last jedes Arbeitstakts auf.',
    note: 'Bei den meisten Motoren halten die Deckel nur kleine Kräfte. Hier liegen sie direkt im Weg des Gasdrucks.',
    wear: [
      ['Blanke Stellen an der Trennfläche', 'der Deckel hat sich bewegt, die Schrauben sind lose.'],
      ['Ein Lager läuft immer heiß', 'Deckel an der falschen Stelle montiert.'],
    ],
  },
  lowershells: {
    name: 'Untere Grundlagerschalen',
    material: 'Aluminiumlegierung, gegossen',
    what: 'Zwei Halbschalen um jeden Zapfen der unteren Kurbelwelle, gehalten von einem Stift.',
    purpose:
      'Die Welle schwimmt darin auf einem dünnen Ölfilm. Das weiche Metall nimmt Schmutz auf, damit der Zapfen glatt bleibt.',
    note: 'Jede Schale ist ganz aus Aluminiumlegierung. Viele kleinere Diesel haben dünne Stahlschalen mit weicher Schicht.',
    wear: [
      ['Helle Flitter im Sieb', 'eine Schale zerfällt. Motor abstellen.'],
      ['Dunkle, zerkratzte Fläche', 'schmutziges Öl.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Zwei Motoren verloren ihre Lager, einer durch ein gerissenes Ölsieb, einer durch einen Lauf ohne Öl.',
    ],
  },
  uppercaps: {
    name: 'Obere Grundlagerdeckel',
    material: 'Geschmiedeter Stahl',
    what: 'Stahlbrücken über der oberen Kurbelwelle, eine an jedem Grundlager, direkt unter der Haube.',
    purpose:
      'Sie halten die obere Welle im Gestell unten. Das Gas drückt sie nach oben, also tragen auch sie die volle Last.',
    note: 'An jedem Deckel endet ein Ölrohr. Es muss ab, bevor man an die Schrauben kommt.',
    wear: [
      ['Klopfen oben im Motor', 'zu viel Spiel in einem Lager.'],
      ['Deckel liegt nicht plan auf', 'ein Stift saß nicht in seiner Bohrung.'],
    ],
  },
  uppershells: {
    name: 'Obere Grundlagerschalen',
    material: 'Aluminiumlegierung, gegossen',
    what: 'Zwei Halbschalen um jeden Zapfen der oberen Kurbelwelle, gehalten von einem Stift.',
    purpose:
      'Sie tragen die obere Welle auf einem Ölfilm und geben einen Teil des Öls in die gebohrte Kurbelwelle weiter.',
    note: 'Sie liegen am Ende der Ölversorgung. Zu wenig Druck zeigt sich hier zuerst.',
    wear: [
      ['Nur an der oberen Leitung zu wenig Druck', 'verschlissene obere Schalen oder verstopfte Steigleitung.'],
      ['Schale dreht sich mit', 'sie lief trocken und hat gefressen.'],
    ],
  },
  thrust: {
    name: 'Axiallager',
    material: 'Bronze',
    what: 'Zwei Paar flache Ringe, eines an jeder Kurbelwelle, direkt neben dem Zahnrad des Vertikaltriebs.',
    purpose:
      'Sie verhindern, dass sich die Wellen längs verschieben. So greifen die Kegelräder immer gleich tief ineinander.',
    note: 'Kegelräder drücken sich längs ihrer Wellen auseinander. Darum sitzen die Axiallager gleich daneben.',
    wear: [
      ['Kurbelwelle lässt sich längs verschieben', 'verschlissene Ringe.'],
      ['Vertikaltrieb heult', 'die Kegelräder greifen nicht mehr richtig.'],
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
