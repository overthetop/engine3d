import type { DieselText } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Zylinderblock',
    material: 'Grauguss GJL 250',
    what: 'Das Rückgrat des Motors: vier Bohrungen mit 81 mm im Abstand von 88 mm und fünf Wände für die Kurbelwelle. Auf jeder Seite liegt ein Tunnel für eine Ausgleichswelle.',
    purpose:
      'Die Verbrennung drückt den Kopf nach oben und die Kurbelwelle nach unten. Die Kraft läuft durch die Kopfschrauben, deren Gewinde tief in den Wänden sitzen. So bleiben die Bohrungen rund.',
    note: 'Beim Honen ist eine Platte aufgeschraubt, die so stark drückt wie der Kopf. Ein kurzer Kühlmantel lässt den Block schnell warm werden und spart Kraftstoff.',
    wear: [
      ['Blauer Rauch und steigender Ölverbrauch', 'verschlissene Bohrungen oder festsitzende Kolbenringe.'],
      ['Kühlmittel verschwindet ohne Pfütze', 'eine undichte Kopfdichtung oder ein Riss.'],
    ],
    service: ['Der Kennbuchstabe ist CRUA in Golf und Audi A3, CVCA in Passat, Jetta und Beetle.'],
  },
  crank: {
    name: 'Kurbelwelle',
    material: 'Geschmiedeter Stahl',
    what: 'Die Welle, die den Druck der Kolben in Drehung verwandelt. Sie hat vier Kröpfungen und fünf Hauptlager, der Hub beträgt 95,5 mm.',
    purpose:
      'Jede Verbrennung drückt auf einen Hubzapfen, der 47,75 mm neben der Achse liegt. Dieser Hebel erzeugt das Drehmoment. Das Zahnrad am hinteren Ende treibt beide Ausgleichswellen.',
    note: 'Sie hat nur vier statt der üblichen acht Gegengewichte. Das spart Gewicht und entlastet die Hauptlager, weil weniger Masse an ihnen zieht.',
    wear: [
      ['Dumpfes Klopfen unter Last', 'verschlissene Haupt- oder Pleuellager; miss zuerst den Öldruck.'],
      ['Öl tropft zwischen Motor und Getriebe', 'der hintere Dichtring ist undicht.'],
    ],
    service: [
      'Die Räder für Zahnriemen und Ölpumpe sind vorn auf die Welle gepresst.',
      'Volkswagen hält sie beim Einstellen der Steuerzeiten mit dem Werkzeug T10490 fest.',
    ],
  },
  mainbearings: {
    name: 'Hauptlagerschalen',
    material: 'Stahl mit weicher Laufschicht',
    what: 'Zehn Halbschalen um die fünf Hauptzapfen. Das Paar in der Mitte hat Bunde an den Seiten.',
    purpose:
      'Die Kurbelwelle schwimmt darin auf einem Ölfilm und berührt nie Metall. Die Bunde halten sie in Längsrichtung, wenn die Kupplung dagegen drückt.',
    note: 'Die Lager eines Diesels tragen viel höhere Spitzen als die eines Benziners. Hier hilft ihnen die leichte Kurbelwelle mit vier Gegengewichten.',
    wear: [
      ['Niedriger Öldruck im warmen Leerlauf', 'der Spalt in den Lagern ist gewachsen.'],
      ['Metallglitzern im Öl', 'die Laufschicht löst sich.'],
    ],
  },
  caps: {
    name: 'Hauptlagerdeckel',
    material: 'Gusseisen, je zwei Schrauben',
    what: 'Fünf Brücken, die die Kurbelwelle von unten im Block halten. Jede sitzt mit zwei Schrauben fest.',
    purpose:
      'Die Verbrennung will die Kurbelwelle mit mehreren Tonnen aus dem Block drücken. Die Deckel fangen das ab und leiten es in die Wände.',
    note: 'Jeder Deckel wurde zusammen mit seinem Platz im Block bearbeitet. Deshalb darf man sie nie vertauschen oder umdrehen.',
    wear: [
      ['Niedriger Öldruck im warmen Leerlauf', 'die Spalte in den Lagern sind gewachsen.'],
      ['Klopfen, das sich mit der Kupplung ändert', 'zu viel Längsspiel am mittleren Lager.'],
    ],
  },
  baffle: {
    name: 'Ölhobel',
    material: 'Kunststoff',
    what: 'Gebogene Schalen dicht unter der Kurbelwelle, zwischen Kurbelgehäuse und Ölwanne.',
    purpose:
      'Er hält das Öl in der Wanne von der drehenden Kurbelwelle fern. Sonst würde sie das Öl zu Schaum schlagen und dabei Leistung verlieren.',
    note: 'Das lohnt sich hier besonders, weil die Ausgleichswellen über der Kurbelwelle liegen. Nichts darunter muss in die Wanne eintauchen.',
    wear: [
      ['Klappern aus der Ölwanne', 'eine lose Schraube oder eine gebrochene Schale.'],
      ['Öldruck fällt in langen Kurven', 'Schaum im Öl; prüfe Ölstand und Ölhobel.'],
    ],
  },
  balancer1: {
    name: 'Erste Ausgleichswelle',
    material: 'Geschmiedeter Stahl auf Rollenlagern',
    what: 'Eine Welle mit Gewichten auf der Abgasseite des Blocks. Ein Zwischenrad zwischen ihr und der Kurbelwelle kehrt ihre Drehrichtung um.',
    purpose:
      'Sie dreht doppelt so schnell wie die Kurbelwelle. Ihre Gewichte ziehen gegen das Schütteln der vier Kolben, das ebenfalls zweimal je Umdrehung kommt.',
    note: 'Die Wellen liegen über der Kurbelwelle im Block und nicht in der Ölwanne wie bei vielen Motoren. Rollenlager sparen Reibung, und Ölnebel genügt ihnen.',
    wear: [
      ['Brummen, das mit der Drehzahl steigt', 'ein verschlissenes Rollenlager oder Zahnrad.'],
      ['Neue Vibration nach einer Reparatur', 'die Zahnräder wurden falsch zusammengesetzt.'],
    ],
    service: ['Ein schrägverzahntes Rad am Schwungradende der Kurbelwelle treibt beide Wellen.'],
  },
  balancer2: {
    name: 'Zweite Ausgleichswelle',
    material: 'Geschmiedeter Stahl auf Rollenlagern',
    what: 'Die zweite Welle mit Gewichten, auf der Ansaugseite. Das Zahnrad der Kurbelwelle treibt sie direkt.',
    purpose:
      'Beide Wellen drehen gegeneinander. So hebt sich ihr seitlicher Zug auf, und nur der Schub nach oben und unten bleibt gegen die Kolben übrig.',
    note: 'Stehen die Kolben an ihren Endpunkten, hängen die Gewichte beider Wellen nach unten. Starte die Animation im Röntgenbild und sieh zu, wie sie aneinander vorbeilaufen.',
    wear: [
      ['Brummen, das mit der Drehzahl steigt', 'ein verschlissenes Rollenlager oder Zahnrad.'],
      ['Vibration bei hoher Drehzahl', 'die Wellen laufen nicht mehr im Takt der Kurbelwelle.'],
    ],
  },
  pistons: {
    name: 'Kolben',
    material: 'Aluminium mit Ringträger aus Stahl',
    what: 'Vier Kolben mit 81 mm und einer tiefen Mulde im Boden. Drei Nuten tragen die Ringe.',
    purpose:
      'Die Luft wird in der Mulde auf ein Sechzehntel ihres Volumens verdichtet. Kraftstoff spritzt hinein, verbrennt und drückt den Kolben mit mehreren Tonnen nach unten.',
    note: 'Der Boden ist flach, ohne Taschen für die Ventile. Das gibt der Luft viel Drall, aber die Ventile treffen den Kolben, wenn der Zahnriemen reißt.',
    wear: [
      ['Blauer Rauch nach langem Leerlauf', 'verschlissene oder festsitzende Ringe.'],
      ['Ticken, das beim Warmwerden nachlässt', 'ein verschlissenes Kolbenhemd schlägt an die Bohrung.'],
    ],
    service: ['Düsen spritzen von unten Öl in einen Kanal im Kolben.'],
  },
  pins: {
    name: 'Kolbenbolzen',
    material: 'Einsatzgehärteter Stahl',
    what: 'Hohle Bolzen, die jeden Kolben mit seinem Pleuel verbinden. Zwei Federringe halten jeden an seinem Platz.',
    purpose:
      'Die ganze Kraft der Verbrennung geht durch den Bolzen in das Pleuel. Er dreht sich bei jedem Hub ein wenig hin und her, und Ölnebel schützt ihn vor dem Fressen.',
    note: 'Das Pleuel ist um den Bolzen herum wie ein Keil geformt. So bekommt die belastete Seite von Kolben und Pleuel mehr Fläche.',
    wear: [
      ['Leichtes doppeltes Klopfen im Leerlauf', 'ein verschlissener Bolzen oder eine verschlissene Buchse.'],
      ['Tiefe Riefen in der Bohrung', 'ein Federring ist herausgesprungen.'],
    ],
  },
  rings: {
    name: 'Kolbenringe',
    material: 'Stahl und Gusseisen',
    what: 'An jedem Kolben zwei Ringe, die abdichten, und einer, der Öl abstreift. Sie drücken nach außen gegen die Bohrung.',
    purpose:
      'Sie halten das Gas über dem Kolben und das Öl darunter. Außerdem leiten sie viel Wärme des Kolbens an die Bohrung weiter.',
    note: 'In runden Bohrungen dichten die Ringe auch mit weniger Druck. Deshalb wird dieser Block mit einer Platte gehont, die den Kopf nachahmt.',
    wear: [
      ['Blauer Rauch und Ölverbrauch', 'verschlissene oder festsitzende Ringe.'],
      ['Schwache Verdichtung in einem Zylinder', 'ein gebrochener Ring oder eine Riefe in der Bohrung.'],
    ],
  },
  rods: {
    name: 'Pleuel',
    material: 'Geschmiedeter Stahl, gecrackte Deckel',
    what: 'Vier Stangen zwischen Kolben und Kurbelwelle. Den Deckel am unteren Ende halten zwei Schrauben.',
    purpose:
      'Sie schieben die Kurbelwelle herum und ziehen die Kolben zurück. Bei hoher Drehzahl ist der Zug größer als der Druck.',
    note: 'Die Deckel wurden nach dem Bearbeiten abgesprengt. Die rauen Flächen passen nur zueinander, wie die Teile eines zerbrochenen Tellers, und brauchen keine Stifte.',
    wear: [
      ['Hartes Klopfen, das mit der Drehzahl steigt', 'ein verschlissenes Pleuellager; stelle den Motor sofort ab.'],
      ['Verbogenes Pleuel', 'durch den Luftfilter wurde Wasser angesaugt.'],
    ],
    service: ['Vertausche die Deckel nie und feile nie an den Bruchflächen.'],
  },
  rodbearings: {
    name: 'Pleuellagerschalen',
    material: 'Stahl mit harter oberer Schicht',
    what: 'Zwei Halbschalen im unteren Ende jedes Pleuels, um den Hubzapfen.',
    purpose:
      'Öl aus einer Bohrung im Hubzapfen füllt den Spalt. Die obere Schale trägt den Druck der Verbrennung auf einem Film, der dünner als ein Haar ist.',
    note: 'Die obere Schale trägt den größten Teil der Last, die untere wenig. Deshalb können sie aus verschiedenem Material sein und dürfen nicht vertauscht werden.',
    wear: [
      ['Klopfen unter Last', 'die Laufschicht ist durch.'],
      ['Glitzern im Filter', 'Metall aus den Schalen; finde die Ursache, bevor du sie erneuerst.'],
    ],
  },
  jets: {
    name: 'Kolben-Kühldüsen',
    material: 'Stahlröhrchen mit Rückschlagventil',
    what: 'Vier kleine Düsen im Block, eine unter jeder Bohrung.',
    purpose:
      'Sie spritzen Öl von unten an die Kolben. Das Öl trägt Wärme weg, und Nuten und Ringe bleiben kühler, als Öl zum Verkoken braucht.',
    note: 'Die Ölpumpe versorgt sie nur in der hohen Stufe. Bei niedriger Drehzahl und Last spritzt kein Öl, und die Kolben werden schneller warm.',
    wear: [
      ['Ein Kolben fällt nach der Reparatur wieder aus', 'seine Düse ist verbogen oder verstopft.'],
      ['Niedriger Öldruck', 'eine Düse ist abgebrochen.'],
    ],
  },
  rearseal: {
    name: 'Hinterer Dichtflansch',
    material: 'Aluminium mit Dichtlippe',
    what: 'Der Deckel um das hintere Ende der Kurbelwelle, mit dem Dichtring und einem Ring aus Magnetpolen vor dem Schwungrad.',
    purpose:
      'Die Lippe hält das Öl im Block, während sich die Welle darin dreht. Der Ring dreht mit und zeigt dem Sensor Drehzahl und Stellung.',
    note: 'Deckel, Dichtung und Polring gehören zusammen. Ist eines davon beschädigt, wird der ganze Flansch ersetzt.',
    wear: [
      ['Öl an der Fuge zwischen Motor und Getriebe', 'eine verschlissene Lippe.'],
      ['Motor geht aus oder springt nicht an', 'der Ring ist beschädigt, und das Drehzahlsignal fehlt.'],
    ],
  },
  flywheel: {
    name: 'Zweimassen-Schwungrad',
    material: 'Stahl, zwei Massen mit Federn',
    what: 'Zwei schwere Scheiben, verbunden durch lange Federn und hinten an die Kurbelwelle geschraubt. Auf dem Rand sitzt der Zahnkranz für den Anlasser.',
    purpose:
      'Die erste Masse folgt den Stößen der Verbrennung. Die Federn glätten sie, und die zweite Masse dreht gleichmäßig in Kupplung und Getriebe.',
    note: 'Ein Diesel stößt härter als ein Benziner, vor allem bei niedriger Drehzahl. Ohne diese Federn würde das Getriebe an jeder Ampel rasseln.',
    wear: [
      ['Rasseln beim Abstellen des Motors', 'müde Federn oder zu viel Spiel zwischen den Massen.'],
      ['Rupfen beim Anfahren', 'Hitzeflecken auf der Kupplungsfläche.'],
    ],
  },
  damper: {
    name: 'Riemenscheibe mit Schwingungsdämpfer',
    material: 'Stahl und Gummi',
    what: 'Die Scheibe für den Keilrippenriemen vorn an der Kurbelwelle. Ein Ring aus Gummi verbindet Nabe und schweren Kranz.',
    purpose:
      'Die Kurbelwelle verdreht sich bei jeder Verbrennung ein wenig. Der schwere Kranz hinkt nach, und der Gummi macht daraus Wärme.',
    note: 'Sie verdeckt die untere Riemenabdeckung. Keilrippenriemen und Scheibe müssen herunter, bevor man an den ganzen Zahnriemen kommt.',
    wear: [
      ['Der Kranz eiert', 'der Gummi hat sich gelöst; ersetze die Scheibe, bevor sie den Riemen abwirft.'],
      ['Quietschen nach dem Kaltstart', 'ein alter Riemen oder Öl auf den Rillen.'],
    ],
    service: ['Der Keilrippenriemen treibt Generator und Klimakompressor.'],
  },
} satisfies Partial<DieselText['parts']>;
