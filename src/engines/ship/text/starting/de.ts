import type { ShipText } from '../../catalog';

export const starting = {
  startmain: {
    name: 'Anlassluftleitung',
    material: 'Stahl',
    what: 'Die Luftleitung über der Wasserleitung, mit einem Abzweig und einer roten Schutzkappe je Zylinder.',
    purpose: 'Sie bringt Druckluft zu den Deckeln. Dort schiebt die Luft die Kolben, bis der erste Kraftstoff zündet.',
    note: 'In jedem Abzweig bricht eine dünne Scheibe, wenn eine Flamme ins Rohr zurückschlägt. Das schützt die Besatzung.',
    wear: [
      ['Ein Abzweig ist im Betrieb heiß', 'ein undichtes Anlassventil.'],
      ['Öl im abgelassenen Wasser', 'Gefahr. Das Rohr reinigen.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: Die Anlassluft hat 30 bar. Zwei Flaschen mit je 4,5 m³ reichen für 12 Starts.',
    ],
  },
  mainstart: {
    name: 'Hauptanlassventil',
    material: 'Stahl, luftbetätigt',
    what: 'Ein Kugelventil am vorderen Ende der Luftleitung, mit einem kleinen Umgehungsventil daneben.',
    purpose:
      'Es gibt die Luft zum Starten frei. Das kleine Ventil dreht den Motor erst langsam, um Wasser in einem Zylinder zu entdecken.',
    note: 'Mit dem roten Griff lässt es sich blockieren. Tu das, bevor jemand am Motor arbeitet.',
    wear: [
      ['Keine Luft beim Start', 'das Ventil ist noch blockiert.'],
      ['Der Motor dreht langsam weiter, startet aber nicht', 'das große Ventil klemmt.'],
    ],
    service: [
      'Service-Letter SL2025-778: Ein blockiertes Ventil allein ist keine sichere Barriere für Arbeiten im Inneren. Nimm zwei und lass die Luft aus dem Rohr.',
    ],
  },
  distributor: {
    name: 'Anlassluftverteiler',
    material: 'Aluminium, Bronzeschieber',
    what: 'Ein rundes Gehäuse am vorderen Ende der Nockenwelle, mit sechs dünnen Kupferrohren zu den Deckeln.',
    purpose:
      'Es schickt jedem Anlassventil etwas Steuerluft, und zwar dann, wenn sein Kolben nach unten geschoben werden soll.',
    note: 'Die Nockenwelle bewegt ihn. Die Reihenfolge stimmt so von Anfang an, noch bevor ein Sensor etwas meldet.',
    wear: [
      ['Ein Anlassventil öffnet nicht', 'ein verstopftes Rohr oder ein klemmender Schieber.'],
      ['Der Motor schwingt beim Start zurück', 'falsch eingestellter Zeitpunkt.'],
    ],
  },
  startvalves: {
    name: 'Anlassventile',
    material: 'Stahl',
    what: 'Ein Ventil in jedem Deckel auf der Abgasseite, geöffnet durch Luft aus dem Verteiler.',
    purpose: 'Es lässt Luft mit 30 bar in den Zylinder, während der Kolben nach unten geht, und schließt dann wieder.',
    note: 'Ohne Anlasser und Batterie dreht allein die Luft 42 t Kurbelwelle und dazu den Propeller.',
    wear: [
      ['Das Rohr wird im Betrieb heiß', 'das Ventil ist undicht.'],
      ['Der Motor bleibt in einer bestimmten Stellung stehen', 'ein Ventil öffnet nicht.'],
    ],
    service: ['Service-Letter SL09-509: Überholung alle 12.000 Stunden.'],
  },
} satisfies Partial<ShipText['parts']>;
