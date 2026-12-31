import type { TsiText } from '../../catalog';

export const ancillaries = {
  coils: {
    name: 'Zündspulen',
    material: 'Kupferwicklungen in Harz',
    what: 'Vier Spulen oben auf dem Motor, jede auf ihre eigene Zündkerze gesteckt.',
    purpose:
      'Jede macht aus den 12 V des Autos die Hochspannung für einen Funken. Gummistecker verhindern den Überschlag zum Kopf.',
    note: 'Der Hybrid fährt kurze Strecken ohne Motor. Spulen und Kerzen kühlen daher öfter ab als in anderen Autos.',
    wear: [
      ['Aussetzer in einem Zylinder', 'Spule mit einer anderen tauschen und sehen, ob der Fehler mitwandert.'],
      ['Weiße Spuren am Stecker', 'die Spannung schlägt über.'],
    ],
  },
  plugs: {
    name: 'Zündkerzen',
    material: 'Stahl, Isolator aus Keramik',
    what: 'Vier Kerzen in der Mitte der Brennräume, etwas zur Auslassseite hin.',
    purpose:
      'Der Funke zündet das Gemisch, kurz bevor der Kolben oben ist. Die Keramik hält die Spannung vom Gewinde fern.',
    note: 'Bei einer Verdichtung von 12,5:1 ist das Gas dicht, und der Funke braucht eine hohe Spannung. Der richtige Wärmewert ist wichtig.',
    wear: [
      ['Aussetzer unter Last', 'abgenutzte Elektroden.'],
      ['Nasse oder schwarze Spitze', 'kein Funke oder zu viel Kraftstoff.'],
    ],
  },
  injectors: {
    name: 'Einspritzventile',
    material: 'Stahl, fünf Löcher',
    what: 'Vier Ventile, die Kraftstoff direkt in die Brennräume spritzen. Sie sitzen unter den Einlasskanälen.',
    purpose: 'Jedes hat eine Spitze von 6 mm mit fünf Löchern und kann je Zyklus bis zu fünfmal öffnen.',
    note: 'Feine Tropfen bei bis zu 350 bar mischen sich besser mit der Luft und hinterlassen weniger Ruß. Der Audi arbeitet mit etwa 200 bar.',
    wear: [
      ['Langes Anlassen bei warmem Motor', 'ein undichtes Einspritzventil.'],
      ['Unrunder Leerlauf und Ruß', 'verschlissene oder verschmutzte Spitze.'],
    ],
    service: ['Das System steht unter hohem Druck. Baue ihn mit dem Diagnosetester ab, bevor du es öffnest.'],
  },
  rail: {
    name: 'Kraftstoffverteiler',
    material: 'Geschmiedeter Edelstahl',
    what: 'Das dicke Rohr auf der Einlassseite, das alle vier Einspritzventile versorgt.',
    purpose: 'Es speichert Kraftstoff bei bis zu 350 bar und glättet die Stöße der Pumpe. Ein Geber misst den Druck.',
    note: 'Es ist aus einem Stück Edelstahl geschmiedet, um den höheren Druck auszuhalten. Ältere Versionen waren gelötet.',
    wear: [
      ['Benzingeruch', 'undichte Dichtung an einem Einspritzventil. Nicht fahren.'],
      ['Fehlercode zum Kraftstoffdruck', 'Geber, Pumpe oder Verteiler.'],
    ],
  },
  hppump: {
    name: 'Hochdruckpumpe für Kraftstoff',
    material: 'Stahl, ein Kolben',
    what: 'Eine kleine Pumpe oben auf dem Motor, über der Auslassnockenwelle.',
    purpose:
      'Vier Nocken drücken ihren Kolben bei jeder Umdrehung der Nockenwelle hinunter. Sie bringt den Kraftstoff auf bis zu 350 bar.',
    note: 'Ein Druckbegrenzer öffnet bei 400 bar und schützt das System. Ein Magnetventil bestimmt, welcher Teil des Hubs genutzt wird.',
    wear: [
      ['Ticken oben', 'bei dieser Pumpe normal, solange es nicht lauter wird.'],
      ['Schlechtes Starten, wenig Leistung', 'verschlissener Kolben oder verschlissene Rolle.'],
    ],
    service: [
      'Drehe den Motor vor dem Einbau, bis der Nocken am tiefsten Punkt steht, damit die Pumpe ohne Spannung sitzt.',
    ],
  },
  hpline: {
    name: 'Hochdruckleitung',
    material: 'Stahl',
    what: 'Die gebogene Stahlleitung von der Pumpe über den Motor zum Kraftstoffverteiler.',
    purpose: 'Sie führt Kraftstoff bei bis zu 350 bar. Ihre Kegel pressen sich beim Anziehen der Muttern in die Sitze.',
    note: 'Ein Stahlkegel passt sich seinem Sitz nur einmal an. Deshalb werden solche Leitungen nach dem Öffnen meist ersetzt.',
    wear: [
      ['Kraftstoff an einer Mutter', 'beschädigter Kegel. Leitung ersetzen.'],
      ['Brummen im Leerlauf', 'fehlende Klemme.'],
    ],
  },
  purge: {
    name: 'Leitung für Tankdampf und Ventil N80',
    material: 'Kunststoff',
    what: 'Dünne Leitungen mit einem Ventil, die Dampf vom Aktivkohlebehälter am Tank zum Motor führen.',
    purpose:
      'Der Motor verbrennt den Dampf, statt ihn in die Luft zu lassen. Das Ventil öffnet nur, wenn es das Gemisch nicht stört.',
    note: 'Bei Ladedruck kann das Saugrohr keinen Dampf ansaugen. Dann übernimmt das eine Düse im Ansaugrohr mit einem Luftstrahl.',
    wear: [
      ['Benzingeruch am Auto', 'gerissene Leitung.'],
      ['Unrunder Leerlauf nach dem Tanken', 'das Ventil schließt nicht.'],
    ],
  },
  manifold: {
    name: 'Saugrohr',
    material: 'Kunststoff',
    what: 'Der schwarze Zylinder mit Rippen auf der Einlassseite, mit einem kurzen Rohr zu jedem Zylinder.',
    purpose: 'Es verteilt die gekühlte Luft auf die Zylinder. Der Geber GX9 misst darin Druck und Temperatur.',
    note: 'Der Kühler steckt nicht im Saugrohr wie bei älteren Versionen, sondern hängt darunter. So ist Platz für einen größeren.',
    wear: [
      ['Zischen und unrunder Leerlauf', 'undichte Dichtung am Kopf.'],
      ['Schwacher Ladedruck', 'Riss an einer Naht.'],
    ],
  },
  throttle: {
    name: 'Drosselklappe und Rohr',
    material: 'Aluminium, Kunststoffrohr',
    what: 'Die Drosselklappe am Riemenende des Ladeluftkühlers, mit einem gebogenen Rohr hinauf zum Saugrohr.',
    purpose:
      'Eine Klappe mit Elektromotor bestimmt, wie viel Luft hineinkommt. Sie schließt, wenn der Motor sanft anhalten soll.',
    note: 'Der Miller-Zyklus braucht bei Teillast weniger Drosselung, weil schon die Ventile die Luft begrenzen. Das spart Kraftstoff.',
    wear: [
      ['Motor dreht nicht hoch', 'die Klappe klemmt.'],
      ['Unruhiger Leerlauf', 'Schmutz am Rand der Klappe.'],
    ],
  },
  aircooler: {
    name: 'Ladeluftkühler',
    material: 'Aluminium',
    what: 'Ein Block aus flachen Rohren und Rippen unter dem Saugrohr.',
    purpose:
      'Verdichtete Luft ist heiß. Kühlmittel aus einem eigenen Kreis mit elektrischer Pumpe nimmt die Wärme auf.',
    note: 'Er kühlt die Luft bis auf etwa 15 °C über der Außentemperatur. Kühle Luft ist dichter und klopft weniger.',
    wear: [
      ['Kühlmittelverlust ohne Pfütze', 'der Kühler leckt in die Ansaugluft.'],
      ['Weniger Leistung im Sommer', 'Luft im Kreis oder defekte Pumpe.'],
    ],
  },
  pressurepipe: {
    name: 'Druckrohr',
    material: 'Kunststoff',
    what: 'Das breite schwarze Rohr über dem Getriebeende des Motors.',
    purpose: 'Es führt die heiße verdichtete Luft vom Turbo zum Kühler auf der anderen Seite.',
    note: 'Der Weg vom Turbo zur Drosselklappe ist kurz, darum folgt der Ladedruck schnell dem Pedal.',
    wear: [
      ['Lautes Zischen und keine Leistung', 'das Rohr ist abgerutscht.'],
      ['Ölfilm an einer Verbindung', 'etwas ist normal. Tropfen deuten auf den Abscheider.'],
    ],
  },
  intakepipe: {
    name: 'Ansaugrohr mit Venturidüse',
    material: 'Kunststoff',
    what: 'Das flache schwarze Rohr vor dem Verdichter. Hier kommt die Luft vom Filter an.',
    purpose: 'Es führt saubere Luft in den Verdichter des Turbos und dämpft das Geräusch seines Rads.',
    note: 'Eine Düse darin nutzt etwas verdichtete Luft, um Tankdampf anzusaugen. Auch das Gas aus dem Kurbelgehäuse kommt hier hinein.',
    wear: [
      ['Pfeifen beim Beschleunigen', 'Riss zwischen Filter und Turbo.'],
      ['Beschädigtes Verdichterrad', 'hier ist Schmutz hineingekommen.'],
    ],
  },
  turbohousing: {
    name: 'Gehäuse des Turboladers',
    material: 'Stahlguss und Aluminium',
    what: 'Drei Gehäuse in einer Einheit auf der Auslassseite: Turbine, Lager und Verdichter.',
    purpose:
      'Abgas treibt das Rad am Riemenende an, und das Rad am Getriebeende verdichtet die Luft auf bis zu 2,8 bar absolut.',
    note: 'Ein Flansch mit vier Stehbolzen verbindet ihn mit dem Kopf. Wenige Benziner haben verstellbare Schaufeln, weil ihr Abgas so heiß ist.',
    wear: [
      ['Blauer Rauch', 'verschlissene Lagerdichtungen.'],
      ['Geräusch wie eine Sirene', 'beschädigtes Rad.'],
    ],
    service: ['Werkstätten ersetzen den Turbolader meist als Ganzes.'],
  },
  vanes: {
    name: 'Leitschaufeln',
    material: 'Hitzefeste Nickellegierung',
    what: 'Ein Kranz verstellbarer Schaufeln um das Turbinenrad, mit einem Ring und einem Hebel, die sie gemeinsam drehen.',
    purpose:
      'Geschlossene Schaufeln lassen einen engen Spalt, sodass auch wenig Abgas das Rad schnell trifft. Bei hoher Drehzahl öffnen sie.',
    note: 'Sie vertragen Gas bis 950 °C. Auch der Diesel M47 hat Schaufeln, sein Abgas ist aber viel kühler. Ihre Anzahl ist geschätzt.',
    wear: [
      ['Später oder schwacher Ladedruck', 'Schaufeln klemmen durch Ruß.'],
      ['Weniger Leistung bei hoher Drehzahl', 'die Schaufeln öffnen nicht mehr.'],
    ],
  },
  rotor: {
    name: 'Turbowelle und Räder',
    material: 'Nickellegierung, Aluminium',
    what: 'Eine Welle mit dem Turbinenrad an einem Ende und dem Verdichterrad am anderen.',
    purpose: 'Abgas dreht die Turbine, und die Welle bringt diese Leistung zum Verdichter. Sie schwimmt auf Öl.',
    note: 'Die echte Welle dreht so schnell, dass man nur ein Flimmern sähe. Das Modell zeigt sie viel langsamer.',
    wear: [
      ['Welle lässt sich von Hand seitlich bewegen', 'verschlissene Lager.'],
      ['Schleifen', 'ein Rad berührt sein Gehäuse.'],
    ],
  },
  vaneactuator: {
    name: 'Schaufelversteller GX34',
    material: 'Elektromotor mit Getriebe',
    what: 'Der schwarze Kasten auf der Verdichterseite des Turboladers.',
    purpose: 'Sein Motor V465 dreht die Schaufeln über eine Stange, und der Geber G581 meldet ihre Stellung.',
    note: 'Ein Elektromotor stellt die Schaufeln auch ohne Ladedruck genau ein. Der ältere BMW-Diesel nutzt dafür Unterdruck.',
    wear: [
      ['Weniger Leistung und Fehlercode', 'die Stange klemmt, oder der Motor ist ausgefallen.'],
      ['Ladedruck schwankt', 'Spiel in der Stange.'],
    ],
  },
  turbolines: {
    name: 'Öl- und Kühlmittelrohre am Turbo',
    material: 'Stahl',
    what: 'Dünne Stahlrohre zum Lagergehäuse und ein weites zurück zum Block.',
    purpose: 'Öl trägt die Welle, und Kühlmittel schützt die Lager vor Überhitzung, auch nach dem Abstellen.',
    note: 'Die Rohre gehören zum Kreis der Ladeluft. Ihr genauer Verlauf ist geschätzt.',
    wear: [
      ['Ölqualm am Turbo', 'undichtes Rohr auf heißem Metall.'],
      ['Blauer Rauch aus dem Auspuff', 'verstopfter Rücklauf.'],
    ],
  },
  catalyst: {
    name: 'Katalysator',
    material: 'Edelstahl, innen Keramik',
    what: 'Die große Dose direkt hinter der Turbine, am Riemenende.',
    purpose: 'Ein Keramikblock mit feinen Kanälen und Edelmetallen macht aus schädlichen Gasen harmlose.',
    note: 'Er sitzt nah am Motor, damit er schnell heiß wird. Im Hybrid ist das wichtig, weil der Motor oft ruht. Seine Größe ist geschätzt.',
    wear: [
      ['Rasseln in der Dose', 'gebrochene Keramik.'],
      ['Fehlercode zum Katalysator', 'gealterte Beschichtung oder defekte hintere Sonde.'],
    ],
  },
  coolantmodule: {
    name: 'Kühlmittelmodul',
    material: 'Aluminiumgehäuse',
    what: 'Das Gehäuse am Getriebeende des Kopfes. Kühlmittelpumpe und Thermostat bilden eine Einheit.',
    purpose: 'Es bewegt das Kühlmittel und schickt es je nach Bedarf zu Motor, Heizung oder Kühler.',
    note: 'Bei kaltem Motor steht das Kühlmittel, so wird alles schneller warm. Ein normaler Thermostat kann das nicht.',
    wear: [
      ['Pfütze am Getriebeende', 'undichte Dichtung oder undichtes Gehäuse.'],
      ['Heizung bleibt kalt', 'ein Ventil klemmt.'],
    ],
    service: ['Der Pumpenriemen bekommt seine Spannung, wenn das Modul an den Kopf geschraubt wird.'],
  },
  rotaryvalves: {
    name: 'Drehschieber',
    material: 'Kunststoff',
    what: 'Zwei Trommeln im Kühlmittelmodul, die sich auf Wellen drehen und über Zahnräder verbunden sind.',
    purpose:
      'Schieber 1 öffnet die Wege zu Kühler und Heizung. Schieber 2 hält das Kühlmittel im Block still, bis es warm ist.',
    note: 'Zusammen haben sie fünf Stellungen, von stehendem Kühlmittel im kalten Motor bis zur vollen Kühlung.',
    wear: [
      ['Motor wird langsam warm', 'ein Schieber bleibt offen.'],
      ['Motor überhitzt unter Last', 'ein Schieber öffnet nicht.'],
    ],
  },
  valveactuator: {
    name: 'Drehschieber-Versteller GX33',
    material: 'Elektromotor mit Getriebe',
    what: 'Der schwarze Kasten auf der Einlassseite des Kühlmittelmoduls.',
    purpose: 'Sein Motor N493 dreht die Drehschieber, und der Geber G1004 meldet ihre Stellung.',
    note: 'Ein Kennfeld im Steuergerät regelt ihn. So darf die Temperatur bei kleiner Last höher sein, was die Reibung senkt.',
    wear: [
      ['Lüfter läuft auf voller Stufe', 'der Versteller ist ausgefallen, und das System schützt sich.'],
      ['Fehlercode zu seiner Stellung', 'klemmende Trommel oder gebrochenes Zahnrad.'],
    ],
  },
  pumpwheel: {
    name: 'Rad der Kühlmittelpumpe',
    material: 'Kunststoff, Stahlwelle',
    what: 'Ein Rad mit gebogenen Schaufeln auf einer Stahlwelle im Kühlmittelmodul. Ein Zahnrad am anderen Ende treibt es an.',
    purpose: 'Seine Schaufeln schleudern das Kühlmittel nach außen und drücken es so durch den Motor.',
    note: 'Es dreht sich nur bei laufendem Motor. Andere Kreise des Hybrids brauchen darum elektrische Pumpen.',
    wear: [
      ['Rumpeln am Getriebeende', 'verschlissenes Lager der Welle.'],
      ['Kühlmittel unter der Pumpe', 'verschlissene Dichtung der Welle.'],
    ],
  },
  pumpbelt: {
    name: 'Riemen der Kühlmittelpumpe',
    material: 'Gummi mit Fasern im Inneren',
    what: 'Ein kurzer Zahnriemen am Getriebeende, von der Auslassnockenwelle zur Kühlmittelpumpe.',
    purpose: 'Er nimmt den Antrieb von der Nockenwelle, sodass der lange Zahnriemen eine Pumpe weniger dreht.',
    note: 'Er hat keinen Spanner. Volkswagen nennt ihn wartungsfrei: Seine Spannung entsteht beim Anschrauben des Moduls.',
    wear: [
      ['Motor überhitzt, sonst kein Fehler', 'gerissener Riemen.'],
      ['Heulen hinten', 'Riemen nach einer Reparatur zu straff.'],
    ],
  },
  hybridmodule: {
    name: 'Hybridmodul TQ250-1F',
    material: 'Aluminiumgehäuse',
    what: 'Der Antrieb neben dem Motor: Generator, Fahrmotor, hydraulische Kupplung und ein Gang in einem Gehäuse.',
    purpose:
      'Bei niedrigem Tempo bewegt der Fahrmotor das Auto. Die Kupplung verbindet den Motor mit den Rädern, wenn das sparsamer ist.',
    note: 'Der Generator startet auch den Motor. Volkswagen hat keine Zeichnung des Inneren veröffentlicht, darum ist nur ein geschätztes Gehäuse zu sehen.',
    wear: [
      ['Ruck, wenn sich der Motor zuschaltet', 'Kupplung oder ihre Hydraulik.'],
      ['Heulen, das mit dem Tempo steigt', 'verschlissenes Lager oder Zahnrad.'],
    ],
    service: [
      'Lebensgefahr: Hochvolt. Hier arbeiten nur geschulte Fachleute mit Nachweis, nachdem das System abgeschaltet wurde.',
    ],
  },
  powerelectronics: {
    name: 'Leistungselektronik',
    material: 'Aluminiumgehäuse, orange Kabel',
    what: 'Der Kasten auf dem Hybridmodul. Orange Kabel führen zur Batterie unter der Rückbank.',
    purpose: 'Sie macht aus dem Gleichstrom der Batterie Wechselstrom für die Motoren und beim Bremsen umgekehrt.',
    note: 'Die Batterie speichert 1,6 kWh in 84 Zellen. Die Form des Kastens und der Weg der Kabel sind geschätzt.',
    wear: [
      ['Auto startet nicht, Hochvolt-Warnung', 'Isolationsfehler.'],
      ['Weniger elektrische Leistung', 'Kühlung der Elektronik ausgefallen.'],
    ],
    service: ['Lebensgefahr: Hochvolt. Kasten nie öffnen und orange Kabel ohne Schulung nie berühren oder abziehen.'],
  },
  harness: {
    name: 'Kabelbaum',
    material: 'Kupferadern, Kunststoffschläuche',
    what: 'Gebündelte Kabel, die Geber, Ventile, Spulen und Motoren mit dem Motorsteuergerät verbinden.',
    purpose: 'Er bringt Signale zum Steuergerät und dessen Befehle zurück, in Tausendstelsekunden.',
    note: 'Die Namen der Geber stammen aus dem Schulungsheft. Farben, Pins und Wege der Kabel sind Beispiele, nicht der Schaltplan von Volkswagen.',
    wear: [
      ['Fehlercode bei gesundem Geber', 'korrodierter Pin oder gebrochenes Kabel.'],
      ['Mehrere Fehler zugleich', 'lose Masse oder durchgescheuerter Strang.'],
    ],
  },
} satisfies Partial<TsiText['parts']>;
