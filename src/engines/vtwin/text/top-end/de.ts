import type { VTwinText } from '../../catalog';

export const topEnd = {
  heads: {
    name: 'Zylinderköpfe',
    material: 'Aluminiumguss',
    what: 'Ein Kopf auf jedem Zylinder, mit Brennraum, zwei Kanälen, Rippen und einer Fläche für das Kipphebelgehäuse.',
    purpose:
      'Er schließt den Zylinder und trägt Ventile, Kerze und Dekompressor. Kein anderes Gussteil des Motors wird so heiß.',
    note: 'Beide Einlasskanäle zeigen ins V und teilen sich eine Drosselklappe. Beide Auslasskanäle zeigen nach außen, der vordere in den Fahrtwind.',
    wear: [
      ['Klingeln unter Last', 'ein heißer Kopf, Ölkohle oder schlechter Kraftstoff.'],
      ['Ölrauch nach dem Ausrollen', 'verschlissene Ventilführungen.'],
    ],
    service: [
      'Beim Einfahren sollen die Köpfe am Sensor unter 225 °F (107 °C) bleiben.',
      'S&S setzt den Temperatursensor in den vorderen Kopf und den Klopfsensor an den hinteren.',
    ],
  },
  headbolts: {
    name: 'Kopfschrauben',
    material: 'Verzinkte Hülsenmuttern aus Stahl',
    what: 'Acht lange Muttern, die durch die Köpfe auf die Stehbolzen greifen.',
    purpose:
      'Sie pressen Kopf, Dichtung und Zylinder auf das Kurbelgehäuse. Die letzte Vierteldrehung dehnt die Bolzen um ein bekanntes Maß.',
    note: 'Sie liegen unter den Kipphebelgehäusen versteckt. Nachziehen geht daher nur, wenn diese abgebaut sind, und S&S nimmt sie von der regelmäßigen Kontrolle aus.',
    wear: [
      ['Leck an der Kopfdichtung', 'Schrauben in einem Zug angezogen.'],
      ['Verzogener Kopf', 'eine falsche Reihenfolge.'],
    ],
    service: ['In drei Schritten anziehen: 8 ft-lb (11 Nm), dann 18 ft-lb (24 Nm), dann 90° weiter. Gewinde ölen.'],
  },
  intakevalves: {
    name: 'Einlassventile',
    material: 'Edelstahl',
    what: 'Das größere Ventil jedes Kopfes, auf der Seite zum V hin.',
    purpose:
      'Es öffnet, um frisches Gemisch einzulassen, und dichtet ab, während das Gas brennt. Eine Feder schließt es wieder.',
    note: 'Es öffnet mehr als 16 mm, etwa doppelt so weit wie in den kleinen Autos hier. Bei nur zwei Ventilen muss der Hub das ausgleichen.',
    wear: [
      ['Schwache Kompression in einem Zylinder', 'ein verbranntes oder verbogenes Ventil.'],
      ['Rückschläge in den Ansaugtrakt', 'ein Ventil, das nicht schließt.'],
    ],
    service: [
      'Hub mit der Nockenwelle 640: 0,640 Zoll (16,26 mm).',
      'Öffnet 25° vor dem oberen Totpunkt, schließt 60° nach dem unteren Totpunkt.',
    ],
  },
  exhaustvalves: {
    name: 'Auslassventile',
    material: 'Hitzebeständiger Stahl',
    what: 'Das kleinere Ventil jedes Kopfes, auf der vom V abgewandten Seite.',
    purpose:
      'Es lässt das verbrannte Gas hinaus. Unter Last glüht es rot und kann seine Wärme nur über Sitz und Führung abgeben.',
    note: 'In einem luftgekühlten Kopf ist es das heißeste bewegte Teil. Ein zu mageres Gemisch schadet ihm zuerst.',
    wear: [
      ['Zischen im Auspuff', 'ein verbrannter Rand.'],
      ['Knallen im Schiebebetrieb', 'ein undichtes Ventil oder Falschluft.'],
    ],
    service: ['Öffnet 65° vor dem unteren Totpunkt, schließt 20° nach dem oberen Totpunkt.'],
  },
  seats: {
    name: 'Ventilsitze',
    material: 'Harte Eisenlegierung',
    what: 'Vier harte Ringe, die in das weiche Aluminium der Köpfe gepresst sind.',
    purpose: 'Die Ventile schließen gegen sie. Sie dichten ab und nehmen die meiste Wärme aus dem Ventil auf.',
    note: 'Aluminium allein wäre in kurzer Zeit eingeschlagen. Die Ringe sitzen so fest, dass der Kopf zum Wechseln heiß sein muss.',
    wear: [
      ['Ventil wandert mit der Zeit nach oben', 'ein eingeschlagener Sitz.'],
      ['Ring löst sich', 'ein überhitzter Kopf.'],
    ],
    service: [
      'Presssitz: 0,0050–0,0070 Zoll (0,127–0,178 mm).',
      'Breite, Einlass: 0,031 Zoll (0,787 mm), verschlissen höchstens 0,041 Zoll (1,041 mm). Auslass: 0,047 Zoll (1,194 mm), verschlissen höchstens 0,057 Zoll (1,448 mm).',
    ],
  },
  guides: {
    name: 'Ventilführungen & Schaftdichtungen',
    material: 'Bronze, Gummidichtung',
    what: 'Vier Bronzehülsen, in denen die Ventilschäfte gleiten, jede oben mit einer Gummidichtung.',
    purpose:
      'Sie halten die Ventile gerade über ihren Sitzen und führen Wärme ab. Die Dichtungen halten Öl aus den Kanälen fern.',
    note: 'Die Kipphebel drücken ein wenig zur Seite, und im Gehäuse darüber ist viel Öl. Darum verschleißen Führungen und Dichtungen zusammen.',
    wear: [
      ['Blauer Rauch beim Start', 'verhärtete Dichtungen.'],
      ['Ticken und unruhiger Leerlauf', 'zu viel Spiel am Schaft.'],
    ],
    service: [
      'Spiel, Einlass: 0,0012–0,0020 Zoll (0,030–0,051 mm), verschlissen höchstens 0,0035 Zoll (0,089 mm).',
      'Spiel, Auslass: 0,0017–0,0025 Zoll (0,043–0,064 mm), verschlissen höchstens 0,0040 Zoll (0,102 mm).',
    ],
  },
  springs: {
    name: 'Ventilfedern',
    material: 'Federstahl',
    what: 'Eine äußere und eine innere Feder an jedem Ventil.',
    purpose: 'Sie schließen die Ventile und halten Stößel, Stoßstange und Kipphebel in Kontakt mit der Nockenwelle.',
    note: 'Sie müssen auch eine lange Stoßstange zurückholen. Das ist ein Grund, warum so ein Motor langsamer dreht als einer mit obenliegenden Nockenwellen.',
    wear: [
      ['Leistungsverlust nahe der Höchstdrehzahl', 'ermüdete Federn.'],
      ['Aussetzer und Klappern', 'eine gebrochene Feder.'],
    ],
    service: ['S&S verlangt mindestens 0,025 Zoll (0,635 mm) Platz zwischen den Federn und dem Kipphebelgehäuse.'],
  },
  retainers: {
    name: 'Federteller & Ventilkeile',
    material: 'Titan, Stahl',
    what: 'Ein Teller auf jedem Federpaar und zwei kleine Keile, die ihn am Ventil halten.',
    purpose:
      'Die Federn drücken den Teller nach oben, und er zieht das Ventil zu. Je stärker sie drücken, desto fester klemmen die Keile.',
    note: 'S&S legt fest, wie weit der Ventilschaft über den Kopf ragen darf. Steht er höher, passt die Feder nicht mehr.',
    wear: [
      ['Ventil fällt in den Zylinder', 'ein Keil, der herausgesprungen ist.'],
      ['Kratzer innen im Kipphebelgehäuse', 'ein Teller, der anstößt.'],
    ],
    service: [
      'Höhe der Ventilspitze: 2,045–2,060 Zoll (51,94–52,32 mm), verschlissen höchstens 2,080 Zoll (52,83 mm).',
    ],
  },
  rockerbase: {
    name: 'Unterteile der Kipphebelgehäuse',
    material: 'Aluminium',
    what: 'Die untere Hälfte des Gehäuses auf jedem Kopf. Die Federn ragen durch zwei runde Fenster heraus.',
    purpose:
      'Es bildet einen öldichten Raum um die Kipphebel und trägt deren Halter. Von hier läuft das Öl zurück ins Kurbelgehäuse.',
    note: 'Die Stoßstangen kommen an einem Ende durch zwei Löcher. Bei Motoren mit obenliegenden Nockenwellen wäre dieses Gehäuse der Ventildeckel.',
    wear: [
      ['Öl läuft am Zylinder herunter', 'eine undichte Fuge am Unterteil.'],
      ['Dumpfes Klopfen von oben', 'eine Feder, die am Gehäuse anstößt.'],
    ],
    service: ['Schrauben des Unterteils, 5/16 Zoll: 15–18 ft-lb (20–24 Nm). In der Reihenfolge von S&S anziehen.'],
  },
  rockergaskets: {
    name: 'Dichtungen der Kipphebelgehäuse',
    material: 'Beschichtetes Blech, Gummi',
    what: 'Eine Dichtung unter jedem Gehäuse, eine Gummidichtung unter seinem Deckel und ein kleiner O-Ring.',
    purpose:
      'Sie halten das Öl im Inneren. Die obere Dichtung ist aus Gummi, der Deckel lässt sich also oft abnehmen und wieder aufsetzen.',
    note: 'Diese Fugen öffnet man an diesem Motor am häufigsten. Saubere Flächen helfen mehr als zusätzliche Dichtmasse.',
    wear: [
      ['Ölnebel auf den Rippen', 'eine platt gedrückte Dichtung.'],
      ['Undicht gleich nach der Arbeit', 'eine gequetschte Dichtung oder ein fehlender O-Ring.'],
    ],
  },
  rockershafts: {
    name: 'Kipphebelwellen',
    material: 'Gehärteter Stahl',
    what: 'Vier kurze hohle Wellen, eine in jedem Kipphebel.',
    purpose:
      'Auf ihnen schwingen die Hebel, und durch ihre Bohrung kommt Öl. Eine Kerbe lässt eine Schraube des Halters vorbei und hält die Welle gegen Verdrehen.',
    note: 'Die Kerbe muss zur Schraube zeigen, sonst lässt diese sich nicht einstecken. S&S verlangt, dass die Kerben von der Motormitte weg zeigen.',
    wear: [
      ['Ticken aus dem Kipphebelgehäuse', 'verschlissene Welle oder Buchse.'],
      ['Schraube geht nicht hinein', 'Welle falsch herum gedreht.'],
    ],
    service: [
      'Spiel in der Buchse: 0,0007–0,0018 Zoll (0,018–0,046 mm), verschlissen höchstens 0,0035 Zoll (0,089 mm).',
    ],
  },
  rockerarms: {
    name: 'Rollenkipphebel',
    material: 'Geschmiedeter Stahl',
    what: 'Vier Hebel, jeder mit einer Pfanne für die Stoßstange und einer Rolle für das Ventil.',
    purpose:
      'Die Stoßstange hebt ein Ende, und das andere drückt das Ventil auf. Die Rolle rollt über das Ventilende und reibt nicht.',
    note: 'Die längere Seite liegt am Ventil. Darum bewegt sich das Ventil weiter als die Stoßstange, und die Nocken können klein bleiben.',
    wear: [
      ['Lautes Ticken an einem Ventil', 'eine verschlissene Rolle oder Pfanne.'],
      ['Aussetzer und Lärm', 'ein gebrochener Hebel.'],
    ],
    service: ['Axialspiel auf der Welle: 0,001–0,012 Zoll (0,025–0,305 mm).'],
  },
  rockersupports: {
    name: 'Kipphebelhalter',
    material: 'Aluminium',
    what: 'Eine Brücke in jedem Kipphebelgehäuse, die beide Wellen hält.',
    purpose: 'Sie nimmt über die Wellen die Kraft der Federn auf und leitet sie mit vier Schrauben in den Kopf.',
    note: 'Beim Anziehen drückt sie gegen die Federn. S&S verlangt deshalb wenige Umdrehungen reihum an jeder Schraube und dann eine Pause, bis die Stößel nachgegeben haben.',
    wear: [
      ['Alle Ventile eines Kopfes ticken', 'lose Schrauben.'],
      ['Verbogene Stoßstange nach der Arbeit', 'Motor zu früh durchgedreht.'],
    ],
    service: [
      'Schrauben: 15–18 ft-lb (20–24 Nm).',
      'Fünf bis zehn Minuten warten. Den Motor erst drehen, wenn sich beide Stoßstangen von Hand drehen lassen.',
    ],
  },
  rockercovers: {
    name: 'Kipphebeldeckel',
    material: 'Aluminiumdruckguss, verchromt',
    what: 'Die Chromdeckel oben auf beiden Kipphebelgehäusen.',
    purpose:
      'Sie schließen die Gehäuse und halten das Öl innen. Sechs Schrauben mit weichen Scheiben halten jeden Deckel.',
    note: 'Das Gehäuse besteht aus mehreren Lagen. Der Deckel geht deshalb allein ab, und man sieht die Kipphebel sofort.',
    wear: [
      ['Öl am Deckelrand', 'eine alte Dichtung oder eine Schraube ohne Scheibe.'],
      ['Chrom blättert ab', 'Wasser und Salz.'],
    ],
    service: ['Schrauben, 1/4 Zoll: 100–120 in-lb (11–14 Nm).'],
  },
  releases: {
    name: 'Dekompressoren',
    material: 'Stahl mit elektrischer Spule',
    what: 'Ein kleines elektrisches Ventil in jedem Kopf, auf der Antriebsseite.',
    purpose:
      'Es öffnet, während der Anlasser dreht. Etwas Druck entweicht, und Anlasser und Batterie haben weniger zu tun.',
    note: 'Ein Zylinder mit einem Liter und 10,8:1 ist schwer durchzudrehen. Automotoren haben kleinere Zylinder und brauchen diese Hilfe nicht.',
    wear: [
      ['Anlasser quält sich am heißen Motor', 'ein Ventil, das nicht öffnet.'],
      ['Zischen während der Fahrt', 'ein undichtes Ventil.'],
    ],
    service: ['Drehmoment: 32–37 ft-lb (43–50 Nm), mit Montagepaste.'],
  },
} satisfies Partial<VTwinText['parts']>;
