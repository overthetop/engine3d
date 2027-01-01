import type { ShipText } from '../../catalog';

export const valveGear = {
  seats: {
    name: 'Auslassventilsitze',
    material: 'Stahl, gehärteter Sitz',
    what: 'Stahlringe unter den Gehäusen der Auslassventile, mit dem Sitz für das Ventil und einem Kanal für Wasser.',
    purpose: 'Sie schließen den Zylinder zusammen mit dem Ventil und leiten dessen Hitze ins Kühlwasser.',
    note: 'Der Ring lässt sich wechseln, ohne das Gehäuse darüber zu erneuern. Nur die Sitzkante trifft das Ventil.',
    wear: [
      ['Brandkanal quer über den Sitz', 'heißes Gas ist lange durchgeblasen.'],
      ['Kleine Dellen', 'harte Ascheteilchen. Leichtes Schleifen genügt.'],
    ],
    service: [
      'Service-Letter SL2022-729: Bei breiten Sitzen Ventil und Sitz alle 16.000 Stunden schleifen, bevor aus kleinen Dellen Brandkanäle werden.',
    ],
  },
  valves: {
    name: 'Auslassventile',
    material: 'Nickellegierung oder beschichteter Stahl',
    what: 'Ein großes Ventil in der Mitte jedes Deckels. Kleine Flügel am Schaft drehen es im Gasstrom.',
    purpose: 'Es lässt das verbrannte Gas zum Turbolader und bleibt gegen den Druck des Feuers geschlossen.',
    note: 'Gas geht oben hinaus, Luft kommt unten herein. So wird der Zylinder nur in einer Richtung gespült.',
    wear: [
      ['Hohe Abgastemperatur an einem Zylinder', 'ein undichtes Ventil.'],
      ['Das Ventil dreht sich nicht mehr', 'verschlissene Flügel oder ein klemmender Schaft.'],
    ],
    service: [
      'Service-Letter SL09-509: Erste Kontrolle nach 6.000 Stunden, dann alle 16.000. Richtwert für die Lebensdauer: 50.000 Stunden, aufgearbeitet 100.000.',
      'Service-Letter SL2024-757: Aufarbeiten durch Schweißen ist höchstens zweimal erlaubt, und nicht bei jeder Bauart.',
      'Projekthandbuch S50MC-C8: Ein komplettes Ersatzventil wiegt 449 kg und ist 1.310 mm hoch.',
    ],
  },
  cages: {
    name: 'Auslassventilgehäuse',
    material: 'Gusseisen, wassergekühlt',
    what: 'Gussgehäuse auf den Deckeln, die den Ventilschaft führen und das Gas zum Abgassammler umlenken.',
    purpose: 'Sie tragen das Ventil und seinen Antrieb, und Wasser um den Gaskanal hält den Schaft kühl.',
    note: 'Das ganze Gehäuse lässt sich in einem Stück abnehmen. So setzt die Besatzung im Hafen in wenigen Stunden ein Ersatzventil ein.',
    wear: [
      ['Wasser tropft in den Zylinder', 'Korrosion bis in den Gaskanal.'],
      ['Gas bläst am Schaft heraus', 'eine verschlissene Schaftdichtung.'],
    ],
    service: [
      'Service-Letter SL09-509: Nach den ersten 6.000 Stunden zwei oder drei Ventile mit Sitz und Luftfeder prüfen.',
    ],
  },
  airsprings: {
    name: 'Luftfedern',
    material: 'Stahlzylinder, Luft mit 7 bar',
    what: 'Ein Zylinder und ein Kolben am Schaft jedes Auslassventils, mit einem Rohr, das sie mit Luft versorgt.',
    purpose:
      'Die unter dem Kolben zusammengepresste Luft schließt das Ventil. Ein Sicherheitsventil an der Seite begrenzt den Druck.',
    note: 'Stahlfedern dieser Größe würden nach einiger Zeit brechen. Luft ermüdet nicht, und das Ventil kann sich drehen.',
    wear: [
      ['Das Ventil schlägt oder bleibt offen', 'zu wenig Luftdruck.'],
      ['Öl im Luftraum', 'eine verschlissene Schaftdichtung.'],
    ],
    service: ['Projekthandbuch S50MC-C8: Das System arbeitet mit Luft von 7 bar.'],
  },
  hydcyls: {
    name: 'Hydraulikzylinder der Ventile',
    material: 'Stahl',
    what: 'Kleine Ölzylinder oben auf den Auslassventilen, jeder mit einem Ring zum Anheben.',
    purpose:
      'Öl unter hohem Druck schiebt ihren Kolben nach unten. Das öffnet das Auslassventil gegen Gas und Luftfeder.',
    note: 'Öl ersetzt die langen Stoßstangen und Kipphebel älterer Motoren. Das ist leiser, und nichts verbiegt sich.',
    wear: [
      ['Das Ventil öffnet spät und klopft', 'Luft im Öl.'],
      ['Öl rund um den Zylinder', 'ein verschlissener Kolbenring.'],
    ],
  },
  hppipes: {
    name: 'Hochdruck-Ölrohre',
    material: 'Stahl',
    what: 'Sechs Stahlrohre, die von den Betätigern an der Nockenwelle zu den Auslassventilen aufsteigen.',
    purpose: 'Sie tragen den Druck als steife Ölsäule vom Betätiger zum Ventil.',
    note: 'Sie führen um den Deckel herum, darum kann die Nockenwelle tief neben den Zylindern liegen.',
    wear: [
      ['Ölnebel an einer Verbindung', 'ein beschädigter Kegelsitz.'],
      ['Das Rohr zittert', 'eine lose Schelle.'],
    ],
  },
  actuators: {
    name: 'Auslassventil-Betätiger',
    material: 'Stahl',
    what: 'Zylinder auf den Rollenführungen, einer neben jeder Einspritzpumpe, durch ein Ölrohr verbunden.',
    purpose: 'Die Auslassnocken heben ihre Kolben, und diese pressen Öl zu den Ventilen hinauf.',
    note: 'Bei jedem Hub entweicht etwas Öl und wird dazwischen ersetzt. So kommt auch Luft heraus.',
    wear: [
      ['Das Ventil öffnet zu wenig', 'ein undichter Kolben oder ein klemmendes Füllventil.'],
      ['Schaum im Öl', 'eine Stelle, die Luft zieht.'],
    ],
    service: [
      'Service-Letter SL09-509: Dichtungen der Hydraulik alle 32.000 Stunden erneuern. Richtwert für die Lebensdauer: 64.000 Stunden.',
    ],
  },
  exrollers: {
    name: 'Auslass-Rollenführungen',
    material: 'Einsatzgehärteter Stahl',
    what: 'Rollen in Gleitstücken, die den Auslassnocken folgen. Auf jeder sitzt ein Kolben.',
    purpose: 'Sie machen aus der Drehung des Nockens den Hub des Ölkolbens, ohne zu reiben.',
    note: 'Die Rolle muss frei drehen. Bleibt sie stehen, bekommt der Nocken in wenigen Stunden eine flache Stelle.',
    wear: [
      ['Flache oder matte Stelle auf einer Rolle', 'sie hat stillgestanden.'],
      ['Ticken im Takt der Drehzahl', 'Rolle oder Nocken beschädigt.'],
    ],
    service: ['Service-Letter SL09-509: Oberflächen und freien Lauf alle 1.500 Stunden im eingebauten Zustand prüfen.'],
  },
  camshaft: {
    name: 'Nockenwelle',
    material: 'Stahl, Nocken aufgeschrumpft',
    what: 'Eine lange Welle im Kasten neben den Zylindern, mit zwei Nocken für jeden Zylinder.',
    purpose:
      'Ein Nocken öffnet das Auslassventil, der andere treibt die Einspritzpumpe, beide beim richtigen Kurbelwinkel.',
    note: 'Nur der Schrumpfsitz hält die Nocken. Öldruck kann sie aufweiten, dann lassen sie sich zum Einstellen verdrehen.',
    wear: [
      ['Ein Zylinder arbeitet zum falschen Zeitpunkt', 'sein Nocken ist gerutscht.'],
      ['Grübchen auf einer Nockenspitze', 'ermüdetes Metall. Es wird schnell schlimmer.'],
    ],
    service: ['Service-Letter SL2012-567: Kupplungsschrauben nach dem ersten Jahr prüfen, dann alle 8.000 Stunden.'],
  },
  cambearings: {
    name: 'Nockenwellenlager',
    material: 'Stahl mit Lagermetall',
    what: 'Sechs Stützen entlang der Nockenwelle, jede mit einer dünnen Lagerschale in der unteren Hälfte.',
    purpose: 'Sie tragen die Welle, die von den Rollen immer nach unten gedrückt wird, nie nach oben.',
    note: 'Die obere Hälfte braucht keine Schale. Der Deckel hält die Welle nur fest, falls etwas bricht.',
    wear: [
      ['Warmer Deckel neben einem Lager', 'eine verstopfte Ölbohrung.'],
      ['Die Laufspur des Nockens wandert auf der Rolle', 'verschlissene Lager.'],
    ],
  },
} satisfies Partial<ShipText['parts']>;
