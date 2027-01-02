import type { M264Text } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Zylinderkopfdichtung',
    material: 'Zwei Lagen Stahl mit Sicken',
    what: 'Ein dünnes Stahlblech zwischen Block und Kopf, mit vier großen Löchern für die Bohrungen und vielen kleinen.',
    purpose:
      'Sie trennt Gas, Kühlmittel und Öl. Eine erhabene Sicke um jede Bohrung wirkt wie eine Feder und dichtet den Spalt, wenn der Druck den Kopf anhebt.',
    note: 'Nur 7 mm liegen zwischen zwei Bohrungen, und das Deck ist offen. Ein Motor, der einmal überhitzt war, versagt oft zuerst hier.',
    wear: [
      ['Weißer Rauch und sinkender Kühlmittelstand', 'Kühlmittel dringt in einen Zylinder.'],
      ['Zwei Nachbarzylinder laufen unrund', 'die Dichtung ist dazwischen durchgebrannt.'],
    ],
    service: [
      'Vor dem Reinigen der Flächen die Ölkanäle verschließen und keine Schleifpads benutzen. Danach Öl und Filter wechseln (Mitteilung LI01.30-P-072328).',
    ],
  },
  headbolts: {
    name: 'Zylinderkopfschrauben',
    material: 'Hochfester Stahl',
    what: 'Zehn lange Schrauben, die durch den Kopf bis in den Block reichen, fünf auf jeder Seite.',
    purpose: 'Sie pressen Kopf und Dichtung auf den Block und halten sie gegen den Druck der Verbrennung.',
    note: 'Sie sitzen unter den Nockenwellen, deshalb kommen diese zuerst heraus. Ihre Größe ist in diesem Modell geschätzt.',
    wear: [
      ['Kühlmittel oder Öl an der Fuge', 'Schrauben in falscher Reihenfolge angezogen.'],
      ['Gerissene Schraube', 'eine alte wurde wieder benutzt.'],
    ],
  },
  head: {
    name: 'Zylinderkopf',
    material: 'Aluminium-Silizium-Guss',
    what: 'Das Gussteil oben auf dem Block. Es trägt 16 Ventile, vier stehende Einspritzdüsen und vier Zündkerzen, die schräg daneben stehen.',
    purpose:
      'Seine Unterseite bildet das Dach der Brennräume. Auf der einen Seite strömt Luft ein, auf der anderen das Abgas hinaus.',
    note: 'Die Düse steht in der Mitte und spritzt senkrecht nach unten. Die Zündkerze sitzt direkt am Rand des Strahls, sodass auch ein mageres Gemisch zündet.',
    wear: [
      ['Kompressionsverlust und Aussetzer', 'undichte Ventilsitze.'],
      ['Kühlmittel im Öl', 'ein Riss oder eine undichte Dichtung.'],
    ],
    service: [
      'Sind die Sitze der Auslassventile undicht, lassen sie sich nicht nacharbeiten. Mercedes ersetzt den ganzen Kopf (Mitteilung LI01.30-P-072328).',
    ],
  },
  liftingeyes: {
    name: 'Transportösen',
    material: 'Stahlblech',
    what: 'Zwei dicke Stahlplatten mit Loch, eine vorn und eine hinten am Zylinderkopf.',
    purpose:
      'Daran hängt die Werkstatt den ganzen Motor auf, wenn er heraus- oder hineinkommt. Zum Fahren braucht man sie nicht.',
    note: 'Sie bleiben ein Leben lang am Motor. Ketten an jeder anderen Stelle würden die dünnen Deckel verbiegen oder Kunststoff brechen.',
    wear: [
      ['Verkratzte oder verbogene Platte', 'der Motor war schon einmal ausgebaut.'],
      ['Rasseln hinten am Kopf', 'eine lose Schraube.'],
    ],
  },
  valveseats: {
    name: 'Ventilsitzringe',
    material: 'Ringe aus Sinterstahl',
    what: 'Sechzehn Ringe aus hartem Stahl, in das Aluminium des Kopfs gepresst. Gegen sie schließen die Ventile.',
    purpose:
      'Sie fangen den Schlag des schließenden Ventils ab und leiten seine Wärme in den Kopf. Aluminium allein würde platt geschlagen.',
    note: 'Undichte Sitze sind ein bekannter Fehler dieser Motorfamilie. Der Motor schüttelt dann, und Fehlercodes nennen einen oder mehrere Zylinder.',
    wear: [
      ['Aussetzer-Codes P0300 bis P0304', 'ein Sitz dichtet nicht.'],
      ['Ticken und Leistungsverlust', 'ein Sitz hat sich gelöst.'],
    ],
    service: [
      'Typische Codes der Mitteilung: P030085 bis P030485. Laut Mercedes lassen sich die Sitze nicht nacharbeiten (LI01.30-P-072328).',
    ],
  },
  intakevalves: {
    name: 'Einlassventile',
    material: 'Gehärteter Stahl',
    what: 'Acht Ventile, zwei für jeden Zylinder. Sie sind größer als die auf der Auslassseite.',
    purpose:
      'Sie lassen die verdichtete Luft ein. Bei wenig Last öffnen sie nur ein Stück, weil ein niedriger Nocken sie bewegt.',
    note: 'Kraftstoff spült nie über sie, deshalb hinterlässt Öldunst Kohle auf ihren Rücken. Jeder Motor mit Direkteinspritzung hat dieses Problem.',
    wear: [
      ['Ruckeln und unrunder kalter Leerlauf', 'Kohle auf den Ventilen.'],
      ['Aussetzer in einem Zylinder', 'ein Ventil schließt nicht ganz.'],
    ],
  },
  exhaustvalves: {
    name: 'Auslassventile',
    material: 'Hitzefester Stahl',
    what: 'Acht Ventile, die das heiße Gas hinauslassen. Sie neigen sich zur Seite des Turboladers.',
    purpose:
      'Sie öffnen gegen den Restdruck im Zylinder und schließen bei voller Drehzahl mehr als 50-mal pro Sekunde wieder dicht.',
    note: 'Bei Volllast glühen sie. Die meiste Wärme fließt über den Sitz in den Kopf, deshalb verbrennt ein undichter Sitz bald das Ventil.',
    wear: [
      ['Aussetzer und heißer Geruch', 'ein verbranntes Ventil.'],
      ['Geringe Verdichtung in einem Zylinder', 'ein Ventil ist krumm oder dichtet nicht.'],
    ],
  },
  stemseals: {
    name: 'Ventilschaftdichtungen',
    material: 'Gummi mit Stahlfeder',
    what: 'Sechzehn kleine Kappen auf den Ventilführungen. Ein dünner Ring aus Federstahl drückt ihre Lippe an den Schaft.',
    purpose:
      'Sie lassen nur eine Spur Öl am Schaft hinunter. Das reicht, um die Führung zu schmieren, und ist zu wenig für Rauch.',
    note: 'Hitze macht das Gummi mit den Jahren hart. Die Einlassseite saugt dann Öl an, sobald die Drosselklappe schließt.',
    wear: [
      ['Blauer Rauch nach langem Leerlauf', 'harte Dichtungen.'],
      ['Ölverbrauch ohne Leck', 'Öl läuft an den Schäften hinunter.'],
    ],
  },
  springs: {
    name: 'Ventilfedern',
    material: 'Federstahl',
    what: 'Sechzehn Federn um die Ventilschäfte, jede oben von einem Teller gehalten.',
    purpose: 'Sie schließen die Ventile und halten die Rollen an den Nocken, auch bei 6.500/min.',
    note: 'Mit dem niedrigen Nocken öffnet das Ventil weniger, und die Feder wird weniger gedrückt. Das spart bei Teillast Arbeit, also Kraftstoff.',
    wear: [
      ['Aussetzer bei hoher Drehzahl', 'eine müde Feder.'],
      ['Lautes Ticken und Leistungsverlust', 'eine gebrochene Feder.'],
    ],
  },
  lifters: {
    name: 'Hydraulischer Ventilspielausgleich',
    material: 'Stahl, mit Öl gefüllt',
    what: 'Sechzehn kleine Zylinder, die im Kopf stehen. Jeder trägt auf seiner runden Spitze einen Schlepphebel.',
    purpose:
      'Öldruck schiebt sie hoch, bis zwischen Hebel und Ventil kein Spiel mehr ist. Ventilspiel muss nie eingestellt werden.',
    note: 'Sie stehen still, während die Hebel auf ihnen wippen. Das ist leichter als ein Stößel, der sich mit dem Ventil bewegt.',
    wear: [
      ['Ticken nach dem Start', 'ein Element hat sein Öl verloren.'],
      ['Ticken, das bleibt', 'ein verschlissenes Element oder schmutziges Öl.'],
    ],
    service: [
      'Vor dem Aufsetzen der Haube prüfen, ob jeder Hebel auf seinem Element sitzt. Dann den Motor mindestens zwei Umdrehungen von Hand drehen (LI01.30-P-072328).',
    ],
  },
  intakefingers: {
    name: 'Einlass-Schlepphebel',
    material: 'Stahl mit schmaler Rolle',
    what: 'Acht Hebel zwischen Einlassnocken und Ventilen. Ein Ende wippt auf einem Element, das andere drückt auf das Ventil.',
    purpose:
      'Eine Rolle in der Mitte folgt dem Nocken mit wenig Reibung. Der Hebel bewegt das Ventil weiter als die Rolle.',
    note: 'Über jedem Hebel liegen zwei Nocken nebeneinander, deshalb ist seine Rolle schmaler als auf der Auslassseite. Daran lassen sie sich leicht unterscheiden.',
    wear: [
      ['Ticken an einem Zylinder', 'eine verschlissene Rolle.'],
      ['Hebel ist heruntergefallen', 'das Element war beim Einbau leer.'],
    ],
    service: [
      'Die Einlassseite hat die schmalere Rolle. Nie mit der Auslassseite vertauschen und die Plätze markieren (LI01.30-P-072328).',
    ],
  },
  exhaustfingers: {
    name: 'Auslass-Schlepphebel',
    material: 'Stahl mit breiter Rolle',
    what: 'Acht Hebel zwischen Auslassnocken und Ventilen. Sie sehen aus wie die der Einlassseite, aber die Rolle ist breiter.',
    purpose:
      'Sie drücken die Auslassventile auf. Die Rolle dreht sich auf feinen Nadeln, sodass der Nocken kaum reibt.',
    note: 'Die Auslassnockenwelle hat einen Nocken je Ventil. Ihre Rolle darf die volle Breite nutzen und muss gegen mehr Druck arbeiten.',
    wear: [
      ['Ticken an einem Zylinder', 'eine verschlissene Rolle.'],
      ['Abgenutzter Nocken', 'eine Rolle, die sich nicht mehr dreht.'],
    ],
  },
  intakecam: {
    name: 'Einlassnockenwelle',
    material: 'Massive Stahlwelle mit Längszähnen',
    what: 'Die massive innere Welle der Einlassseite. Sie ist außen längs verzahnt, und zwei hohle Hülsen mit den Nocken gleiten auf ihr.',
    purpose:
      'Sie dreht die Hülsen, und an ihrem hinteren Ende treibt ein Nocken mit vier Erhebungen die Hochdruckpumpe an.',
    note: 'Bei den meisten Motoren gehören die Nocken fest zur Welle. Hier lassen sie sich längs verschieben, und das gibt den Ventilen zwei Hubhöhen.',
    wear: [
      ['Fehlercode zur Nockenwellenstellung', 'verrutschter Versteller oder gelängte Kette.'],
      ['Niedriger Kraftstoffdruck bei hoher Last', 'verschlissener Pumpennocken am Ende.'],
    ],
  },
  camsleeves: {
    name: 'Nockenhülsen',
    material: 'Stahl, zwei Nocken je Ventil',
    what: 'Zwei hohle Hülsen auf der Einlassnockenwelle. Für jedes Ventil tragen sie einen niedrigen und einen hohen Nocken nebeneinander.',
    purpose:
      'Sie verschieben sich um einige Millimeter. Dann laufen die Rollen auf dem anderen Nocken, und die Ventile öffnen anders weit. Mercedes nennt das CAMTRONIC.',
    note: 'Der niedrige Nocken senkt die Verluste bei Teillast, weil der Motor seine Luft weniger drosseln muss. Audi macht das Gleiche aus einem anderen Grund auf der Auslassseite.',
    wear: [
      ['Motor bleibt schwach', 'eine Hülse hängt auf dem niedrigen Nocken.'],
      ['Ruck beim Beschleunigen', 'eine Hülse schaltet zu spät.'],
    ],
  },
  exhaustcam: {
    name: 'Auslassnockenwelle',
    material: 'Stahlrohr mit aufgepressten Nocken',
    what: 'Die Nockenwelle über den Auslassventilen. Jedes Ventil hat einen Nocken mit fester Höhe.',
    purpose: 'Sie öffnet die acht Auslassventile, und ihr hinteres Ende treibt die Vakuumpumpe der Bremse an.',
    note: 'Ein Rohr mit aufgepressten Nocken ist leichter als eine massive Welle. Nur die Einlassseite kann ihren Hub ändern.',
    wear: [
      ['Ticken im Takt der Drehzahl', 'ein verschlissener Nocken.'],
      ['Hartes Bremspedal', 'der Antrieb der Vakuumpumpe ist gebrochen.'],
    ],
  },
  cambridges: {
    name: 'Nockenwellen-Lagerdeckel',
    material: 'Aluminium, je zwei Schrauben',
    what: 'Kleine Brücken über den Nockenwellen. Zusammen mit dem Kopf bilden sie die runden Lager.',
    purpose: 'Sie halten die Wellen gegen die Kraft der Ventilfedern unten. Öl unter Druck trennt Welle und Deckel.',
    note: 'Die Deckel werden zusammen mit dem Kopf gebohrt, deshalb passt jeder nur an seinen Platz. Nummern zeigen, wohin er gehört.',
    wear: [
      ['Nockenwelle dreht schwer', 'Deckel vertauscht oder schief angezogen.'],
      ['Riefen im Lager', 'zu wenig Öl oben im Motor.'],
    ],
    service: [
      'Alle Deckel stückweise lösen, sonst verbiegen die Federn die Welle. Mercedes hält die Nockenwellen mit Spezialwerkzeug nieder.',
    ],
  },
  covergasket: {
    name: 'Haubendichtung',
    material: 'Gummi',
    what: 'Eine geformte Gummidichtung in der Nut der Zylinderkopfhaube. Ringe darin dichten auch die Schächte der Düsen und Zündkerzen ab.',
    purpose: 'Sie hält den Öldunst des Ventiltriebs im Motor. Zugleich dämpft sie das Geräusch der Haube.',
    note: 'Jeder Ring hat seine eigene Aufgabe. Ist einer an einer Zündkerze undicht, sammelt sich Öl an der Spule und kann Aussetzer verursachen.',
    wear: [
      ['Öl am Abgaskrümmer und Brandgeruch', 'eine harte Dichtung.'],
      ['Öl an einer Zündkerze', 'ein undichter Ring in der Mitte.'],
    ],
  },
  cover: {
    name: 'Zylinderkopfhaube',
    material: 'Aluminium-Druckguss',
    what: 'Die Haube über beiden Nockenwellen. Sie trägt Spulen, Nockenwellensensoren, Öleinfüllstutzen und den Steller des Ventilhubs.',
    purpose:
      'Sie schließt den Ventiltrieb und hält viele kleine Teile genau am richtigen Platz über den drehenden Wellen.',
    note: 'Der Steller darin muss Nuten in den Hülsen darunter treffen. Eine Kunststoffhaube würde diesen Abstand nicht genau genug halten.',
    wear: [
      ['Öl am Rand', 'eine alte Dichtung oder eine verzogene Haube.'],
      ['Öldunst an einem Sensor', 'ein harter Gummiring.'],
    ],
    service: ['Sie kommt herunter, bevor die Steuerzeiten eingestellt werden können (StarTuned 2022).'],
  },
  liftactuator: {
    name: 'Steller des Ventilhubs',
    material: 'Zwei Magnete in einem Gehäuse',
    what: 'Ein rundes schwarzes Gehäuse oben auf der Haube, über der Einlassnockenwelle. Zwei dünne Stifte zeigen nach unten.',
    purpose:
      'Fällt ein Stift, taucht er in eine Nut der drehenden Hülsen. Die schräge Nut schiebt die Hülsen dann auf den anderen Nocken.',
    note: 'Der Hersteller beschreibt diesen Platz auf der Haube. Die Kraft zum Umschalten liefert die drehende Nockenwelle, deshalb dürfen die Magnete winzig sein.',
    wear: [
      ['Fehlercode zum Ventilhub', 'ein Stift klemmt oder ein Magnet ist defekt.'],
      ['Hoher Verbrauch', 'der Motor bleibt auf dem hohen Nocken.'],
    ],
  },
  cableduct: {
    name: 'Kabelkanal',
    material: 'Kunststoff',
    what: 'Eine flache schwarze Rinne entlang der Motormitte. Sie liegt zwischen den Zündspulen und den Düsen.',
    purpose:
      'Sie hält die Kabel von beiden an ihrem Platz, fern von heißen und bewegten Teilen. Clips halten jeden Abzweig an seinem Zylinder.',
    note: 'Die Kabel der Düsen führen hohe Spannung in kurzen Pulsen. In einem festen Kanal scheuern sie nicht durch und stören die Sensorkabel weniger.',
    wear: [
      ['Aussetzer, die kommen und gehen', 'ein neben dem Kanal durchgescheuertes Kabel.'],
      ['Klappern von oben', 'ein gebrochener Clip.'],
    ],
  },
  enginecover: {
    name: 'Motorabdeckung',
    material: 'Kunststoff, unten Schaumstoff',
    what: 'Eine große Kunststoffabdeckung oben auf dem Motor. Sie steht auf vier Gummifüßen und wird einfach abgezogen.',
    purpose: 'Sie dämpft das Ticken der Einspritzdüsen und der Hochdruckpumpe und hält Schmutz von den Kabeln fern.',
    note: 'Zum Laufen braucht der Motor sie nicht. Doch ohne sie klingt ein kalter Motor deutlich rauer.',
    wear: [
      ['Klappern von oben', 'ein Gummifuß fehlt.'],
      ['Brandgeruch', 'Schaumstoff hat heiße Teile berührt.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
