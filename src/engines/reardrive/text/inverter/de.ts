import type { RearDriveText } from '../../catalog';

export const inverter = {
  sensorlid: {
    name: 'Deckel des Lagesensors',
    material: 'Kunststoff, Gummiring',
    what: 'Der runde schwarze Deckel in der Mitte des Motorenddeckels, von sechs kleinen Schrauben gehalten.',
    purpose: 'Er deckt den Lagesensor und das Ende der Welle ab und hält den Stecker des Sensors.',
    note: 'Dahinter ist Ölnebel, aber kein Hochvolt. Trotzdem zuerst die Hochspannung abschalten: Hier gehört alles zur selben Einheit.',
    wear: [
      ['Öl am Deckel', 'verschlissener Ring.'],
      ['Wasser im Stecker', 'gerissener Deckel.'],
    ],
  },
  resolver: {
    name: 'Rotorlagesensor',
    material: 'Elektroblech, Kupferspulen',
    what: 'Ein fester Ring mit zwölf kleinen Spulen um das Geberrad.',
    purpose:
      'Die Wellen des Rads verändern das Signal der Spulen. Daraus kennt der Wechselrichter den Winkel des Rotors und setzt das Feld knapp davor.',
    note: 'Er hat keine Kontakte, und nichts an ihm verschleißt. Der Kurbelwellensensor eines Motors arbeitet ähnlich, aber viel gröber.',
    wear: [
      ['Ruckeln oder gar kein Antrieb', 'gebrochener Draht oder loser Stecker.'],
      ['Weniger Leistung nach einer Reparatur', 'der Nullwinkel wurde nicht neu eingestellt.'],
    ],
  },
  resolverplug: {
    name: 'Stecker des Lagesensors',
    material: 'Kunststoff, Messingstifte',
    what: 'Ein kleiner Stecker mit sechs Stiften auf dem runden Deckel.',
    purpose: 'Er bringt die schwachen Signale des Lagesensors zum Kabelbaum, abgedichtet gegen Öl und Wasser.',
    note: 'Sechs Drähte für einen Sensor: Ein Paar speist ihn, zwei Paare bringen die Signale zurück. Sie sind gegen die Störungen des Motors abgeschirmt.',
    wear: [
      ['Antrieb setzt auf Unebenheiten aus', 'lockerer Stift.'],
      ['Mehrere Sensorfehler nach der Wäsche', 'Wasser im Stecker.'],
    ],
  },
  phasecover: {
    name: 'Phasenabdeckung',
    material: 'Oranger Kunststoff, Gummiringe',
    what: 'Die schmale orangefarbene Abdeckung seitlich am Getriebegehäuse. Ihre drei Stopfen verschließen die Löcher zu den Phasenschrauben.',
    purpose: 'Sie hält Wasser, Öl und Finger von der Verbindung zwischen Motor und Wechselrichter fern.',
    note: 'Orange bedeutet im Auto immer Hochvolt. Diese Abdeckung ist der einzige Weg zur Verbindung und muss ab, bevor der Wechselrichter heraus kann.',
    wear: [
      ['Isolationswarnung', 'Wasser hinter der Abdeckung.'],
      ['Abdeckung liegt nicht auf', 'ein Ring ist aus seiner Nut gerollt.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Das Warnetikett geht kaputt, wenn man an die zwei Schrauben geht, also ein neues bereithalten.',
      'Hier erst arbeiten, wenn die Hochspannung abgeschaltet und Spannungsfreiheit gemessen ist.',
    ],
  },
  phaseseals: {
    name: 'Ringe der Phasenabdeckung',
    material: 'Gummiringe',
    what: 'Sechs Gummiringe, zwei auf jedem Stopfen der Phasenabdeckung.',
    purpose: 'Sie dichten die drei Löcher im Getriebegehäuse in zwei Stufen ab.',
    note: 'Zwei Ringe hintereinander sind im Auto selten. Hinter diesen würde schon wenig Wasser genügen, um das ganze Auto stillzulegen.',
    wear: [
      ['Isolationswarnung bei Nässe', 'fehlender oder beschädigter Ring.'],
      ['Weiße Spuren an den Löchern', 'Wasser ist am äußeren Ring vorbeigekommen.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Alle 6 Ringe an der Abdeckung zählen. Fehlt einer, in den Löchern danach suchen und eine neue Abdeckung verwenden.',
    ],
  },
  phasebolts: {
    name: 'Phasenschrauben',
    material: 'Verzinkter Stahl',
    what: 'Drei Schrauben hinter der Phasenabdeckung, eine für jede Phase.',
    purpose:
      'Sie pressen die Kupferschienen des Motors auf die des Wechselrichters. Über jede Verbindung fließen mehrere hundert Ampere.',
    note: 'Eine etwas lockere Verbindung wird heiß, und Hitze lockert sie weiter. Darum zählt Teslas Anzugsmoment hier mehr als irgendwo sonst.',
    wear: [
      ['Ruckeln und Fehler in einer Phase', 'lose oder fehlende Schraube.'],
      ['Verschmortes Kupfer', 'eine überhitzte Verbindung.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Die Kontaktflächen mit Alkohol reinigen.',
      'Fällt eine Schraube ins Gehäuse, muss sie gefunden werden, bevor es weitergeht.',
    ],
  },
  phasebars: {
    name: 'Phasenschienen',
    material: 'Kupfer, orange Isolierung',
    what: 'Drei flache Kupferschienen, die vom Motor an den Zahnrädern vorbei zum Wechselrichter führen.',
    purpose: 'Sie führen die drei Wechselströme, bei voller Leistung viele hundert Ampere.',
    note: 'Kabel bräuchten mehr Platz und verlören mehr Energie. Im Röntgenbild sieht man die Ströme in allen dreien pulsieren.',
    wear: [
      ['Öl im Wechselrichter', 'die Dichtungen des Kunststoffrahmens sind undicht.'],
      ['Isolationswarnung', 'beschädigte orange Hüllen.'],
    ],
  },
  invertercase: {
    name: 'Gehäuse des Wechselrichters',
    material: 'Aluminiumdruckguss',
    what: 'Eine flache Wanne außen am Getriebegehäuse. Ihre Elektronik zeigt zu den Zahnrädern, und hinter ihrem Boden fließt Kühlmittel.',
    purpose:
      'Sie trägt die Elektronik und führt deren Wärme ab. Ovale Stifte hinter den Leistungsmodulen geben dem Kühlmittel mehr Fläche.',
    note: 'Es gibt keinen Deckel zum Öffnen: Das Getriebegehäuse selbst schließt die Wanne. Die Elektronik sieht man also erst, wenn der ganze Wechselrichter ab ist.',
    wear: [
      ['Isolationswarnung nach Regen', 'Wasser ist durch die Dichtung oder einen Stecker gekommen.'],
      ['Leistung sinkt bald nach dem Losfahren', 'zu wenig Kühlmittel oder Luft an den Stiften.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Zuerst die Daten mit Teslas Toolbox sichern und danach den neuen einrichten. Ein Erdungsband gegen statische Elektrizität tragen.',
      'Er kommt nach unten heraus. Nie auf seine Kupferfahnen legen und die Platine nicht berühren.',
      'Zum Schluss „Inverter Air Leak Test“ und „Inverter Coolant Leak Test“ durchführen.',
    ],
  },
  inverterbolts: {
    name: 'Schrauben des Wechselrichters',
    material: 'Verzinkter Stahl',
    what: 'Zwölf Schrauben rund um den Rand des Wechselrichters, von außen eingesetzt.',
    purpose: 'Sie pressen den Wechselrichter auf seine Dichtung und an das Getriebegehäuse, das auch Wärme aufnimmt.',
    note: 'Zwei Stifte richten den Wechselrichter aus. Die Schrauben daneben kommen zuerst, damit er auf seiner Dichtung nicht verrutscht.',
    wear: [
      ['Wasser im Wechselrichter', 'lose Schraube oder ungleichmäßig gepresste Dichtung.'],
      ['Störungen im Radio', 'schlechter Kontakt zwischen Wechselrichter und Gehäuse.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: 12 neue Schrauben einbauen. Mit den zwei neben den Passstiften beginnen.',
    ],
  },
  inverterseal: {
    name: 'Dichtung des Wechselrichters',
    material: 'Dünnes Blech, Gummiwulst',
    what: 'Ein dünner Rahmen aus Blech mit einer Gummiwulst, zwischen dem Wechselrichter und dem Getriebegehäuse.',
    purpose:
      'Sie hält Wasser und Staub von der Elektronik fern und verbindet beide Gehäuse so gut, dass keine Funkstörungen entweichen.',
    note: 'Das Metall legt fest, wie weit das Gummi gequetscht wird, und es leitet. Ein einfacher Gummiring könnte beides nicht.',
    wear: [
      ['Feuchtigkeit im Wechselrichter', 'eine zweimal verwendete Dichtung.'],
      ['Dichtheitsprüfung nicht bestanden', 'ein Haar oder Span unter der Wulst.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Sie darf nur einmal verwendet werden. Jedes Mal eine neue einbauen.',
    ],
  },
  coolantplate: {
    name: 'Kühlmittelplatte',
    material: 'Aluminium',
    what: 'Die dunkle gerippte Platte außen am Wechselrichter, mit dem gelben Warnschild.',
    purpose:
      'Sie schließt den Kanal, in dem Kühlmittel an den Stiften entlangfließt. Rippen halten sie unter Druck eben.',
    note: 'Sie sieht aus wie ein Deckel, doch dahinter ist nur Kühlmittel. Die Elektronik liegt auf der anderen Seite des Bodens.',
    wear: [
      ['Kühlmittel unter dem Wechselrichter', 'beschädigte Naht.'],
      ['Leistung in der Hitze begrenzt', 'Ablagerungen im Kanal.'],
    ],
    service: ['„Inverter Coolant Leak Test“ zeigt, ob der Kanal dicht ist.'],
  },
  sicmodules: {
    name: 'Module aus Siliziumkarbid',
    material: 'Siliziumkarbid-Chips, Kupfer, Harz',
    what: 'Vierundzwanzig kleine schwarze Module in zwei Reihen. Für jede Phase verbinden vier nebeneinander mit Plus und vier mit Minus.',
    purpose:
      'Sie schalten die Batteriespannung tausende Male pro Sekunde ein und aus. Die Länge der Impulse formt die drei glatten Ströme für den Motor.',
    note: 'Siliziumkarbid verliert beim Schalten viel weniger Energie als normales Silizium. Viele kleine Module verteilen die Wärme auch besser als drei große.',
    wear: [
      [
        'Plötzlicher Stillstand mit Fehlermeldung',
        'ein Modul ist ausgefallen, und der Wechselrichter hat abgeschaltet.',
      ],
      ['Fehler nur in der Hitze', 'schlechter Wärmekontakt unter einem Modul.'],
    ],
    service: [
      'Rückruf in China, April 2022: Bei einigen frühen Autos konnte ein schwaches Modul während der Fahrt ausfallen. Tesla aktualisiert die Software und ersetzt den Wechselrichter, wo nötig.',
    ],
  },
  busbars: {
    name: 'Gleichstromschienen',
    material: 'Kupferblech, Isolierfolie',
    what: 'Zwei dünne Kupferbleche übereinander, mit orangefarbener Folie dazwischen.',
    purpose: 'Sie bringen Plus und Minus vom Kondensator zu allen 24 Modulen.',
    note: 'Die Ströme in den zwei Blechen fließen entgegengesetzt, daher heben sich ihre Magnetfelder auf. Das verhindert Spannungsspitzen, die Module zerstören könnten.',
    wear: [
      ['Weniger Leistung und Brandgeruch', 'überhitzte Schweißstelle.'],
      ['Isolationswarnung', 'beschädigte Folie zwischen den Blechen.'],
    ],
  },
  phaselugs: {
    name: 'Phasenfahnen',
    material: 'Kupfer',
    what: 'Drei breite Kupferschienen, die den Strom jeder Phase sammeln und durch Schlitze in der Platine nach oben ragen.',
    purpose: 'Ihre freien Enden reichen in das Getriebegehäuse, wo die Phasenschrauben sie mit dem Motor verbinden.',
    note: 'Sie ragen aus dem Wechselrichter und verbiegen leicht. Ein darauf abgelegter Wechselrichter kann schon vor dem Einbau hin sein.',
    wear: [
      ['Wechselrichter lässt sich nicht einschieben', 'verbogene Fahne.'],
      ['Brandfleck auf der Platine neben einer Fahne', 'lose Phasenschraube.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Die Fahnen mit Alkohol reinigen und alle drei gemeinsam in ihre Schlitze führen.',
    ],
  },
  currentsensors: {
    name: 'Stromsensoren',
    material: 'Eisenringe, Hall-Chips',
    what: 'Zwei schwarze Eisenringe um die äußeren zwei der drei Phasenfahnen.',
    purpose: 'Sie messen den Strom an seinem Magnetfeld, ohne das Kupfer zu berühren.',
    note: 'Zwei Sensoren genügen für drei Phasen: Die Ströme ergeben zusammen immer null, daher berechnet die Platine den dritten.',
    wear: [
      ['Sofortige Abschaltung mit Fehlermeldung', 'ausgefallener Sensor.'],
      ['Leichtes Schütteln bei langsamer Fahrt', 'ein Sensor, dessen Wert wegläuft.'],
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
