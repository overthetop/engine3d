import type { M264Text } from '../../catalog';

export const ancillaries = {
  separator: {
    name: 'Ölabscheider',
    material: 'Kunststoff, innen ein Labyrinth',
    what: 'Ein flacher schwarzer Kasten, der eine große Öffnung in der Seite des Blocks unter dem Saugrohr schließt. Auf seiner Fläche sitzt ein Ventil.',
    purpose:
      'Etwas Gas bläst immer an den Kolben vorbei. Das Labyrinth fängt den Öldunst darin auf, und das Öl läuft zurück in die Wanne.',
    note: 'Das Handbuch des M274 nennt denselben Ort, vorn links am Block. Bei Teillast geht das Gas durch das Ventil ins Saugrohr.',
    wear: [
      ['Hoher Ölverbrauch mit blauem Rauch', 'ein gerissenes Ventil im Inneren.'],
      ['Pfeifen und unrunder Leerlauf', 'der Kasten zieht Nebenluft.'],
    ],
  },
  breather: {
    name: 'Entlüftungsschläuche',
    material: 'Gummi und Kunststoff',
    what: 'Drei Schläuche für das Gas des Kurbelgehäuses: zum Saugrohr, zum Öleinfüllstutzen und von der Haube zum Ansaugrohr.',
    purpose:
      'Bei Teillast saugt der Unterdruck im Saugrohr das Gas ein. Unter Ladedruck nimmt es den anderen Weg, in das Rohr vor dem Verdichter.',
    note: 'Eine Heizung im vorderen Schlauch verhindert, dass im Winter Wasser gefriert. Ein gefrorener Schlauch würde das Öl aus den Dichtungen drücken.',
    wear: [
      ['Öl tritt an mehreren Stellen aus', 'ein verstopfter Schlauch.'],
      ['Unrunder Leerlauf', 'ein Schlauch ist abgerutscht.'],
    ],
    service: [
      'Beim M274 bricht der Verbinder der Volllast-Leitung beim Ausbau. Einen neuen bereithalten (StarTuned 2021).',
    ],
  },
  purgevalve: {
    name: 'Tankentlüftungsventil',
    material: 'Magnetventil in einer Kunststoffleitung',
    what: 'Ein kleines Magnetventil in der Leitung vom Tank zum Saugrohr.',
    purpose:
      'Benzindampf aus dem Tank sammelt sich in einem Filter mit Aktivkohle. Das Ventil lässt ihn in den Motor strömen, wo er verbrennt.',
    note: 'Beim Arbeiten tickt das Ventil leise. Das ist normal und wird oft mit einem Fehler der Düsen verwechselt.',
    wear: [
      ['Schweres Starten nach dem Tanken', 'das Ventil bleibt offen.'],
      ['Fehlercode zum Tanksystem', 'das Ventil schließt nicht dicht.'],
    ],
  },
  coolantpump: {
    name: 'Elektrische Kühlmittelpumpe',
    material: 'Aluminiumgehäuse, 12-Volt-Motor',
    what: 'Eine runde Pumpe unten vorn auf der Auslassseite. Ein Elektromotor dreht ihr Rad, deshalb führt kein Riemen zu ihr.',
    purpose:
      'Sie bewegt das Kühlmittel vom Block durch den Kopf zum Kühler und zurück. Das Steuergerät stellt ihre Drehzahl nach Bedarf ein.',
    note: 'Beim Kaltstart kann sie stillstehen, dann wird der Motor schneller warm. Nach schneller Fahrt läuft sie nach und kühlt den Turbolader.',
    wear: [
      ['Gelbe oder rote Kühlmittelwarnung', 'die Pumpe ist ausgefallen oder ihr Stecker korrodiert.'],
      [
        'Motor überhitzt, obwohl der Riemen heil ist',
        'diese Pumpe hat einen eigenen Motor, also ihre Versorgung prüfen.',
      ],
    ],
    service: ['Der Mercedes-Katalog nennt für den 264.920 das Teil 264 200 03 01. Es ersetzt 264 200 01 00.'],
  },
  pumpbracket: {
    name: 'Halter der Kühlmittelpumpe',
    material: 'Aluminium-Druckguss',
    what: 'Ein Arm mit Rippen an der vorderen Ecke des Blocks. An ihm hängt die Kühlmittelpumpe.',
    purpose: 'Er hält Pumpe und Thermostatgehäuse am richtigen Platz und hält ihre Schläuche frei von Zug.',
    note: 'Gummibuchsen an den Schrauben halten das Summen des Elektromotors vom Block fern. Der Katalog führt den Arm als 264 203 17 00.',
    wear: [
      ['Brummen im Leerlauf', 'eine verschlissene Buchse.'],
      ['Kühlmittel an einem Schlauchstutzen', 'ein verbogener Halter zieht am Schlauch.'],
    ],
  },
  thermostat: {
    name: 'Thermostatmodul',
    material: 'Kunststoffgehäuse mit elektrischem Antrieb',
    what: 'Ein schwarzes Gehäuse mit vielen Stutzen vor der Kühlmittelpumpe. Hier beginnen alle dicken Kühlmittelschläuche.',
    purpose:
      'Es hält den Weg zum Kühler geschlossen, bis der Motor warm ist. Dann öffnet es und hält die Temperatur gleichmäßig.',
    note: 'Beim M274 wählt das Steuergerät zwischen etwa 98 und 108 °C. Wärmeres Öl ist dünner und spart bei wenig Last Kraftstoff. Wie dieser Antrieb innen arbeitet, ist eine Annahme.',
    wear: [
      ['Motor wird nie warm', 'das Thermostat bleibt offen.'],
      ['Motor überhitzt', 'es bleibt geschlossen.'],
    ],
  },
  coolanthoses: {
    name: 'Vordere Kühlmittelschläuche',
    material: 'Gummi mit Gewebelage',
    what: 'Zwei dicke Formschläuche, die vorn quer über den Motor laufen, vom Thermostat zur Ansaugseite.',
    purpose: 'Einer bringt heißes Kühlmittel vom Zylinderkopf, der andere versorgt die Rohre zur Heizung.',
    note: 'Sie queren den Motor, weil die Pumpe auf der Auslassseite sitzt und der Austritt des Kopfs auf der Ansaugseite. Geformte Bögen verhindern Knicke.',
    wear: [
      ['Sinkender Kühlmittelstand', 'ein weiches oder rissiges Schlauchende.'],
      ['Schlauch bleibt nach dem Abkühlen flach', 'der Deckel des Ausgleichsbehälters ist verstopft.'],
    ],
  },
  coolantpipes: {
    name: 'Kühlmittelrohre',
    material: 'Kunststoff',
    what: 'Zwei lange Rohre unter dem Saugrohr. Sie führen am Block entlang nach hinten zur Heizung.',
    purpose:
      'Sie bringen heißes Kühlmittel zur Heizung des Autos und wieder zurück. Kunststoffrohre sind leicht und rosten nicht.',
    note: 'Hitze macht Kunststoff mit den Jahren spröde. Die Wege dieser Rohre sind geschätzt und verbinden die Teile sinnvoll.',
    wear: [
      ['Kühlmittel unter dem Saugrohr', 'ein sprödes Rohr oder eine alte Dichtung.'],
      ['Kalter Innenraum', 'Luft in den Rohren.'],
    ],
    service: [
      'Das System mit einem Vakuumgerät befüllen. Eine Mitteilung verlangt das bei anderen Autos mit diesem Motor (LI20.00-P-074205).',
    ],
  },
  ribbedbelt: {
    name: 'Rippenriemen',
    material: 'Gummi mit Zugfäden',
    what: 'Ein langer flacher Riemen vorn mit Rippen an seiner Innenseite.',
    purpose: 'Er treibt von der Kurbelwelle aus den Klimakompressor und die Lichtmaschine an.',
    note: 'Der Riemen biegt sich nach beiden Seiten: Sein Rücken läuft über zwei glatte Rollen. Reißt er, wird die Batterie nicht mehr geladen, aber die elektrische Kühlmittelpumpe läuft noch eine Weile weiter.',
    wear: [
      ['Quietschen beim Start', 'ein alter Riemen oder ein schwacher Spanner.'],
      ['Risse quer über die Rippen', 'ein alter Riemen.'],
    ],
  },
  tensioner: {
    name: 'Riemenspanner',
    material: 'Aluminiumarm, Feder, Kunststoffrolle',
    what: 'Eine Rolle an einem gefederten Arm, zwischen Lichtmaschine und Umlenkrolle. Sie drückt auf den glatten Rücken des Riemens.',
    purpose:
      'Er hält den Riemen straff, während dieser länger wird und die Last wechselt. Reibung im Inneren verhindert, dass der Arm schwingt.',
    note: 'Er sitzt hinter der Lichtmaschine, wo der Riemen lose ist. Ausführungen mit 48-Volt-Startergenerator brauchen zwei solche Rollen, weil der Riemen dort auch den Motor antreibt.',
    wear: [
      ['Riemen flattert', 'die Feder oder ihr Dämpfer ist müde.'],
      ['Zirpen', 'ein trockenes Lager in der Rolle.'],
    ],
  },
  guidepulley: {
    name: 'Umlenkrolle',
    material: 'Kunststoff auf Kugellager',
    what: 'Eine glatte Rolle nahe der Kurbelwellen-Riemenscheibe. Auf ihr läuft der Rücken des Riemens.',
    purpose:
      'Sie lenkt den Riemen so, dass er die Kurbelwellen-Riemenscheibe weiter umschlingt. Das verhindert Schlupf.',
    note: 'Das Handbuch des M274 nennt eine solche Rolle im Riementrieb. Sie hat keine Feder und bleibt immer an ihrem Platz.',
    wear: [
      ['Surren von vorn', 'ein verschlissenes Lager.'],
      ['Riemen läuft zur Seite', 'die Rolle steht schief.'],
    ],
  },
  accessorybracket: {
    name: 'Träger der Nebenaggregate',
    material: 'Aluminium-Druckguss',
    what: 'Eine Platte mit Rippen an der vorderen Ecke der Ansaugseite. Lichtmaschine, Klimakompressor und beide Rollen sind daran verschraubt.',
    purpose: 'Er hält alle Teile am Riemen genau in einer Ebene und leitet den Zug des Riemens in den Block.',
    note: 'Ein Gussteil statt mehrerer kleiner Halter hält die Abweichungen klein. So läuft der Riemen ruhig. Die Form folgt Fotos eines echten Motors.',
    wear: [
      ['Riemen verschleißt an einer Kante', 'ein loser oder verbogener Träger.'],
      ['Brummen bei hohem Strombedarf', 'eine lose Schraube der Lichtmaschine.'],
    ],
  },
  alternator: {
    name: 'Lichtmaschine',
    material: 'Aluminiumgehäuse, Kupferwicklungen',
    what: 'Der Generator vorn auf der Ansaugseite. Der Rippenriemen dreht ihn mehr als doppelt so schnell wie die Kurbelwelle.',
    purpose: 'Sie erzeugt den Strom für das Auto und lädt die Batterie. Schlitze im Gehäuse lassen Kühlluft hindurch.',
    note: 'Andere Autos mit diesem Motor haben hier einen Startergenerator mit 48 Volt. Die US-Daten des GLE 350 nennen keinen, deshalb zeigt dieses Modell eine übliche Lichtmaschine.',
    wear: [
      ['Batterieleuchte geht an', 'verschlissener Regler oder gerissener Riemen.'],
      ['Heulen, das sich mit der Last ändert', 'eine defekte Diode.'],
    ],
  },
  compressor: {
    name: 'Klimakompressor',
    material: 'Aluminium, innen Kolben',
    what: 'Der Kompressor der Klimaanlage, unten vorn auf der Ansaugseite.',
    purpose:
      'Er verdichtet das Kältemittel der Klimaanlage. Eine Schrägscheibe im Inneren ändert den Hub seiner Kolben und damit die Kühlleistung.',
    note: 'Ein Ventil stellt die Neigung der Scheibe ein, deshalb muss keine Kupplung ein- und ausschalten. Der Motor spürt keinen Ruck.',
    wear: [
      ['Klimaanlage kühlt nicht', 'zu wenig Kältemittel oder ein klemmendes Ventil.'],
      ['Lautes Rasseln', 'eine gebrochene Mitnehmerplatte an der Scheibe.'],
    ],
  },
  starter: {
    name: 'Anlasser',
    material: 'Stahlgehäuse, Elektromotor',
    what: 'Der Elektromotor unten hinten auf der Ansaugseite. Sein kleines Zahnrad greift in den Zahnkranz der Mitnehmerscheibe.',
    purpose:
      'Er dreht den Motor, bis dieser von selbst läuft. Ein Magnet schiebt erst das Zahnrad in den Kranz und schaltet dann den Strom.',
    note: 'Mit Start-Stopp arbeitet er viele Male am Tag und ist deshalb stärker als bei älteren Autos. Mercedes nennt seine Bauart für den GLE 350 nicht.',
    wear: [
      ['Nur ein Klicken', 'schwache Batterie oder verschlissener Kontakt.'],
      ['Dreht, ohne den Motor mitzunehmen', 'das kleine Zahnrad greift nicht ein.'],
    ],
  },
  harness: {
    name: 'Motorkabelbaum',
    material: 'Kupfer, Kunststoffrohre und Stecker',
    what: 'Alle Kabel des Motors, gebündelt in schwarzen Rohren, mit Sensoren, Steckern und dem Motorsteuergerät.',
    purpose: 'Er trägt Signale von den Sensoren zum Steuergerät und Strom zu Ventilen, Spulen und Motoren.',
    note: 'Die Geräte folgen dem Handbuch des M274 und dem, was Mercedes zum M264 veröffentlicht hat. Farben, Pins und Kabelwege sind typisch, aber nicht die des Autos.',
    wear: [
      ['Fehler, die kommen und gehen', 'ein durchgescheuertes Kabel oder ein loser Stecker.'],
      ['Mehrere Fehlercodes zugleich', 'eine gebrochene Masse- oder Versorgungsleitung.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
