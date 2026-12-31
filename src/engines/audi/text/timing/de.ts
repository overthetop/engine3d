import type { AudiText } from '../../catalog';

export const timing = {
  timingchain: {
    name: 'Steuerkette',
    material: 'Stahlglieder',
    what: 'Die lange Kette von der Kurbelwelle hinauf zu beiden Nockenwellen.',
    purpose:
      'Sie hält Ventile und Kolben im Takt. Die Räder der Nockenwellen haben doppelt so viele Zähne und drehen deshalb halb so schnell.',
    note: 'Anders als der Riemen des Volkswagen hat sie kein festes Intervall. Das Steuergerät beobachtet, wie weit sie sich gelängt hat.',
    wear: [
      ['Eine Sekunde Rasseln nach dem Kaltstart', 'der Spanner verliert sein Öl, oder die Kette ist gelängt.'],
      [
        'Fehlercode für die Stellung von Nocken- und Kurbelwelle',
        'gelängte Kette. Prüfen lassen, bevor sie überspringt.',
      ],
    ],
    service: [
      'Beim Schwestermotor müssen die farbigen Glieder zu den Marken an den Rädern passen.',
      'Nach Arbeiten an den Ketten muss das Diagnosegerät eine Anpassung durchführen (920243).',
    ],
  },
  chainguides: {
    name: 'Führungsschienen',
    material: 'Kunststoff auf Aluminium',
    what: 'Eine lange Schiene an der straffen Seite der Kette und eine kurze zwischen den Nockenwellen.',
    purpose:
      'Sie verhindern, dass die Kette schwingt. Die kurze hat an beiden Enden einen Schutz gegen das Überspringen eines Zahns.',
    note: 'Audi hat sie für wenig Reibung geformt. Die Kette berührt sie nur leicht.',
    wear: [
      ['Kunststoffkrümel im Ansaugsieb', 'eine Schiene zerfällt.'],
      ['Schlagendes Geräusch vorn', 'verschlissene Gleitfläche.'],
    ],
  },
  chaintensioner: {
    name: 'Kettenspanner und Spannschiene',
    material: 'Stahlkolben, Kunststoffschiene',
    what: 'Eine Schiene an der losen Seite der Kette und ein Kolben, der auf sie drückt.',
    purpose:
      'Eine Feder und der Öldruck schieben den Kolben heraus. So gleicht er aus, dass die Kette mit den Jahren länger wird.',
    note: 'Bei frühen Versionen der Familie konnte dieses Teil nach einem Kaltstart nachgeben. Die späteren sind stärker und brauchen weniger Öldruck.',
    wear: [
      ['Rasseln bei jedem Kaltstart', 'der Spanner hält den Druck nicht.'],
      ['Verbogene Ventile', 'der Spanner hat versagt, und die Kette ist übergesprungen.'],
    ],
    service: [
      'Beim Schwestermotor wird er mit T40243 zurückgedrückt und mit T40267 gesichert, bevor die Kette abgenommen wird.',
    ],
  },
  crankwheel: {
    name: 'Kettenrad der Kurbelwelle',
    material: 'Gehärteter Stahl',
    what: 'Eine Hülse mit drei Zahnkränzen, einem für jede Kette.',
    purpose:
      'Es treibt Nockenwellen, Ausgleichswellen und Ölpumpe an. Die Schraube des Schwingungsdämpfers presst es an die Kurbelwelle.',
    note: 'Zähne an seiner Stirnseite greifen in die der Kurbelwelle. So passt es nur in einer Stellung.',
    wear: [
      ['Alle Ketten rasseln', 'verschlissene Zähne.'],
      ['Steuerzeiten falsch nach einer Reparatur', 'das Rad war ohne den Dämpfer nicht geklemmt.'],
    ],
  },
  intakeadjuster: {
    name: 'Einlass-Nockenwellenversteller',
    material: 'Stahlrad, Aluminiumrotor mit Flügeln',
    what: 'Das Kettenrad auf der Einlassnockenwelle, mit Kammern für Öl im Inneren.',
    purpose:
      'Öldruck auf einer Seite der Flügel verdreht die Nockenwelle gegen das Rad. Die Ventile öffnen dann früher oder später.',
    note: 'Das Steuerventil sitzt genau in der Mitte, in der Schraube, die den Versteller hält.',
    wear: [
      ['Unrunder Leerlauf und Fehlercode für die Nockenwelle', 'klemmendes Ventil oder Schmutz im Öl.'],
      ['Rasseln direkt nach dem Start', 'sein Verriegelungsstift ist verschlissen.'],
    ],
    service: ['Beim Schwestermotor hat das Steuerventil in der Mitte Linksgewinde.'],
  },
  exhaustadjuster: {
    name: 'Auslass-Nockenwellenversteller',
    material: 'Stahlrad, Aluminiumrotor mit Flügeln',
    what: 'Der gleiche Versteller auf der Auslassnockenwelle.',
    purpose:
      'Er bestimmt, wie lange Auslass- und Einlassventile zugleich offen sind. Das hilft dem Turbo bei niedriger Drehzahl.',
    note: 'Nicht jeder Motor dieser Familie hat ihn. Der 1,8-Liter-Motor verstellt nur die Einlassseite.',
    wear: [
      ['Schwacher Zug bei niedriger Drehzahl', 'der Versteller klemmt in einer Stellung.'],
      ['Ticken von vorn', 'verschlissene Flügel oder niedriger Öldruck.'],
    ],
    service: ['Beim Schwestermotor halten die Arretierungen T40271 beide Nockenwellen, solange die Kette ab ist.'],
  },
  balancechain: {
    name: 'Kette der Ausgleichswellen',
    material: 'Stahlglieder, schmal',
    what: 'Die zweite Kette, hinter der langen. Sie läuft um die Kurbelwelle und zu beiden Seiten des Blocks.',
    purpose:
      'Sie treibt eine Ausgleichswelle direkt an und für die andere ein Zahnrad. Beide drehen doppelt so schnell wie die Kurbelwelle.',
    note: 'Sie muss in der richtigen Stellung sitzen. Laufen die Gewichte nicht im Takt, verstärken sie das Schütteln, statt es aufzuheben.',
    wear: [
      ['Der Motor schüttelt nach einer Reparatur', 'Kette falsch aufgelegt.'],
      ['Rasseln vorn', 'verschlissene Kette oder verschlissener Spanner.'],
    ],
  },
  balanceguides: {
    name: 'Schienen der Ausgleichskette',
    material: 'Kunststoffschienen, kleiner Spanner',
    what: 'Drei kurze Schienen um die zweite Kette und ein kleiner Spanner an einer davon.',
    purpose: 'Sie leiten die Kette um die Kurbelwelle. Der Spanner nimmt ihr mit Feder und Öl das Spiel.',
    note: 'Die Bögen sind eng, und die Kette ist schnell. Deshalb ist gutes Öl hier wichtig.',
    wear: [
      ['Rasseln, das mit der Drehzahl steigt', 'verschlissene Schiene.'],
      ['Brummen ab 3.000/min', 'die Kette ist um einen Zahn übergesprungen.'],
    ],
  },
  pumpchain: {
    name: 'Kette der Ölpumpe',
    material: 'Stahlglieder, Blattfeder',
    what: 'Die kürzeste Kette, von der Kurbelwelle hinunter zur Ölpumpe.',
    purpose: 'Sie dreht die Pumpe, sobald der Motor dreht. Ein Gleitschuh mit Blattfeder hält sie straff.',
    note: 'Die Pumpe hat 24 Zähne und dreht 0,96-mal so schnell wie die Kurbelwelle. Die spätere Version für dünnes Öl hat 22 und dreht schneller.',
    wear: [
      ['Rasseln an der Ölwanne', 'gelängte Kette oder gebrochene Feder.'],
      ['Kein Öldruck', 'gerissene Kette. Motor sofort abstellen.'],
    ],
  },
  bearingbridge: {
    name: 'Lagerbrücke',
    material: 'Aluminium-Druckguss',
    what: 'Ein Halter vor den beiden Nockenwellenverstellern, am Zylinderkopf verschraubt.',
    purpose:
      'Er lagert die vorderen Enden der Nockenwellen und leitet Öl zu den Verstellern. Feine Siebe im Inneren halten Schmutz von ihnen fern.',
    note: 'Seine Form ist hier vereinfacht. Am echten Motor hat er mehr Schrauben und verborgene Kanäle mit Rückschlagventilen.',
    wear: [
      ['Fehlercodes für beide Nockenwellen zugleich', 'verstopfte Siebe.'],
      ['Geräusch vorn am Zylinderkopf', 'verschlissenes Lager in der Brücke.'],
    ],
    service: ['Beim Schwestermotor kommt sie vor der Kette ab, nach den Steuerventilen.'],
  },
  uppercover: {
    name: 'Oberer Steuerdeckel',
    material: 'Kunststoff',
    what: 'Der Deckel über den Nockenwellenverstellern. Er trägt zwei Magnete und den Öleinfüllstutzen.',
    purpose:
      'Er hält das Öl zurück, das die Kette umherschleudert. Ist er ab, sieht man beide Versteller und die Kette.',
    note: 'Er erlaubt den schnellsten Blick auf den Steuertrieb, denn dafür muss nichts abgelassen werden.',
    wear: [
      ['Öl vorn am Zylinderkopf', 'undichte Dichtung.'],
      ['Öl in einem Stecker der Magnete', 'die Dichtung des Magneten ist defekt.'],
    ],
  },
  lowercover: {
    name: 'Unterer Steuerdeckel',
    material: 'Aluminium-Druckguss',
    what: 'Der große Deckel über den Ketten, mit dem vorderen Dichtring der Kurbelwelle.',
    purpose: 'Er schließt den Block vorn und hält den Dichtring, in dem der Dämpfer läuft.',
    note: 'Er wird mit Flüssigdichtmittel verbunden. Beim Schwestermotor gibt es Deckel mit 8 und mit 15 Schrauben.',
    wear: [
      ['Öl vorn am Motor', 'Dichtring oder Dichtmittel ist undicht.'],
      ['Öl auf dem Keilrippenriemen', 'der Dichtring hat versagt.'],
    ],
    service: [
      'Mit Flüssigdichtmittel abgedichtet (920243).',
      'Schwestermotor: Innerhalb von 5 Minuten nach dem Auftragen des Dichtmittels ansetzen und etwa 30 Minuten warten, bevor Öl eingefüllt wird.',
    ],
  },
  camsolenoids: {
    name: 'Nockenwellenmagnete N205 und N318',
    material: 'Elektromagnete',
    what: 'Zwei runde Magnete am oberen Deckel, einer vor jeder Nockenwelle.',
    purpose:
      'Jeder hat einen Stift, der das Ventil in der Mitte des Verstellers verschiebt. Das Steuergerät ändert seinen Strom ständig.',
    note: 'N205 gehört zur Einlass-, N318 zur Auslassnockenwelle. Sie sehen gleich aus, deshalb die Stecker markieren.',
    wear: [
      ['Fehlercode für die Nockenwellenstellung', 'schwacher Magnet oder gebrochenes Kabel.'],
      ['Öl läuft am Deckel herunter', 'undichter Dichtring.'],
    ],
  },
  oilcap: {
    name: 'Öleinfülldeckel',
    material: 'Kunststoff, Gummidichtung',
    what: 'Der Deckel zum Einfüllen von Öl, oben am oberen Steuerdeckel.',
    purpose:
      'Er schließt das Kurbelgehäuse dicht ab. Ist er undicht, kommt Luft herein, die der Motor nicht gemessen hat.',
    note: 'Bei den meisten Motoren sitzt er auf der Zylinderkopfhaube. Hier hat Audi ihn an den Steuerdeckel verlegt, und eine Drehung um 90° öffnet ihn.',
    wear: [
      ['Pfeifen im Leerlauf', 'verschlissene Dichtung.'],
      ['Hellbrauner Schaum darunter', 'Feuchtigkeit von kurzen Fahrten.'],
    ],
    service: ['Öl hier einfüllen, nie an der Zylinderkopfhaube (920243).'],
  },
} satisfies Partial<AudiText['parts']>;
