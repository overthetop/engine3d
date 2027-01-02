import type { M264Text } from '../../catalog';

export const fuelAir = {
  coils: {
    name: 'Zündspulen',
    material: 'Kunststoff, innen Kupferwicklungen',
    what: 'Vier Spulen, die auf die Zündkerzen gesteckt sind. Ihre Köpfe liegen auf einer schrägen Stufe der Haube.',
    purpose:
      'Jede Spule macht aus den 12 Volt des Autos eine Hochspannung. An der Zündkerze springt sie als Funke über.',
    note: 'Jeder Zylinder hat seine eigene Spule, deshalb trifft ein Fehler nur einen. Sie kann mehrmals nacheinander zünden, um ein mageres Gemisch zu entflammen.',
    wear: [
      ['Aussetzer an einem Zylinder', 'eine gerissene Spule. Zum Testen zwei Spulen tauschen.'],
      ['Aussetzer bei Nässe', 'das Gummirohr lässt den Funken entweichen.'],
    ],
  },
  plugs: {
    name: 'Zündkerzen',
    material: 'Stahl, Keramik, Spitzen aus Edelmetall',
    what: 'Vier Kerzen, deren Spitzen zwischen den Ventilen liegen. Sie stehen schräg, nahe an der Düse in der Mitte.',
    purpose:
      'Der Funke entzündet das Gemisch aus Luft und Kraftstoff. Die Keramik hält die Hochspannung vom Metall des Kopfs fern.',
    note: 'Der Strahl geht ganz nah an der Elektrode vorbei. Beim M274 beginnt das Gewinde in einem festen Winkel, sodass die Elektrode immer gleich steht.',
    wear: [
      ['Aussetzer beim Beschleunigen', 'verschlissene Elektroden.'],
      ['Schweres Starten', 'falsche Kerzen oder gerissene Keramik.'],
    ],
    service: [
      'Nur Kerzen verwenden, die für diesen Motor gemacht sind: Die Stellung der Elektrode zählt (StarTuned 2021, zum M274).',
    ],
  },
  injectors: {
    name: 'Piezo-Einspritzdüsen',
    material: 'Stahl, innen ein Piezostapel',
    what: 'Vier Düsen, die aufrecht in der Mitte des Kopfs stehen. Ihre Spitzen reichen in die Brennräume.',
    purpose:
      'Ein Stapel aus Kristallen wächst, wenn Spannung anliegt, und drückt die Nadel auf. Das geht so schnell, dass mehrere Einspritzungen je Arbeitsspiel möglich sind.',
    note: 'Die meisten Benzinmotoren nutzen Magnetventile. Piezokristalle bewegen die Nadel beim M274 nur um etwa 35 Mikrometer, aber viel schneller.',
    wear: [
      ['Unrunder Leerlauf und Benzingeruch', 'eine undichte Düse.'],
      ['Hartes Klopfen an einem Zylinder', 'die Düse spritzt zu viel oder in falscher Form.'],
    ],
    service: [
      'Teflonring, O-Ring und Spannfeder erneuern. Nie mit dem Schlaghammer ziehen und eine gefallene Düse wegwerfen (M274).',
    ],
  },
  injectorclamps: {
    name: 'Spannpratzen der Düsen',
    material: 'Federstahl',
    what: 'Zwei Gabeln auf der Haube. Jede hält mit einer Schraube zwei Düsen nieder.',
    purpose:
      'Der Druck der Verbrennung schiebt die Düsen nach oben. Die Pratzen pressen sie auf ihre Sitze, damit die Dichtung an der Spitze dicht bleibt.',
    note: 'Sie verteilen die Kraft auch gleichmäßig auf zwei Zylinder. Das Handbuch des M274 verlangt bei jedem Einbau neue.',
    wear: [
      ['Zischen an einer Düse', 'eine lose Pratze.'],
      ['Kohle um die Düse', 'Gas ist an der Dichtung vorbeigeblasen.'],
    ],
    service: ['Beim Einbau der Düsen neue Pratzen verwenden (Handbuch M274).'],
  },
  rail: {
    name: 'Kraftstoffverteiler',
    material: 'Edelstahl, gelötet',
    what: 'Ein festes Rohr oben entlang des Motors. Vier kurze Rohre führen von ihm zu den Düsen.',
    purpose:
      'Er speichert Kraftstoff unter hohem Druck, damit der Druck beim Öffnen einer Düse kaum fällt. Ein Sensor misst ihn.',
    note: 'Beim M274 beträgt der Druck 130 bis 200 bar. Das ist etwa der Druck einer vollen Taucherflasche, und er kann nach dem Abstellen bestehen bleiben.',
    wear: [
      ['Benzingeruch', 'eine undichte Verschraubung.'],
      ['Langes Anlassen', 'der Druck steigt zu langsam.'],
    ],
    service: [
      'Nach dem Abstellen können 200 bar bestehen bleiben. Vor dem Öffnen einer Leitung den Druck nach Vorschrift des Herstellers abbauen (StarTuned 2021).',
    ],
  },
  hppump: {
    name: 'Hochdruckpumpe',
    material: 'Stahl, ein Kolben',
    what: 'Eine kleine Pumpe hinten am Kopf. Ein Nocken auf der Einlassnockenwelle treibt sie mit vier Hüben je Umdrehung an.',
    purpose:
      'Sie hebt den Kraftstoffdruck von wenigen bar auf bis zu 200 bar. Ein Ventil am Einlass bestimmt, wie viel sie bei jedem Hub aufnimmt.',
    note: 'Das Handbuch des M274 zeigt sie an derselben Stelle. Beim M264 deckt eine gegossene Haube sie ab. Den Kolben schmiert nur das Benzin, deshalb darf sie nie trocken laufen.',
    wear: [
      ['Leistungsverlust bei hoher Last', 'die Pumpe erreicht ihren Druck nicht mehr.'],
      ['Lautes Ticken hinten', 'Kolben oder Rolle verschlissen.'],
    ],
  },
  hpline: {
    name: 'Hochdruckleitung',
    material: 'Stahl, Überwurfmuttern an beiden Enden',
    what: 'Ein kurzes gebogenes Stahlrohr von der Pumpe zum Kraftstoffverteiler. Kegel an den Enden dichten Metall auf Metall.',
    purpose:
      'Sie führt den Kraftstoff unter vollem Druck. Durch die Bögen kann sie etwas nachgeben, wenn der Motor warm wird.',
    note: 'Bei vielen Motoren wird ein solches Rohr nach jedem Ausbau erneuert. Mercedes erlaubt beim M274, es wieder zu verwenden, wenn die Kegel sauber sind.',
    wear: [
      ['Benzingeruch oder nasses Rohr', 'eine Verschraubung ist lose oder schmutzig.'],
      ['Riss neben einer Mutter', 'das Rohr wurde unter Spannung eingebaut.'],
    ],
    service: ['Sie darf nach dem Ausbau wieder verwendet werden (Handbuch M274).'],
  },
  fuelline: {
    name: 'Kraftstoffzulauf',
    material: 'Stahlrohr mit Schnellkupplung',
    what: 'Ein dünnes Stahlrohr entlang der Ansaugseite des Kopfs. Vier Schellen halten es, und nahe der Vorderseite sitzt ein kleiner Sensor in einem Block.',
    purpose: 'Es bringt den Kraftstoff vom Tank zur Hochdruckpumpe hinten, mit einem Druck von wenigen bar.',
    note: 'Die Kupplung vorn öffnet sich mit einem Löser, ohne Schraubenschlüssel. Zuerst den Druck ablassen, sonst spritzt Kraftstoff heraus.',
    wear: [
      ['Benzingeruch auf der Ansaugseite', 'eine harte Dichtung in der Kupplung.'],
      ['Ruckeln bei Hitze', 'Kraftstoff siedet in der Leitung, weil der Druck zu niedrig ist.'],
    ],
  },
  pumpshield: {
    name: 'Haube der Hochdruckpumpe',
    material: 'Aluminiumguss',
    what: 'Eine gerundete Haube über der Hochdruckpumpe hinten am Motor. Drei Schrauben halten sie.',
    purpose:
      'Sie dämpft das Ticken der Pumpe. Bei einem Unfall verhindert sie, dass die Wand des Motorraums eine Kraftstoffleitung abreißt.',
    note: 'Nur wenige Motoren auf dieser Seite haben eine Pumpenhaube aus Metall. Der Katalog führt sie als Teil 264 092 04 00.',
    wear: [
      ['Lautes Ticken nach einer Reparatur', 'die Haube wurde weggelassen.'],
      ['Rasseln hinten', 'eine lose Schraube.'],
    ],
  },
  vacuumpump: {
    name: 'Vakuumpumpe',
    material: 'Aluminiumgehäuse, ein Flügel',
    what: 'Eine flache Pumpe mit breitem Deckel am hinteren Ende der Auslassnockenwelle. Ein Schlauch führt von ihr zum Bremskraftverstärker.',
    purpose: 'Sie saugt Luft aus dem Bremskraftverstärker. So genügt dem Fahrer ein leichter Fuß zum Bremsen.',
    note: 'Ein Turbomotor hat unter Ladedruck zu wenig Unterdruck im Saugrohr. Diese Pumpe erzeugt ihn immer, auch bei Vollgas.',
    wear: [
      ['Hartes Bremspedal', 'die Pumpe oder ihr Schlauch ist undicht.'],
      ['Öl hinten am Kopf', 'die Dichtung der Pumpe.'],
    ],
  },
  manifold: {
    name: 'Saugrohr',
    material: 'Zwei verschweißte Kunststoffschalen',
    what: 'Ein schwarzer Kasten neben dem Kopf auf der Ansaugseite. Vier kurze Rohre steigen über die Kante des Kopfs und biegen nach unten in ihn hinein.',
    purpose:
      'Es verteilt die verdichtete Luft gleichmäßig auf die vier Zylinder. Rippen ringsum halten die dünnen Schalen unter Ladedruck steif.',
    note: 'Der Hersteller betont den kurzen Weg vom Verdichter zum Ventil. Weniger Luft muss verdichtet werden, und der Motor reagiert schneller aufs Pedal.',
    wear: [
      ['Pfeifen und unrunder Leerlauf', 'ein Riss oder eine undichte Dichtung.'],
      ['Öl im Saugrohr', 'der Ölabscheider ist verbraucht.'],
    ],
  },
  throttle: {
    name: 'Drosselklappe',
    material: 'Aluminium, Messingplatte, Elektromotor',
    what: 'Eine runde Platte in einem Gehäuse vor dem Saugrohr. Ein Elektromotor dreht sie über Zahnräder.',
    purpose:
      'Sie bestimmt, wie viel Luft bei wenig Last einströmt. Zum Pedal gibt es kein Seil: Das Steuergerät legt den Winkel fest.',
    note: 'Mit dem niedrigen Nocken kann die Klappe weiter offen bleiben. Das spart die Arbeit, Luft an einer geschlossenen Klappe vorbeizusaugen.',
    wear: [
      ['Warnleuchte und erhöhter Leerlauf', 'der Motor oder ein Sensor darin ist defekt.'],
      ['Unruhiger Leerlauf', 'eine schmutzige Klappe.'],
    ],
  },
  airfilterbox: {
    name: 'Luftfiltergehäuse',
    material: 'Kunststoff, zwei Hälften',
    what: 'Ein großer Kasten auf der Ansaugseite des Motors. An seine Außenwand ist das Motorsteuergerät geschraubt.',
    purpose:
      'Er hält den Filter und dämpft das Ansauggeräusch. Die durchströmende Luft kühlt zugleich das Steuergerät.',
    note: 'Das Handbuch des M274 setzt das Steuergerät auf das Filtergehäuse. Die Form dieses Kastens ist geschätzt und passt in den Bauraum.',
    wear: [
      ['Pfeifen aus dem Kasten', 'eine Schraube fehlt oder die Dichtung ist eingeklemmt.'],
      ['Steuergerät wird zu heiß', 'ein verstopfter Luftkanal.'],
    ],
  },
  airfilter: {
    name: 'Luftfiltereinsatz',
    material: 'Gefaltetes Papier, Schaumstoffrahmen',
    what: 'Ein flacher Filter aus gefaltetem Papier im Gehäuse. Ein weicher Rahmen dichtet ihn zwischen den zwei Hälften ab.',
    purpose:
      'Er hält Staub zurück, bevor er Verdichter und Zylinder erreicht. Schon ein kleines Korn kann das schnelle Verdichterrad beschädigen.',
    note: 'Bei Volllast saugt der Motor mehrere tausend Liter Luft pro Minute an. Die Falten geben dem Papier genug Fläche dafür.',
    wear: [
      ['Schwacher Durchzug', 'ein verstopfter Filter.'],
      ['Staub hinter dem Filter', 'der Rahmen sitzt nicht richtig.'],
    ],
  },
  snorkel: {
    name: 'Frischluftkanal',
    material: 'Kunststoff',
    what: 'Ein flacher Kanal vom Kühlergrill zum Luftfilter. Seine breite Öffnung zeigt nach vorn.',
    purpose: 'Er bringt kühle Luft von außen. Kühle Luft ist dichter, deshalb passt mehr davon in die Zylinder.',
    note: 'Er liegt vorn über dem Motor und geht ohne Werkzeug ab. Das macht Platz für viele Arbeiten. Seine Form ist geschätzt.',
    wear: [
      ['Schwacher Durchzug im Sommer', 'der Kanal ist ab, und heiße Luft strömt ein.'],
      ['Reibendes Geräusch', 'ein gebrochener Clip.'],
    ],
  },
  intakepipe: {
    name: 'Ansaugrohr zum Turbolader',
    material: 'Kunststoff',
    what: 'Das dicke Rohr vom Luftfilter quer vor dem Motor hinunter zum Verdichter.',
    purpose: 'Es führt saubere Luft zum Turbolader. Nahe am Verdichter sinkt der Druck unter den der Außenluft.',
    note: 'In diesem Rohr endet die Entlüftung für Volllast, deshalb haben die Wände oft einen dünnen Ölfilm. Das ist normal.',
    wear: [
      ['Pfeifen unter Last', 'ein Riss oder eine lose Schelle.'],
      ['Öl tropft aus der Verbindung', 'zu viel Öl aus der Entlüftung.'],
    ],
    service: ['Teile der Luftführung müssen bei jedem Wechsel des Ölfilters weg (StarTuned 2022).'],
  },
} satisfies Partial<M264Text['parts']>;
