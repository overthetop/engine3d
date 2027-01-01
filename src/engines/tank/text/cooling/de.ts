import type { TankText } from '../../catalog';

export const cooling = {
  fanshafts: {
    name: 'Lüfterwellen',
    material: 'Stahl mit Kegelrädern',
    what: 'Zwei aufrechte Wellen, jede mit einem Paar Kegelräder am unteren Ende.',
    purpose:
      'Sie lenken den Antrieb nach oben und verdoppeln die Drehzahl, sodass die Lüfter bei voller Drehzahl 4.800/min erreichen.',
    note: 'Der Schiffsmotor und die Automotoren hier bewegen Wasser mit einer Pumpe. Dieser steckt seine Kraft in das Bewegen von Luft.',
    wear: [
      ['Lüfter läuft unruhig', 'verschlissenes Lager oder verschlissene Verzahnung.'],
      ['Brummen aus dem V', 'Kegelräder ohne Öl.'],
    ],
    service: ['Die Lüfter drehen 2:1 zur Kurbelwelle (WP 0003).'],
  },
  fantowers: {
    name: 'Lüftertürme',
    material: 'Aluminiumguss',
    what: 'Zwei Türme im V mit den aufrechten Wellen und ihren Lagern.',
    purpose: 'Sie tragen die Lüfter und leiten Öl zu den Kupplungen oben.',
    note: 'Die Einspritzpumpe steht zwischen ihnen, mit sehr wenig Platz auf beiden Seiten.',
    wear: [
      ['Öl im V unter einem Lüfter', 'Dichtung oben am Turm.'],
      ['Lüfter streift seinen Ring', 'verbogene Welle oder loser Turm.'],
    ],
    service: ['Hinterer Lüfterantrieb: WP 0168. Vorderer Lüfterantrieb und Gehäuse: WP 0169.'],
  },
  fanclutches: {
    name: 'Lüfterkupplungen',
    material: 'Stahl und Reibscheiben',
    what: 'Ein Paket Scheiben oben auf jedem Turm, zwischen Welle und Lüfter.',
    purpose:
      'Sie rutschen, wenn der Motor schnell hochdreht oder abrupt stehen bleibt. So zerstört der schwere Lüfter seine Zahnräder nicht.',
    note: 'Sie wirken wie eine Überlastkupplung. Ein Lkw-Lüfter hat eine Kupplung, um Leistung zu sparen.',
    wear: [
      ['Motor wird heiß, ein Lüfter ist langsam', 'verschlissene Scheiben.'],
      ['Brandgeruch von oben', 'eine Kupplung, die ständig rutscht.'],
    ],
    service: [
      'Rutschmoment 25–42 lb-ft (34–57 Nm), gemessen an der Mutter des Lüfters (WP 0045).',
      'Scheiben 0,1860 und 0,1900 Zoll dick (4,72 und 4,83 mm), Verschleißgrenze 0,1840 Zoll (4,67 mm).',
    ],
  },
  fans: {
    name: 'Kühllüfter',
    material: 'Guss aus Magnesiumlegierung',
    what: 'Zwei breite Lüfter, die flach oben auf dem Motor liegen.',
    purpose:
      'Sie bewegen die Luft durch die Ölkühler und an den Zylinderrippen vorbei. Bei voller Drehzahl sind das 20.000 Kubikfuß (570 m³) in der Minute.',
    note: 'Sie ersetzen die ganze Wasserkühlung: keine Pumpe, kein Wasserkühler, keine Schläuche und nichts, was einfriert.',
    wear: [
      ['Hohe Öltemperatur', 'schmutzige Rippen oder ein langsamer Lüfter.'],
      ['Schleifgeräusch', 'eine Spitze, die den Ring berührt.'],
    ],
    service: [
      'Mutter, WP 0174: 600–625 in-lb (68–71 Nm), mit neuem Splint.',
      'Spalt an den Spitzen mindestens 0,062 Zoll (1,57 mm) an vier Stellen (WP 0054).',
    ],
  },
  fanhousings: {
    name: 'Lüfterringe',
    material: 'Aluminiumblech',
    what: 'Ein Ring um jeden Lüfter, mit dem Deck verschraubt.',
    purpose: 'Ein enger Spalt an den Spitzen verhindert, dass Luft um die Flügel zurückströmt.',
    note: 'Der Ring lässt sich auf seinen Schrauben verschieben. So wird der Spalt eingestellt.',
    wear: [
      ['Weniger Luft und heißer Motor', 'verbeulter Ring oder zu großer Spalt.'],
      ['Ticken bei jeder Umdrehung', 'verrutschter Ring.'],
    ],
    service: [
      'Verschiebe den Ring, bis der Spalt überall mindestens 0,062 Zoll (1,57 mm) beträgt, dann anziehen und noch einmal prüfen.',
    ],
  },
  fanvanes: {
    name: 'Lüfter-Leitgitter',
    material: 'Aluminiumguss',
    what: 'Ein Stern aus festen Schaufeln in einem Ring über jedem Lüfter.',
    purpose:
      'Sie nehmen der Luft den Drall, damit der Lüfter weniger Leistung verschwendet. Außerdem halten sie Hände und Werkzeug fern.',
    note: 'Strahltriebwerke nutzen denselben Kniff mit ihren festen Schaufelreihen.',
    wear: [
      ['Klappern von oben', 'herausgefallene Schraube.'],
      ['Gebrochene Schaufel', 'jemand stand darauf.'],
    ],
    service: [
      'Die Schrauben haben drei Längen: die längsten auf der Schwungradseite, die kürzesten in der Mitte, mittlere auf der Dämpferseite (WP 0054).',
    ],
  },
  topshroud: {
    name: 'Obere Abdeckung',
    material: 'Aluminiumblech',
    what: 'Das Deck über dem ganzen Motor, mit zwei runden Öffnungen für die Lüfter.',
    purpose: 'Es schließt den Raum über den Zylindern, sodass die ganze Luft durch Kühler und Rippen muss.',
    note: 'Ohne sein Deck überhitzt der Motor, obwohl sich beide Lüfter drehen. Ein fehlender Deckel ist hier wichtig.',
    wear: [
      ['Heißer Motor nach einer Reparatur', 'offen gelassener Wartungsdeckel.'],
      ['Loser Schmutz unter dem Deck', 'gerissene Dichtungen am Rand.'],
    ],
    service: ['Zwölf selbstsichernde Muttern halten es, immer neue nehmen (WP 0055).'],
  },
  coolerframes: {
    name: 'Kühlerrahmen',
    material: 'Aluminium',
    what: 'Ein Rahmen an jeder Seite, der die Kühler trägt.',
    purpose: 'Er hält die Kühler im Luftstrom und dichtet ihre Ränder mit Gummi ab.',
    note: 'Sind Kühler und Rahmen ab, kommt man von der Seite an die Zylinder.',
    wear: [
      ['Kühler zittern', 'gerissener Halter.'],
      ['Luft strömt am Kühler vorbei', 'gerissener Gummistreifen.'],
    ],
    service: ['Rahmen und Wartungsdeckel: WP 0090.'],
  },
  enginecoolers: {
    name: 'Motorölkühler',
    material: 'Aluminium',
    what: 'Zwei Kühler vorn, einer an jeder Seite des Motors.',
    purpose:
      'Heißes Öl fließt durch flache Rohre, und die Luft der Lüfter nimmt seine Wärme auf. Das Öl trägt einen großen Teil der Wärme dieses Motors.',
    note: 'Im Auto kühlt Wasser das Öl. Hier ist es allein die Luft.',
    wear: [
      ['Öl heißer als 250 °F (121 °C)', 'Schmutz zwischen den Rippen oder ein klemmendes Ventil.'],
      ['Ölfilm auf dem Kühler', 'gerissenes Rohr.'],
    ],
    service: [
      'Ein Thermostatventil leitet kaltes Öl am Kühler vorbei. Es schließt bei 148 °F (64 °C) und öffnet bei 90–125 psi (6,2–8,6 bar) wieder.',
      'Normale Öltemperatur 180 °F (82 °C).',
    ],
  },
  transcoolers: {
    name: 'Getriebeölkühler',
    material: 'Aluminium',
    what: 'Zwei weitere Kühler derselben Art, hinter denen des Motors.',
    purpose: 'Sie kühlen das Getriebeöl, das beim Lenken und Bremsen des Panzers sehr heiß wird.',
    note: 'Das Öl von Motor und Getriebe mischt sich nie, auch wenn ihre Kühler gleich aussehen.',
    wear: [
      ['Getriebe zu heiß, Motor normal', 'diese Kühler sind schmutzig.'],
      ['Zu wenig Öl im Getriebe', 'undichtes Rohr hier.'],
    ],
    service: ['Motor- und Getriebeölkühler: WP 0072.'],
  },
  coolerscreens: {
    name: 'Kühlergitter',
    material: 'Stahldraht in Rahmen',
    what: 'Vier Drahtgitter außen auf den Kühlern.',
    purpose: 'Sie halten Laub, Steine und Werkzeug von den weichen Kühlrippen fern.',
    note: 'Im Gelände setzen sie sich schnell zu. Ein Blick darauf ist der erste Schritt, wenn der Motor heiß wird.',
    wear: [
      ['Öltemperatur steigt langsam', 'verstopftes Gitter.'],
      ['Verbogene Kühlrippen', 'nicht wieder angebautes Gitter.'],
    ],
    service: ['Der Kabelbaum ist darüber festgebunden. Lege ihn zuerst zur Seite (WP 0089).'],
  },
  deflectors: {
    name: 'Zylinder-Leitbleche',
    material: 'Aluminiumblech',
    what: 'Dünne Bleche zwischen den Zylindern und um den ersten und letzten jeder Bank.',
    purpose: 'Sie drücken die Luft rundum an die Rippen, auch auf der Seite, die vom Luftstrom abgewandt ist.',
    note: 'Jeder luftgekühlte Motor mit vielen Zylindern braucht sie, auch Flugmotoren. Ohne sie wird die Rückseite eines Zylinders zu heiß.',
    wear: [
      ['Ein Zylinder zu heiß', 'fehlendes oder verbogenes Blech.'],
      ['Klappern zwischen den Zylindern', 'lose Schraube.'],
    ],
    service: ['Leitbleche und Verkleidungen: WP 0127. Baue alle ein, bevor der Motor läuft.'],
  },
  endshrouds: {
    name: 'Endverkleidungen',
    material: 'Stahlblech',
    what: 'Wände vorn und hinten und Bleche um die Turbolader.',
    purpose: 'Sie trennen die heiße Luft des Auspuffs von der Kühlluft.',
    note: 'Heiß und kalt liegen im Panzer dicht beieinander. Diese einfachen Bleche verhindern, dass die Lüfter heiße Luft ansaugen.',
    wear: [
      ['Hohe Öltemperatur im Leerlauf', 'Lücke in einer Wand.'],
      ['Verbrannte Farbe neben einem Turbolader', 'weggelassenes Blech.'],
    ],
    service: ['Verkleidungen von Turboladern und Getriebe: WP 0095.'],
  },
} satisfies Partial<TankText['parts']>;
