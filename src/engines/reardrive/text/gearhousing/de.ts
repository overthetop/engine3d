import type { RearDriveText } from '../../catalog';

export const gearhousing = {
  gearcase: {
    name: 'Getriebegehäuse, Motorseite',
    material: 'Aluminiumdruckguss',
    what: 'Das Gussteil in der Mitte zwischen Motor und Wechselrichter. Seine ebene Fläche trägt den Motor, dahinter drehen sich die Zahnräder.',
    purpose:
      'Es hält die drei Wellen in einer Flucht und leitet die Kräfte von Motor und Zahnrädern ins Auto. Ölpumpe, Filter und Wärmetauscher sind daran angeschraubt.',
    note: 'An diesem einen Teil hängt alles andere. Der andere Elektroantrieb auf dieser Seite trägt seinen Wechselrichter stattdessen oben auf dem Motor.',
    wear: [
      ['Öl entlang der Fuge', 'defekte Dichtmasse oder lose Schrauben.'],
      ['Öl an der rechten Welle', 'verschlissener Wellendichtring.'],
    ],
    service: [
      '„Drive Unit - Rear (3DU) (Remove and Install)“: Die ganze Einheit kommt zusammen mit dem hinteren Hilfsrahmen nach unten heraus.',
      '„Ground Strap - Rear Drive Unit“ und die Seiten zu den Lagern behandeln, was an diesem Gussteil angeschraubt ist.',
    ],
  },
  casesealant: {
    name: 'Dichtmasse des Getriebegehäuses',
    material: 'Flüssigdichtung, ausgehärtet',
    what: 'Eine dünne Raupe Dichtmasse zwischen den beiden Hälften des Getriebegehäuses, mit einer zweiten Schleife um den Tunnel der Phasen.',
    purpose: 'Sie hält das Getriebeöl innen und Wasser außen. Die innere Schleife hält Öl von den Kupferschienen fern.',
    note: 'Flüssige Dichtmasse füllt feine Riefen im Metall, die eine fertige Dichtung nur überbrückt. Bei jedem Öffnen der Fuge wird sie zerstört.',
    wear: [
      ['Ölfilm entlang der Fuge', 'eine Lücke in der Raupe.'],
      ['Öl im Phasentunnel', 'die innere Schleife ist undicht.'],
    ],
  },
  gearcover: {
    name: 'Getriebegehäuse, Wechselrichterseite',
    material: 'Aluminiumdruckguss',
    what: 'Die zweite Hälfte des Getriebegehäuses. Ein breiter bearbeiteter Rahmen außen trägt den Wechselrichter und verschließt ihn.',
    purpose:
      'Es hält die äußeren Enden aller Wellen und das Öl im Gehäuse. Außerdem nimmt es die Wärme der Widerstände auf der Steuerplatine auf.',
    note: 'Auf einer Seite dieser Wand spritzt Öl, auf der anderen sitzt Elektronik mit 350 V. Die Dichtungen dazwischen sind wichtiger als bei jedem Getriebe eines Verbrenners.',
    wear: [
      ['Öl an der linken Welle', 'verschlissener Wellendichtring.'],
      ['Feuchtigkeit im Wechselrichter', 'beschädigte Dichtung oder zerkratzter Rahmen.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Diese Fläche reinigen, bevor der Wechselrichter daraufkommt, und prüfen, dass kein altes Wärmeleitpad daran klebt.',
    ],
  },
  casebolts: {
    name: 'Schrauben des Getriebegehäuses',
    material: 'Verzinkter Stahl',
    what: 'Die Reihe Schrauben am Rand, die beide Hälften des Getriebegehäuses zusammenzieht.',
    purpose:
      'Sie pressen die Fuge gleichmäßig zusammen, damit die Dichtmasse dicht bleibt, während die Zahnräder die Hälften auseinanderdrücken.',
    note: 'Die Zahnräder drücken zur Seite, weil ihre Zähne schräg stehen. Diese Schrauben halten diesen Druck ständig, beim Fahren in die eine, beim Bremsen in die andere Richtung.',
    wear: [
      ['Öl zwischen den Hälften', 'Schrauben, die nicht mehr fest genug sitzen.'],
      ['Knarzen unter Last', 'eine Schraube fehlt oder ist gebrochen.'],
    ],
  },
  axleseals: {
    name: 'Wellendichtringe',
    material: 'Gummilippe, Stahlring und Feder',
    what: 'Zwei Dichtringe, einer auf jeder Seite, wo die Radwellen das Getriebegehäuse verlassen.',
    purpose:
      'Eine weiche Lippe läuft auf der drehenden Welle und hält das Öl innen. Ein kleiner Ring aus Federdraht drückt sie an.',
    note: 'Diese Ringe laufen nur so schnell wie die Räder. Sie sind die häufigste Stelle für ein Ölleck, das sich ohne Öffnen der Einheit beheben lässt.',
    wear: [
      ['Öl innen am Rad oder an der Manschette', 'verschlissene Dichtlippe.'],
      ['Undicht bald nach neuen Wellen', 'die Lippe wurde beim Einschieben der Welle verletzt.'],
    ],
    service: [
      '„Seal - Axle - Rear Drive Unit - LH“: Welle herausziehen, Dichtring mit einem Auszieher entfernen und den neuen gleichmäßig einklopfen, bis er bündig mit dem Gussteil ist.',
    ],
  },
  baffle: {
    name: 'Ölleitschale',
    material: 'Hitzebeständiger Kunststoff',
    what: 'Eine leichte Schale aus Kunststoff um das Achszahnrad. Offen ist sie nur dort, wo das kleine Rad in das große greift.',
    purpose:
      'Sie verhindert, dass das große Rad im Öl plantscht, was Reichweite kosten würde. Abgeschleudertes Öl läuft an der Schale entlang zu den Lagern.',
    note: 'Ein Zahnrad, das durch Öl watet, arbeitet wie ein Rührer und macht aus Energie Wärme. Dieses einfache Teil spart auf jeder Fahrt Energie.',
    wear: [
      ['Klappern oder Schleifen in Radnähe', 'lose oder gebrochene Schale.'],
      ['Etwas höherer Verbrauch', 'zu viel Öl nach einer Wartung wirkt genauso.'],
    ],
  },
  breather: {
    name: 'Entlüfter',
    material: 'Kunststoffkappe mit Membran',
    what: 'Die kleine schwarze Kappe oben auf dem Getriebegehäuse, über der Vorgelegewelle.',
    purpose:
      'Sie lässt Luft hinein und hinaus, wenn das Öl warm wird und abkühlt, und hält Wasser fern. Ohne sie würde Druck das Öl an den Dichtungen vorbeidrücken.',
    note: 'Verbrenner atmen durch ihre Ansaugung. Dieses Getriebe ist bis auf diese Kappe geschlossen, daher zeigt sich eine verstopfte Kappe als Leck an anderer Stelle.',
    wear: [
      ['Öl an mehreren Dichtungen zugleich', 'verstopfter Entlüfter.'],
      ['Milchiges Öl nach einer Wasserdurchfahrt', 'gerissene Kappe.'],
    ],
    service: [
      '„Breather - Rear Drive Unit“: Zuerst muss der hintere Hilfsrahmen heraus. Danach die Vorgaben zur Achsvermessung beachten.',
    ],
  },
  fillplug: {
    name: 'Öleinfüllschraube',
    material: 'Verzinkter Stahl, Gummiring',
    what: 'Die Schraube unten auf der Motorseite des Getriebegehäuses, neben dem Ölfilter.',
    purpose: 'Hier wird frisches Öl mit einer Pumpe eingefüllt. Der Ring unter dem Kopf dichtet die Öffnung ab.',
    note: 'Einen Messstab gibt es nicht. Der richtige Stand hängt von der Menge ab und davon, dass die Ölpumpe beim Einfüllen läuft.',
    wear: [
      ['Öltropfen unter dem Filter', 'verschlissener Ring der Schraube.'],
      ['Zu wenig Öl nach einer Wartung', 'es wurde bei stehender Pumpe eingefüllt.'],
    ],
    service: [
      '„Gearbox Fluid - Rear Drive Unit (3DU) (Drain and Refill)“: Die Ölpumpe beim Einfüllen laufen lassen, bis die Schraube wieder sitzt.',
      'Den Ring gibt es nicht einzeln: Ist er beschädigt, eine neue Schraube verwenden. Ölsorte und Menge für diese Einheit stehen unter „Fluids and Capacities“.',
    ],
  },
  oilfilter: {
    name: 'Ölfilter',
    material: 'Stahldose, Filterpapier',
    what: 'Die schwarze Dose unter dem Motor, neben der Ölpumpe an das Getriebegehäuse geschraubt.',
    purpose:
      'Alles Öl fließt hindurch, bevor es Stator, Rotor und Lager erreicht. Er hält den feinen Metallabrieb der Zahnräder zurück.',
    note: 'Er sieht aus wie der Filter eines Verbrenners, doch Ruß gibt es hier nicht. Er gehört nicht zur normalen Wartung und wird gewechselt, wenn die Einheit geöffnet wird.',
    wear: [
      ['Warnung wegen zu wenig Ölfluss', 'verstopfter Filter.'],
      ['Viel Glitzer im alten Filter', 'ein Zahnrad oder Lager zerfällt.'],
    ],
    service: [
      '„Filter - Oil - Rear Drive Unit“: Immer einen neuen einbauen. Seine 14 Flächen brauchen eine Nuss mit 63,5 mm.',
      'Eine Wanne unterstellen, Öl läuft aus. Den neuen Ring vor dem Aufschrauben mit Getriebeöl benetzen.',
    ],
  },
  oilpump: {
    name: 'Elektrische Ölpumpe',
    material: 'Aluminium, Stahl, Elektronik',
    what: 'Eine kleine Pumpe mit eigenem Motor und eigener Elektronik, unter dem Motor in das Getriebegehäuse gesteckt. Zwei Schrauben halten sie.',
    purpose:
      'Sie schickt das Öl im Kreis: durch Filter und Wärmetauscher, dann durch Stator und Rotor und über die Zahnräder.',
    note: 'Sie läuft nur so schnell wie nötig, auch wenn das Auto steht. Die Pumpe eines Verbrenners dreht sich, ob Öl gebraucht wird oder nicht.',
    wear: [
      ['Überhitzungswarnung bei harter Fahrt', 'schwache Pumpe.'],
      ['Summen bei stehendem Auto', 'normal, solange das Öl noch heiß ist.'],
    ],
    service: [
      '„Oil Pump - Rear Drive Unit (3DU)“: Zuerst den Filter entfernen. Durch die Öffnung der Pumpe läuft auch das Öl ab.',
      'Die Pumpe nie trocken laufen lassen. Zuerst die 12-V-Versorgung trennen, und die Software des Autos neu installieren, bevor die neue Pumpe geprüft wird.',
    ],
  },
  pumpseals: {
    name: 'Dichtringe der Ölpumpe',
    material: 'Gummiringe',
    what: 'Drei Gummiringe auf dem Hals der Ölpumpe, verborgen im Getriebegehäuse.',
    purpose: 'Sie trennen Saugseite, Druckseite und Außenwelt voneinander.',
    note: 'Einen beschädigten inneren Ring sieht man von außen nicht: Die Pumpe schickt dann einen Teil des Öls direkt zurück zu ihrem Einlass.',
    wear: [
      ['Öltropfen unter der Pumpe', 'der äußere Ring ist undicht.'],
      ['Niedriger Öldruck bei guter Pumpe', 'ein innerer Ring ist eingeschnitten.'],
    ],
    service: [
      '„Oil Pump - Rear Drive Unit (3DU)“: Ist einer der drei Ringe beschädigt, alle drei ersetzen. Vor dem Einbau einölen.',
    ],
  },
  heatexchanger: {
    name: 'Wärmetauscher',
    material: 'Gelötete Aluminiumplatten',
    what: 'Ein Stapel dünner Platten am Getriebegehäuse, über der rechten Radwelle. Die Ölanschlüsse sind hinten, die für Kühlmittel vorn.',
    purpose:
      'Öl fließt zwischen jedem zweiten Plattenpaar, Kühlmittel zwischen den anderen. Die Wärme geht durch das Metall, ohne dass sich beide mischen.',
    note: 'Im Winter arbeitet er auch umgekehrt: Der Motor erzeugt absichtlich Wärme, und das Kühlmittel bringt sie zur Batterie oder in den Innenraum.',
    wear: [
      ['Milchiges Öl', 'durch ein Leck zwischen den Platten gelangt Kühlmittel ins Öl.'],
      ['Leistung wird zu früh begrenzt', 'Platten durch Schmutz oder altes Kühlmittel verstopft.'],
    ],
    service: [
      '„Heat Exchanger - Rear Drive Unit (3DU)“: Zuerst kommt der hintere Hilfsrahmen heraus. Je nach Baujahr halten ihn zwei oder drei Schrauben.',
      'An jedem Kühlmittelschlauch nach dem Einbau ziehen und drücken, um zu prüfen, ob er eingerastet ist.',
    ],
  },
  coolerseals: {
    name: 'Dichtringe des Wärmetauschers',
    material: 'Gummiringe',
    what: 'Zwei Gummiringe zwischen Wärmetauscher und Getriebegehäuse, einer um jeden Ölanschluss.',
    purpose: 'Sie dichten das heiße Öl ab, das unter Druck zwischen beiden Teilen fließt.',
    note: 'An dieser Einheit gibt es nirgends eine Leitung oder einen Schlauch für Öl. Diese zwei Ringe ersetzen beides und damit die meisten Stellen, die undicht werden könnten.',
    wear: [
      ['Öl läuft unter dem Wärmetauscher herab', 'verhärteter oder eingeklemmter Ring.'],
      ['Ölnebel hinter dem Motor', 'ein trocken eingebauter Ring ist aus seiner Nut gerollt.'],
    ],
    service: [
      '„Heat Exchanger - Rear Drive Unit (3DU)“: Die Ringe prüfen und leicht mit sauberem Getriebeöl benetzen.',
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
