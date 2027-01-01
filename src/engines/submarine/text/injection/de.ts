import type { SubmarineText } from '../../catalog';

export const injection = {
  fuelpump: {
    name: 'Kraftstoff-Förderpumpe',
    material: 'Gusseisen, Stahlzahnräder',
    what: 'Eine kleine Zahnradpumpe am Deckel des Hilfsantriebs, mit zwei eigenen Rädern dahinter.',
    purpose: 'Sie holt Kraftstoff aus dem Tank und drückt ihn durch den Filter zu den Einspritzpumpen.',
    note: 'Auf Schiffen leeren sich die Tanks. In ein U-Boot läuft von unten Seewasser nach, deshalb sind Filter hier wichtiger.',
    wear: [
      ['Motor stirbt unter Last ab', 'zu wenig Kraftstoff, oft ein Leck auf der Saugseite.'],
      ['Tropft an der Welle', 'verschlissene Dichtung.'],
    ],
    service: ['Engineman 3 (1957): Das elastische Rad treibt diese Pumpe über ein Zwischenrad.'],
  },
  fuelfilter: {
    name: 'Doppel-Kraftstofffilter',
    material: 'Stahl, Filtertuch',
    what: 'Zwei kleine runde Gehäuse nebeneinander am Stirndeckel.',
    purpose: 'Sie halten Schmutz und Wasser zurück, die den feinen Flächen von Pumpen und Düsen schaden würden.',
    note: 'Ein Hebel schaltet von einer Seite auf die andere. So lässt sich ein Filter reinigen, während der Motor läuft.',
    wear: [
      ['Kraftstoffdruck sinkt', 'verstopfter Einsatz. Umschalten.'],
      ['Wasser im Filter', 'Salzwasser aus dem Tank.'],
    ],
  },
  camshafts: {
    name: 'Nockenwellen',
    material: 'Einsatzgehärteter legierter Stahl, hohl',
    what: 'Zwei lange Wellen im oberen Kurbelraum, links und rechts der Kurbelwelle. Jede hat einen Nocken je Zylinder.',
    purpose: 'Die Nocken drücken die Stößel hinunter und betätigen so die Einspritzpumpen. Ventile gibt es nicht.',
    note: 'Sie drehen so schnell wie die Kurbelwelle. In einem Viertakter wären sie halb so schnell.',
    wear: [
      ['Ein Zylinder wird schwächer', 'verschlissener Nocken oder Rolle.'],
      ['Links und rechts verschiedener Zeitpunkt', 'gelängte Kette.'],
    ],
    service: [
      'Engineman 3 (1957): Die Wellen bestehen aus Abschnitten. Marken an den Flanschen zeigen, welche zusammengehören, und Passschrauben verbinden sie.',
    ],
  },
  chain: {
    name: 'Steuerkette & Kettenräder',
    material: 'Legierter Stahl',
    what: 'Eine Doppelrollenkette am Bedienende, hinter dem Stirndeckel.',
    purpose: 'Sie überträgt die Drehung der oberen Kurbelwelle ohne Schlupf auf beide Nockenwellen.',
    note: 'Sie treibt nur die Einspritzung. Reißt sie, bleibt der Motor stehen, aber kein Kolben trifft ein Ventil.',
    wear: [
      ['Rasseln hinter dem Stirndeckel', 'lose Kette.'],
      ['Späte Einspritzung', 'gelängte Kette.'],
    ],
    service: [
      'Engineman 3 (1957): Die Kette läuft über das Rad der Kurbelwelle, unter zwei Einstellrädern hindurch, über beide Nockenwellenräder und unter dem Spannrad.',
    ],
  },
  tightener: {
    name: 'Kettenspanner & Einstellhebel',
    material: 'Geschmiedeter Stahl',
    what: 'Drei kleine Kettenräder. Zwei sitzen auf einem beweglichen Hebel, eines darunter spannt die Kette.',
    purpose:
      'Der Hebel verdreht beide Nockenwellen gegen die Kurbelwelle und stellt so den Beginn der Einspritzung ein.',
    note: 'Ein Hebel stellt zwanzig Pumpen auf einmal. Beilagen unter jeder Pumpe gleichen dann kleine Unterschiede aus.',
    wear: [
      ['Kette springt über', 'festsitzender Spanner.'],
      ['Zeitpunkt wandert', 'lose Kontermutter am Hebel.'],
    ],
    service: [
      'Engineman 3 (1957): Der Hebel stellt den Zeitpunkt beider Nockenwellen ein, der Spanner hält den richtigen Durchhang der Kette.',
    ],
  },
  tappets: {
    name: 'Pumpenstößel',
    material: 'Stahl, gehärtete Rollen',
    what: 'Zwanzig Gehäuse, die unter den Nockenwellen durch das Deck reichen, jedes mit Rolle und Stößelstange.',
    purpose: 'Die Rolle folgt dem Nocken. Die Stößelstange gibt seinen Hub an den Kolben der Einspritzpumpe weiter.',
    note: 'Sie durchqueren auch den Luftraum. Ihre Dichtungen müssen also Öl und Luft zugleich zurückhalten.',
    wear: [
      ['Öl außen am Gehäuse im Luftraum', 'undichter Dichtring.'],
      ['Ticken an einem Zylinder', 'flache Stelle an der Rolle.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Öl an den Gehäusen im Luftraum zeigt ein Leck. Bei älteren Motoren lässt sich dort ein Gummiring nachrüsten.',
    ],
  },
  pumps: {
    name: 'Einspritzpumpen',
    material: 'Stahl, geläppte Kolben',
    what: 'Zwanzig kleine Hochdruckpumpen im Einspritzraum, zwei für jeden Zylinder.',
    purpose: 'Jede drückt eine genau bemessene Menge Kraftstoff durch eine kurze Leitung in ihre Düse.',
    note: 'Beide Pumpen eines Zylinders fördern gleichzeitig von beiden Seiten. Fällt eine aus, arbeitet der Zylinder weiter.',
    wear: [
      ['Kraftstoff tritt an der Regelstange aus', 'verschlissener Kolben oder beschädigte Dichtfläche.'],
      ['Ein Zylinder bleibt kalt', 'klemmender Kolben oder Druckventil.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Ein oder zwei Pumpen ausbauen und Steuerkante, Bohrungen, Zahnstange und Druckventil ansehen. Sie zeigen den Zustand aller.',
    ],
  },
  racks: {
    name: 'Regelstangen',
    material: 'Stahl',
    what: 'Zwei lange Stangen neben den Pumpen, vorn durch eine Querwelle verbunden.',
    purpose: 'Sie drehen alle Pumpenkolben gemeinsam und bestimmen, wie viel Kraftstoff jeder Hub liefert.',
    note: 'Jede Pumpe hat einen eigenen Stellring an der Stange. So lassen sich die Zylinder einzeln abgleichen.',
    wear: [
      ['Drehzahl pendelt', 'schwergängige Stangen oder Spiel.'],
      ['Ungleiche Abgastemperaturen', 'verstellter Stellring.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Steht die Regelstange weiter als in ihrer normalen Kurve, ist der Motor überlastet.',
    ],
  },
  pipes: {
    name: 'Einspritzleitungen',
    material: 'Dickwandiger Stahl',
    what: 'Kurze gebogene Leitungen von jeder Pumpe zu ihrer Düse.',
    purpose: 'Sie führen den Kraftstoff unter hohem Druck, ohne sich zu weiten oder nachzugeben.',
    note: 'Alle sind gleich lang. Eine längere Leitung würde ihre Düse verzögern, und der Zylinder brennte ungleichmäßig.',
    wear: [
      ['Feiner Kraftstoffnebel', 'Riss an der Hülse auf der Düsenseite.'],
      ['Mutter tropft weiter', 'beschädigter Kegel. Fester anziehen hilft nicht.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Mit zwei Schlüsseln arbeiten, einem am Düsenanschluss und einem an der Mutter, sonst leidet die Dichtung.',
    ],
  },
  fuelrail: {
    name: 'Kraftstoff-Zuleitungen',
    material: 'Kupfer',
    what: 'Je ein dünnes Rohr entlang der Pumpenreihen, vorn miteinander verbunden.',
    purpose: 'Sie halten alle zwanzig Pumpen mit gefiltertem Kraftstoff unter niedrigem Druck gefüllt.',
    note: 'Als Ring versorgen sie jede Pumpe von beiden Enden. So bekommt die letzte so viel wie die erste.',
    wear: [
      ['Aussetzer nach dem Filterwechsel', 'Luft im Rohr.'],
      ['Geruch nach Kraftstoff', 'lose Verschraubung.'],
    ],
  },
  injectors: {
    name: 'Einspritzdüsen',
    material: 'Gehärteter Stahl',
    what: 'Zwei Düsen je Zylinder, die sich in der Mitte der Laufbuchse gegenüberstehen.',
    purpose: 'Sie zerstäuben den Kraftstoff zwischen den beiden Kolbenböden, kurz bevor diese sich am nächsten kommen.',
    note: 'In den meisten Dieseln sprüht eine Düse von oben. Diese beiden sprühen von der Seite und treffen sich in der Mitte.',
    wear: [
      ['Schwarzer Rauch', 'tropfende oder verschlissene Düse.'],
      ['Kraftstoff an der Düsenmutter', 'defekte Kupferdichtung.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Eine frisch weichgeglühte Dichtung einlegen und in einem Zug anziehen. Leckt sie im Betrieb, macht Nachziehen es schlimmer.',
      'Bericht der Küstenwache 1978: Den kleinen Leckölanschluss nur handfest anziehen. Sein Gewinde reißt leicht aus.',
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
