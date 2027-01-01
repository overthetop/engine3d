import type { M264Text } from '../../catalog';

export const ancillaries = {
  separator: {
    name: 'Ölabscheider',
    material: 'Kunststoff, innen ein Labyrinth',
    what: 'Ein flacher schwarzer Kasten vorn am Block, unter dem Saugrohr. Auf seiner Vorderseite sitzt ein Ventil.',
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
    what: 'Zwei Schläuche für das Gas des Kurbelgehäuses. Einer führt vom Abscheider zum Saugrohr, einer von der Haube zum Ansaugrohr.',
    purpose:
      'Bei Teillast saugt der Unterdruck im Saugrohr das Gas ein. Unter Ladedruck nimmt es den anderen Weg, in das Rohr vor dem Verdichter.',
    note: 'Eine Heizung im längeren Schlauch verhindert, dass im Winter Wasser gefriert. Ein gefrorener Schlauch würde das Öl aus den Dichtungen drücken.',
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
    name: 'Kühlmittelpumpe',
    material: 'Aluminiumdeckel mit Lager',
    what: 'Die Pumpe vorn auf der Auslassseite. Ihre Platte schließt eine Tasche im Steuergehäusedeckel.',
    purpose:
      'Sie hält das Kühlmittel in Bewegung, vom Block durch den Kopf zum Kühler und zurück. Der Rippenriemen treibt sie an.',
    note: 'Ein Riemenantrieb ist einfach und läuft immer mit dem Motor. Andere Hersteller nutzen zum Teil elektrische oder abschaltbare Pumpen.',
    wear: [
      ['Kühlmittel vorn am Motor', 'ein verschlissener Wellendichtring.'],
      ['Mahlendes Geräusch', 'das Lager ist verschlissen.'],
    ],
  },
  pumpwheel: {
    name: 'Rad der Kühlmittelpumpe',
    material: 'Stahlwelle, Kunststoffrad',
    what: 'Das drehende Stück der Kühlmittelpumpe: Riemenscheibe, Welle und ein Rad mit gebogenen Schaufeln.',
    purpose:
      'Die Schaufeln schleudern das Kühlmittel nach außen und erzeugen so die Strömung. Die Pumpe dreht etwa doppelt so schnell wie die Kurbelwelle.',
    note: 'Das Rad dreht sich verborgen im Deckel. Bricht eine Schaufel, sieht die Pumpe von außen heil aus, aber der Motor wird heiß.',
    wear: [
      ['Motor überhitzt im Leerlauf', 'gebrochene Schaufeln.'],
      ['Riemenscheibe eiert', 'ein verschlissenes Lager.'],
    ],
  },
  thermostat: {
    name: 'Thermostat',
    material: 'Kunststoffgehäuse, Wachselement mit Heizung',
    what: 'Ein Gehäuse auf der Ansaugseite des Blocks, mit einem dicken Stutzen für den Schlauch zum Kühler.',
    purpose:
      'Es hält den Weg zum Kühler geschlossen, bis der Motor warm ist. Dann öffnet es und hält die Temperatur gleichmäßig.',
    note: 'Beim M274 kann das Steuergerät über eine Heizung zwischen etwa 98 und 108 °C wählen. Wärmeres Öl ist dünner und spart bei wenig Last Kraftstoff.',
    wear: [
      ['Motor wird nie warm', 'das Thermostat bleibt offen.'],
      ['Motor überhitzt', 'es bleibt geschlossen.'],
    ],
  },
  coolantpipes: {
    name: 'Kühlmittelrohre',
    material: 'Kunststoff und Gummi',
    what: 'Rohre entlang der Ansaugseite. Sie verbinden Thermostat, Kühlmittelpumpe, Ölkühler und die Heizung des Autos.',
    purpose: 'Sie führen das Kühlmittel auf kurzen Wegen um den Motor. Kunststoffrohre sind leicht und rosten nicht.',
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
    purpose: 'Er treibt von der Kurbelwelle aus Klimakompressor, Lichtmaschine und Kühlmittelpumpe an.',
    note: 'Der Riemen biegt sich nach beiden Seiten: Sein Rücken läuft über zwei glatte Rollen. Reißt er, hören Laden und Kühlen zugleich auf.',
    wear: [
      ['Quietschen beim Start', 'ein alter Riemen oder ein schwacher Spanner.'],
      ['Risse quer über die Rippen', 'ein alter Riemen.'],
    ],
  },
  tensioner: {
    name: 'Riemenspanner',
    material: 'Aluminiumarm, Feder, Kunststoffrolle',
    what: 'Eine Rolle an einem gefederten Arm. Sie drückt auf den glatten Rücken des Rippenriemens.',
    purpose:
      'Er hält den Riemen straff, während dieser länger wird und die Last wechselt. Reibung im Inneren verhindert, dass der Arm schwingt.',
    note: 'Er sitzt hinter der Kurbelwellenscheibe, wo der Riemen lose ist. Zum Riemenwechsel wird der Arm mit einem Schlüssel zurückgedrückt.',
    wear: [
      ['Riemen flattert', 'die Feder oder ihr Dämpfer ist müde.'],
      ['Zirpen', 'ein trockenes Lager in der Rolle.'],
    ],
  },
  guidepulley: {
    name: 'Umlenkrolle',
    material: 'Kunststoff auf Kugellager',
    what: 'Eine glatte Rolle zwischen Lichtmaschine und Kühlmittelpumpe. Auf ihr läuft der Rücken des Riemens.',
    purpose: 'Sie lenkt den Riemen so, dass er Lichtmaschine und Pumpe weiter umschlingt. Das verhindert Schlupf.',
    note: 'Das Handbuch des M274 nennt eine solche Rolle im Riementrieb. Sie hat keine Feder und bleibt immer an ihrem Platz.',
    wear: [
      ['Surren von vorn', 'ein verschlissenes Lager.'],
      ['Riemen läuft zur Seite', 'die Rolle steht schief.'],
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
