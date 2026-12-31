import type { M47Text } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Motorblock aus Gusseisen',
    material: 'Grauguss, Bohrungen direkt im Block',
    what: 'Das Rückgrat des Motors. Er trägt vier Bohrungen von 84 mm, das Kühlmittel darum herum und fünf Wände für die Kurbelwelle. Der Code 204D4 kennzeichnet diese Ausführung.',
    purpose:
      'Die Verbrennung drückt mit bis zu 180 bar im Zylinder den Kopf nach oben und die Kurbelwelle nach unten. Die Kraft läuft von den Kopfschrauben durch die fünf Wände in die Lagerdeckel.',
    note: 'BMW hat dieses Gussteil um 5 % leichter gemacht als das des ersten M47. Laufbuchsen gibt es nicht: Die Kolben laufen direkt im Eisen, also lassen sich verschlissene Bohrungen für größere Kolben bearbeiten.',
    wear: [
      [
        'Blauer Rauch und steigender Ölverbrauch',
        'verschlissene Bohrungen oder festsitzende Kolbenringe lassen Öl durch.',
      ],
      ['Kühlmittel verschwindet ohne Pfütze', 'undichte Kopfdichtung oder gerissener Kopf.'],
    ],
    service: [
      'Bohrungen in Standardgröße nehmen Kolben von 83,945 mm auf. Der Teilekatalog führt auch 84,025 mm und 84,195 mm für eine um 0,25 mm größere Bohrung.',
    ],
  },
  crank: {
    name: 'Kurbelwelle',
    material: 'Geschmiedeter Stahl 42CrMo4, gehärtete Zapfen',
    what: 'Die Welle, die den Druck der Kolben in Drehung verwandelt. Sie hat vier Kröpfungen, fünf Hauptlager von 60 mm und Hubzapfen von 45 mm.',
    purpose:
      'Jede Verbrennung drückt auf einen Hubzapfen, der 45 mm neben der Achse liegt. Dieser Hebel macht das Drehmoment. Gegengewichte an den Wangen gleichen die Kröpfungen aus. Öl erreicht die Pleuel durch Bohrungen in der Welle.',
    note: 'Der bessere Stahl trägt 15 % mehr Last als der alte. Im X3 treibt sie keine Ausgleichswellen an. Derselbe Motor im 320d hat welche, und dazu einen Zahnkranz.',
    wear: [
      ['Tiefes Klopfen unter Last', 'verschlissene Haupt- oder Pleuellager; miss zuerst den Öldruck.'],
      ['Öl tropft zwischen Motor und Getriebe', 'der hintere Dichtring ist verhärtet.'],
    ],
    service: [
      'Die Hauptzapfen messen 60,00 mm, die Hubzapfen 45,00 mm. Es gibt Schalen für Wellen, die um 0,25 und 0,50 mm kleiner geschliffen sind.',
      'Hinten sitzt das Geberrad für den Drehzahlsensor, unter dem Deckel des hinteren Dichtrings.',
    ],
  },
  mainbearings: {
    name: 'Hauptlagerschalen',
    material: 'Stahl mit weicher Lagerschicht',
    what: 'Zehn Halbschalen um die fünf Hauptzapfen. Das vierte Paar von vorn hat seitliche Bunde.',
    purpose:
      'Die Kurbelwelle schwimmt darin auf einem Ölfilm und berührt nie Metall. Die Bunde halten sie in Längsrichtung, wenn die Kupplung dagegen drückt.',
    note: 'Ein Diesel belastet seine Lager stärker als ein gleich großer Benziner. Die oberen Schalen haben eine Nut, die Öl zu den Pleueln weiterleitet.',
    wear: [
      ['Niedriger Öldruck im warmen Leerlauf', 'der Lagerspalt ist größer geworden.'],
      ['Metallglitzer im Öl', 'die Lagerschicht löst sich.'],
    ],
    service: [
      'Die Schalen sind nach Farben sortiert: gelb, grün oder weiß. Marken an Block und Kurbelwelle zeigen, welche wohin gehört.',
      'Das Axiallager ist das vierte von vorn.',
    ],
  },
  caps: {
    name: 'Hauptlagerdeckel',
    material: 'Gusseisen, je zwei Schrauben',
    what: 'Fünf Brücken, die die Kurbelwelle von unten im Block halten. Jede hat zwei Schrauben.',
    purpose:
      'Die Verbrennung will die Kurbelwelle mit einer Kraft von mehreren Tonnen aus dem Block drücken. Die Deckel fangen das auf und leiten es in den Block.',
    note: 'Die vier hinteren Deckel tragen unten die Versteifungsplatte des X3. Jeder Deckel wurde zusammen mit seinem Platz im Block bearbeitet und darf nie vertauscht werden.',
    wear: [
      ['Niedriger Öldruck im warmen Leerlauf', 'die Lagerspalte sind größer geworden.'],
      ['Kurbelwelle lässt sich längs verschieben', 'verschlissene Bunde am vierten Lager.'],
    ],
    service: ['Die Schrauben sind M10 × 80. Beim Anziehen dehnen sie sich, deshalb kommen jedes Mal neue hinein.'],
  },
  stiffener: {
    name: 'Versteifungsplatte',
    material: 'Aluminiumguss',
    what: 'Eine Leiter mit gebogenen Rippen unter der Kurbelwelle, mit Schrauben M8 × 28 an den Lagerdeckeln befestigt.',
    purpose:
      'Sie verbindet die Deckel, damit diese nicht kippen und der Block sich weniger verbiegt. Die gebogenen Rippen streifen auch das Öl ab, das die Kurbelwelle wegschleudert.',
    note: 'Der 320d hat an dieser Stelle Ausgleichswellen. Der X3 hat keine, weil seine Vorderachse durch die Ölwanne führt, und bekommt stattdessen diese Platte.',
    wear: [
      ['Klappern aus der Ölwanne', 'eine lose Schraube der Platte.'],
      ['Neues Geräusch nach Arbeiten an den Lagern', 'die Platte wurde verspannt angezogen oder liegt nicht plan auf.'],
    ],
    service: ['BMW führt sie als Teil 11 11 7 791 532 für den X3 2.0d.'],
  },
  pistons: {
    name: 'Kolben',
    material: 'Aluminiumguss, beschichtete Schäfte, Buchsen in den Bolzenaugen',
    what: 'Vier Kolben mit einer tiefen Mulde im Boden. Oben steht der Boden ein wenig über die Kante des Blocks hinaus.',
    purpose:
      'Der Gasdruck drückt auf den Boden und geht über den Bolzen ins Pleuel. Die Mulde dreht die Luft und mischt sie mit den Strahlen des Injektors.',
    note: 'Buchsen in den Bolzenaugen halten 180 bar aus. Die Mulde ist viel tiefer als beim Benziner, denn die ganze Verbrennung beginnt darin.',
    wear: [
      [
        'Weißer Rauch und ein schwacher Zylinder',
        'Riss oder Brandstelle am Muldenrand, oft durch einen tropfenden Injektor.',
      ],
      ['Metallisches Klopfen, das mit der Last wächst', 'zu viel Spiel zwischen Schaft und Bohrung.'],
    ],
    service: ['Standardkolben messen 83,945 mm. Wie weit sie über den Block stehen, bestimmt die Kopfdichtung.'],
  },
  pins: {
    name: 'Kolbenbolzen',
    material: 'Einsatzgehärteter Stahl, hohl',
    what: 'Hohle Bolzen, die jeden Kolben mit seinem Pleuel verbinden. An beiden Enden hält sie ein Sicherungsring.',
    purpose:
      'Sie tragen die volle Kraft der Verbrennung, während das Pleuel um sie schwingt. Öl von unten hält das Gelenk geschmiert.',
    note: 'Der Bolzen schwimmt: Er dreht sich im Kolben und im Pleuel und verschleißt deshalb gleichmäßig.',
    wear: [
      ['Helles doppeltes Klopfen im Leerlauf', 'zu viel Spiel am Bolzen.'],
      ['Tiefe Riefe in der Bohrung', 'ein Sicherungsring ist herausgesprungen.'],
    ],
    service: ['Immer neue Sicherungsringe einbauen. Ihre Öffnung darf nicht an der Kerbe für das Werkzeug liegen.'],
  },
  rings: {
    name: 'Kolbenringe',
    material: 'Gusseisen und Stahl, hart beschichtet',
    what: 'Drei Ringe in den Nuten jedes Kolbens. Die oberen zwei dichten das Gas ab, der unterste streift Öl ab.',
    purpose:
      'Sie drücken gegen die Bohrung und halten das Gas über dem Kolben. Sie leiten auch Wärme in den Block und lassen nur einen dünnen Ölfilm stehen.',
    note: 'Die oberste Nut eines Dieselkolbens ist mit einem Eiseneinsatz verstärkt, weil der oberste Ring bei jeder Verbrennung darauf hämmert.',
    wear: [
      ['Wenig Kompression, springt schlecht an', 'verschlissene oder festsitzende Ringe.'],
      ['Viel Gas bläst aus dem Öleinfüllstutzen', 'die Ringe lassen Gas ins Kurbelgehäuse.'],
    ],
    service: [
      'Bevor du den Ringen den Ölverbrauch anlastest, prüfe das Druckventil auf der Zylinderkopfhaube. BMW nennt es als häufige Ursache.',
    ],
  },
  rods: {
    name: 'Pleuel',
    material: 'Geschmiedeter Stahl, unten bruchgetrennt',
    what: 'Vier Stangen zwischen Kolben und Kurbelwelle. Das untere Ende ist geteilt, damit es um den Hubzapfen passt.',
    purpose:
      'Sie machen aus dem Auf und Ab der Kolben eine Drehung. Jede Verbrennung staucht sie, und oben im Leertakt werden sie auseinandergezogen.',
    note: 'Der Deckel wird nicht abgesägt, sondern abgebrochen. Die rauen Flächen passen wie ein Puzzle, also passt ein Deckel nur auf sein Pleuel und nur in einer Richtung.',
    wear: [
      ['Klopfen im Takt, das mit der Drehzahl schneller wird', 'ein verschlissenes Pleuellager.'],
      ['Ein Kolben bleibt tiefer als die anderen', 'ein Pleuel, verbogen durch Wasser oder Kraftstoff im Zylinder.'],
    ],
    service: ['Die Schrauben sind M9 × 47 und werden nach jedem Lösen ersetzt.'],
  },
  rodbearings: {
    name: 'Pleuellagerschalen',
    material: 'Stahl mit Laufschicht aus mehreren Metallen',
    what: 'Zwei Halbschalen für jeden der vier Hubzapfen.',
    purpose:
      'Öl aus der Kurbelwelle baut unter Druck einen Film zwischen Schale und Zapfen auf. Die obere Schale fängt den Schlag der Verbrennung ab, die untere nur den Zug des bewegten Kolbens.',
    note: 'Die beiden Hälften sind nicht gleich: Die Schale auf der Pleuelseite braucht eine härtere Schicht als die im Deckel.',
    wear: [
      ['Klopfen nach langer Zeit mit altem Öl', 'die Lagerschicht ist durch.'],
      ['An der Schale zeigt sich Kupferfarbe', 'der Motor lief mit zu wenig Öldruck.'],
    ],
    service: [
      'Standardgröße für Zapfen von 45,00 mm, sortiert in Rot und Blau. Man kann sie von unten wechseln, wenn Ölwanne, Pumpe und Platte ausgebaut sind.',
    ],
  },
  damper: {
    name: 'Schwingungsdämpfer',
    material: 'Stahlnabe, Gummi, Eisenring mit Rillen',
    what: 'Die Riemenscheibe am vorderen Ende der Kurbelwelle. Sie hat sechs Rillen für den Hauptriemen und vier für den Riemen der Klimaanlage.',
    purpose:
      'Jede Verbrennung verdreht die Kurbelwelle ein wenig. Der schwere Außenring hängt in Gummi und schwingt dagegen, damit die Welle nicht bricht. Er treibt auch beide Riemen an.',
    note: 'Ein Diesel zündet mit härteren Schlägen als ein Benziner, also altert sein Dämpfer schneller. Der Gummi reißt, lange bevor das Metall verschleißt.',
    wear: [
      ['Quietschen und Schütteln von vorn', 'der Gummi hat sich vom Ring gelöst.'],
      ['Riemen läuft zur Seite weg', 'der Außenring ist auf der Nabe gewandert.'],
    ],
    service: [
      'Die Zentralschraube ist M18 × 1,5 × 85,5 mit eigener Scheibe. Immer eine neue nehmen.',
      'In die sechs Klauen der Nabe greift das Haltewerkzeug.',
    ],
  },
  flywheel: {
    name: 'Zweimassenschwungrad',
    material: 'Stahl, lange Federn in Fett',
    what: 'Zwei schwere Scheiben am hinteren Ende der Kurbelwelle, dazwischen lange Federn. Die äußere trägt die Kupplung.',
    purpose:
      'Es schluckt die Stöße der vier Verbrennungen, damit das Getriebe nicht rasselt. Am Zahnkranz dreht der Anlasser.',
    note: 'Der X3 2.0d kam mit einem Getriebe mit sechs Gängen. Ein so kräftiger Diesel bei 2.000/min ließe es ohne die Federn laut rasseln.',
    wear: [
      ['Rasseln im Leerlauf, das beim Treten der Kupplung aufhört', 'verschlissene Federn oder Lager im Schwungrad.'],
      ['Rupfen beim Anfahren', 'die Scheiben haben zu viel Spiel gegeneinander.'],
    ],
    service: [
      'Die Schrauben sind M12 × 1,5 × 29 und werden nur einmal verwendet. Das kleine Führungslager misst 15 × 24 × 26 mm.',
      'Es darf nicht abgedreht werden: Ein verschlissenes wird ersetzt.',
    ],
  },
  rearplate: {
    name: 'Zwischenblech',
    material: 'Aluminiumblech',
    what: 'Ein dünnes Blech zwischen dem Block und der Getriebeglocke. Es hat ein Fenster für den Anlasser.',
    purpose:
      'Es schließt den Spalt um das Schwungrad und hält Schmutz und Wasser von der Kupplung fern. Passhülsen halten es, bis das Getriebe angeschraubt ist.',
    note: 'Beim Einbau des Getriebes wird es leicht vergessen. Dann sitzt der Anlasser zu tief, und die Schrauben haben die falsche Länge.',
    wear: [
      ['Schleifgeräusch an der Kupplung', 'das Blech ist verbogen und berührt das Schwungrad.'],
      ['Schmutz an der Kupplung', 'das Blech fehlt oder sitzt nicht richtig.'],
    ],
    service: ['Außer den Löchern für Anlasser und Passhülsen ist die Form in diesem Modell geschätzt.'],
  },
  rearseal: {
    name: 'Hinterer Dichtring mit Geberrad',
    material: 'Aluminiumdeckel, Dichtring mit PTFE-Lippe',
    what: 'Ein Deckel hinten am Block mit dem eingepressten Dichtring der Kurbelwelle. Seitlich ist der Kurbelwellensensor eingeschraubt.',
    purpose:
      'Die Lippe hält das Öl dort zurück, wo die Welle den Motor verlässt. Dahinter dreht sich das Rad mit den Marken, die der Sensor zählt.',
    note: 'Bei vielen Motoren sitzt der Drehzahlsensor vorn an der Riemenscheibe. Hier sitzt er auf der Schwungradseite, wo sich die Welle am wenigsten verdreht.',
    wear: [
      ['Öl am tiefsten Punkt der Getriebeglocke', 'eine verhärtete Lippe.'],
      ['Anlasser dreht, Motor startet nicht, keine Drehzahl angezeigt', 'der Sensor oder sein Rad.'],
    ],
    service: [
      'Der Deckel hat Schrauben in zwei Größen, M6 × 25 und M8 × 28. Seine Unterkante berührt auch die Dichtung der Ölwanne.',
      'Zu viel Druck im Kurbelgehäuse drückt solche Dichtringe heraus. Prüfe das Druckventil, bevor du einen neuen einbaust.',
    ],
  },
  jets: {
    name: 'Kolbenspritzdüsen',
    material: 'Stahlrohre mit Ventil',
    what: 'Vier dünne Rohre am Fuß der Zylinder. Jedes zielt auf die Unterseite eines Kolbens.',
    purpose:
      'Sie spritzen Öl gegen den heißen Boden, denn ohne das würde ein Dieselkolben reißen. Ein kleines Ventil hält sie zu, solange der Öldruck niedrig ist.',
    note: 'Der Turbolader drückt viel mehr Luft hinein, als ein Saugdiesel bekommt, und damit mehr Hitze. Ohne die Düsen würde der Rand der Mulde verbrennen.',
    wear: [
      ['Verbrannter Kolbenboden', 'eine verbogene oder verstopfte Düse.'],
      ['Niedriger Öldruck im Leerlauf', 'ein Ventil, das offen bleibt.'],
    ],
    service: [
      'Jede Düse hält eine Schraube M6 × 10. Ein verbogenes Rohr verfehlt den Kolben, also nie als Griff benutzen.',
    ],
  },
  pan: {
    name: 'Ölwanne',
    material: 'Aluminiumguss mit Tunnel für die Achse',
    what: 'Der untere Abschluss des Motors. Sie hat zwei tiefe Enden, und dazwischen läuft die Antriebswelle eines Vorderrads durch einen Tunnel.',
    purpose:
      'Sie sammelt das Öl und lässt es abkühlen. Außerdem versteift sie den Motor und trägt links das Vorderachsgetriebe.',
    note: 'Der 320d mit Heckantrieb und gleichem Motor hat eine Wanne ohne Tunnel. Wanne, Platte, Ansaugrohr und Peilstab des X3 passen daher in kein anderes Auto.',
    wear: [
      ['Öl am Rand der Wanne', 'verhärtete Dichtung oder lose Schrauben.'],
      ['Öl tropft an der Ablassschraube', 'ein gebrauchter Kupferring.'],
    ],
    service: [
      'Die Schrauben sind M8 × 30, einige M6 × 60. Die Ablassschraube ist M12 und braucht einen neuen Ring A12 × 17.',
      'Zum Ausbau müssen zuerst das Vorderachsgetriebe und seine Welle heraus.',
    ],
  },
  splashplate: {
    name: 'Ölhobel',
    material: 'Stahlblech mit Schlitzen',
    what: 'Ein Blech mit Schlitzen über dem hinteren tiefen Ende der Ölwanne, dicht unter der Kurbelwelle.',
    purpose:
      'Es hält das Öl ruhig, damit das Ansaugrohr in Kurven und an steilen Hängen nie Luft zieht. Zurücklaufendes Öl rinnt durch die Schlitze.',
    note: 'Ein Geländewagen neigt sich stärker als andere. Der X3 braucht so ein Blech dringender als eine Limousine mit gleichem Motor.',
    wear: [
      ['Öldrucklampe flackert in schnellen Kurven', 'zu wenig Öl oder ein loses Blech.'],
      ['Klappern von unten', 'eine fehlende Schraube.'],
    ],
    service: ['Die Form ist nur teilweise bekannt und hier vereinfacht.'],
  },
  oilpump: {
    name: 'Ölpumpe',
    material: 'Aluminiumgehäuse, Rotoren aus Stahl',
    what: 'Eine Pumpe mit zwei Rotoren vorn unter der Kurbelwelle. Eine kurze Kette treibt sie an.',
    purpose:
      'Sie saugt Öl aus der Wanne und drückt es durch Filter und Kühler zu allen Lagern. Ein Ventil im Gehäuse lässt zu viel Öl zurückfließen, damit der Druck in Grenzen bleibt.',
    note: 'Beim 320d bildet die Pumpe eine Einheit mit den Ausgleichswellen. Der X3 hat eine einzelne Pumpe mit langen Armen, die bis zum Block reichen.',
    wear: [
      [
        'Rote Öllampe im warmen Leerlauf',
        'verschlissene Pumpe, verschlissene Lager oder durch Kraftstoff verdünntes Öl.',
      ],
      ['Öllampe bleibt nach dem Kaltstart an', 'ein klemmendes Druckventil.'],
    ],
    service: [
      'Die Pumpe halten Schrauben M8 × 28, das Rad eine Schraube M8 × 35. Miss den Druck mit einem Manometer, bevor du den Motor öffnest.',
    ],
  },
  pickup: {
    name: 'Ölansaugrohr',
    material: 'Stahlrohr mit Sieb',
    what: 'Ein gebogenes Rohr von der Pumpe zum hinteren tiefen Ende der Wanne, mit einem Sieb am Ende.',
    purpose: 'Die Pumpe saugt ihr Öl hindurch. Das Sieb hält Teile zurück, die die Rotoren blockieren würden.',
    note: 'Das Rohr muss über den Tunnel der Vorderachse klettern. Deshalb ist es länger als bei jedem Auto mit Heckantrieb.',
    wear: [
      ['Öldruck fällt bei hoher Drehzahl', 'ein mit Schlamm verstopftes Sieb.'],
      ['Druck kommt nach dem Start zu spät', 'der Dichtring an der Pumpe zieht Luft.'],
    ],
    service: ['Immer einen neuen Dichtring an der Pumpe einbauen.'],
  },
  dipstick: {
    name: 'Ölpeilstab',
    material: 'Stahlband in einem Rohr',
    what: 'Ein Rohr links am Motor, das in die Ölwanne führt. Das Band darin zeigt den Ölstand.',
    purpose: 'Es zeigt, wie viel Öl der Motor hat. Der Sensor in der Wanne warnt nur; am Stab siehst du das Öl selbst.',
    note: 'Bei einem Diesel mit Partikelfilter ist ein steigender Ölstand ein Warnzeichen. BMW baute diesen X3 für EU3 ohne Filter, hier deutet er also auf einen undichten Injektor.',
    wear: [
      ['Peilstab wird hochgedrückt oder ist verölt', 'zu viel Druck im Kurbelgehäuse.'],
      ['Ölstand steigt', 'Kraftstoff im Öl.'],
    ],
    service: [
      'BMW nennt einen herausgedrückten Peilstab als Zeichen für ein verstopftes Druckventil auf der Zylinderkopfhaube.',
    ],
  },
  frontdiff: {
    name: 'Vorderachsgetriebe',
    material: 'Aluminiumgehäuse, Übersetzung 3,07',
    what: 'Das Getriebe, das die Vorderräder antreibt. Es ist links an die Ölwanne geschraubt, und eine Welle führt durch die Wanne nach rechts.',
    purpose:
      'Eine Welle vom Verteilergetriebe hinter dem Schaltgetriebe bringt das Drehmoment. Hier wird es um 90° umgelenkt und auf beide Vorderräder verteilt.',
    note: 'xDrive schickt ohne Hebel so viel Kraft nach vorn wie nötig. Der 320d hat nur eine angetriebene Hinterachse und an dieser Stelle gar nichts.',
    wear: [
      ['Brummen, das der Geschwindigkeit folgt', 'verschlissene Lager im Getriebe.'],
      ['Öl an den Manschetten oder der Wanne', 'undichte Wellendichtringe.'],
    ],
    service: [
      'Die Schrauben zur Wanne sind M10 × 55, die des Lagerbocks rechts M8 × 25.',
      'Die Wellen sind nicht gleich lang: links 628 mm, rechts 949 mm.',
    ],
  },
} satisfies Partial<M47Text['parts']>;
