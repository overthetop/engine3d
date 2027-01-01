import type { DieselText } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Zylinderkopfdichtung',
    material: 'Mehrere Lagen Stahl',
    what: 'Ein dünnes Blech zwischen Block und Kopf, mit Löchern für Bohrungen, Schrauben, Öl und Kühlmittel.',
    purpose:
      'Sie dichtet die Verbrennung bei weit über 100 bar ab und daneben Öl und Kühlmittel. Erhabene Sicken um die Bohrungen drücken dort am stärksten.',
    note: 'Es gibt sie in mehreren Dicken. Die Dicke bestimmt den Abstand zwischen Kolben und Kopf, darum richtet sie sich nach dem Überstand der Kolben.',
    wear: [
      ['Blasen im Kühlmittel', 'Gas aus einem Zylinder dringt ein.'],
      ['Weißer Rauch und Kühlmittelverlust', 'ein Leck zwischen Bohrung und Kühlmittel.'],
    ],
  },
  headbolts: {
    name: 'Zylinderkopfschrauben',
    material: 'Hochfester Stahl',
    what: 'Zehn lange Schrauben, die den Kopf auf dem Block halten. Sie sitzen unter den Nockenwellen.',
    purpose: 'Sie dehnen sich wie Federn und pressen den Kopf stärker auf die Dichtung, als die Verbrennung ihn hebt.',
    note: 'Ihre Gewinde beginnen tief im Block. So ziehen sie an den Wänden und nicht am oberen Rand der Bohrungen, die rund bleiben.',
    wear: [
      ['Feuchte Stellen an der Dichtung', 'Schrauben wurden zweimal benutzt oder in falscher Reihenfolge angezogen.'],
      ['Schraube bricht beim Anziehen', 'sie war schon einmal gedehnt.'],
    ],
    service: [
      'Für die Anzugsschritte fanden wir keine freie offizielle Quelle. Nimm sie aus dem Reparaturleitfaden von Volkswagen.',
    ],
  },
  head: {
    name: 'Zylinderkopf',
    material: 'Aluminiumguss, sechzehn Ventile',
    what: 'Der obere Abschluss der Zylinder mit Kanälen, Ventilen, Glühkerzen und Sitzen für die Injektoren. Luft kommt auf einer Seite herein, Abgas geht auf der anderen hinaus.',
    purpose:
      'Er schließt die Brennräume und gibt ihre Wärme an das Kühlmittel ab. Es fließt durch zwei Mäntel, einen über dem anderen.',
    note: 'Die Ventile eines Zylinders stehen verdreht zur Bohrung. So öffnet jede Nockenwelle an jedem Zylinder ein Einlass- und ein Auslassventil.',
    wear: [
      ['Kühlmittelverlust und Überhitzung', 'ein Riss zwischen den Ventilsitzen.'],
      ['Öl im Kühlmittel', 'ein Riss oder eine defekte Dichtung.'],
    ],
    service: ['Am Schwungradende führt ein Kanal für heißes Abgas durch den Kopf.'],
  },
  intakevalves: {
    name: 'Einlassventile',
    material: 'Hitzebeständiger Stahl',
    what: 'Acht Ventile, die Luft in die Zylinder lassen, zwei für jeden.',
    purpose:
      'Sie öffnen, während der Kolben nach unten geht. Der Ring, mit dem sie auf dem Sitz liegen, dichtet die Verbrennung ab und leitet Wärme weiter.',
    note: 'An jeder Nockenwelle hängt eines davon. Weil sich eine Welle verdrehen lässt, kann das hintere Ventil später öffnen als sein Nachbar. Das gibt mehr Drall.',
    wear: [
      ['Schwache Verdichtung in einem Zylinder', 'ein undichtes oder verbogenes Ventil.'],
      ['Rauer Lauf nach einem Riemenriss', 'verbogene Ventile.'],
    ],
  },
  exhaustvalves: {
    name: 'Auslassventile',
    material: 'Hitzebeständiger Stahl, gepanzerter Sitz',
    what: 'Acht Ventile, die das verbrannte Gas hinauslassen, zwei für jeden Zylinder.',
    purpose:
      'Sie öffnen kurz bevor der Kolben unten ankommt. Heißes Gas strömt an ihnen vorbei, und sie geben ihre Wärme an Sitz und Führung ab.',
    note: 'Wird die zweite Nockenwelle zurückgedreht, bleibt eines länger offen. Dann bleibt etwas heißes Gas im Zylinder und wärmt die nächste Füllung.',
    wear: [
      ['Ticken und weniger Leistung', 'ein verbrannter Sitz.'],
      ['Knallen im Auspuff', 'ein Ventil schließt nicht mehr.'],
    ],
  },
  springs: {
    name: 'Ventilfedern und Dichtungen',
    material: 'Federstahl, Dichtungen aus Gummi',
    what: 'Eine Feder um jedes Ventil mit einem Teller darauf, gehalten von zwei kleinen Keilen. Unten auf der Führung sitzt eine Dichtung.',
    purpose:
      'Sie schließen die Ventile und pressen sie auf ihre Sitze. Die Dichtungen lassen gerade genug Öl durch, um die Schäfte zu schmieren.',
    note: 'Die Keile sind winzig und halten nur durch ihre Form. Sitzt einer nicht richtig, fällt das Ventil in den Zylinder.',
    wear: [
      ['Blaue Wolke nach langem Leerlauf', 'verhärtete Dichtungen.'],
      ['Aussetzer bei hoher Drehzahl', 'eine müde oder gebrochene Feder.'],
    ],
  },
  fingers: {
    name: 'Rollenschlepphebel und Ausgleichselemente',
    material: 'Stahlblech mit Nadelrolle',
    what: 'Sechzehn Hebel zwischen Nockenwellen und Ventilen. Jeder ruht auf einem kleinen hydraulischen Element.',
    purpose:
      'Der Nocken drückt auf die Rolle, und der Hebel drückt das Ventil auf. Das Element füllt sich mit Öl und gleicht jedes Spiel aus.',
    note: 'Die Rolle rollt, wo bei älteren Motoren der Nocken gleitet. Das spart Reibung, und niemand muss die Ventile einstellen.',
    wear: [
      ['Ticken nach dem Start', 'ein Element hat sein Öl verloren; es sollte bald aufhören.'],
      ['Dauerndes Ticken', 'eine verschlissene Rolle oder ein defektes Element.'],
    ],
  },
  camshaft1: {
    name: 'Angetriebene Nockenwelle',
    material: 'Stahlrohr mit gefügten Nocken',
    what: 'Die Welle über der Abgasseite. Der Riemen dreht sie, und ein Zahnrad am anderen Ende dreht die zweite.',
    purpose: 'Sie öffnet an jedem Zylinder ein Einlass- und ein Auslassventil, im richtigen Moment des Zyklus.',
    note: 'Ein Nadellager trägt ihr vorderes Ende, an dem der Riemen zieht. Die anderen Lager sind glatt und brauchen Öldruck.',
    wear: [
      ['Ticken im Takt des Motors', 'ein verschlissener Nocken.'],
      ['Öl hinter dem Riemenrad', 'ein undichter Dichtring.'],
    ],
    service: ['Sie lässt sich nicht einzeln ersetzen, nur zusammen mit dem Rahmen.'],
  },
  camshaft2: {
    name: 'Verstellbare Nockenwelle',
    material: 'Stahlrohr mit gefügten Nocken',
    what: 'Die Welle über der Ansaugseite. Zahnräder am Schwungradende drehen sie über den Versteller.',
    purpose: 'Sie öffnet die anderen acht Ventile. Öldruck kann sie um bis zu 50° der Kurbelwelle zurückdrehen.',
    note: 'Eine Scheibe auf ihr hat eine breite Lücke. Daran erkennt ein Sensor, welcher Zylinder folgt. Zurückgedreht erhöht sie den Drall und senkt die Verdichtung.',
    wear: [
      ['Langes Anlassen und ein Fehlercode', 'der Nockenwellensensor sieht kein Signal.'],
      ['Rasseln am Schwungradende', 'verschlissene Zahnräder oder ein müder Versteller.'],
    ],
    service: ['Sie lässt sich nicht einzeln ersetzen, nur zusammen mit dem Rahmen.'],
  },
  camframe: {
    name: 'Nockenwellenrahmen',
    material: 'Aluminiumguss',
    what: 'Ein geschlossener Rahmen auf dem Kopf mit den Lagern beider Nockenwellen. Die Nocken wurden darin auf die Wellen gefügt.',
    purpose: 'Er hält die Nockenwellen gegen die Kraft der Ventile und versteift den Kopf.',
    note: 'Beim Zusammenbau werden die Nocken erhitzt, die Rohre gekühlt und durch den Rahmen geschoben. Darum kommen die Wellen nie wieder heraus.',
    wear: [
      ['Öl außen am Kopf', 'eine alte Dichtraupe.'],
      ['Ticken aus einem Lager', 'ein verschlissenes Lager; der ganze Rahmen wird ersetzt.'],
    ],
    service: [
      'Audi: Nockenwellen lassen sich nur zusammen mit dem Rahmen ersetzen.',
      'Das Werkzeug T10493 setzt den Dichtring der Nockenwelle ein.',
    ],
  },
  camadjuster: {
    name: 'Nockenwellenversteller',
    material: 'Stahl, mit fünf Flügeln',
    what: 'Ein hydraulischer Motor am Schwungradende der zweiten Nockenwelle, zwischen ihrem Zahnrad und der Welle.',
    purpose:
      'Öldruck bewegt seine Flügel und dreht die Nockenwelle gegen ihr Zahnrad. Das ändert, wann die Hälfte der Ventile öffnet.',
    note: 'Benziner nutzen das für mehr Leistung, dieser Diesel für saubereres Abgas. Im Stand verriegelt ihn ein Stift in der frühen Stellung.',
    wear: [
      ['Fehlercodes P0011 oder P0016', 'der Versteller oder sein Ventil klemmt.'],
      ['Rasseln gleich nach dem Start', 'der Stift verriegelt nicht.'],
    ],
    service: [
      'Volkswagen-Mitteilung 2040171: bei P0011 oder P0016 kann das Steuerventil klemmen. Stecke beide Nockenwellen im oberen Totpunkt fest und wechsle Ventil, Öl und Filter.',
    ],
  },
  camvalve: {
    name: 'Steuerventil der Nockenwelle',
    material: 'Elektromagnet und Stahlkolben',
    what: 'Der Elektromagnet vor dem Versteller. Sein Stift drückt auf ein Ventil in der Mitte der Nockenwelle.',
    purpose:
      'Es leitet Öl auf die eine oder andere Seite der Flügel. Das Motorsteuergerät stellt es viele Male pro Sekunde ein.',
    note: 'Das Ventil ist zugleich die Schraube des Verstellers. Schmutz oder altes Öl lässt es klemmen, darum zählt hier sauberes Öl.',
    wear: [
      ['Fehlercodes P0011 oder P0016', 'das Ventil klemmt.'],
      ['Weniger Leistung', 'das Steuergerät schaltet die Verstellung ab.'],
    ],
    service: ['Teilenummern aus Mitteilung 2040171: Ventil 03L 906 455 C, O-Ring 04L 906 145, Stopfen 06L 103 801.'],
  },
  accumulator: {
    name: 'Öldruckspeicher',
    material: 'Aluminiumzylinder mit Kolben und Feder',
    what: 'Ein Zylinder mit gefedertem Kolben neben dem Kopf am Schwungradende.',
    purpose:
      'Er speichert Öl unter Druck und gibt es an den Versteller ab, wenn die Pumpe allein zu langsam ist, meist bei niedriger Drehzahl.',
    note: 'Er füllt sich bei 0,6 bis 1,8 bar. Ein Rückschlagventil hält das Öl darin, und ein feines Sieb schützt den Versteller.',
    wear: [
      ['Steuerzeiten reagieren bei heißem Motor träge', 'der Kolben klemmt oder das Rückschlagventil ist undicht.'],
      ['Öl an der Verbindung', 'eine alte Dichtung.'],
    ],
  },
  camcover: {
    name: 'Zylinderkopfhaube',
    material: 'Aluminium mit Gummidichtungen',
    what: 'Der Deckel über den Nockenwellen, mit einem Durchgang für jeden Injektor.',
    purpose: 'Sie hält das Öl drinnen und trägt Rail und Entlüftung. Darunter halten zwei Klammern je zwei Injektoren.',
    note: 'Jeder Injektor geht durch seine eigene Dichtung. Bevor diese Haube abkommt, müssen die Injektoren heraus.',
    wear: [
      ['Geruch nach verbranntem Öl', 'Öl tropft aus einer alten Dichtung auf den Auspuff.'],
      ['Öl um einen Injektor', 'eine verhärtete Hülse.'],
    ],
  },
  breather: {
    name: 'Entlüftung mit Öleinfüllstutzen',
    material: 'Kunststoff',
    what: 'Ein langer Kasten auf der Haube mit dem Stutzen zum Öleinfüllen. Darin sind Ölabscheider, ein Ventil und ein Speicher für Unterdruck.',
    purpose:
      'Etwas Gas schlüpft immer an den Kolben vorbei. Wirbelkammern holen hier das Öl heraus, und der Turbolader saugt den Rest an.',
    note: 'Abscheider, Druckventil, Unterdruckspeicher und Stutzen sind ein Teil. Eine Heizung im Ausgang verhindert, dass Wasser gefriert.',
    wear: [
      ['Pfeifen oder Öl am Deckel', 'das Druckventil ist gerissen.'],
      ['Öl im Ansaugrohr', 'der Abscheider ist verstopft.'],
    ],
  },
} satisfies Partial<DieselText['parts']>;
