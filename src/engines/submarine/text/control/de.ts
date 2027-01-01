import type { SubmarineText } from '../../catalog';

export const control = {
  startair: {
    name: 'Anlassventile & Luftleitung',
    material: 'Bronze, Stahl',
    what: 'Ein Rohr entlang der rechten Seite mit einem Ventil an jedem Zylinder.',
    purpose: 'Es lässt nacheinander Druckluft in die Zylinder und treibt die Kolben auseinander, bis der Motor zündet.',
    note: 'Mit einem Ventil je Zylinder startet der Motor aus jeder Stellung, auch wenn eines klemmt.',
    wear: [
      ['Rohr wird im Betrieb heiß', 'ein Ventil leckt. Abstellen, es kann explodieren.'],
      ['Motor ruckt nur', 'klemmendes Ventil.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Schiffsmotoren haben an jedem Zylinder ein Ventil, damit ein defektes den Start nicht verhindert.',
    ],
  },
  airvalve: {
    name: 'Hauptluftventil',
    material: 'Bronze',
    what: 'Ein Handventil am Stirndeckel, mit rotem Rad.',
    purpose: 'Es sperrt die Anlassluft von den Luftflaschen des Boots ab.',
    note: 'Hochdruckluft ist in einem U-Boot immer an Bord, denn sie leert auch die Tauchtanks.',
    wear: [
      ['Zischt bei geschlossenem Rad', 'verschlissener Sitz.'],
      ['Druck steigt von selbst', 'ein Leck, das den Motor drehen könnte. Zuerst die Flaschen schließen.'],
    ],
  },
  distributor: {
    name: 'Anlassluftverteiler',
    material: 'Bronze',
    what: 'Ein rundes Gehäuse am vorderen Ende der oberen Kurbelwelle, mit einem dünnen Rohr je Zylinder.',
    purpose: 'Es schickt Steuerluft in der Zündfolge an die Anlassventile, während sich die Kurbelwelle dreht.',
    note: 'Die dünnen Rohre tragen nur ein Signal. Die starke Luft strömt durch das dicke Rohr zu den Ventilen.',
    wear: [
      ['Motor läuft kurz rückwärts an', 'falsch eingestellter Verteiler.'],
      ['Motor dreht gar nicht', 'festsitzende Verteilerscheibe.'],
    ],
    service: [
      'Engineman 3 & 2: Eine Sperre verhindert, dass Luft den Motor startet, solange die Törnvorrichtung eingerückt ist.',
    ],
  },
  governor: {
    name: 'Drehzahlregler',
    material: 'Gusseisen, Stahl',
    what: 'Ein Gehäuse mit schwarzer Kuppel oben auf dem Deckel des Hilfsantriebs.',
    purpose:
      'Umlaufende Gewichte erfassen die Drehzahl. Öldruck verschiebt dann die Regelstangen, bis sie wieder stimmt.',
    note: 'Generatoren brauchen eine feste Drehzahl. Der Regler hält sie, selbst wenn die ganze elektrische Last auf einmal wegfällt.',
    wear: [
      ['Drehzahl pendelt', 'schmutziges oder schäumendes Öl im Regler.'],
      ['Motor erreicht die volle Drehzahl nicht', 'schwergängige Regelstange.'],
    ],
    service: ['Engineman 3 (1957): Der Hilfsantrieb dreht den Regler über Kegelräder.'],
  },
  overspeed: {
    name: 'Überdrehzahlregler',
    material: 'Stahl, Gusseisen',
    what: 'Ein rundes Gehäuse am vorderen Ende der rechten Nockenwelle, mit rotem Knopf.',
    purpose:
      'Läuft der Motor zu schnell, schlagen seine Gewichte aus und lösen einen Hebel, der den Kraftstoff sperrt.',
    note: 'Er arbeitet für sich, ohne den Hauptregler. So kann ein Fehler dort den Motor nicht zerstören.',
    wear: [
      ['Löst bei normaler Drehzahl aus', 'schwache Feder.'],
      ['Löst beim Test nicht aus', 'festsitzende Gewichte. Motor nicht laufen lassen.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Bei Motoren mit Abgasrohren an der Stirnseite muss zum Verstellen viel abgebaut werden. Mit anderen Arbeiten zusammenlegen.',
    ],
  },
  controls: {
    name: 'Anlasshebel',
    material: 'Stahl',
    what: 'Ein Handhebel mit Skala am Stirndeckel: STOP, RUN und START.',
    purpose: 'Er öffnet zuerst die Anlassluft und gibt dann die Regelstangen frei.',
    note: 'Die Befehle kommen aus der Zentrale, aber jeden Motor startet hier ein Mensch von Hand.',
    wear: [
      ['Hebel springt zurück', 'verschlissene Raste.'],
      ['Motor läuft nach STOP weiter', 'gelöstes Gestänge.'],
    ],
    service: ['Engineman 3 & 2: Die Törnvorrichtung sperrt diesen Hebel, bis sie ausgeschwenkt und verriegelt ist.'],
  },
  gauges: {
    name: 'Anzeigetafel & Alarmplatte',
    material: 'Messing, lackierter Stahl',
    what: 'Sechs runde Anzeigen, darüber eine Platte mit der Alarmtafel und ihrem Horn.',
    purpose: 'Sie zeigen den Druck von Öl, Wasser, Kraftstoff und Luft. Dünne Kupferrohre leiten ihn zu ihnen.',
    note: 'Die Zeiger brauchen keinen Strom. Sie arbeiten weiter, wenn das Licht ausgeht.',
    wear: [
      ['Zeiger zittert', 'Luft im dünnen Rohr.'],
      ['Zeiger bleibt auf null', 'verstopftes Rohr oder echter Druckverlust. Vom zweiten ausgehen.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Die Werte alle 200 Stunden notieren. Eine Änderung über die Zeit zeigt einen Fehler früher als ein einzelner Wert.',
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
