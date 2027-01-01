import type { DieselText } from '../../catalog';

export const oilTiming = {
  frontcover: {
    name: 'Deckel des Ölpumpenantriebs',
    material: 'Aluminium mit vorderem Dichtring',
    what: 'Ein Deckel vorn am Block über dem kleinen Riemen der Ölpumpe. Die Kurbelwelle geht durch ihn hindurch.',
    purpose:
      'Er hält das Öl zurück, das den kleinen Riemen schmiert. Der eingebaute Dichtring hält es vom Zahnriemen auf der anderen Seite fern.',
    note: 'An diesem Ende laufen zwei Riemen, einer innen im Öl und einer außen trocken. Öl zerstört den trockenen, darum ist dieser Dichtring so wichtig.',
    wear: [
      ['Öl an der unteren Riemenabdeckung', 'der vordere Dichtring ist undicht; prüfe auch den Zahnriemen auf Öl.'],
      ['Ölfilm über der Wanne', 'der Deckel ist nicht mehr dicht.'],
    ],
    service: ['Der Dichtring ist Teil des Deckels.'],
  },
  oilbelt: {
    name: 'Ölpumpenriemen',
    material: 'Gummi mit Fasern, läuft in Öl',
    what: 'Ein schmaler Zahnriemen mit zwei Rädern hinter dem vorderen Deckel. Er läuft von der Kurbelwelle nach unten zur Ölpumpe.',
    purpose: 'Er treibt die Pumpe für Öl und Unterdruck. Das Öl ringsum schmiert die Zähne und trägt Wärme weg.',
    note: 'Er hat keinen Spanner. Allein der Abstand seiner beiden Räder bestimmt die Spannung, und einzustellen gibt es nichts.',
    wear: [
      ['Öldruckwarnung sofort nach dem Start', 'der Riemen ist gerissen; sofort abstellen.'],
      ['Gummikrümel im Ansaugsieb', 'der Riemen löst sich auf, oft nach falschem Öl.'],
    ],
  },
  oilpump: {
    name: 'Öl- und Unterdruckpumpe',
    material: 'Gehäuse aus Aluminium, Flügel aus Stahl',
    what: 'Eine Doppelpumpe in der Ölwanne, von unten an den Block geschraubt. Der vordere Teil fördert Öl, der hintere erzeugt Unterdruck.',
    purpose:
      'Flügel schieben das Öl durch den Filter zu allen Lagern. Ein Ring um sie verschiebt sich und stellt die Menge ein. Der Unterdruck dient Bremse und Turbolader.',
    note: 'Die Pumpe hat zwei Stufen, etwa 1,8 bis 2,0 bar und 3,8 bis 4,2 bar. Bei wenig Last spart die niedrige Stufe Kraftstoff.',
    wear: [
      ['Öldruckwarnung im Leerlauf', 'ein verstopftes Sieb oder eine verschlissene Pumpe.'],
      ['Hartes Bremspedal', 'Unterdruckpumpe oder Leitung ist undicht.'],
    ],
    service: ['Werte aus Audis Selbststudienprogramm: niedrige Stufe 1,8 bis 2,0 bar, hohe Stufe 3,8 bis 4,2 bar.'],
  },
  oilvalve: {
    name: 'Öldruckventil und Unterdruckleitung',
    material: 'Ventil aus Stahl, Leitung aus Kunststoff',
    what: 'Ein elektrisches Ventil seitlich im Block über der Wanne und daneben der Anschluss der Leitung zur Unterdruckpumpe.',
    purpose:
      'Das Ventil leitet Öl an den Ring in der Pumpe. Mit Strom wählt es die niedrige Stufe, und die Pumpe braucht weniger Kraft.',
    note: 'Ohne Strom arbeitet die hohe Stufe. So hat der Motor auch dann vollen Öldruck, wenn Ventil oder Kabel ausfällt.',
    wear: [
      ['Fehlercode zum Öldruck', 'das Ventil klemmt oder hat keinen Strom.'],
      ['Schwacher Bremskraftverstärker und Turbo', 'die Unterdruckleitung ist gerissen.'],
    ],
  },
  pan: {
    name: 'Ölwanne',
    material: 'Aluminiumguss',
    what: 'Der tiefste Teil des Motors. Ihr tiefes Ende liegt auf der Riemenseite, wo die Pumpe das Öl ansaugt.',
    purpose:
      'Sie sammelt das Öl, das aus allen Lagern zurückläuft, und kühlt es im Fahrtwind. Sie versteift auch die Verbindung von Motor und Getriebe.',
    note: 'Der Sensor für Ölstand und Öltemperatur sitzt in ihrem Boden. Dieser Motor fasst 5,5 Liter mit neuem Filter.',
    wear: [
      ['Öl unter dem Auto nach einem Aufsetzer', 'eine gerissene Wanne.'],
      ['Tropfen an der Ablassschraube', 'eine alte Dichtung oder ein beschädigtes Gewinde.'],
    ],
    service: [
      'Motor CVCA: 5,5 Liter mit Filter, SAE 5W-30 nach VW 507 00 für Diesel.',
      'Ablassschraube 30 Nm, immer neu mit Dichtung, N 908 132 02.',
      'Volkswagen schreibt alle 10.000 Meilen neues Öl und einen neuen Filter vor.',
    ],
  },
  dipstick: {
    name: 'Ölmessstab',
    material: 'Stahlrohr und Federstahl',
    what: 'Ein Rohr von der Ölwanne bis zu einem farbigen Griff zwischen Motor und Kühler, mit einem flachen Stab darin.',
    purpose:
      'Die Marken unten zeigen, wie tief das Öl in der Wanne steht. Miss auf ebenem Boden, ein paar Minuten nach dem Abstellen.',
    note: 'Zu viel Öl ist so schlecht wie zu wenig. Beim Diesel kann der Stand auch steigen, wenn Kraftstoff vom Reinigen des Filters ins Öl gerät.',
    wear: [
      ['Ölstand steigt zwischen den Wartungen', 'Kraftstoff im Öl nach vielen kurzen Fahrten.'],
      ['Ölstand fällt schnell', 'ein Leck oder verschlissene Ringe.'],
    ],
  },
  oilfilter: {
    name: 'Ölfiltermodul',
    material: 'Gehäuse aus Aluminium',
    what: 'Ein stehendes Gehäuse an der Seite des Blocks. Unten hängt der Filter darin, oben sitzt der Kühler, dazu Kanäle für Öl und Kühlmittel.',
    purpose:
      'Alles Öl kommt auf dem Weg zu den Lagern hier durch. Ventile lassen es am verstopften Filter vorbei und halten das Gehäuse im Stand gefüllt.',
    note: 'Kühler und Filter teilen sich ein Gehäuse und brauchen keine Schläuche dazwischen. Ein Ablassventil leert es in die Wanne, wenn man den Deckel löst.',
    wear: [
      ['Öl an der Seite des Blocks', 'eine verhärtete Dichtung unter dem Fuß des Moduls.'],
      ['Öl und Kühlmittel mischen sich', 'ein Leck im Kühler oder an seiner Dichtung.'],
    ],
  },
  filterelement: {
    name: 'Ölfiltereinsatz und Deckel',
    material: 'Papier, Kunststoffdeckel mit Dichtung',
    what: 'Ein gefalteter Papierfilter, der im Modul hängt, und der Deckel, der von unten mit einem Sechskant eingeschraubt wird.',
    purpose:
      'Das Öl fließt von außen durch das Papier und kommt sauber durch die Mitte heraus. Ruß und Metall bleiben in den Falten.',
    note: 'Nur das Papier wird ersetzt, nicht das Gehäuse. Das spart Abfall, aber die Dichtung des Deckels muss jedes Mal neu sein.',
    wear: [
      ['Öl tropft vom Deckel', 'eine alte oder verdrehte Dichtung.'],
      ['Öldruck baut sich nach dem Kaltstart langsam auf', 'ein verstopfter Filter oder zu dickes Öl.'],
    ],
    service: ['Teilenummer des Filters: 03N 115 562. Ersetze ihn bei jedem Ölwechsel, alle 10.000 Meilen.'],
  },
  oilcooler: {
    name: 'Ölkühler',
    material: 'Aluminiumplatten, gelötet',
    what: 'Ein Stapel Platten oben auf dem Filtermodul. Durch einen Spalt fließt Öl, durch den nächsten Kühlmittel.',
    purpose:
      'Bei hoher Last gibt er Wärme vom Öl an das Kühlmittel ab. Nach dem Kaltstart läuft es umgekehrt, und er wärmt das Öl.',
    note: 'Er sitzt dort, wo das Öl ohnehin vorbeikommt. So braucht er keine eigenen Rohre, und die Wärme wechselt auf wenigen Zentimetern.',
    wear: [
      ['Brauner Schaum im Kühlmittel', 'ein Riss zwischen zwei Platten; ersetze den Kühler und spüle den Kreislauf.'],
      ['Öl wird bei langen Steigungen zu heiß', 'Platten voller Schmutz.'],
    ],
  },
  timingbelt: {
    name: 'Zahnriemen',
    material: 'Gummi mit Fasern, einseitig gezahnt',
    what: 'Der gezahnte Riemen vorn. Er läuft von der Kurbelwelle zu Nockenwelle, Hochdruckpumpe und Kühlmittelpumpe.',
    purpose:
      'Er dreht die Nockenwelle halb so schnell wie die Kurbelwelle. Seine Zähne halten Ventile und Kolben im Takt, sein Rücken treibt die Kühlmittelpumpe.',
    note: 'Reißt er, treffen die Ventile auf die Kolben, denn die Böden haben keine Taschen dafür. Ersetze ihn also rechtzeitig und nie nur nach dem Aussehen.',
    wear: [
      [
        'Motor bleibt plötzlich stehen und dreht leicht mit dem Anlasser',
        'der Riemen ist gerissen; versuche es nicht noch einmal.',
      ],
      ['Risse oder ausgefranste Kanten', 'Alter, Öl oder eine verschlissene Rolle.'],
    ],
    service: [
      'Plan von Volkswagen für den Jetta TDI 2015: bei 130.000 Meilen ersetzen.',
      'Stecke vorher die Kurbelwelle mit T10490 und das Pumpenrad mit T10492 fest. Drehmomente sind nicht veröffentlicht.',
    ],
  },
  crankwheel: {
    name: 'Zahnriemenrad der Kurbelwelle',
    material: 'Sinterstahl',
    what: 'Das kleine gezahnte Rad vorn auf der Kurbelwelle, mit 24 Zähnen.',
    purpose: 'Es zieht den Zahnriemen und damit Nockenwelle, Hochdruckpumpe und Kühlmittelpumpe.',
    note: 'Es ist auf die Welle gepresst und kann nicht rutschen. Seine Stellung bestimmt mit einem Absteckwerkzeug die Steuerzeiten des ganzen Motors.',
    wear: [
      ['Riemen läuft zur Seite', 'ein beschädigter Bord am Rad.'],
      ['Fehlercode zu den Steuerzeiten', 'der Riemen wurde einen Zahn versetzt aufgelegt.'],
    ],
  },
  camwheel: {
    name: 'Zahnriemenrad der Nockenwelle',
    material: 'Stahl',
    what: 'Das große gezahnte Rad auf der Auslassnockenwelle, mit 48 Zähnen, doppelt so vielen wie an der Kurbelwelle.',
    purpose:
      'Es dreht die Nockenwelle einmal bei zwei Umdrehungen der Kurbelwelle. Zahnräder am anderen Ende geben die Drehung an die zweite Nockenwelle weiter.',
    note: 'Drei Schrauben in Langlöchern verbinden Rad und Nabe. Gelöst lassen sie das Rad ein wenig drehen, damit der Riemen gleichmäßig gespannt wird.',
    wear: [
      ['Motor läuft nach dem Riemenwechsel rau', 'die Nockenwelle steht einen Zahn daneben.'],
      ['Öl hinter dem Rad', 'der Dichtring der Nockenwelle ist undicht.'],
    ],
    service: ['Das Werkzeug T10172 hält das Rad, während seine Schrauben gedreht werden.'],
  },
  pumpwheel: {
    name: 'Rad der Hochdruckpumpe',
    material: 'Stahl',
    what: 'Das gezahnte Rad der Hochdruckpumpe, auf dem Konus ihrer Welle hinter der oberen Riemenabdeckung.',
    purpose:
      'Es dreht die Pumpe genau so schnell wie die Kurbelwelle. So fällt jeder Hub der Pumpe mit einer Einspritzung zusammen.',
    note: 'Bei älteren Common-Rail-Motoren war die Stellung der Pumpe egal. Hier wird sie ebenfalls eingestellt, was den Druck im Rail gleichmäßig hält.',
    wear: [
      ['Heulen aus dem Riementrieb', 'ein verschlissenes Lager in der Pumpe.'],
      ['Riemen verschleißt einseitig', 'das Rad läuft nicht rund.'],
    ],
    service: ['Stecke es mit dem Stift T10492 fest. Der Abzieher T10489 löst die Nabe vom Konus.'],
  },
  belttensioner: {
    name: 'Zahnriemenspanner',
    material: 'Stahl und Kunststoff, mit Feder',
    what: 'Eine Rolle an einem Arm, den eine Feder gegen den Rücken des Zahnriemens dreht. Ein Zeiger zeigt ihre Stellung.',
    purpose:
      'Er hält den Riemen gleich straff, wenn der Motor heiß wird und sich dehnt und wenn der Riemen mit dem Alter länger wird.',
    note: 'Eine feste Rolle wäre kalt zu locker oder heiß zu straff. Die Feder arbeitet von selbst und wird nur beim neuen Riemen eingestellt.',
    wear: [
      ['Klappern hinter der oberen Abdeckung', 'die Feder ist müde.'],
      ['Zeiger außerhalb seines Fensters', 'der Riemen wurde falsch eingestellt.'],
    ],
    service: [
      'Ersetze ihn zusammen mit dem Riemen. Das Drehmoment nennt Volkswagen nur im bezahlten Reparaturleitfaden.',
    ],
  },
  idlers: {
    name: 'Umlenkrollen',
    material: 'Stahl auf Kugellagern',
    what: 'Zwei glatte Rollen am Rücken des Zahnriemens. Eine sitzt über der Kurbelwelle, eine zwischen den beiden oberen Rädern.',
    purpose:
      'Sie führen den Riemen weiter um seine Räder. So tragen mehr Zähne die Last, und die langen Stücke des Riemens flattern nicht.',
    note: 'Sie drehen etwa dreimal so schnell wie die Kurbelwelle. Ihr Fett muss so lange halten wie der Riemen, darum ersetzt man beide zusammen.',
    wear: [
      ['Pfeifen, das sich mit der Drehzahl ändert', 'ein trockenes Lager.'],
      ['Riemen reißt lange vor der Zeit', 'eine festgefressene Rolle.'],
    ],
  },
  uppercover: {
    name: 'Obere Riemenabdeckung',
    material: 'Kunststoff',
    what: 'Die Abdeckung über den Rädern von Nockenwelle und Hochdruckpumpe.',
    purpose: 'Sie hält Steine, Wasser und Schmutz vom Riemen fern und Finger von den Rädern.',
    note: 'Ohne sie sieht man die obere Hälfte des Riemens. Das genügt für einen Blick, aber zum Abnehmen des Riemens muss auch die untere Abdeckung weg.',
    wear: [
      ['Schleifgeräusch', 'eine gebrochene Klammer lässt die Abdeckung am Riemen streifen.'],
      ['Schmutz auf dem Riemen', 'die Abdeckung saß am Rand nicht richtig.'],
    ],
  },
  lowercover: {
    name: 'Untere Riemenabdeckung',
    material: 'Kunststoff',
    what: 'Die Abdeckung über der unteren Hälfte des Riemens, mit einem Loch für die Kurbelwelle.',
    purpose: 'Sie hält Spritzwasser von der Straße ab. Der Keilrippenriemen und seine Scheibe laufen davor.',
    note: 'Sie ist hinter der Scheibe der Kurbelwelle gefangen. Also kommen zuerst Keilrippenriemen und Scheibe herunter, dann diese Abdeckung.',
    wear: [
      ['Öl an ihrem unteren Rand', 'der Dichtring der Kurbelwelle ist undicht.'],
      ['Schleifgeräusch', 'ein Stein zwischen Abdeckung und Riemen.'],
    ],
  },
  mount: {
    name: 'Motorstütze',
    material: 'Aluminiumguss',
    what: 'Eine kräftige Stütze vor dem Riemen, an den Motor geschraubt. Das Lager der Karosserie greift daran an.',
    purpose:
      'Sie trägt eine Seite des Motors und leitet sein Schütteln in ein weiches Lager. Die andere Seite trägt das Getriebe.',
    note: 'Der Motor liegt quer im Auto, und diese Stütze steht vor dem Riemen. Also muss der Motor von oben oder unten gehalten werden, bevor sie abkommt.',
    wear: [
      ['Schlag beim Lastwechsel', 'ein müdes Lager oder lose Schrauben.'],
      ['Starkes Schütteln im Leerlauf', 'der weiche Teil des Lagers ist gerissen.'],
    ],
    service: ['Volkswagen hält den Motor mit der Stütze T10497.'],
  },
} satisfies Partial<DieselText['parts']>;
