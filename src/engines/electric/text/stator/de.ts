import type { ElectricText } from '../../catalog';

export const stator = {
  stator: {
    name: 'Statorblechpaket',
    material: 'Elektroblech, geschichtet',
    what: 'Das Eisenteil, das fest um den Rotor steht. Hunderte dünne Bleche bilden ein Rohr mit Nuten innen, in diesem Modell 48.',
    purpose:
      'Es führt das Magnetfeld der Wicklung zum Rotor. Die Zähne zwischen den Nuten nehmen die Drehkraft auf und geben sie an das Gehäuse weiter.',
    note: 'Bei 16.000/min wechselt das Feld über tausendmal pro Sekunde die Richtung. Dünne, isolierte Bleche halten Wirbelströme und Wärme klein.',
    wear: [
      ['Schleifen einmal pro Umdrehung', 'nach einem Lagerschaden berührt der Rotor das Blechpaket.'],
      ['Dunkle, verbrannte Stellen zwischen den Zähnen', 'ein Kurzschluss in der Wicklung.'],
    ],
  },
  liners: {
    name: 'Nutisolierung',
    material: 'Isolierpapier',
    what: 'Dünne gefaltete Papiere, die jede Nut des Stators auskleiden. An beiden Enden stehen ihre Kanten etwas heraus.',
    purpose:
      'Sie halten das Kupfer vom Eisen fern. Schon durch ein winziges Loch käme das Hochvolt an das Metall des Motors.',
    note: 'Eine Zündspule isoliert viel höhere Spannungen, aber nur für Augenblicke. Diese Papiere müssen ein Autoleben lang halten, trotz Hitze und Vibration.',
    wear: [
      ['Isolationswarnung, die bei Hitze wiederkommt', 'beschädigtes oder gealtertes Papier.'],
      ['Isolationsfehler nach Überhitzung', 'Papier und Lack sind spröde geworden.'],
    ],
    service: [
      'Volkswagen SSP 811213: Das Kombiinstrument warnt unter 510 kΩ Isolationswiderstand gelb, unter 90 kΩ rot.',
    ],
  },
  windings: {
    name: 'Hairpin-Wicklung',
    material: 'Lackierter Flachkupferdraht, 7 kg',
    what: 'Steife Kupferstäbe in den Nuten des Stators. Sie werden wie Haarnadeln eingesteckt, dann am freien Ende gebogen und verschweißt.',
    purpose:
      'Drei Wechselströme fließen nacheinander versetzt hindurch. Zusammen erzeugen sie ein Magnetfeld, das umläuft und den Rotor mitzieht.',
    note: 'Flache Stäbe füllen eine Nut besser als runder Draht, also passt mehr Kupfer hinein. Ein einzelner Stab ist nicht ersetzbar: Der ganze Stator wird getauscht.',
    wear: [
      ['Geruch nach verbranntem Lack', 'überhitzte Isolierung.'],
      ['Ruckeln und sehr hoher Strom in einer Phase', 'ein Kurzschluss zwischen Windungen.'],
    ],
    service: [
      'Studie der RWTH Aachen zum APP 310: 7,02 kg Kupfer und verschweißte Enden, die 49 mm über das Blechpaket ragen.',
    ],
  },
  leads: {
    name: 'Phasenleiter und Sternschiene',
    material: 'Kupfer, orange beschichtet',
    what: 'Drei Kupferschienen führen von der Wicklung zu den Anschlüssen. Eine vierte verbindet die anderen Enden aller drei Phasen.',
    purpose:
      'Die Leiter bringen den Strom hinein. An der Sternschiene ergeben die drei Ströme zusammen immer null, daher braucht es keine Rückleitung.',
    note: 'Im Anlasser eines Motors übertragen Bürsten den Strom auf ein drehendes Teil. Hier steht die Wicklung still, also genügen feste Schienen, und nichts verschleißt.',
    wear: [
      ['Eine Phase ohne Strom', 'gerissene Schweißnaht oder lose Schraube.'],
      ['Braune Beschichtung an einer Schraube', 'schlechter Kontakt, der heiß wird.'],
    ],
  },
  terminals: {
    name: 'Phasen-Klemmblock',
    material: 'Kunststoff, Messing, Stahlschrauben',
    what: 'Ein schwarzer Block mit drei Schrauben im Lagerschild. Hier treffen die Schienen des Wechselrichters auf die Leiter der Wicklung.',
    purpose:
      'Er presst Kupfer auf Kupfer, damit Hunderte Ampere ohne Hitze hinüberfließen, und isoliert die Verbindungen vom Gehäuse.',
    note: 'Hier werden Motor und Wechselrichter getrennt. Vor jeder Berührung muss Spannungsfreiheit gemessen sein, denn der Kondensator darüber kann noch geladen sein.',
    wear: [
      ['Geschmolzener Kunststoff an einer Schraube', 'eine Verbindung mit zu wenig Druck.'],
      ['Ruckeln unter Last', 'eine lose Phase.'],
    ],
    service: [
      'Das Anzugsmoment steht im Reparaturleitfaden von Volkswagen. Er ist nicht öffentlich, deshalb fehlt es hier.',
    ],
  },
  resolver: {
    name: 'Rotorlagesensor G713',
    material: 'Kupferspulen, Kunststoffring',
    what: 'Ein Ring kleiner Spulen um das Ende der Rotorwelle. Er arbeitet, ohne die Welle zu berühren.',
    purpose:
      'Er meldet den genauen Winkel des Rotors. Der Wechselrichter braucht ihn, um das Magnetfeld den Magneten ein Stück voraus zu setzen.',
    note: 'Ein Kurbelwellensensor zählt nur Zähne und braucht einen drehenden Motor. Dieser kennt den Winkel auch im Stand, was ein Auto ohne Kupplung braucht.',
    wear: [
      ['Kein Antrieb oder Ruckeln beim Anfahren', 'kein oder ein falsches Signal.'],
      ['Fehler nach dem Austausch des Sensors', 'seine Lage wurde nicht neu angelernt.'],
    ],
    service: [
      'Volkswagen SSP 811213: ein induktiver Sensor mit Geberrad am Rotor, direkt mit dem Wechselrichter JX1 verbunden.',
    ],
  },
  tempsensor: {
    name: 'Wicklungstemperatursensor G712',
    material: 'Thermistor, Stahlklammer',
    what: 'Ein kleiner Fühler zwischen zwei Spulen des Stators. Seine Leitungen führen durch die Kammer im Lagerschild zum Wechselrichter.',
    purpose:
      'Er warnt vor Überhitzung. Der Wechselrichter senkt den Strom, bevor der Lack auf dem Kupfer oder die Magnete Schaden nehmen.',
    note: 'Ein Verbrennungsmotor misst die Temperatur des Kühlmittels. Hier sitzt der Fühler direkt an der heißen Stelle, denn Kupfer wird in Sekunden heiß.',
    wear: [
      ['Weniger Leistung trotz kaltem Motor', 'gebrochene Leitung oder defekter Fühler.'],
      ['Weniger Leistung an langen Steigungen', 'echte Überhitzung, also den Kühlmittelfluss prüfen.'],
    ],
    service: [
      'Volkswagen SSP 811213: Sein Widerstand sinkt mit der Hitze, und ab etwa 160 °C wird die Leistung verringert.',
    ],
  },
  sensorloom: {
    name: 'Sensorleitungen und Stecker',
    material: 'Kupferleitungen, Kunststoffstecker',
    what: 'Dünne Leitungen in der Kammer des Lagerschilds. Sie verbinden beide Motorsensoren mit einem schwarzen Stecker mit roter Verriegelung.',
    purpose:
      'Sie führen Signale von wenigen Volt dicht neben Schienen mit Hunderten Volt. Ihr Weg und die Klammern halten beides getrennt.',
    note: 'Die Leitungen sind kurz, weil der Wechselrichter direkt darüber sitzt. Bei den meisten Motoren laufen solche Signale erst durch einen Meter Kabelbaum.',
    wear: [
      ['Fehler, der auf schlechten Straßen kommt und geht', 'ein nicht verriegelter Stecker.'],
      ['Beide Sensorsignale fehlen zugleich', 'dieser Stecker oder seine Leitungen.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
