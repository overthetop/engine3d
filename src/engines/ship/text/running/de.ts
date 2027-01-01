import type { ShipText } from '../../catalog';

export const running = {
  rods: {
    name: 'Pleuelstangen',
    material: 'Geschmiedeter Stahl',
    what: 'Geschmiedete Stangen zwischen Kurbelzapfen und Kreuzköpfen, mit einem breiten Lagersitz an jedem Ende.',
    purpose: 'Sie geben die Kraft der Kolben an die Kurbeln weiter und machen aus der geraden Bewegung einen Kreis.',
    note: 'Eine Pleuelstange berührt nie den Zylinder. Nur der Kreuzkopf läuft gerade, und die Stange schwingt unter ihm.',
    wear: [
      ['Klopfen bei jeder Umdrehung', 'ein verschlissenes Kurbelzapfenlager.'],
      ['Der Lagerrand steht vor', 'die Schale hat sich verschoben.'],
    ],
  },
  bigends: {
    name: 'Kurbelzapfenlagerdeckel',
    material: 'Geschmiedeter Stahl, Lagermetall',
    what: 'Die unteren Hälften der großen Lager um die Kurbelzapfen, jede mit vier langen Stehbolzen.',
    purpose: 'Sie halten die Stange an der Kurbel, wenn der Kolben hochgezogen wird, und tragen die untere Schale.',
    note: 'Das Gas drückt die Stange immer auf die Kurbel, der Deckel trägt wenig. Die obere Schale verschleißt zuerst.',
    wear: [
      ['Weißmetall am Boden des Kurbelraums', 'eine beschädigte Schale.'],
      ['Eine Mutter ist lose', 'alle Bolzen des Deckels prüfen.'],
    ],
    service: [
      'Service-Letter SL2013-572: Die Ringschraube zum Heben des Deckels muss rundum anliegen. Prüfe vor jedem Einsatz ihr Gewinde.',
      'Service-Letter SL09-509: Richtwert für die Lebensdauer 96.000 Stunden. Nicht ohne Grund öffnen.',
    ],
  },
  xbearings: {
    name: 'Kreuzkopflagerdeckel',
    material: 'Geschmiedeter Stahl, Lagermetall',
    what: 'Einteilige Deckel über den Kreuzkopfzapfen, mit einer breiten Lücke für den Fuß der Kolbenstange.',
    purpose: 'Sie halten die Stange am Kreuzkopfzapfen, wenn der Kolben oben abgebremst wird.',
    note: 'Dieses Lager schwingt nur hin und her, darum ist sein Ölfilm dünn. Die untere Hälfte ist deshalb so breit wie möglich.',
    wear: [
      ['Stumpfe graue, raue Oberfläche', 'Wasser im Öl.'],
      ['Aufgerissenes Lagermetall', 'zu wenig Öl beim Start.'],
    ],
    service: [
      'Service-Letter SL09-509: Richtwert für die Lebensdauer 64.000 Stunden. Lagerspiel einmal im Jahr prüfen.',
      'Projekthandbuch S50MC-C8: Alarm bei 0,2 % Wasser im Öl. Ab 0,35 % beginnt die Lagerfläche zu leiden.',
    ],
  },
  crossheads: {
    name: 'Kreuzkopfzapfen',
    material: 'Geschmiedeter Stahl, poliert',
    what: 'Dicke polierte Zapfen, an denen die Kolbenstange endet und die Pleuelstange beginnt, einer je Zylinder.',
    purpose: 'Sie verbinden die gerade Bewegung oben mit der schwingenden unten und übertragen die volle Gaskraft.',
    note: 'Ein Automotor hat dasselbe Gelenk im Kolben. Außerhalb des Zylinders bleibt es kühl und sauber.',
    wear: [
      ['Kratzer entlang des Zapfens', 'Schmutz im Öl.'],
      ['Nach dem Lauf warm', 'schlechte Schmierung.'],
    ],
    service: [
      'Service-Letter SL12-552: Prüfe Kreuzkopf- und Kurbelzapfenlager bei jeder dritten Kolbenüberholung, wenn ihr Verschleiß nicht überwacht wird.',
    ],
  },
  shoes: {
    name: 'Gleitschuhe',
    material: 'Stahlguss mit Weißmetall',
    what: 'Zwei dicke Platten an den Enden jedes Kreuzkopfzapfens, deren Gleitflächen mit Weißmetall belegt sind.',
    purpose:
      'Sie gleiten in den Führungen des Ständers auf und ab und nehmen den seitlichen Druck der schrägen Stange auf.',
    note: 'Beim Automotor macht das das Kolbenhemd und reibt dabei am Zylinder. Hier wird die Laufbuchse geschont.',
    wear: [
      ['Metall nur an einer Seite abgetragen', 'ein Kreuzkopf, der nicht fluchtet.'],
      ['Die Sensoren melden einen tiefer sitzenden Schuh', 'ein verschlissenes Lager darunter.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: Zwei Sensoren je Zylinder überwachen die tiefste Stellung der Schuhe und damit den Lagerverschleiß.',
    ],
  },
  telescopes: {
    name: 'Teleskop-Ölrohre',
    material: 'Stahl, Bronzebuchse',
    what: 'Zwei ineinander gleitende Rohre je Zylinder. Eines hängt am Ständer, das andere bewegt sich mit dem Kreuzkopf.',
    purpose:
      'Sie bringen Öl zum bewegten Kreuzkopf, der es auf sein Lager, das Kurbelzapfenlager und den Kolben verteilt.',
    note: 'Kein Schlauch könnte sich 127-mal in der Minute um zwei Meter dehnen. Hier gleitet ein Rohr im anderen.',
    wear: [
      ['Warmes Kolbenöl an einem Zylinder', 'eine undichte, verschlissene Buchse.'],
      ['Kratzer entlang des Rohrs', 'Schmutz im Öl.'],
    ],
  },
  pistonrods: {
    name: 'Kolbenstangen',
    material: 'Geschmiedeter Stahl, gehärtete Oberfläche',
    what: 'Glatte Stahlstangen zwischen Kolben und Kreuzköpfen, mit je vier Schrauben auf den Zapfen befestigt.',
    purpose: 'Sie leiten die Gaskraft durch die Stopfbuchse nach unten, und in ihrem hohlen Kern fließt Öl.',
    note: 'Die Stange bewegt sich nur gerade auf und ab. Deshalb lässt sie sich dicht umschließen.',
    wear: [
      ['Kratzer entlang der Stange', 'harter Schmutz in der Stopfbuchse.'],
      ['Schwarzes Öl an der Stange', 'verschlissene Ringe in der Stopfbuchse.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: Die Stange ist 195 mm dick. Ein Ersatzkolben mit Stange wiegt 930 kg und ist 2.855 mm lang.',
      'Für das Heben mit Werkzeug und Stopfbuchse nennt das Handbuch 975 kg.',
    ],
  },
  coolpipes: {
    name: 'Kühlölrohre',
    material: 'Stahl',
    what: 'Dünne Rohre in den hohlen Kolbenstangen, oben mit einem Flansch befestigt.',
    purpose: 'Im Rohr steigt das Öl zum heißen Kolbenboden auf und fließt im Spalt darum herum wieder ab.',
    note: 'Früher kühlte man große Kolben mit Wasser. Ein Leck ins Öl war dann eine ernste Gefahr.',
    wear: [
      ['Das Kolbenöl ist zu heiß', 'durch ein gerissenes Rohr nimmt das Öl eine Abkürzung.'],
      ['Klappern in der Stange', 'ein loses Rohr.'],
    ],
  },
  pistons: {
    name: 'Kolbenkronen',
    material: 'Hitzefester Stahl, verchromte Nuten',
    what: 'Die oberen Teile der Kolben: Stahlkronen mit vier Ringnuten und Kammern für Öl darunter.',
    purpose:
      'Sie halten Hitze und Druck des Feuers aus, während von unten gespritztes Öl das Metall vor dem Verbrennen schützt.',
    note: 'Ein hoher Rand über dem ersten Ring hält das Feuer von ihm fern. Das brachte diesem Motor lange Wartungsabstände.',
    wear: [
      ['Ausgebrannte Mulden oben', 'schlechte Einspritzventile.'],
      ['Das Öl im Kurbelraum riecht verbrannt', 'eine gerissene Krone.'],
    ],
    service: [
      'Service-Letter SL09-509: Überholung alle 16.000 Stunden, Druckprobe bei jeder zweiten. Richtwert für die Lebensdauer: 60.000 Stunden. Auftragschweißen ist zweimal erlaubt.',
    ],
  },
  skirts: {
    name: 'Kolbenhemden',
    material: 'Gusseisen mit Bronzeband',
    what: 'Kurze Ringe aus Gusseisen, von unten an die Kronen geschraubt, mit einem Band aus Bronze.',
    purpose:
      'Sie führen den Kolben in der Buchse. Neue Buchsen berühren zuerst die weiche Bronze und laufen sich schonend ein.',
    note: 'Sie sind sehr kurz, weil schon der Kreuzkopf die Seitenkräfte aufnimmt. Beim Automotor muss das Hemd lang sein.',
    wear: [
      ['Die Bronze ist abgetragen', 'der Kreuzkopf fluchtet nicht.'],
      ['Kratzer an einer Seite', 'ein Zylinder mit zu wenig Öl.'],
    ],
  },
  rings: {
    name: 'Kolbenringe',
    material: 'Beschichtetes Gusseisen',
    what: 'Vier Ringe in den Nuten jedes Kolbens. Der oberste hat einen besonderen gasdichten Stoß, die anderen sind schräg geschnitten.',
    purpose:
      'Sie dichten das Feuer gegen den Spülluftraum ab und pressen das Zylinderöl zu einem dünnen Film auf die Buchse.',
    note: 'Der oberste Ring lässt durch kleine Nuten etwas Gas durch, damit die Ringe darunter mittragen.',
    wear: [
      ['Schwarze Streifen quer über einen Ring', 'heißes Gas bläst vorbei.'],
      ['Gebrochener oder festsitzender Ring', 'zu viel oder zu wenig Zylinderöl.'],
    ],
    service: [
      'Service-Letter SL09-509: Alle 16.000 Stunden zusammen mit der Kolbenüberholung erneuern.',
      'Service-Letter SL09-509: Die Abstände gelten für Kolben mit hohem Rand über dem ersten Ring.',
    ],
  },
  stuffing: {
    name: 'Stopfbuchsengehäuse',
    material: 'Gusseisen, zweiteilig',
    what: 'Runde Gehäuse im Boden zwischen Zylinder und Kurbelraum, eines um jede Kolbenstange.',
    purpose:
      'Sie trennen den schmutzigen Spülluftraum vom sauberen Öl des Kurbelraums, obwohl sich die Stange hindurchbewegt.',
    note: 'Dank dieser Sperre kann der Motor billiges Schweröl verbrennen, ohne sein Schmieröl zu verderben.',
    wear: [
      ['Viel Öl aus dem Ablaufrohr', 'verschlissene Abstreifringe.'],
      ['Luft bläst in den Kurbelraum', 'verschlissene Dichtringe.'],
    ],
    service: ['Service-Letter SL09-509: Alle 16.000 Stunden prüfen, wenn der Kolben gezogen wird.'],
  },
  stuffrings: {
    name: 'Stopfbuchsenringe',
    material: 'Bronze, Lamellen aus Stahl',
    what: 'Sätze von Ringsegmenten im Gehäuse, die rundum laufende Federn an die Stange drücken.',
    purpose:
      'Die oberen streifen Schlamm ab, die mittleren dichten die Luft ab, und die unteren streifen Öl nach unten zurück.',
    note: 'Die Ringe sind in Stücke geteilt. So kann man sie wechseln, ohne die Stange auszubauen.',
    wear: [
      ['Zerkratzte Stange', 'Schlamm zwischen den Segmenten.'],
      ['Die Segmente berühren einander', 'der Ring ist verschlissen.'],
    ],
    service: [
      'Service-Letter SL09-509: Lamellen alle 32.000 Stunden erneuern.',
      'Service-Letter SL2016-624: Der oberste Abstreifring lässt sich vom Kurbelraum aus wechseln. Die gerade Bauart ohne Nuten lässt weniger Öl ab.',
    ],
  },
} satisfies Partial<ShipText['parts']>;
