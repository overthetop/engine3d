import type { TsiText } from '../../catalog';

export const topEnd = {
  timingbelt: {
    name: 'Zahnriemen',
    material: 'Gummi mit Fasern im Inneren',
    what: 'Der Zahnriemen verbindet vorne am Motor die Kurbelwelle mit beiden Nockenwellen.',
    purpose:
      'Er dreht die Nockenwellen genau halb so schnell wie die Kurbelwelle, damit die Ventile im richtigen Moment öffnen.',
    note: 'Audi und BMW nutzen Ketten. Ein Riemen läuft leiser und braucht kein Öl, muss aber trocken bleiben.',
    wear: [
      ['Risse oder fehlende Zähne', 'sofort ersetzen. Reißt er, können Ventile und Kolben zusammenstoßen.'],
      ['Öl auf dem Riemen', 'undichter Dichtring einer Welle.'],
    ],
    service: ['Die Steuerzeiten werden mit dem Nockenwellen-Halter VAS 611 007 eingestellt.'],
  },
  tensioner: {
    name: 'Spannrolle und Umlenkrolle',
    material: 'Stahl und Kunststoff',
    what: 'Zwei glatte Rollen, die auf den Rücken des Riemens drücken. Die größere hat eine Feder.',
    purpose:
      'Die Feder hält den Riemen gespannt, wenn er warm wird und altert. Die kleine Rolle führt ihn am Motorlager vorbei.',
    note: 'Die Spannrolle sitzt am losen Trum: Die Kurbelwelle zieht auf der anderen Seite.',
    wear: [
      ['Pfeifen oder Rumpeln vorne', 'verschlissenes Lager in einer Rolle.'],
      ['Riemen flattert', 'die Feder hat nachgelassen.'],
    ],
  },
  crankwheel: {
    name: 'Zahnriemenrad der Kurbelwelle',
    material: 'Sinterstahl',
    what: 'Das kleine Zahnrad auf der Kurbelwelle, das den Zahnriemen antreibt.',
    purpose:
      'Es hat in diesem Modell 22 Zähne, halb so viele wie die Räder oben. Darum drehen die Nockenwellen halb so schnell.',
    note: 'Eine Passfeder und die große Schraube des Dämpfers halten es. Ist sie lose, können sich die Steuerzeiten verstellen.',
    wear: [
      ['Motor läuft unrund nach Arbeit am Riemen', 'das Rad sitzt schief oder ohne Passfeder.'],
      ['Riemen nutzt sich an einer Kante ab', 'beschädigter Bord.'],
    ],
  },
  intakeadjuster: {
    name: 'Einlass-Nockenwellenversteller',
    material: 'Stahl, mit Öldruck bewegt',
    what: 'Das Zahnrad auf der Einlassnockenwelle, mit Flügeln im Inneren.',
    purpose:
      'Öldruck dreht die Nockenwelle um bis zu 70° Kurbelwinkel gegen das Rad. So verschiebt sich, wann die Ventile schließen.',
    note: 'Frühes Schließen ergibt den Miller-Zyklus. Für mehr Leistung lässt der Versteller die Ventile später schließen.',
    wear: [
      ['Rasseln nach dem Start', 'die Verriegelung innen hält nicht.'],
      ['Schwacher Zug bei niedriger Drehzahl', 'der Versteller klemmt.'],
    ],
    service: ['Die Schraube in der Mitte hat laut dem Heft zur Motorfamilie Rechtsgewinde.'],
  },
  exhaustadjuster: {
    name: 'Auslass-Nockenwellenversteller',
    material: 'Stahl, mit Öldruck bewegt',
    what: 'Das Zahnrad auf der Auslassnockenwelle. Eine Feder vorne hilft beim Zurückdrehen.',
    purpose:
      'Es verschiebt die Auslassventile um bis zu 40° Kurbelwinkel. Das bestimmt, wie viel verbranntes Gas im Zylinder bleibt.',
    note: 'Die Feder arbeitet gegen den Widerstand der Nockenwelle, damit der Versteller beim Abstellen seine Verriegelung findet.',
    wear: [
      ['Unrunder Leerlauf', 'der Versteller kehrt nicht in die Verriegelung zurück.'],
      ['Fehlercode zur Nockenwellenstellung', 'niedriger Öldruck oder Schmutz im Ventil.'],
    ],
  },
  uppercover: {
    name: 'Obere Zahnriemen-Abdeckung',
    material: 'Kunststoff',
    what: 'Die schwarze Abdeckung über beiden Nockenwellenrädern und der oberen Hälfte des Zahnriemens.',
    purpose: 'Sie hält Schmutz und Finger vom Riemen fern und dämpft sein Geräusch. Öldruck gibt es hier nicht.',
    note: 'Weil der Riemen trocken läuft, genügt eine leichte Abdeckung mit einfacher Dichtung. Der Kasten des Audi muss Öl halten.',
    wear: [
      ['Schleifgeräusch', 'eine gebrochene Klammer, und die Abdeckung berührt den Riemen.'],
      ['Schmutz auf dem Riemen', 'fehlende Dichtung.'],
    ],
    service: [
      'Auf der Abdeckung steht eine Ziffernfolge mit den Toleranzen. Schreibe sie ab, bevor du die Abdeckung ersetzt.',
    ],
  },
  lowercover: {
    name: 'Untere Zahnriemen-Abdeckung',
    material: 'Kunststoff',
    what: 'Die lange Abdeckung über dem Riemen, von den Nockenwellenrädern bis zur Kurbelwelle.',
    purpose: 'Sie schützt den Riemen vor Wasser und Steinen, die von der Straße kommen.',
    note: 'Der Dämpfer sitzt davor und muss zuerst ab. Der Umriss der Abdeckung ist geschätzt.',
    wear: [
      ['Quietschen bei Nässe', 'durch einen Riss kommt Wasser hinein.'],
      ['Zirpen', 'ein Steinchen zwischen Riemen und Rad.'],
    ],
  },
  mount: {
    name: 'Motorträger',
    material: 'Aluminiumguss',
    what: 'Ein kräftiger Arm vor den Abdeckungen des Riemens. Der Motor hängt an diesem Ende daran.',
    purpose: 'Er leitet Gewicht und Drehmoment des Motors in die Karosserie.',
    note: 'Der Riemen läuft hinter diesem Träger. Der Motor muss von unten abgestützt sein, bevor der Träger abkommt.',
    wear: [
      ['Schlag beim Anfahren', 'lose Schrauben oder ein gerissenes Lager.'],
      ['Vibration im Leerlauf', 'der Gummi des Lagers ist gealtert.'],
    ],
  },
  gasket: {
    name: 'Zylinderkopfdichtung',
    material: 'Stahllagen',
    what: 'Eine dünne Dichtung aus Stahlblechen zwischen Block und Kopf, mit einer Sicke um jede Bohrung.',
    purpose: 'Sie dichtet das Gas im Zylinder ab und trennt Öl und Kühlmittel, wo beide vom Block in den Kopf laufen.',
    note: 'Die Sicken werden beim Anziehen des Kopfes flach gedrückt. Das geht nur einmal, darum wird eine Dichtung nie wiederverwendet.',
    wear: [
      ['Weißer Rauch und Kühlmittelverlust', 'die Dichtung ist zu einem Zylinder undicht.'],
      ['Blasen im Kühlmittel', 'Gas kommt an der Sicke vorbei.'],
    ],
  },
  headbolts: {
    name: 'Zylinderkopfschrauben',
    material: 'Hochfester Stahl',
    what: 'Zehn lange Schrauben, die den Kopf auf den Block pressen. Im Modell liegen sie unter dem Nockenwellengehäuse.',
    purpose: 'Sie müssen dem Gasdruck aller Zylinder standhalten, heiß und kalt. Dafür werden sie wie Federn gedehnt.',
    note: 'Einmal gedehnte Schrauben werden meist ersetzt. Das Modell zeigt weder ihre Reihenfolge noch ihr Drehmoment.',
    wear: [
      ['Kühlmittel an der Fuge', 'Schrauben ungleich angezogen.'],
      ['Kopfdichtung versagt erneut', 'alte Schrauben wurden wiederverwendet.'],
    ],
  },
  head: {
    name: 'Zylinderkopf',
    material: 'Aluminiumguss',
    what: 'Das Gussteil aus Aluminium über den Zylindern, mit Kanälen, Brennräumen und Ventilen. Der Abgaskrümmer gehört dazu.',
    purpose: 'Er schließt die Brennräume, führt Luft hinein und Abgas hinaus. Um den heißen Krümmer fließt Kühlmittel.',
    note: 'Der eingebaute Krümmer wärmt das Kühlmittel schnell und kühlt das Abgas vor dem Turbo. Die Ventile sind um 13° und 18,54° geneigt.',
    wear: [
      ['Kühlmittel und Öl vermischen sich', 'ein Riss oder die Dichtung.'],
      ['Ungleiche Kompression', 'verbrannte Ventilsitze.'],
    ],
  },
  intakevalves: {
    name: 'Einlassventile',
    material: 'Stahl',
    what: 'Acht Ventile auf der Einlassseite, zwei je Zylinder. Sie sind um 13° geneigt.',
    purpose:
      'Sie lassen die Luft ein und dichten den Brennraum bei der Verbrennung ab. Die Feder presst jedes auf seinen Sitz.',
    note: 'Sie schließen bis zu 70° bevor der Kolben unten ist. Diese kurze Zeit ist der Kern des Miller-Zyklus.',
    wear: [
      ['Schwache Kompression', 'ein Ventil dichtet nicht.'],
      ['Unrunder Lauf im kalten Zustand', 'Ölkohle auf den Rückseiten der Ventile.'],
    ],
  },
  exhaustvalves: {
    name: 'Auslassventile',
    material: 'Hohler Stahl mit Natrium',
    what: 'Acht Ventile auf der Auslassseite, zwei je Zylinder. Sie sind um 18,54° geneigt.',
    purpose:
      'Sie lassen bis zu 950 °C heißes Gas hinaus. Natrium im Inneren schmilzt, schwappt im Schaft und trägt Wärme vom Teller zur Führung.',
    note: 'Laut Schulungsheft sind die Auslassventile mit Natrium gefüllt. Die Einlassventile bleiben kühler und brauchen es nicht.',
    wear: [
      ['Kompressionsverlust', 'verbrannter Rand eines Ventils.'],
      ['Ticken unter Last', 'krummes Ventil.'],
    ],
    service: ['Diese Ventile nicht wie andere zersägen oder wegwerfen. Natrium brennt, wenn es Wasser berührt.'],
  },
  springs: {
    name: 'Ventilfedern',
    material: 'Federstahl',
    what: 'Sechzehn Federn, jede mit einem Federteller und zwei kleinen Keilen am Schaft.',
    purpose: 'Sie schließen die Ventile und halten die Schlepphebel bei jeder Drehzahl an den Nocken.',
    note: 'Die Keile sitzen in einer Nut des Schafts. Springen sie heraus, fliegen sie weit. Decke darum zuerst die offenen Ölkanäle ab.',
    wear: [
      ['Aussetzer bei hoher Drehzahl', 'schwache oder gebrochene Feder.'],
      ['Lautes Klappern und Leistungsverlust', 'ein Ventil ist gefallen, weil die Keile herauskamen.'],
    ],
  },
  fingers: {
    name: 'Rollenschlepphebel und Hydroelemente',
    material: 'Stahlblech, Stahlrollen',
    what: 'Sechzehn Hebel zwischen Nocken und Ventilen. Jeder kippt auf einem kleinen hydraulischen Element.',
    purpose:
      'Der Nocken drückt auf die Rolle, und das Ende des Hebels öffnet das Ventil. Öl im Element gleicht jedes Spiel aus.',
    note: 'Es gibt nichts einzustellen. Die Elemente stehen auf der Außenseite der Ventile, wie im Schulungsheft.',
    wear: [
      ['Ticken nach langer Standzeit', 'Luft in einem Element. Es sollte bald verschwinden.'],
      ['Dauerndes Ticken', 'verschlissene Rolle oder defektes Element.'],
    ],
  },
  intakecam: {
    name: 'Einlassnockenwelle',
    material: 'Stahlrohr mit aufgepressten Nocken',
    what: 'Die hohle Welle über den Einlassventilen, mit zwei Nocken je Zylinder.',
    purpose:
      'Jeder Nocken drückt auf einen Schlepphebel und öffnet ein Ventil um einige Millimeter. Die Form bestimmt, wie der Motor atmet.',
    note: 'Laut Volkswagen hat der Hybrid eine neu entwickelte Einlassnockenwelle. Ihre genaue Form ist nicht veröffentlicht, darum sind Hub und Steuerzeiten geschätzt.',
    wear: [
      ['Ticken im Takt der halben Drehzahl', 'verschlissener Nocken.'],
      ['Unrunder Lauf und Fehlercode', 'das Geberrad hat sich verschoben.'],
    ],
    service: ['Sie ist nicht einzeln zu ersetzen. Sie kommt mit dem kompletten Nockenwellengehäuse.'],
  },
  exhaustcam: {
    name: 'Auslassnockenwelle',
    material: 'Stahlrohr mit aufgepressten Nocken',
    what: 'Die hohle Welle über den Auslassventilen. Sie treibt auch zwei Pumpen an.',
    purpose:
      'Neben den Ventilnocken hat sie vier Nocken für die Hochdruckpumpe. Ihr hinteres Ende treibt über einen Riemen die Kühlmittelpumpe an.',
    note: 'Vier Pumpennocken ergeben vier Hübe je Umdrehung, einen für jede Einspritzung der vier Zylinder.',
    wear: [
      ['Kraftstoffdruck fällt ab', 'verschlissener Pumpennocken oder verschlissene Rolle.'],
      ['Kühlmittelpumpe steht', 'Rad oder Riemen am hinteren Ende defekt.'],
    ],
    service: ['Sie ist nicht einzeln zu ersetzen. Sie kommt mit dem kompletten Nockenwellengehäuse.'],
  },
  camhousing: {
    name: 'Nockenwellengehäuse',
    material: 'Aluminium-Druckguss',
    what: 'Der oberste Teil des Motors. Beide Nockenwellen drehen sich in diesem geschlossenen Gehäuse.',
    purpose: 'Es hält die Nockenwellen gegen die Ventilfedern und trägt Zündspulen, Kraftstoffpumpe und Entlüftung.',
    note: 'Die Lager sind geschlossene Ringe. Im Werk werden die Wellen gekühlt und die Teile im Gehäuse auf sie gepresst.',
    wear: [
      ['Öl entlang der Kante', 'undichte Dichtfläche.'],
      ['Öl in den Kerzenschächten', 'verschlissene Dichtung.'],
    ],
    service: [
      'Gehäuse und Nockenwellen sind ein einziges Ersatzteil.',
      'Ein quadratischer Code auf dem Gehäuse enthält die Toleranzen. Der Diagnosetester fragt nach dem Tausch danach.',
    ],
  },
  cambearings: {
    name: 'Kugellager der Nockenwellen',
    material: 'Stahlkugeln, Drahtringe',
    what: 'Je ein Kugellager am Riemenende jeder Nockenwelle. Die übrigen Lager sind Gleitlager.',
    purpose:
      'Der Zahnriemen zieht kräftig an den Enden der Wellen. Kugeln tragen diese Last mit weniger Reibung als ein Ölfilm.',
    note: 'Ein Drahtring hält jedes Lager im Gehäuse. Der Rest der Welle dreht sich direkt im Aluminium.',
    wear: [
      ['Heulen vorne oben', 'verschlissenes Kugellager.'],
      ['Öl hinter der Riemenabdeckung', 'undichter Dichtring der Welle.'],
    ],
    service: ['Laut dem Heft zur Motorfamilie sind diese Lager nicht einzeln zu ersetzen.'],
  },
  camsolenoids: {
    name: 'Nockenwellen-Stellventile',
    material: 'Magnetventile',
    what: 'Zwei Ventile oben auf dem Nockenwellengehäuse, nahe am Riemenende.',
    purpose:
      'Sie leiten Öl auf die eine oder andere Seite der Flügel in den Verstellern. Das Motorsteuergerät stellt sie mit kurzen Pulsen.',
    note: 'Ihr Platz stammt aus einem kleinen Bild im Schulungsheft und ist nur teilweise sicher.',
    wear: [
      ['Fehlercode zur Nockenwellenstellung', 'Schmutz in einem Ventil.'],
      ['Unrunder Leerlauf nach Ölwechsel', 'falsches Öl oder ein klemmendes Ventil.'],
    ],
  },
  breather: {
    name: 'Kurbelgehäuse-Entlüftung',
    material: 'Kunststoff',
    what: 'Der schwarze Kasten auf dem Nockenwellengehäuse, mit einem runden Ventil unter dem Deckel.',
    purpose:
      'Sie hält das Kurbelgehäuse etwa 90 mbar unter der Außenluft und schickt das gereinigte Gas zur Verbrennung.',
    note: 'Zwei Klappen wählen den Weg: ohne Ladedruck zu den Einlasskanälen, mit Ladedruck vor den Turbo.',
    wear: [
      ['Pfeifen und unrunder Leerlauf', 'gerissene Membran im runden Ventil.'],
      ['Öl an den Dichtungen', 'zu hoher Druck im Kurbelgehäuse.'],
    ],
  },
  oilcap: {
    name: 'Öleinfülldeckel',
    material: 'Kunststoff mit Gummidichtung',
    what: 'Der Deckel auf dem Einfüllstutzen, oben auf dem Motor.',
    purpose: 'Hier wird Öl eingefüllt. Auch Frischluft für das Kurbelgehäuse kommt durch diesen Stutzen.',
    note: 'Im Kurbelgehäuse herrscht leichter Unterdruck. Ein fehlender oder undichter Deckel stört darum den Leerlauf.',
    wear: [
      ['Pfeifen am Deckel', 'verhärtete Dichtung.'],
      ['Weißer Schleim im Deckel', 'Wasser von vielen kurzen Fahrten.'],
    ],
  },
} satisfies Partial<TsiText['parts']>;
