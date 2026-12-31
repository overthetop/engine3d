import type { TsiText } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Zylinderblock',
    material: 'Aluminiumguss',
    what: 'Das Gehäuse aus Aluminium mit vier Bohrungen, der Kurbelwelle und einem zweiten Ölkanal für die Kolben.',
    purpose:
      'Er hält Kopf und Kurbelwelle gegen den Druck der Verbrennung zusammen. Kühlmittel führt die Wärme der Bohrungen ab.',
    note: 'Aluminium spart Gewicht gegenüber dem Eisenblock des Audi. Die Bohrungen liegen 82 mm auseinander, wie in der ganzen Motorfamilie.',
    wear: [
      ['Kühlmittel verschwindet ohne Pfütze', 'undichte Kopfdichtung oder ein Riss im Block.'],
      ['Steigender Ölverbrauch', 'verschlissene Bohrungen oder festsitzende Kolbenringe.'],
    ],
  },
  crank: {
    name: 'Kurbelwelle',
    material: 'Schmiedestahl, gehärtete Zapfen',
    what: 'Die Welle macht aus dem Druck der Kolben eine Drehung. Sie läuft in fünf Lagern.',
    purpose:
      'Jede Verbrennung drückt auf einen Hubzapfen, der 42,95 mm neben der Achse sitzt. So entsteht das Drehmoment. Durch Bohrungen kommt Öl zu den Pleueln.',
    note: 'Vier Gegengewichte genügen dem kleinen Motor und sparen Gewicht. Die Anzahl und die Zapfen von 48 mm stammen von älteren Motoren der Familie.',
    wear: [
      ['Dumpfes Klopfen unter Last', 'verschlissene Hauptlager.'],
      ['Öl zwischen Motor und Getriebe', 'undichter Dichtring am hinteren Ende.'],
    ],
    service: [
      'Die Toleranz der Kurbelwelle ist auf die Zahnriemen-Abdeckung gedruckt. Nach manchen Reparaturen muss sie in den Diagnosetester.',
    ],
  },
  mainbearings: {
    name: 'Hauptlagerschalen',
    material: 'Stahl mit weicher Laufschicht',
    what: 'Zehn halbe Schalen um die fünf Hauptzapfen und dünne Scheiben am mittleren.',
    purpose:
      'Die Kurbelwelle schwimmt darin auf einem Ölfilm und berührt nie Metall. Die Scheiben halten sie in Längsrichtung.',
    note: 'Eine Nase an jeder Schale greift in eine Nut, damit sie sich nicht mit der Welle dreht.',
    wear: [
      ['Niedriger Öldruck im heißen Leerlauf', 'das Lagerspiel ist zu groß geworden.'],
      ['Metallglitzer im Öl', 'die Laufschicht löst sich ab.'],
    ],
  },
  caps: {
    name: 'Hauptlagerdeckel',
    material: 'Gusseisen',
    what: 'Fünf Brücken, die die Kurbelwelle von unten im Block halten, jede mit zwei Schrauben.',
    purpose:
      'Die Verbrennung will die Kurbelwelle aus dem Block drücken. Die Deckel nehmen diese Kraft auf und geben sie an die Schrauben weiter.',
    note: 'Jeder Deckel wird zusammen mit dem Block bearbeitet. Er passt nur an seinen Platz und nur in einer Richtung.',
    wear: [
      ['Klopfen nach einer Reparatur', 'ein Deckel wurde vertauscht oder verdreht.'],
      ['Kurbelwelle dreht schwer', 'eine Schale sitzt schief unter ihrem Deckel.'],
    ],
  },
  pistons: {
    name: 'Kolben',
    material: 'Aluminiumguss, beschichtete Hemden',
    what: 'Vier Kolben mit fast ebenem Boden, einer leichten Mulde und Taschen für die Ventile.',
    purpose:
      'Der Gasdruck wirkt auf den Boden und läuft über den Bolzen ins Pleuel. Öldüsen kühlen den Kolben von unten.',
    note: 'Der ebene Boden passt zur hohen Verdichtung von 12,5:1. Die Kolben des Diesels haben stattdessen eine tiefe Mulde.',
    wear: [
      ['Rasseln im kalten Zustand, das nachlässt', 'zu viel Spiel zwischen Hemd und Bohrung.'],
      ['Schwache Kompression in einem Zylinder', 'verbrannter Boden oder gebrochener Ringsteg.'],
    ],
  },
  pins: {
    name: 'Kolbenbolzen',
    material: 'Gehärteter Stahl, Drahtringe',
    what: 'Vier hohle Bolzen, die Kolben und Pleuel verbinden, mit einem Drahtring an jedem Ende.',
    purpose:
      'Die ganze Kraft der Verbrennung geht durch diesen Bolzen. Bei jedem Hub pendelt er um ein paar Grad im Pleuel.',
    note: 'Die Drahtringe sind klein, aber wichtig: Springt einer heraus, wandert der Bolzen zur Seite und schneidet in die Bohrung.',
    wear: [
      ['Leises Doppelklopfen im Leerlauf', 'verschlissener Bolzen oder verschlissenes Pleuelauge.'],
      ['Tiefer Kratzer in der Bohrung', 'ein Drahtring ist herausgekommen.'],
    ],
  },
  rings: {
    name: 'Kolbenringe',
    material: 'Stahl, Ölring aus drei Teilen',
    what: 'Auf jedem Kolben dichten zwei Ringe das Gas ab, und einer streift das Öl ab.',
    purpose: 'Der Gasdruck presst den oberen Ring an die Bohrung. Die Ringe leiten auch Wärme vom Kolben in den Block.',
    note: 'In einem Motor, der wie im Hybrid oft stoppt und startet, muss sich der Ölfilm der Bohrung jedes Mal neu bilden.',
    wear: [
      ['Blauer Rauch', 'der Ölring sitzt fest oder ist verschlissen.'],
      ['Schwache Kompression', 'verschlissener oder gebrochener Ring.'],
    ],
  },
  rods: {
    name: 'Pleuel',
    material: 'Schmiedestahl, große Augen gebrochen',
    what: 'Vier Pleuel zwischen Kolben und Kurbelwelle. Das kleine Auge hat die Form eines Trapezes.',
    purpose:
      'Sie machen aus dem Auf und Ab eine Drehung. Das kleine Auge ist unten breit, wo das Gas am stärksten drückt.',
    note: 'Das große Auge wird absichtlich in zwei Teile gebrochen. So passen Pleuel und Deckel nur auf eine Art zusammen.',
    wear: [
      ['Klopfen im Takt der Drehzahl', 'verschlissenes Pleuellager. Motor abstellen.'],
      ['Krummes Pleuel', 'Kühlmittel oder Kraftstoff im Zylinder.'],
    ],
    service: ['Das Heft zur Motorfamilie zeigt gebrochene Pleuel. Pleuel und Deckel nie vertauschen.'],
  },
  rodbearings: {
    name: 'Pleuellagerschalen',
    material: 'Stahl mit weicher Laufschicht',
    what: 'Acht halbe Schalen zwischen den großen Pleuelaugen und den Hubzapfen.',
    purpose:
      'Sie tragen den Druck der Verbrennung auf einem Ölfilm. Das Öl kommt durch die Kurbelwelle von den Hauptlagern.',
    note: 'Im Hybrid startet der Motor auf jeder Fahrt viele Male. Moderne Schalen haben eine Schicht, die kurz fast trocken laufen kann.',
    wear: [
      ['Helles Klopfen unter Last', 'verschlissene Schalen.'],
      ['Kupferfarbe im Ölfilter', 'die oberste Schicht ist weg.'],
    ],
  },
  damper: {
    name: 'Schwingungsdämpfer',
    material: 'Eisenring auf Gummi',
    what: 'Das schwere Rad am vorderen Ende der Kurbelwelle, gehalten von einer großen Schraube.',
    purpose:
      'Jede Verbrennung verdreht die Kurbelwelle ein wenig. Der Ring auf seiner Gummischicht schwingt dagegen und beruhigt sie.',
    note: 'Andere Versionen treiben hier einen Riemen an. Der Hybrid hat einen elektrischen Kompressor und einen Generator neben dem Motor, also zeigt das Modell keinen Riemen. Das ist ein Schluss aus dem Text von Volkswagen.',
    wear: [
      ['Rad eiert', 'der Gummi hat sich gelöst.'],
      ['Vibration bei bestimmten Drehzahlen', 'gealterter Gummi.'],
    ],
  },
  flywheel: {
    name: 'Schwungrad',
    material: 'Stahl, lange Federn',
    what: 'Eine schwere doppelte Scheibe zwischen Motor und Hybridmodul. Ihre Form im Hybrid ist geschätzt.',
    purpose:
      'Sie speichert Energie zwischen den vier Stößen je zwei Umdrehungen. Federn schlucken die Rucke, bevor sie die Zahnräder erreichen.',
    note: 'Einen Zahnkranz für einen Anlasser braucht es nicht: Der Generator des Hybridmoduls startet den Motor.',
    wear: [
      ['Rasseln beim Abstellen', 'verschlissene Federn.'],
      ['Rütteln, wenn sich der Motor zuschaltet', 'verschlissener Dämpfer oder verschlissene Kupplung.'],
    ],
  },
  rearflange: {
    name: 'Hinterer Dichtflansch',
    material: 'Aluminium, Dichtring mit Magnetrad',
    what: 'Der Deckel über dem hinteren Ende der Kurbelwelle. Dichtring und Geberrad für die Drehzahl gehören dazu.',
    purpose:
      'Die Lippe hält das Öl im Motor. Der Ring mit Magneten dreht sich mit der Kurbelwelle und zeigt Drehzahl und Stellung.',
    note: 'Der Geber liest Magnete statt Metallzähne und erkennt deshalb auch die Drehrichtung.',
    wear: [
      ['Öl an der Trennfuge zum Getriebe', 'verschlissener Dichtring.'],
      ['Motor dreht, startet aber nicht', 'beschädigtes Magnetrad oder defekter Geber.'],
    ],
    service: [
      'Der Drehzahlgeber G28 ist mit Abreißschrauben gesichert. Er gehört zu seinem Flansch und lässt sich nicht einzeln tauschen.',
    ],
  },
  frontflange: {
    name: 'Vorderer Dichtflansch',
    material: 'Aluminium, geschraubt',
    what: 'Ein gewölbter Deckel am Riemenende. Dahinter läuft die Kette der Ölpumpe.',
    purpose: 'Er dichtet die Kurbelwelle dort ab, wo sie den Block verlässt, und hält Öl vom Zahnriemen fern.',
    note: 'Der Riemen muss trocken bleiben. Öl aus diesem Dichtring verkürzt sein Leben. Die Form des Deckels ist geschätzt.',
    wear: [
      ['Öl auf dem Zahnriemen', 'undichter Dichtring der Kurbelwelle.'],
      ['Vorne tropft Öl', 'verhärtete Dichtfläche.'],
    ],
  },
  jets: {
    name: 'Kolbenkühldüsen',
    material: 'Stahlrohre',
    what: 'Vier kleine Düsen im Block, eine unter jedem Kolben.',
    purpose: 'Sie spritzen Öl an die Unterseite des Kolbenbodens. So bleibt er kühler, und der Motor klopft nicht.',
    note: 'Ein zweiter Ölkanal im Block versorgt sie, damit sie den Lagern keinen Druck wegnehmen.',
    wear: [
      ['Klopfen bei hoher Last', 'eine verstopfte oder verbogene Düse.'],
      ['Niedriger Öldruck', 'eine Düse hat sich gelöst.'],
    ],
  },
  upperpan: {
    name: 'Ölwanne, Oberteil',
    material: 'Aluminiumguss',
    what: 'Ein steifer Rahmen unter dem Block. Er trägt den Ölfilter und das Ventil für den Öldruck.',
    purpose:
      'Er schließt das Kurbelgehäuse und verbindet Motor und Hybridmodul unten, damit sie sich weniger verbiegen.',
    note: 'Bei diesem Motor sitzt der Filter tief auf der Einlassseite, am Ende zum Getriebe hin.',
    wear: [
      ['Öl entlang der Fuge', 'beschädigte Dichtmasse.'],
      ['Dröhnen bei bestimmten Drehzahlen', 'lose Schrauben zum Getriebe.'],
    ],
  },
  lowerpan: {
    name: 'Ölwanne, Unterteil',
    material: 'Stahlblech, lackiert',
    what: 'Die flache Wanne am tiefsten Punkt des Motors, mit der Ablassschraube.',
    purpose: 'Sie enthält das Öl und kühlt es im Fahrtwind. Die Pumpe saugt an der tiefsten Stelle.',
    note: 'Die Lage der Ablassschraube ist geschätzt. Suche sie an der echten Wanne, bevor du Werkzeug bestellst.',
    wear: [
      ['Ölfleck unter dem Auto', 'beschädigte Wanne oder Dichtung der Ablassschraube.'],
      ['Öllampe in Kurven', 'Stand zu niedrig oder Wanne eingedrückt.'],
    ],
    service: ['Das US-Schulungsheft nennt Öl 0W-20. Prüfe die Freigabe im Handbuch deines Autos.'],
  },
  oilpump: {
    name: 'Öl- und Vakuumpumpe',
    material: 'Aluminium, Stahlflügel',
    what: 'Zwei Pumpen in einem Gehäuse in der Ölwanne. Die vordere fördert Öl, die hintere erzeugt Vakuum.',
    purpose:
      'Flügel drücken Öl durch den Filter zu allen Lagern. Ein beweglicher Ring ändert die Menge stufenlos, von 1,4 bis 3,3 bar.',
    note: 'Eine Pumpe, die nur so viel liefert wie nötig, spart Kraftstoff. Der Audi schaltet zwischen zwei Drücken um, diese hält jeden dazwischen.',
    wear: [
      ['Niedriger Druck bei allen Drehzahlen', 'verschlissene Flügel oder ein klemmender Ring.'],
      ['Luftblasen im Öl', 'Riss im Saugrohr.'],
    ],
  },
  pumpchain: {
    name: 'Kette der Ölpumpe',
    material: 'Stahlglieder, zwei Räder',
    what: 'Eine kurze Kette von der Kurbelwelle hinunter zur Ölpumpe.',
    purpose: 'Sie dreht die Pumpe immer mit der Kurbelwelle. Eine Kunststoffschiene hält sie ruhig.',
    note: 'Volkswagen nennt sie wartungsfrei. In der Motorfamilie hat sie keinen Spanner, also kann auch keiner nachlassen.',
    wear: [
      ['Rasseln vorne nach dem Start', 'gelängte Kette oder gebrochene Schiene.'],
      ['Kein Öldruck', 'gerissene Kette. Motor sofort abstellen.'],
    ],
  },
  pressurevalve: {
    name: 'Ventil für Öldruck N428',
    material: 'Magnetventil',
    what: 'Ein Ventil auf der Auslassseite der oberen Ölwanne, nahe am Riemenende.',
    purpose:
      'Es lässt Öl an eine Seite des Rings in der Pumpe. Mehr Öl verschiebt den Ring, und die Pumpe fördert weniger.',
    note: 'Es arbeitet als 3/2-Wege-Ventil mit Pulsen wechselnder Länge. So folgt der Druck Last, Drehzahl und Temperatur.',
    wear: [
      ['Öldruck immer hoch', 'Ventil ohne Strom oder festsitzend.'],
      ['Fehlercode zum Öldruck', 'Schmutz im Ventil oder ein gebrochenes Kabel.'],
    ],
  },
  oilfilter: {
    name: 'Ölfilter',
    material: 'Stahldose mit Papiereinsatz',
    what: 'Eine schwarze Dose seitlich an der oberen Ölwanne, von der Einlassseite aufgeschraubt.',
    purpose:
      'Alles Öl läuft durch das gefaltete Papier, bevor es die Lager erreicht. Ein Ventil hält den Filter bei stehendem Motor gefüllt.',
    note: 'Er wird als Ganzes gewechselt. Man erreicht ihn von unten, ohne andere Teile dieses Modells auszubauen.',
    wear: [
      ['Öl am Rand der Dose', 'alte Dichtung hängen geblieben oder Filter nicht fest.'],
      ['Rasseln nach jedem Start', 'das Ventil im Filter ist undicht.'],
    ],
    service: ['Neue Dichtung mit frischem Öl benetzen und prüfen, ob die alte abgegangen ist.'],
  },
  oilcooler: {
    name: 'Ölkühler',
    material: 'Aluminiumplatten',
    what: 'Ein Stapel dünner Platten auf der Einlassseite des Blocks. Öl und Kühlmittel fließen abwechselnd dazwischen.',
    purpose: 'Er nimmt dem Öl bei hoher Last Wärme ab. Nach dem Kaltstart arbeitet er umgekehrt und wärmt das Öl.',
    note: 'Sein Platz am Block ist nach einem durchsichtigen Bild im Schulungsheft geschätzt.',
    wear: [
      ['Öl im Kühlmittel', 'eine Platte ist gerissen.'],
      ['Kühlmittel tropft auf den Block', 'gealterte Dichtungen.'],
    ],
  },
  separator: {
    name: 'Aktiver Ölabscheider',
    material: 'Kunststoff, Elektromotor',
    what: 'Ein Kasten und eine Dose auf der Einlassseite, unter dem Ladeluftkühler. Ein Elektromotor dreht darin 30 Teller.',
    purpose:
      'Gas aus dem Kurbelgehäuse trägt Ölnebel. Ein Labyrinth fängt die groben Tropfen, die Teller schleudern die feinen hinaus.',
    note: 'Die meisten Motoren scheiden Öl ohne Elektromotor ab. Dieser dreht im Leerlauf 2.000/min und bei Volllast 12.000/min.',
    wear: [
      ['Warnlampe und Ölverbrauch', 'der Elektromotor steht. Nur die grobe Stufe arbeitet noch.'],
      ['Öl im Druckrohr', 'der Abscheider ist verstopft.'],
    ],
    service: [
      'Stecker: Pin 1 ist die Versorgung mit 9 bis 16 V, Pin 2 der LIN-Bus, Pin 3 die Masse.',
      'Eine Drehzahl, die mehr als 3 % abweicht, setzt einen Fehlercode.',
    ],
  },
} satisfies Partial<TsiText['parts']>;
