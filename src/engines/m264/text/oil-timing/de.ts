import type { M264Text } from '../../catalog';

export const oilTiming = {
  oilpump: {
    name: 'Ölpumpe',
    material: 'Aluminiumgehäuse, Flügelzellen',
    what: 'Eine Flügelzellenpumpe, vorn unter den Motor geschraubt. Eine Kette von der Kurbelwelle treibt sie an.',
    purpose:
      'Sie drückt Öl durch den Filter zu allen Lagern. Ein Schieber macht ihre Kammern größer oder kleiner, sodass sie nur so viel fördert, wie der Motor braucht.',
    note: 'Laut Handbuch des M274 gibt es zwei Druckstufen, 1,7 und 3,9 bar. Die niedrige spart bei mäßiger Drehzahl Kraftstoff.',
    wear: [
      ['Öldruckwarnung', 'zu wenig Öl, verstopfte Ansaugung oder verschlissene Pumpe.'],
      ['Druck bleibt immer hoch', 'das Ventil der Pumpe klemmt.'],
    ],
  },
  pickup: {
    name: 'Ölansaugrohr',
    material: 'Kunststoff mit Sieb',
    what: 'Ein Rohr von der Ölpumpe zum tiefen Ende der Wanne. An seinem Ende sitzt eine Glocke mit einem Sieb.',
    purpose:
      'Durch das Rohr saugt die Pumpe das Öl von der tiefsten Stelle. Das Sieb hält Stücke zurück, die die Pumpe blockieren könnten.',
    note: 'Die Pumpe ist vorn und das Öl hinten, deshalb ist das Rohr lang. Schon ein winziges Leck lässt die Pumpe Luft ziehen.',
    wear: [
      ['Öldruck fällt bei starkem Bremsen', 'niedriger Ölstand.'],
      ['Ticken im Ventiltrieb nach dem Start', 'Luft im Ansaugrohr.'],
    ],
  },
  pumpvalve: {
    name: 'Öldruckventil',
    material: 'Magnetventil',
    what: 'Ein kleines Magnetventil unten auf der Ansaugseite, nahe der Vorderseite des Blocks. Es reicht in den Ölkanal zur Pumpe.',
    purpose:
      'Mit Strom leitet es Öl auf eine Seite des Schiebers in der Pumpe. Dann wechselt die Pumpe zwischen niedrigem und hohem Druck.',
    note: 'Ohne Strom bleibt der Druck hoch. Das schützt den Motor, wenn ein Kabel bricht, und kostet nur etwas Kraftstoff.',
    wear: [
      ['Fehlercode zum Öldruck', 'das Ventil klemmt oder hat keinen Strom.'],
      ['Öl am Stecker', 'die Dichtung im Ventil ist defekt.'],
    ],
  },
  filterelement: {
    name: 'Ölfiltereinsatz',
    material: 'Gefaltetes Papier auf Kunststoffkern',
    what: 'Eine Patrone aus Papier in einem runden Gehäuse vorn am Motor. Das Gehäuse ist an den Steuergehäusedeckel gegossen und neigt sich nach vorn.',
    purpose: 'Alles Öl geht auf dem Weg zu den Lagern durch das Papier. Schmutz und Metallstaub bleiben in den Falten.',
    note: 'Er wird von oben gewechselt, ohne unter dem Auto zu liegen. Zuerst müssen einige Luftrohre weg, und das Öl im Gehäuse sollte ablaufen.',
    wear: [
      ['Öllampe flackert nach dem Service', 'der Einsatz fehlt oder ist falsch.'],
      ['Metallstaub in den Falten', 'ein Lager oder die Kette verschleißt.'],
    ],
    service: [
      'Zuerst die Luftführung ausbauen und das Gehäuse leerlaufen lassen, dann die Patrone herausheben (StarTuned 2022).',
    ],
  },
  filtercap: {
    name: 'Ölfilterdeckel',
    material: 'Kunststoff mit Gummidichtung',
    what: 'Ein schwarzer Schraubdeckel mit Sechskant auf dem schrägen Filtergehäuse. Er schließt das Gehäuse und hält den Einsatz.',
    purpose: 'Er hält das Öl unter vollem Druck im Inneren. Beim Abschrauben zieht er den Einsatz mit heraus.',
    note: 'Diesen Deckel öffnet die Werkstatt bei jedem Service. Zu viel Kraft lässt den Kunststoff reißen, und dann spritzt Öl heraus.',
    wear: [
      ['Öl läuft vorn herunter', 'eine alte oder verdrehte Dichtung.'],
      ['Deckel geht nicht auf', 'er wurde zu fest angezogen.'],
    ],
  },
  oilcooler: {
    name: 'Ölkühler',
    material: 'Aluminiumplatten',
    what: 'Ein flacher Stapel dünner Platten vorn auf dem Steuergehäusedeckel, direkt unter dem Ölfilter. Zwischen ihnen fließen abwechselnd Öl und Kühlmittel.',
    purpose:
      'Bei Volllast nimmt das Kühlmittel dem Öl Wärme ab. Nach einem Kaltstart ist es umgekehrt, und es wärmt das Öl.',
    note: 'Er braucht weder Fahrtwind noch lange Rohre: Kühler, Filter und Ölkanäle sitzen zusammen an einem Gussteil. Fotos eines echten Motors zeigen diesen Platz.',
    wear: [
      ['Öl im Kühlmittel', 'ein Riss zwischen zwei Platten.'],
      ['Öl wird zu heiß', 'der Kühler ist verstopft.'],
    ],
  },
  timingchain: {
    name: 'Steuerkette',
    material: 'Stahl, gezahnte Laschen',
    what: 'Eine Kette aus dünnen gezahnten Laschen vorn am Motor. Sie läuft von der Kurbelwelle zu beiden Nockenwellen.',
    purpose:
      'Sie dreht die Nockenwellen halb so schnell wie die Kurbelwelle, damit jedes Ventil im richtigen Moment öffnet.',
    note: 'Gezahnte Laschen rollen leiser auf die Räder als Rollen. Die Kette soll so lange halten wie der Motor, aber altes Öl verschleißt sie.',
    wear: [
      ['Rasseln für eine Sekunde nach dem Start', 'eine gelängte Kette oder ein schwacher Spanner.'],
      ['Fehlercode zur Nockenwellenstellung', 'die Kette ist länger geworden.'],
    ],
    service: [
      'Zum Prüfen der Steuerzeiten die Nockenwellensensoren ausbauen und den Motor drehen, bis die Marken der Wellen sichtbar sind (StarTuned 2022).',
    ],
  },
  guiderail: {
    name: 'Gleitschiene der Kette',
    material: 'Kunststoff',
    what: 'Eine lange gerade Schiene auf der Ansaugseite, wo die Kette unter Last zwischen Kurbelwelle und Nockenwelle läuft.',
    purpose: 'Sie hindert die straffe Seite der Kette am Schwingen und führt sie mit wenig Reibung am Gehäuse vorbei.',
    note: 'Diese Seite zieht, deshalb läuft die Kette hier fast gerade. Auf die lose Seite drückt die andere Schiene.',
    wear: [
      ['Rasseln von vorn', 'eine Rille im Kunststoff oder eine gebrochene Schiene.'],
      ['Kunststoffstücke in der Ölansaugung', 'eine Schiene ist gebrochen.'],
    ],
  },
  toprail: {
    name: 'Obere Kettenschiene',
    material: 'Kunststoff',
    what: 'Eine kurze Schiene zwischen den beiden Nockenwellenrädern, direkt unter dem vorderen Deckel.',
    purpose:
      'Sie hält die Kette dort unten, wo sie frei von einer Nockenwelle zur anderen läuft. Ohne sie könnte die Kette einen Zahn überspringen.',
    note: 'Das Handbuch des M274 zählt zwei Gleitschienen und eine Spannschiene. Dies ist die kleine der drei.',
    wear: [
      ['Klicken unter dem vorderen Deckel', 'die Kette schlägt an eine alte Schiene.'],
      ['Steuerzeiten um einen Zahn versetzt', 'die Kette ist übergesprungen.'],
    ],
  },
  tensionrail: {
    name: 'Spannschiene',
    material: 'Kunststoff auf Aluminiumrücken',
    what: 'Eine gebogene Schiene auf der Auslassseite. Sie hängt an einer Schraube, und der Kettenspanner drückt auf ihren Rücken.',
    purpose:
      'Sie drückt die lose Seite der Kette nach innen und hält sie straff, auch wenn die Kurbelwelle plötzlich langsamer wird.',
    note: 'Die Kette liegt auf ganzer Länge an, damit sich der Druck verteilt. Nur die Schraube und der Spanner halten die Schiene.',
    wear: [
      ['Rasseln beim Kaltstart', 'Schiene verschlissen oder Spanner leer.'],
      ['Feiner Kunststoffstaub im Öl', 'die Kette schleift an der Schiene.'],
    ],
  },
  chaintensioner: {
    name: 'Kettenspanner',
    material: 'Stahl, mit Öl gefüllt',
    what: 'Ein kleiner Kolben in einem Gehäuse auf der Auslassseite des Blocks. Eine Feder und Öldruck drücken ihn gegen die Schiene.',
    purpose:
      'Er hält die Kette straff, während sie mit den Jahren länger wird. Kleine Zähne am Kolben verhindern, dass er zurückrutscht.',
    note: 'Direkt nach dem Start gibt es noch keinen Öldruck. Dann halten nur die Feder und die Zähne die Kette.',
    wear: [
      ['Rasseln für eine Sekunde nach dem Start', 'der Spanner hat sein Öl verloren.'],
      ['Ständiges Rasseln', 'der Kolben ist am Ende, weil die Kette zu lang ist.'],
    ],
    service: [
      'Er darf wieder verwendet werden, wenn er ganz ausfährt und kein Teil des Kettentriebs erneuert wird (Mitteilung LI01.30-P-072328).',
    ],
  },
  crankwheel: {
    name: 'Kurbelwellenrad',
    material: 'Gehärteter Stahl, zwei Zahnreihen',
    what: 'Das Rad mit zwei Zahnreihen vorn auf der Kurbelwelle. Eine Reihe treibt die Nockenwellen an, die andere die Ölpumpe.',
    purpose:
      'Von hier geht die Bewegung beider Ketten aus. Die Räder der Nockenwellen haben doppelt so viele Zähne und drehen halb so schnell.',
    note: 'In diesem Modell hat es 20 Zähne für die Steuerkette. Der Hersteller nennt die Zahl nicht, sie ist also geschätzt.',
    wear: [
      ['Surren von vorn', 'verschlissene Zähne.'],
      ['Rad ist verrutscht', 'die Kurbelwellenschraube war nicht fest.'],
    ],
  },
  intakeadjuster: {
    name: 'Einlass-Nockenwellenversteller',
    material: 'Stahl, innen Ölkammern',
    what: 'Das Rad vorn auf der Einlassnockenwelle. Flügel im Inneren teilen es in Kammern, die sich mit Öl füllen lassen.',
    purpose:
      'Öldruck verdreht die Nockenwelle gegen das Kettenrad. So öffnen die Einlassventile bei laufendem Motor früher oder später.',
    note: 'Beim M274 verstellt er die Nockenwelle um bis zu 30 Grad Kurbelwinkel. Eine Feder und ein Stift halten ihn zum Starten in der Ruhelage.',
    wear: [
      ['Kurzes Rasseln beim Start', 'der Verriegelungsstift ist verschlissen.'],
      ['Schwacher Durchzug bei niedriger Drehzahl', 'der Versteller klemmt.'],
    ],
    service: [
      'Zum Einstellen der Steuerzeiten die Haube ausbauen, die Werkzeuge zum Niederhalten der Nockenwellen ansetzen, dann die Versteller abnehmen (StarTuned 2022).',
    ],
  },
  exhaustadjuster: {
    name: 'Auslass-Nockenwellenversteller',
    material: 'Stahl, innen Ölkammern',
    what: 'Das Rad vorn auf der Auslassnockenwelle. Von außen sieht es aus wie das auf der Einlassseite.',
    purpose:
      'Es lässt die Auslassventile später schließen, sodass sie einen Moment lang zugleich mit den Einlassventilen offen sind.',
    note: 'Das Handbuch des M274 nennt hier 40 Grad. Beim M264 bewegt es sich kurz nach der Einlassseite, weil beide dasselbe Öl brauchen.',
    wear: [
      ['Unrunder Leerlauf bei warmem Motor', 'der Versteller kehrt nicht in die Ruhelage zurück.'],
      ['Fehlercode zur Auslassnockenwelle', 'zu wenig Öldruck am Versteller.'],
    ],
  },
  centralvalves: {
    name: 'Zentralventile',
    material: 'Stahl, innen ein Schieber',
    what: 'Zwei hohle Schrauben in der Mitte der Nockenwellenversteller. In jeder gleitet ein kleiner Schieber.',
    purpose:
      'Sie halten die Versteller auf den Nockenwellen. Der Schieber leitet Öl auf die eine oder andere Seite der Flügel und verdreht so die Nockenwelle.',
    note: 'Schraube und Ventil sind hier ein Teil, deshalb hat das Öl nur einen kurzen Weg. Der Magnet davor drückt den Schieber gegen eine Feder.',
    wear: [
      ['Nockenwelle verstellt sich langsam oder gar nicht', 'Schmutz unter dem Schieber.'],
      ['Rasseln beim Start', 'das Ventil lässt im Stand das Öl ablaufen.'],
    ],
  },
  pumpchain: {
    name: 'Kette der Ölpumpe',
    material: 'Stahl, gezahnte Laschen',
    what: 'Eine kurze, schmale Kette hinter der Steuerkette. Sie läuft von der Kurbelwelle hinunter zur Ölpumpe.',
    purpose:
      'Sie dreht die Ölpumpe, sobald sich die Kurbelwelle bewegt. Reißt sie, verlieren alle Lager in Sekunden ihr Öl.',
    note: 'Ihr Rad an der Pumpe hat zwei Zähne mehr als das an der Kurbelwelle. So dreht die Pumpe etwas langsamer als der Motor.',
    wear: [
      ['Öldruck plötzlich weg', 'die Kette ist gerissen.'],
      ['Leichtes Rasseln von unten', 'die Führung ist verschlissen.'],
    ],
  },
  pumpguide: {
    name: 'Führung der Ölpumpenkette',
    material: 'Kunststoff mit Blattfeder',
    what: 'Ein schmaler Streifen neben der Kette der Ölpumpe. Eine Blattfeder drückt ihn leicht gegen die Laschen.',
    purpose: 'Er hält die kurze Kette ohne Öldruck straff und verhindert, dass sie bei wechselnder Drehzahl schwingt.',
    note: 'Eine kurze Kette wird in ihrem Leben nur wenig länger, deshalb genügt eine einfache Feder. Die lange Steuerkette braucht einen Spanner mit Öl.',
    wear: [
      ['Leichtes Klappern im Leerlauf', 'die Feder ist gebrochen.'],
      ['Kunststoffstücke in der Wanne', 'der Streifen ist durchgeschliffen.'],
    ],
  },
  timingcover: {
    name: 'Steuergehäusedeckel',
    material: 'Aluminium-Druckguss',
    what: 'Der untere vordere Deckel. Er schließt den Raum beider Ketten und trägt Ölfilter und Ölkühler.',
    purpose:
      'Er hält das Öl drinnen und den Schmutz draußen. Eingegossene Kanäle führen das Öl von der Pumpe durch Kühler und Filter zum Block.',
    note: 'Ein Gussteil ersetzt mehrere Halter und Schläuche. Beim M274 saß auch die Kühlmittelpumpe an diesem Deckel. Hier hängt sie mit eigenem Motor neben dem Block.',
    wear: [
      ['Öl vorn am Motor', 'eine alte Dichtraupe oder ein verschlissener Wellendichtring.'],
      ['Öl rund um das Filtergehäuse', 'die Dichtung des Kühlers.'],
    ],
  },
  frontseal: {
    name: 'Vorderer Wellendichtring',
    material: 'Gummi auf einem Stahlring',
    what: 'Eine runde Dichtung im Steuergehäusedeckel, wo die Kurbelwelle herauskommt. Die Riemenscheibe verdeckt sie.',
    purpose:
      'Ihre dünne Lippe gleitet auf der Nabe der Riemenscheibe und hält das Öl drinnen. Eine zweite Lippe davor hält Staub und Wasser draußen.',
    note: 'Um sie zu erreichen, muss die Riemenscheibe ab. Der Ring wird bündig und ohne Verkanten eingepresst, sonst leckt er wieder.',
    wear: [
      ['Öl rund um die Riemenscheibe verspritzt', 'eine harte oder verschlissene Lippe.'],
      ['Neue Dichtung wird wieder undicht', 'eine Rille in der Nabe.'],
    ],
  },
  frontcover: {
    name: 'Oberer vorderer Deckel',
    material: 'Aluminium-Druckguss',
    what: 'Ein Deckel vor den beiden Nockenwellenrädern, über dem Steuergehäusedeckel. Er trägt die zwei Magnete.',
    purpose:
      'Er schließt die Vorderseite des Zylinderkopfs und hält das Öl zurück, das die Kette von den Rädern schleudert.',
    note: 'Er lässt sich einzeln abnehmen. So kommt man an Kette und Versteller, während der untere Deckel dranbleibt.',
    wear: [
      ['Öl läuft vorn herunter', 'eine alte Dichtraupe.'],
      ['Öl an den Magneten', 'ein harter Gummiring.'],
    ],
  },
  camsolenoids: {
    name: 'Magnete der Nockenwellenversteller',
    material: 'Stahl und Kunststoff',
    what: 'Zwei runde Magnete im vorderen Deckel, einer vor jeder Nockenwelle. Jeder hat in der Mitte einen kurzen Stift.',
    purpose:
      'Der Stift drückt auf das Ölventil in der Mitte des Verstellers. So wird bestimmt, in welche Kammern das Öl fließt.',
    note: 'Beim M274 schaltet das Motorsteuergerät den Strom 150-mal pro Sekunde. Der Anteil der Zeit mit Strom bestimmt die Stellung.',
    wear: [
      ['Fehlercode zur Nockenwelle', 'Magnet ohne Strom oder klemmender Stift.'],
      ['Öl im Stecker', 'Öl kriecht durch den Magneten am Kabel entlang.'],
    ],
  },
  fillerneck: {
    name: 'Öleinfüllstutzen',
    material: 'Kunststoff',
    what: 'Ein kurzes schwarzes Rohr auf der Zylinderkopfhaube, mit drei Schrauben befestigt. Die Motorabdeckung hat ein rundes Loch dafür.',
    purpose:
      'Frisches Öl läuft hier auf die Nockenwellen und weiter in die Wanne. An der Seite mündet der Entlüftungsschlauch des Kurbelgehäuses.',
    note: 'Einfüllen und Entlüften teilen sich eine Öffnung, so braucht die Haube weniger Löcher. Der Teilekatalog des M264 führt den Stutzen als 264 010 98 02.',
    wear: [
      ['Ölfilm um den Stutzen', 'eine harte Dichtung darunter.'],
      ['Pfeifen im Leerlauf', 'ein Riss an der Seite, wo der Schlauch ansetzt.'],
    ],
  },
  oilcap: {
    name: 'Öleinfülldeckel',
    material: 'Kunststoff mit Gummidichtung',
    what: 'Der schwarze Deckel auf dem Einfüllstutzen über der Einlassnockenwelle. Eine Vierteldrehung öffnet ihn.',
    purpose:
      'Hier kommt frisches Öl hinein. Der Deckel muss gut dichten, weil im Motor ein leichter Unterdruck herrscht.',
    note: 'Ein undichter Deckel lässt Luft herein, die kein Sensor gemessen hat. Das Gemisch wird dann zu mager und der Leerlauf unrund.',
    wear: [
      ['Unrunder Leerlauf und Pfeifen', 'die Dichtung ist undicht.'],
      ['Weißer Schleim unter dem Deckel', 'Wasser von vielen Kurzstrecken.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
