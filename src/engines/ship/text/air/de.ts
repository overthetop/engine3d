import type { ShipText } from '../../catalog';

export const air = {
  scavenge: {
    name: 'Spülluftsammler',
    material: 'Geschweißter Stahl',
    what: 'Der lange runde Behälter auf der Abgasseite, der zu allen sechs Zylindern offen ist.',
    purpose:
      'Er speichert die verdichtete Luft, damit jeder Zylinder beim Öffnen seiner Schlitze denselben Druck vorfindet.',
    note: 'Er ist absichtlich groß. Alle sechs Zylinder atmen nacheinander, und der Druck darf für den nächsten nicht fallen.',
    wear: [
      ['Endlos läuft Wasser ab', 'ein undichter Ladeluftkühler.'],
      ['Das Sicherheitsventil bläst ab', 'ein Brand oder ein pumpender Turbolader.'],
    ],
    service: ['Service-Letter SL09-509: Klappen und Drosselklappen bei jeder Kontrolle der Schlitze prüfen.'],
  },
  flaps: {
    name: 'Rückschlagklappen',
    material: 'Stahlblech',
    what: 'Reihen dünner Klappen im Boden des Sammlers, über dem Ladeluftkühler.',
    purpose:
      'Die Luft vom Turbolader hebt sie an. Laufen die Gebläse, schließen sie und verhindern, dass die Luft zurückströmt.',
    note: 'Kein Motor bewegt sie. Allein die Richtung der Strömung entscheidet, ob sie offen sind.',
    wear: [
      ['Wenig Druck bei laufenden Gebläsen', 'eine Klappe bleibt offen.'],
      ['Klappern im Sammler', 'ein gebrochenes Scharnier.'],
    ],
    service: ['Service-Letter SL09-509: Bei jeder Kontrolle der Spülschlitze prüfen, ob sie sich bewegen.'],
  },
  coolerbox: {
    name: 'Kühlergehäuse',
    material: 'Geschweißter Stahl',
    what: 'Das Gehäuse zwischen Turbolader und Sammler, mit einer breiten Haube oben und einer runden Kammer unten.',
    purpose:
      'Es führt die heiße Luft durch den Kühler hinab und lenkt sie dann nach oben um. Dabei fallen Wassertropfen heraus.',
    note: 'Die scharfe Wende ist Absicht: Wasser ist schwerer als Luft und fliegt geradeaus in den Ablauf.',
    wear: [
      ['Wasser im Sammler', 'ein verstopfter Ablauf.'],
      ['Dröhnen wie eine Trommel', 'ein pumpender Turbolader.'],
    ],
    service: ['Projekthandbuch S50MC-C8: Der Ablauf eines Kühlers mit Wassernebel muss immer offen bleiben.'],
  },
  cooler: {
    name: 'Ladeluftkühler',
    material: 'Rohre aus Kupferlegierung mit Lamellen',
    what: 'Ein Block aus dünnen Rohren mit Lamellen, der sich wie eine Schublade in sein Gehäuse schieben lässt.',
    purpose: 'See- oder Frischwasser in den Rohren kühlt die verdichtete Luft, damit mehr davon in die Zylinder passt.',
    note: 'Verdichtete Luft ist über 150 °C heiß. Abgekühlt enthält dasselbe Volumen viel mehr Sauerstoff.',
    wear: [
      ['Die Luft wird wärmer, der Druck fällt', 'schmutzige Lamellen.'],
      ['Salzwasser im Ablauf', 'ein undichtes Rohr.'],
    ],
    service: [
      'Service-Letter SL09-509: Reinigen, bevor sein Druckverlust 50 % über dem Wert der Probefahrt liegt. Richtwert für die Lebensdauer: 45.000 Stunden.',
      'Projekthandbuch S50MC-C8: Nur bei stehendem Motor reinigen. Der Einsatz wiegt 1,4 t.',
    ],
  },
  mistcatcher: {
    name: 'Wasserabscheider',
    material: 'Rostfreier Stahl',
    what: 'Ein Rahmen mit gebogenen Blechen hinter dem Kühler, durch den die ganze Luft strömen muss.',
    purpose:
      'Er fängt die feinen Tropfen, die beim Abkühlen warmer, feuchter Luft entstehen, und leitet sie zum Ablauf.',
    note: 'Nahe am Äquator kommen täglich Tonnen von Wasser aus der Luft. Es würde das Öl von den Buchsen waschen.',
    wear: [
      ['Die Buchsen verschleißen bei feuchtem Wetter schnell', 'gebrochene Bleche oder ein verstopfter Ablauf.'],
      ['Lose Schrauben', 'Vibrationen. Sie können in einen Zylinder geraten.'],
    ],
    service: [
      'Service-Letter SL11-542: Bei jeder Kontrolle der Schlitze prüfen und alle 3.500 Stunden die Deckel abnehmen.',
    ],
  },
  blowers: {
    name: 'Hilfsgebläse',
    material: 'Stahl, Elektromotoren',
    what: 'Zwei elektrische Gebläse zu beiden Seiten des Ladeluftkühlers, jedes mit einem blauen Motor.',
    purpose: 'Sie liefern Luft beim Start und bei langsamer Fahrt, wenn das Abgas für den Turbolader zu schwach ist.',
    note: 'Ein Zweitakter kann nicht selbst Luft ansaugen. Ohne diese Gebläse würde er gar nicht starten.',
    wear: [
      ['Der Motor raucht bei kleiner Last', 'ein Gebläse steht.'],
      ['Die Gebläse schalten ständig ein und aus', 'die Last liegt genau am Schaltpunkt.'],
    ],
    service: ['Projekthandbuch S50MC-C8: zwei Motoren mit je 43 kW. Sie laufen unterhalb von etwa 25–35 % Last.'],
  },
  supports: {
    name: 'Stützen von Sammler & Turbolader',
    material: 'Stahlblech',
    what: 'Stahlstützen auf dem Luftsammler, die den Abgassammler tragen, und eine Konsole für den Turbolader.',
    purpose: 'Eine Stütze hält den Abgassammler fest, auf den anderen gleitet er, wenn er in der Hitze länger wird.',
    note: 'Von Raumtemperatur auf 400 °C erhitzt, wächst ein fünf Meter langes Stahlrohr um über 2 cm.',
    wear: [
      ['Risse an einer Stütze', 'ein festgerosteter Gleitfuß.'],
      ['Die Schrauben des Turboladers lösen sich', 'Vibrationen.'],
    ],
  },
  exhaust: {
    name: 'Abgassammler',
    material: 'Stahl mit Isolierung und Blechmantel',
    what: 'Der große blanke Behälter ganz oben, in dem das heiße Gas aller sechs Zylinder zusammenkommt.',
    purpose: 'Er gleicht die Stöße aus, damit der Turbolader einen gleichmäßigen Strom bekommt.',
    note: 'Kleine Motoren schicken jeden Stoß direkt zur Turbine. Bei einem so großen Motor ist gleichmäßiger Druck besser.',
    wear: [
      ['Ein heißer Fleck auf dem Blech', 'beschädigte Isolierung. Dort könnte Öl brennen.'],
      ['Knallen im Inneren', 'unverbrannter Kraftstoff.'],
    ],
    service: ['Projekthandbuch S50MC-C8: Der Abgassammler wiegt 5,6 t.'],
  },
  bellows: {
    name: 'Abgaskompensatoren',
    material: 'Rostfreier Stahl',
    what: 'Kurze gefaltete Rohre zwischen den Auslassventilen und dem Sammler, eines für jeden Zylinder.',
    purpose: 'Sie lassen den heißen Sammler wachsen und arbeiten, ohne an den Auslassventilen zu ziehen.',
    note: 'Ihre dünnen Falten biegen sich wie ein Akkordeon. Starre Rohre würden in wenigen Tagen reißen.',
    wear: [
      ['Ruß an einem Flansch', 'eine gebrochene Falte oder Dichtung.'],
      ['Lautes Zischen', 'Gas entweicht. Abstand halten.'],
    ],
  },
  gasinlet: {
    name: 'Gasrohr zum Turbolader',
    material: 'Stahl, mit Kompensator und Schutzgitter',
    what: 'Das kurze, weite Rohr vom Abgassammler zur Turbine, mit Falten und einem Stahlgitter im Inneren.',
    purpose: 'Es führt das Gas in den Turbolader. Das Gitter fängt Bruchstücke von Ringen oder Ventilen auf.',
    note: 'Ein Stück Kolbenring würde die Turbinenschaufeln sofort zerstören. Das Gitter hat schon viele Läufer gerettet.',
    wear: [
      ['Die Abgastemperatur steigt an allen Zylindern', 'ein verstopftes Gitter.'],
      ['Ruß an den Falten', 'ein Riss.'],
    ],
  },
  turbo: {
    name: 'Turboladergehäuse',
    material: 'Gusseisen, Aluminium',
    what: 'Das Gehäuse neben dem Motor, hinten mit der Turbine und vorn mit dem Verdichter.',
    purpose:
      'Es nutzt die Energie des Abgases, um Luft in den Motor zu drücken, und führt Öl zu den Lagern des Läufers.',
    note: 'Seine Kraft kostet nichts, denn das Gas ginge sonst durch den Schornstein. Ohne die zusätzliche Luft bliebe wenig von der Leistung des Motors.',
    wear: [
      ['Lauter Knall und Flattern', 'Pumpen des Verdichters. Last senken und nach Schmutz suchen.'],
      ['Öl im Luftrohr', 'verschlissene Dichtungen.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: Der Turbolader wiegt 5,1 t. Bei voller Leistung verlassen ihn 89.400 kg Gas pro Stunde mit 245 °C.',
      'Service-Letter SL09-509: Seine Überholung richtet sich nach dem Handbuch des Turboladerherstellers.',
    ],
  },
  rotor: {
    name: 'Turboladerläufer',
    material: 'Turbine aus Nickellegierung, Verdichter aus Aluminium',
    what: 'Eine Welle mit einem Turbinenrad am einen Ende und einem Verdichterrad am anderen.',
    purpose: 'Das Abgas treibt die Turbine, und der Verdichter auf derselben Welle presst frische Luft in den Motor.',
    note: 'Er dreht mehr als hundertmal so schnell wie die Kurbelwelle. Schon etwas Schmutz an einer Schaufel lässt ihn zittern.',
    wear: [
      ['Vibrationen', 'Schmutz oder eine beschädigte Schaufel.'],
      ['Läuft nach dem Abstellen zu schnell aus', 'verschlissene Lager.'],
    ],
    service: ['Projekthandbuch S50MC-C8: Ein Ersatzläufer für einen Turbolader TCA66 wiegt 220 kg.'],
  },
  silencer: {
    name: 'Ansaugschalldämpfer',
    material: 'Stahl, Filz, Drahtgewebe',
    what: 'Die große runde Trommel vor dem Verdichter, mit Filtergewebe überzogen.',
    purpose: 'Er saugt Luft aus dem Maschinenraum an, hält Schmutz zurück und schluckt das Pfeifen des Verdichters.',
    note: 'Der Motor atmet die Luft seines eigenen Raums. Darum blasen große Lüfter frische Luft vom Deck herein.',
    wear: [
      ['Der Luftdruck sinkt langsam', 'ein schmutziges Filtergewebe.'],
      ['Das Pfeifen wird lauter', 'loser oder fehlender Filz.'],
    ],
  },
  harness: {
    name: 'Sensoren & Kabel',
    material: 'Kupferleitungen, Stecker, Stahlschrank',
    what: 'Alle Sensoren, Motoren und Ventile, die mit Strom arbeiten, samt Kabeln und Schaltschrank.',
    purpose: 'Sie überwachen Druck, Temperatur und Drehzahl und bremsen den Motor, bevor ein Schaden wächst.',
    note: 'Zum Weiterlaufen braucht der Motor keinen Strom: Nocken und Pumpen sind mechanisch. Er braucht ihn für Steuerung und Schutz.',
    wear: [
      ['Ein Messwert springt auf null', 'ein gebrochener Draht oder ein loser Stecker.'],
      ['Mehrere Alarme zugleich', 'im Schrank fehlt eine Versorgung.'],
    ],
  },
} satisfies Partial<ShipText['parts']>;
