import type { SubmarineText } from '../../catalog';

export const fluids = {
  oilpump: {
    name: 'Schmierölpumpe',
    material: 'Gusseisen, Stahlzahnräder',
    what: 'Eine kräftige Zahnradpumpe in der Mitte des Hilfsantriebsdeckels.',
    purpose: 'Sie saugt Öl aus der Wanne und drückt es durch Sieb und Kühler zu allen Lagern und Kolben.',
    note: 'Das Öl hat zwei Aufgaben. Es schmiert die Lager und kühlt auch die zwanzig Kolben.',
    wear: [
      ['Druck sinkt bei warmem Motor', 'verschlissene Pumpe oder Lager.'],
      ['Pumpe kreischt', 'sie saugt Luft.'],
    ],
    service: ['Engineman 3 (1957): Das elastische Rad treibt die Pumpe über eine Welle und eine Innenverzahnung.'],
  },
  strainer: {
    name: 'Ölsieb',
    material: 'Stahl, feines Sieb',
    what: 'Ein hohes rundes Gehäuse neben dem Hilfsantrieb, zwischen Pumpe und Motor.',
    purpose: 'Sein Sieb fängt Metall und Ölkohle ab, bevor sie Lager und Kolben erreichen.',
    note: 'Es ist auch der beste Zeuge des Motors: Was innen zerbricht, zeigt sich hier zuerst.',
    wear: [
      ['Druckabfall steigt in Minuten', 'ein Lager oder Kolben versagt. Sofort abstellen.'],
      ['Druckabfall steigt über Stunden', 'normaler Schmutz. Reinigen.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Ein defektes Lager setzt das Sieb in ein bis drei Minuten zu.',
      'Bericht der Küstenwache 1978: Bei jeder Reinigung nach Metall suchen und nie mit gerissenem Sieb fahren.',
    ],
  },
  lowerheader: {
    name: 'Untere Ölleitung',
    material: 'Stahl- und Kupferrohr',
    what: 'Ein langes Rohr neben der unteren Kurbelwelle, mit einem Abzweig zu jedem Grundlager.',
    purpose:
      'Das Öl tritt am Bedienende ein, versorgt die unteren Lager und steigt am anderen Ende zur oberen Leitung auf.',
    note: 'Die obere Kurbelwelle bekommt ihr Öl erst nach der unteren. Den Druck am fernen Ende beobachten.',
    wear: [
      ['Ein Lager läuft heiß', 'verstopfter Abzweig.'],
      ['Überall zu wenig Druck', 'gebrochenes Abzweigrohr.'],
    ],
    service: [
      'Engineman 3 (1957) zeigt diesen Weg: Eintritt nahe dem Hilfsantrieb, untere Leitung, senkrechtes Rohr am Gebläseende, obere Leitung.',
    ],
  },
  upperheader: {
    name: 'Obere Ölleitung',
    material: 'Stahl- und Kupferrohr',
    what: 'Ein langes Rohr neben der oberen Kurbelwelle, mit einem Abzweig über jedem Grundlager.',
    purpose: 'Es versorgt die oberen Lager. Von dort fließt das Öl durch Kurbelwelle und Pleuel in die oberen Kolben.',
    note: 'All dieses Öl fällt durch den Motor zurück, an den Zylindern vorbei, bis in die Wanne mehr als 2 m tiefer.',
    wear: [
      ['Obere Lager versagen zuerst', 'zu wenig Druck am Ende dieses Rohrs.'],
      ['Ölstrahl unter einem Schaudeckel', 'gerissener Abzweig.'],
    ],
    service: ['Engineman 3 (1957): Das Öl der oberen Kolben läuft in den Raum um die obere Kurbelwelle ab.'],
  },
  freshpump: {
    name: 'Frischwasserpumpe',
    material: 'Gusseisen',
    what: 'Eine Kreiselpumpe rechts am Fuß des Bedienendes, mit eigenem Antriebsrad.',
    purpose: 'Sie treibt sauberes Wasser in einem geschlossenen Kreis durch den Motor und einen Kühler.',
    note: 'Zwei Kreise halten das Salz vom Motor fern. Das Frischwasser verlässt das Boot nie.',
    wear: [
      ['Wasser tropft von der Welle', 'verschlissene Dichtung.'],
      ['Motor wird bei Volllast heiß', 'zerfressenes Laufrad oder Luft im Wasser.'],
    ],
    service: [
      'Engineman 3 (1957): Beide Wasserpumpen greifen direkt in das elastische Rad und sitzen auf gegenüberliegenden Seiten.',
    ],
  },
  seapump: {
    name: 'Seewasserpumpe',
    material: 'Bronze',
    what: 'Der Zwilling der Frischwasserpumpe auf der linken Seite, aus Bronze.',
    purpose: 'Sie saugt Seewasser von außen an und drückt es durch die Kühler für Wasser und Öl.',
    note: 'Salzwasser frisst Eisen. Bronze hält länger, und Zinkblöcke im Kreis lösen sich an ihrer Stelle auf.',
    wear: [
      ['Schwacher Strahl am Auslass', 'Algen im Seewassersieb.'],
      ['Grüne Kruste am Gehäuse', 'undichte Dichtung.'],
    ],
  },
  waterheader: {
    name: 'Kühlwasser-Sammelrohr',
    material: 'Stahl- und Kupferrohr',
    what: 'Ein Rohr entlang der linken Seite, mit einem Abzweig von jedem Zylinder.',
    purpose: 'Es sammelt das heiße Wasser der Laufbuchsen und führt es hinaus zum Kühler.',
    note: 'Es ist der letzte Weg im Motor. Hier fließt das heißeste Wasser, und seine Temperatur sagt am meisten.',
    wear: [
      ['Ein Abzweig ist kühler als die anderen', 'verstopfter Mantel.'],
      ['Blasen im Wasser', 'Gas aus einer gerissenen Buchse.'],
    ],
    service: [
      'Engineman 3 (1957): Bei diesem Motor ist das Sammelrohr der letzte Abschnitt, den das Wasser durchströmt, nicht der erste.',
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
