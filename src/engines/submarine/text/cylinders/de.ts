import type { SubmarineText } from '../../catalog';

export const cylinders = {
  pistons: {
    name: 'Untere Kolben',
    material: 'Gusseisen',
    what: 'Zehn Kolben, die von unten in die Laufbuchsen fahren, jeder mit dem Boden gegen einen anderen Kolben.',
    purpose:
      'Sie verdichten die Luft von unten, nehmen den Schub des brennenden Gases auf und öffnen am Hubende die Auslassschlitze.',
    note: 'Sie werden heißer als die oberen, denn alles verbrannte Gas strömt an ihren Böden vorbei hinaus.',
    wear: [
      ['Kein Unterdruck mehr im Kurbelraum', 'gerissener Kolben. Sofort suchen.'],
      ['Brandspuren am Kolbenboden', 'eine schlecht sprühende Düse.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Untere Kolben ausbauen und neu beringen dauert etwa 3 Arbeitsstunden je Zylinder.',
      'Engineman 3 (1957): Öl kühlt die Kolben von innen. Aus den unteren läuft es in die Ölwanne.',
    ],
  },
  lowerrings: {
    name: 'Untere Kolbenringe',
    material: 'Gusseisen',
    what: 'Vier Gasringe nahe an jedem Kolbenboden und drei Ölringe nahe am offenen Ende.',
    purpose: 'Die Gasringe dichten den Brennraum ab. Die Ölringe halten den Ölfilm dünn und führen den Rest zurück.',
    note: 'Jeder Gasring gleitet zweimal je Umdrehung über die Auslassschlitze. Darum verschleißen diese Ringe schneller als die oberen.',
    wear: [
      ['Blauer Rauch', 'verschlissene oder festsitzende Ölringe.'],
      ['Startet schlecht', 'Gasringe dichten nicht mehr.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Diese Ringe sind doppelt so oft fällig wie die oberen. Durch die Auslassschlitze ansehen.',
      'Engineman 3 & 2: Von den Ölringen haben die zwei nächsten zur Kurbelwelle Schlitze, der nächste zum Bolzen ist ein Abstreifer.',
    ],
  },
  lowerpins: {
    name: 'Untere Kolbenbolzen & Träger',
    material: 'Gehärteter Stahl, Gusseisen',
    what: 'Ein hohler Bolzen in einem eigenen Einsatz, der vom offenen Ende her in den Kolben geschraubt ist.',
    purpose:
      'Der Bolzen verbindet Kolben und Pleuel. Der Einsatz nimmt die Kraft auf, so braucht die dünne Kolbenwand keine Löcher.',
    note: 'Eine Wand ohne Löcher lässt weder Gas noch Öl in die Schlitze, an denen hier jeder Kolben vorbei muss.',
    wear: [
      ['Leichtes Klopfen im Leerlauf', 'verschlissene Buchse im Pleuel.'],
      ['Schrauben des Einsatzes sind lose', 'falsch montiert. Motor abstellen.'],
    ],
    service: ['NUREG/CR-4590 bestätigt einen zweiteiligen Kolben mit eingeschraubtem Bolzenträger.'],
  },
  upperpistons: {
    name: 'Obere Kolben',
    material: 'Gusseisen',
    what: 'Zehn Kolben, die kopfüber hängen und von oben in dieselben Laufbuchsen fahren.',
    purpose: 'Sie ersetzen den Zylinderkopf, liefern selbst Leistung und öffnen die Schlitze für die Frischluft.',
    note: 'An ihren Böden strömt kühle Luft statt heißem Abgas vorbei. Deshalb halten sie länger als die unteren.',
    wear: [
      ['Öl im Zylinder nach dem Stillstand', 'es sickert an diesem Kolben vorbei nach unten.'],
      ['Weißer Rauch beim Start', 'dieses Öl verbrennt.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Ein einzelner oberer Kolben lässt sich nach unten durch die Laufbuchse ausbauen, ohne die obere Kurbelwelle zu entfernen.',
      'Bericht der Küstenwache 1978: Den Motor nach dem Abstellen über eine halbe Stunde lang durchdrehen, sonst sammelt sich Öl in den Zylindern.',
    ],
  },
  upperrings: {
    name: 'Obere Kolbenringe',
    material: 'Gusseisen',
    what: 'Vier Gasringe nahe an jedem Kolbenboden und drei Ölringe am offenen Ende, das hier oben liegt.',
    purpose: 'Sie dichten den Brennraum nach oben ab und halten das Öl des oberen Kurbelraums vom Zylinder fern.',
    note: 'Die Schwerkraft arbeitet gegen sie: Öl will hier immer hinunter. Bei den unteren Kolben fällt es von selbst weg.',
    wear: [
      ['Öl im Abgas bei Leerlauf', 'fehlender oder verschlissener Ölring.'],
      ['Luftdruck sinkt', 'Gasringe blasen an den Schlitzen durch.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Diese Ringe alle 2.500 Stunden oder öfter durch die Luftschlitze ansehen. Sind sie verschlissen, ist die Grundüberholung fällig.',
      'Bericht der Küstenwache 1978: In die dritte Ölringnut einen Ring mit Ablauf einsetzen, falls sie leer ist.',
    ],
  },
  upperpins: {
    name: 'Obere Kolbenbolzen & Träger',
    material: 'Gehärteter Stahl, Gusseisen',
    what: 'Derselbe hohle Bolzen in einem geschraubten Einsatz, kopfüber eingebaut.',
    purpose: 'Er verbindet den oberen Kolben mit seinem Pleuel und lässt Kühlöl vom Pleuel in den Kolben.',
    note: 'Das gebrauchte Öl tritt oben aus und läuft um die Zylinder herum zurück in die Wanne.',
    wear: [
      ['Klopfen aus dem oberen Kurbelraum', 'verschlissener Bolzen oder Buchse.'],
      ['Kolben wird heiß', 'verstopfter Ölkanal im Bolzen.'],
    ],
  },
  liners: {
    name: 'Zylinderlaufbuchsen',
    material: 'Gusseisen',
    what: 'Zehn lange Rohre, die sich je zwei Kolben teilen. Nahe an jedem Ende liegt ein Kranz von Schlitzen.',
    purpose:
      'Sie führen beide Kolben und halten das Gas zwischen ihnen. Die Luftschlitze liegen oben, die Auslassschlitze unten.',
    note: 'Das Feuer brennt in der Mitte des Rohrs. Darum sitzen die Düsen in der Wand und nicht in einem Kopf.',
    wear: [
      ['Hoher Ölverbrauch', 'verschlissene oder verglaste Bohrung.'],
      ['Grate neben den Schlitzen', 'Ölkohle, von den Ringen zerkratzt.'],
    ],
    service: [
      'Engineman 2 (1957): Weil zwei Kolben darin laufen, diese Buchse an mindestens doppelt so vielen Stellen messen wie eine gewöhnliche.',
      'Bericht der Küstenwache 1978: Die Bohrung durch die Auslassschlitze abtasten, oder wenn der untere Kolben ausgebaut ist.',
    ],
  },
  jackets: {
    name: 'Kühlmäntel',
    material: 'Gusseisen',
    what: 'Hülsen um die heiße Mitte der Laufbuchsen, mit Öffnungen für Düsen und Ventile.',
    purpose: 'Zwischen Mantel und Buchse strömt Kühlwasser und führt die Verbrennungswärme ab.',
    note: 'Das Wasser bleibt in den Hülsen und berührt das Gestell nie. So können die Bleche nicht von innen rosten.',
    wear: [
      ['Weißer Dampf aus dem Abgas', 'eine gerissene Buchse lässt Wasser ein.'],
      ['Wasser im Öl', 'die untere Dichtung ist undicht.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Die Dichtung zwischen Buchse und Mantel am Auslassende leckte an fast allen Motoren. Ein Motor verlor dadurch 31 Buchsen.',
    ],
  },
  seals: {
    name: 'Buchsendichtungen',
    material: 'Hitzefester Gummi, Kupfer',
    what: 'Gummiringe an Mantel und Auslassgürtel und ein Kupferring unter dem Flansch.',
    purpose: 'Sie trennen Wasser, Öl, Luft und Abgas dort, wo die Buchse durch die Decks des Gestells geht.',
    note: 'Eine heiße Buchse wird länger. Gummiringe lassen sie gleiten und dichten trotzdem.',
    wear: [
      ['Wasser läuft unter dem Abgasraum heraus', 'verhärteter Ring.'],
      ['Unterdruck im Kurbelraum sinkt', 'Luft strömt an der Buchse vorbei.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Ringe für hohe Temperatur einbauen, dazu einen Ring zwischen Auslassgürtel und Gestell. Vorher die scharfe Kante der Bohrung brechen, sonst schneidet sie den Ring.',
    ],
  },
  adapters: {
    name: 'Düsenhalter',
    material: 'Nichtrostender Stahl, Kupferdichtung',
    what: 'Gewindehülsen, die durch den Mantel in die Wand der Laufbuchse reichen.',
    purpose: 'Sie halten die Einspritzdüsen und trennen sie vom Kühlwasser.',
    note: 'Vier Hülsen durchbohren jeden Zylinder: zwei für Düsen, eine für das Anlassventil und eine für das Sicherheitsventil.',
    wear: [
      ['Wasser an einer Düse', 'undichte Kupferdichtung.'],
      ['Gummiring wird hart', 'zu heißes Kühlwasser.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Die Kupferdichtung weichglühen, mittig auflegen und mit Fett halten. Die abgeschrägte Seite zeigt zum Halter.',
    ],
  },
  belts: {
    name: 'Auslassgürtel',
    material: 'Gusseisen',
    what: 'Ringe um die Auslassschlitze jeder Laufbuchse, mit einer Öffnung zu jeder Seite.',
    purpose:
      'Sie sammeln das Gas aus allen Schlitzen eines Zylinders und leiten es nach links und rechts in die Abgassammler.',
    note: 'Gas, das nach beiden Seiten abzieht, erwärmt die Buchse gleichmäßig. Einseitig würde sie sich verbiegen.',
    wear: [
      ['Öl läuft zwischen den Kurbelraumtüren hinunter', 'ein Spalt zwischen Gürtel und Gestell.'],
      ['Abgasgeruch am unteren Deck', 'verbrannte Dichtung.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Ein Gummiring zwischen Gürtel und Gestell stoppt das Ölleck. Ältere Motoren lassen sich nachrüsten.',
    ],
  },
  reliefvalves: {
    name: 'Sicherheitsventile',
    material: 'Stahl, Kupferdichtung',
    what: 'Ein kleines federbelastetes Ventil in jedem Zylinder, gegenüber dem Anlassventil, mit einem Prüfhahn.',
    purpose: 'Es öffnet, wenn der Druck gefährlich wird, zum Beispiel wenn Öl oder Wasser im Zylinder steht.',
    note: 'Am Prüfhahn schließt man ein Messgerät an und vergleicht den Zünddruck aller zehn Zylinder.',
    wear: [
      ['Ventil knallt beim Start', 'Flüssigkeit im Zylinder. Anhalten und von Hand durchdrehen.'],
      ['Ventil bläst ständig ab', 'schwache Feder oder zu frühe Einspritzung.'],
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
