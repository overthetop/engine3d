import type { M264Text } from '../../catalog';

export const exhaust = {
  manifoldgasket: {
    name: 'Krümmerdichtung',
    material: 'Mehrere Lagen Stahl',
    what: 'Eine lange Dichtung zwischen Kopf und Abgaskrümmer, mit einem Loch für jeden der vier Kanäle.',
    purpose:
      'Sie dichtet heißes Gas ab, während der Krümmer mit der Wärme wächst und schrumpft. Ihre Lagen können aufeinander gleiten.',
    note: 'Ein kleines Leck kostet hier Ladedruck, weil Gas vor der Turbine entweicht. Es stört auch die erste Lambdasonde.',
    wear: [
      ['Ticken bei Kälte, das mit der Wärme verschwindet', 'eine undichte Dichtung.'],
      ['Ruß an einem Kanal', 'dort entweicht Gas.'],
    ],
  },
  exhaustmanifold: {
    name: 'Abgaskrümmer',
    material: 'Hitzefester Stahlguss',
    what: 'Vier Rohre aus Stahlguss auf der Auslassseite. Auf dem Weg zum Turbolader vereinen sie sich paarweise.',
    purpose:
      'Er leitet das Gas zur Turbine und hält es heiß. Zylinder 1 und 4 teilen sich einen Weg, 2 und 3 den anderen.',
    note: 'Die Abgasstöße eines Paares stören sich nie. Jeder trifft mit voller Kraft auf die Turbine, und das hilft bei niedriger Drehzahl.',
    wear: [
      ['Ticken und Abgasgeruch', 'ein Riss oder ein gebrochener Stehbolzen.'],
      ['Weniger Kraft bei niedriger Drehzahl', 'ein Riss zwischen den beiden Wegen.'],
    ],
  },
  turbohousing: {
    name: 'Turbolader',
    material: 'Stahlgussgehäuse, Twin-Scroll',
    what: 'Die heiße Seite des Turboladers und sein Lagergehäuse. Zwei schneckenförmige Kanäle liegen nebeneinander.',
    purpose:
      'Das Abgas bläst auf das Turbinenrad und dreht es. Öl versorgt die Lager, und Kühlmittel trägt die Wärme fort.',
    note: 'Zwei Kanäle, einer je Zylinderpaar, halten die Stöße bis zum Rad getrennt. Das Drehmoment von 370 Nm steht ab 1.800/min bereit.',
    wear: [
      ['Blauer Rauch nach dem Leerlauf', 'Öl dringt an der Welle vorbei.'],
      ['Heulen unter Last', 'verschlissene Lager.'],
    ],
  },
  compressorhousing: {
    name: 'Verdichtergehäuse',
    material: 'Aluminiumguss',
    what: 'Die kalte Seite des Turboladers vorn. Die Luft tritt in der Mitte ein und verlässt ihn durch ein weites Rohr, das nach unten zeigt.',
    purpose:
      'Das Verdichterrad schleudert die Luft nach außen. Der weiter werdende Kanal bremst sie und macht aus Geschwindigkeit Druck.',
    note: 'Es ist größer als die Turbine daneben. Eine angegossene Platte oben trägt den Motor des Wastegates, weit weg von der heißen Seite.',
    wear: [
      ['Pfeifen unter Last', 'ein Leck am Auslass.'],
      ['Öl im Auslass', 'die Wellendichtung oder der Ölabscheider.'],
    ],
  },
  rotor: {
    name: 'Turboläufer',
    material: 'Nickellegierung und Aluminium',
    what: 'Zwei Räder auf einer Welle im Turbolader. Eines sitzt im heißen Gas, das andere in der frischen Luft.',
    purpose:
      'Das Gas dreht das eine Rad, und das andere drückt Luft in den Motor. Die Welle schwimmt auf einem dünnen Ölfilm.',
    note: 'Er dreht viele Male schneller als der Motor und glüht an einem Ende. Abstellen direkt nach schneller Fahrt lässt ihn ohne Öl.',
    wear: [
      ['Schabendes Geräusch', 'ein Rad berührt sein Gehäuse.'],
      ['Spiel an der Welle', 'Lager durch altes Öl verschlissen.'],
    ],
  },
  wastegate: {
    name: 'Wastegate-Steller',
    material: 'Elektromotor mit Zahnrädern',
    what: 'Ein kleiner Elektromotor oben auf dem Verdichtergehäuse. Eine Stange führt von ihm zu einer Klappe an der Turbine.',
    purpose:
      'Er öffnet die Klappe und leitet Gas an der Turbine vorbei, sobald der Ladedruck reicht. So wird der Druck nie zu hoch.',
    note: 'Der Hersteller nennt den elektrischen Antrieb. Er kann die Klappe auch im Leerlauf öffnen, wo eine Unterdruckdose keine Kraft hätte.',
    wear: [
      ['Zu wenig Ladedruck', 'die Klappe schließt nicht.'],
      ['Metallisches Rasseln beim Gaswegnehmen', 'Spiel in der Stange.'],
    ],
  },
  bypassvalve: {
    name: 'Schubumluftventil',
    material: 'Magnetventil mit flachem Teller',
    what: 'Ein flaches rundes Ventil an der Seite des Verdichtergehäuses. Ein Magnet öffnet es.',
    purpose:
      'Geht der Fahrer vom Gas, schließt die Drosselklappe, und die Luft kann nirgends hin. Das Ventil öffnet einen Weg zurück zum Verdichtereingang.',
    note: 'Ohne das Ventil würde die Luft gegen das drehende Rad prallen und es bremsen. Man hörte ein Flattern, und der nächste Ladedruck käme spät.',
    wear: [
      ['Flattern beim Gaswegnehmen', 'das Ventil klemmt.'],
      ['Schwacher Ladedruck', 'das Ventil schließt nicht dicht.'],
    ],
  },
  oilfeed: {
    name: 'Ölzulauf des Turboladers',
    material: 'Stahlrohr',
    what: 'Ein dünnes Stahlrohr vom Block über den Turbolader hinweg. Es endet über den Lagern.',
    purpose: 'Es bringt frisches Öl unter Druck zur Welle. Ohne Öl versagen die Lager in Sekunden.',
    note: 'Das Rohr läuft nah an heißen Teilen vorbei. Aus einem Leck kann Öl auf den Auspuff tropfen, deshalb sind die Schrauben wichtig.',
    wear: [
      ['Blauer Rauch oder Brandgeruch', 'Öl tropft auf die Turbine.'],
      ['Heulender Turbolader', 'das Rohr ist verkokt.'],
    ],
    service: [
      'Rückruf 20V364 für andere Autos mit diesem Motor: Die Schrauben dieser Leitung und des Rücklaufs bekommen 10 Nm. Der GLE steht nicht auf der Liste.',
    ],
  },
  oilreturn: {
    name: 'Ölrücklauf des Turboladers',
    material: 'Stahlrohr mit biegsamem Stück',
    what: 'Ein weites Rohr von der Unterseite des Turboladers hinunter zum Kurbelgehäuse.',
    purpose:
      'Das Öl läuft durch sein eigenes Gewicht zurück in die Wanne. Es ist heiß und voller Schaum, deshalb muss das Rohr weit sein.',
    note: 'Ist es verengt oder herrscht im Kurbelgehäuse zu viel Druck, staut sich das Öl und drückt an den Wellendichtungen vorbei in den Auspuff.',
    wear: [
      ['Blauer Rauch bei gesunden Lagern', 'der Rücklauf ist verstopft.'],
      ['Öl unter dem Turbolader', 'ein undichter Flansch.'],
    ],
    service: [
      'Rückruf 20V364 für andere Autos mit diesem Motor: 10 Nm für die Schrauben, nachdem Luftrohr und Halter ausgebaut sind. Der GLE steht nicht auf der Liste.',
    ],
  },
  turbocoolant: {
    name: 'Kühlleitungen des Turboladers',
    material: 'Stahlrohre',
    what: 'Zwei Rohre, die Kühlmittel in das Lagergehäuse des Turboladers und zurück zum Block führen.',
    purpose: 'Das Kühlmittel trägt die Wärme der Turbine von den Lagern fort. So verkokt das Öl nicht.',
    note: 'Nach dem Abstellen steigt warmes Kühlmittel von selbst auf und fließt noch einige Minuten weiter. Niemand muss den Motor nachlaufen lassen.',
    wear: [
      ['Sinkender Kühlmittelstand und süßer Geruch', 'eine undichte Hohlschraube.'],
      ['Kohle in den Lagern', 'ein verstopftes Rohr.'],
    ],
  },
  turbobracket: {
    name: 'Halter des Turboladers',
    material: 'Geschmiedeter Stahl',
    what: 'Ein kräftiger Arm vom Lagergehäuse des Turboladers zur Seite des Blocks.',
    purpose:
      'Er trägt das Gewicht des Turboladers. Ohne ihn würde jede Unebenheit der Straße am glühenden Abgaskrümmer zerren.',
    note: 'Das Schraubenloch am Turbolader hat etwas Spiel, weil sich heiße Teile ausdehnen. Dort zuletzt festziehen, wenn nichts mehr unter Spannung steht.',
    wear: [
      ['Riss im Abgaskrümmer', 'der Halter ist lose oder fehlt.'],
      ['Klappern auf schlechter Straße', 'eine fehlende Schraube.'],
    ],
  },
  hotpipe: {
    name: 'Heißer Ladeluftschlauch',
    material: 'Gummi mit Gewebeeinlage',
    what: 'Der dicke Schlauch vom Auslass des Verdichters zum Ladeluftkühler.',
    purpose:
      'Er führt die verdichtete Luft zum Kühler. Beim Verdichten wird die Luft weit über 100 °C heiß, deshalb braucht das Gummi innen Gewebe.',
    note: 'Durch die Falten am Verdichter kann sich der Motor bewegen, während der Kühler stillsteht. Der Weg dieses Schlauchs ist geschätzt.',
    wear: [
      ['Lautes Zischen und keine Leistung', 'der Schlauch ist abgerutscht.'],
      ['Öl an der Verbindung', 'eine alte Schelle.'],
    ],
  },
  chargecooler: {
    name: 'Ladeluftkühler',
    material: 'Aluminiumrohre und Lamellen, Kunststoffkästen',
    what: 'Ein breiter, niedriger Kühler vor dem Motor. Heiße Luft tritt auf einer Seite ein und verlässt ihn kühl auf der anderen.',
    purpose:
      'Der Fahrtwind nimmt der verdichteten Luft Wärme ab. Kühle Luft ist dichter und senkt die Gefahr des Klopfens.',
    note: 'Der Hersteller veröffentlicht keine Zeichnung davon. Im Auto sitzt er weiter vorn hinter der Stoßstange. Hier steht er nah, damit beide Rohre zu sehen sind.',
    wear: [
      ['Schwacher Durchzug', 'ein Loch von einem Stein oder ein gerissener Kasten.'],
      ['Öl im Inneren', 'ein Film ist normal, eine Pfütze nicht.'],
    ],
  },
  coldpipe: {
    name: 'Kaltes Ladeluftrohr',
    material: 'Aluminium mit Gummischläuchen',
    what: 'Das Rohr vom Ladeluftkühler hinauf zur Drosselklappe. Ein Sitz darauf hält den Ladedrucksensor.',
    purpose:
      'Es führt die gekühlte Luft zum Saugrohr. Hier misst das Steuergerät, wie viel Druck der Turbolader wirklich liefert.',
    note: 'Dieser Ort zählt für die Regelung des Wastegates. Hinter der Drosselklappe würde der Druck auch vom Winkel der Klappe abhängen.',
    wear: [
      ['Pfeifen bei Ladedruck', 'eine lose Schelle an der Drosselklappe.'],
      ['Fehlercode zum Ladedruck', 'ein Riss in einem Schlauch.'],
    ],
  },
  catalyst: {
    name: 'Katalysator',
    material: 'Stahlmantel, beschichtete Keramik',
    what: 'Eine Stahldose direkt hinter dem Turbolader. Innen sitzt ein Keramikblock mit tausenden feinen Kanälen.',
    purpose:
      'Eine dünne Schicht aus Edelmetall macht aus giftigen Gasen Wasser, Stickstoff und Kohlendioxid. Das geht nur, wenn er heiß ist.',
    note: 'Der Hersteller setzt ihn nah an den Motor, damit er nach einem Kaltstart in Sekunden heiß wird. In dieser Zeit entstehen die meisten Schadstoffe.',
    wear: [
      ['Motorwarnleuchte', 'eine verbrauchte Beschichtung.'],
      ['Rasseln und Leistungsverlust', 'die Keramik ist zerbrochen.'],
    ],
  },
  heatshield: {
    name: 'Hitzeschild des Krümmers',
    material: 'Geprägtes Aluminiumblech',
    what: 'Ein gebogenes Blech über dem Abgaskrümmer, von zwei Schrauben gehalten. Seine Sicken machen es steif.',
    purpose: 'Es wirft die Hitze zurück und schützt Spulen und Kabel über dem glühenden Krümmer.',
    note: 'Turbomotoren erzeugen mehr Hitze auf engem Raum. Der Luftspalt zwischen Blech und Krümmer wirkt besser als dickes Material.',
    wear: [
      ['Summen bei einer bestimmten Drehzahl', 'eine lose Schraube oder ein Riss.'],
      ['Geschmolzene Kabel', 'das Schild fehlt.'],
    ],
  },
  turboshield: {
    name: 'Hitzeschild der Turbine',
    material: 'Geprägtes Aluminiumblech',
    what: 'Ein zweites Blech, über die Turbine gebogen und außen weit heruntergezogen.',
    purpose:
      'Die Turbine ist das heißeste Teil im Motorraum. Das Blech schützt die Kotflügelseite und die Schläuche und Kabel, die dort vorbeilaufen.',
    note: 'Mit zwei Blechen statt einem großen kommt die Werkstatt an den Krümmer, ohne den Turbolader anzufassen.',
    wear: [
      ['Brandgeruch nach schneller Fahrt', 'ein Schlauch berührt die Turbine, weil das Blech verbogen ist.'],
      ['Blechernes Rasseln bei Kälte', 'ein Riss an einem Schraubenloch.'],
    ],
  },
  sensorshield: {
    name: 'Schutzblech des Drehzahlsensors',
    material: 'Aluminiumblech und Stahlplatte',
    what: 'Ein kleines gewölbtes Blech unten hinten auf der Auslassseite. Es deckt den Drehzahlsensor der Kurbelwelle ab.',
    purpose:
      'Direkt daneben glüht der Katalysator. Das Blech wirft die Hitze zurück, damit Stecker und Kabel des Sensors nicht schmelzen.',
    note: 'Es muss ab, bevor der Sensor gewechselt werden kann. Wer es weglässt, wechselt den Sensor bald noch einmal.',
    wear: [
      ['Motor geht heiß aus und startet kalt wieder', 'fehlendes Blech und ein überhitzter Sensor.'],
      ['Summen bei einer bestimmten Drehzahl', 'eine lose Mutter.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
