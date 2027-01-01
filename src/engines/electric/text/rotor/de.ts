import type { ElectricText } from '../../catalog';

export const rotor = {
  rotor: {
    name: 'Rotorblechpaket',
    material: 'Elektroblech, geschichtet',
    what: 'Sechs kurze Blechpakete auf der Welle. Schlitze am Rand halten die Magnete, und runde Fenster sparen Gewicht.',
    purpose:
      'Es trägt die Magnete und führt ihr Feld zum Stator. Jedes Paket ist etwas weiter gedreht als das vorige, so ist der Zug gleichmäßig und leise.',
    note: 'Die Kolben eines Motors halten bei jeder Umdrehung zweimal an. Der Rotor dreht sich einfach, daher sind 16.000/min mit wenig Vibration möglich.',
    wear: [
      ['Vibration, die mit dem Tempo steigt', 'Unwucht oder ein verschlissenes Lager.'],
      ['Blanke Schleifspuren am Rand', 'Kontakt mit dem Stator nach einem Lagerschaden.'],
    ],
    service: [
      'Warnung: Der Rotor ist auch ohne Strom stark magnetisch. Er zieht Werkzeug an, quetscht Finger und kann einen Herzschrittmacher stören.',
    ],
  },
  magnets: {
    name: 'Schräge Magnete',
    material: 'Neodym, Eisen, Bor',
    what: 'Flache Magnete in Schlitzen des Rotors. An jedem der acht Pole öffnen sich zwei davon wie ein V zum Stator hin.',
    purpose:
      'Sie geben dem Rotor ein eigenes Feld, daher braucht er keinen Strom. Das Statorfeld zieht die Magnete mit und dreht so die Welle.',
    note: 'Der Antrieb des U-Boots auf dieser Seite braucht Strom für sein Feld. Magnete sparen diese Energie, verlieren bei zu großer Hitze aber ihre Kraft.',
    wear: [
      ['Weniger Drehmoment bei gleichem Strom', 'durch Überhitzung geschwächte Magnete.'],
      ['Klappern im Rotor', 'ein Magnet hat sich gelöst.'],
    ],
    service: ['Studie der RWTH Aachen zum APP 310: Eine Beschichtung, die bei Wärme aufquillt, hält die Magnete fest.'],
  },
  topmagnets: {
    name: 'Flache Magnete',
    material: 'Neodym, Eisen, Bor',
    what: 'Ein dritter Magnet schließt jedes V zum Dreieck. Er liegt dicht unter der Oberfläche des Rotors.',
    purpose:
      'Er verstärkt die Mitte jedes Pols. Der dünne Steg aus Blech darüber hält ihn bei hoher Drehzahl gegen die Fliehkraft fest.',
    note: 'Bei Magneten im Dreieck trägt auch das Eisen dazwischen zum Drehmoment bei. So braucht der Motor für dieselbe Leistung weniger Magnete.',
    wear: [
      ['Weniger Drehmoment bei gleichem Strom', 'durch Überhitzung geschwächte Magnete.'],
      ['Schleifen bei hoher Drehzahl', 'eine Beule im Blech über einem Magneten.'],
    ],
    service: [
      'Zerlegung eines ID.4 durch Munro: Die Magnete jedes Pols bilden ein Dreieck, und die Pakete sind versetzt.',
    ],
  },
  endplates: {
    name: 'Endscheiben',
    material: 'Aluminium',
    what: 'Zwei Scheiben, die beide Enden des Rotorpakets abdecken. In ihre Ränder sind kleine Löcher gebohrt.',
    purpose:
      'Sie pressen die Bleche zusammen und verhindern, dass Magnete herausrutschen. Die Löcher nehmen einige Gramm weg, bis der Rotor rund läuft.',
    note: 'Eine Kurbelwelle wird genauso gewuchtet, durch Bohren in die Gegengewichte. Bei 16.000/min zieht schon ein einziges Gramm am Rand sehr stark.',
    wear: [
      ['Vibration nach einer Reparatur', 'der Rotor wurde nicht neu gewuchtet.'],
      ['Lose Späne im Motor', 'eine Scheibe hat geschliffen.'],
    ],
  },
  rotorbolts: {
    name: 'Rotorschrauben',
    material: 'Stahl',
    what: 'Vier lange Schrauben, die durch den ganzen Rotor von einer Endscheibe zur anderen reichen.',
    purpose:
      'Sie spannen Scheiben und Bleche zu einem festen Körper. So verrutscht kein Blech, wenn das Drehmoment die Richtung wechselt.',
    note: 'Viele Rotoren sind geklebt oder geschrumpft. Schrauben lassen sich wieder lösen, was dem Recycling mehr hilft als der Reparatur.',
    wear: [
      ['Klappern beim Wechsel zwischen Antrieb und Bremsen', 'verlorene Spannung.'],
      ['Mutter im Gehäuse gefunden', 'sofort anhalten, denn der Rotor ist nicht mehr gewuchtet.'],
    ],
    service: ['Zerlegung eines ID.4 durch Munro: Vier lange Schrauben halten den Rotor zusammen, ohne Klebstoff.'],
  },
  shaft: {
    name: 'Rotorwelle',
    material: 'Gehärteter Stahl, hohl',
    what: 'Eine Hohlwelle durch den Rotor. Am Getriebeende hat sie innen Nuten, in die sich die Eingangswelle des Getriebes schiebt.',
    purpose:
      'Sie gibt das Drehmoment des Rotors an die Zahnräder weiter und läuft in zwei Lagern. Am anderen Ende sitzt das Geberrad.',
    note: 'Die Verbindung braucht keine Schrauben: Motor und Getriebe gleiten einfach auseinander. Sie muss sauber und leicht gefettet sein, sonst verschleißen die feinen Nuten.',
    wear: [
      ['Schlag beim Gasgeben oder Gaswegnehmen', 'verschlissene Nuten.'],
      ['Rostpulver am Wellenende', 'trocken laufende Nuten.'],
    ],
  },
  frontbearing: {
    name: 'Vorderes Rotorlager',
    material: 'Wälzlagerstahl',
    what: 'Das Kugellager am freien Ende des Rotors, eingepresst in den Lagerschild.',
    purpose:
      'Es zentriert den Rotor. So dreht er sich weniger als einen Millimeter vom Stator entfernt, ohne ihn je zu berühren.',
    note: 'Lager im Verbrennungsmotor schwimmen auf Öl unter Druck. Dieses lebt von seinem kleinen Fettvorrat, und seine Kugeln laufen sehr schnell.',
    wear: [
      ['Pfeifen oder Heulen, das mit dem Tempo steigt', 'verschlissene Laufbahnen oder trockenes Fett.'],
      ['Graue Riffeln quer zur Laufbahn', 'Strom ist durch die Kugeln geflossen.'],
    ],
    service: [
      'Freie Werkstatt EV Clinic, 2026: In jedem APP 310, den sie öffnete, waren die Rotorlager verschlissen. Volkswagen erklärte, kein allgemeines Problem zu kennen.',
    ],
  },
  retainer: {
    name: 'Lagerhalter',
    material: 'Stahlblech',
    what: 'Ein dünner Ring mit drei Schrauben im Lagerschild. Er deckt den Außenring des vorderen Lagers ab.',
    purpose:
      'Er verhindert, dass das Lager entlang der Welle wandert. So bleibt der Rotor an seinem Platz, wenn die schrägen Zähne ihn schieben.',
    note: 'Ein Sicherungsring könnte das auch, lässt aber etwas Spiel. Bei hoher Drehzahl hört man schon kleine Bewegungen.',
    wear: [
      ['Klicken beim Richtungswechsel', 'lose Schrauben.'],
      ['Abgenutzte Kante am Blech', 'der Lagerring hat sich in seinem Sitz gedreht.'],
    ],
  },
  middlebearing: {
    name: 'Mittleres Rotorlager',
    material: 'Wälzlagerstahl',
    what: 'Das Kugellager am Getriebeende des Rotors, in der Wand zwischen Motor und Getriebe.',
    purpose:
      'Es trägt den Rotor und auch das Ende der Eingangswelle, das darin steckt. Rotor und Eingangswelle teilen sich insgesamt drei Lager.',
    note: 'Zwei getrennte Wellen bräuchten vier Lager. Mit dreien ist die Reibung geringer, aber alle drei Sitze müssen genau fluchten.',
    wear: [
      ['Heulen aus der Mitte des Antriebs', 'ein verschlissenes Lager an dieser Stelle.'],
      ['Öl im Motor und zugleich Geräusche', 'ein loses Lager hat die Dichtung daneben beschädigt.'],
    ],
    service: [
      'Zerlegung eines ID.4 durch Munro: Drei Lager in Lagerschild, Zwischengehäuse und Getriebedeckel tragen Rotor und Eingangswelle.',
    ],
  },
  rotorseal: {
    name: 'Rotorwellendichtung',
    material: 'Gummi, Stahlfeder',
    what: 'Ein Gummiring um die Rotorwelle, in der Wand zwischen Motor und Getriebe.',
    purpose: 'Seine Lippe hält das Getriebeöl vom Motor fern. Sonst käme es an Magnete, Wicklung und Lagesensor.',
    note: 'Der Dichtring einer Kurbelwelle erlebt einige tausend Umdrehungen pro Minute. Diese Lippe muss bei 16.000 dicht bleiben, ein Kratzer auf der Welle zerstört sie.',
    wear: [
      ['Öl im Motor oder in der Anschlusskammer', 'verschlissene Lippe oder eingelaufene Welle.'],
      ['Zu wenig Öl ohne Leck nach außen', 'Öl ist in den Motor gelangt.'],
    ],
  },
  senderwheel: {
    name: 'Geberrad',
    material: 'Stahl',
    what: 'Eine kleine Scheibe mit vier sanften Wellen am Ende der Rotorwelle. Sie dreht sich im Ring des Lagesensors.',
    purpose:
      'Ihre Wellen verändern das Feld der Sensorspulen. Jede Welle steht für ein Polpaar, daher folgt das Signal dem Strom.',
    note: 'Ein Verbrennungsmotor liest 60 Zähne mit Lücken an der Kurbelwelle. Vier sanfte Wellen zeigen den Winkel jederzeit, ganz ohne Zählen.',
    wear: [
      ['Ruckeln nach dem Ausbau des Rotors', 'das Rad hat sich auf der Welle verschoben.'],
      ['Dellen am Rand', 'ein Hebel wurde an der falschen Stelle angesetzt.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
