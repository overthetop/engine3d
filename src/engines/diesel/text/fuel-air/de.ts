import type { DieselText } from '../../catalog';

export const fuelAir = {
  injectors: {
    name: 'Injektoren',
    material: 'Stahl, mit Magnetventil',
    what: 'Vier Injektoren senkrecht in der Mitte der Zylinder. Unter der Haube halten zwei Klammern je zwei davon.',
    purpose:
      'Ein Magnetventil lässt die Nadel für den Bruchteil einer Millisekunde steigen. Kraftstoff spritzt dann durch winzige Löcher in die Mulde des Kolbens.',
    note: 'Jeder Zyklus hat mehrere Einspritzungen: erst kleine gegen das Geräusch, dann die Haupteinspritzung und späte, die den Filter heizen.',
    wear: [
      ['Rauer Leerlauf und schwarzer Rauch', 'ein tropfender Injektor.'],
      ['Schlechtes Anspringen und Kraftstoff im Öl', 'eine Nadel schließt nicht.'],
    ],
    service: [
      'Volkswagen-Mitteilung 2041118: die Werte neuer Injektoren für Menge und Spannung müssen im Motorsteuergerät gespeichert werden.',
      'Teilenummer für 2015: 04L 130 277 AC.',
    ],
  },
  rail: {
    name: 'Kraftstoffverteiler (Rail)',
    material: 'Geschmiedeter Stahl',
    what: 'Ein dickes Rohr oben am Motor, das alle Injektoren versorgt. An einem Ende sitzt ein Sensor, am anderen ein Ventil.',
    purpose:
      'Es speichert Kraftstoff unter Druck und glättet die Stöße der Pumpe. So findet jeder Injektor denselben Druck.',
    note: 'Audi nennt für diesen Motor höchstens 2.000 bar. Ein Strahl mit diesem Druck schneidet Haut: löse nie eine Leitung bei laufendem Motor.',
    wear: [
      ['Motor springt nicht an', 'das Druckventil ist undicht, und es baut sich kein Druck auf.'],
      ['Kraftstoffnebel oder Geruch', 'eine undichte Verbindung; sofort abstellen.'],
    ],
    service: ['Teilenummer für 2015: 04L 130 089 G, zusammen mit den Sensoren.'],
  },
  injectorlines: {
    name: 'Hochdruckleitungen',
    material: 'Stahlrohr',
    what: 'Fünf dickwandige Rohre: eines von der Pumpe zum Rail und eines vom Rail zu jedem Injektor.',
    purpose:
      'Sie führen Kraftstoff mit bis zu 2.000 bar. Muttern pressen ihre kegeligen Enden in die Sitze, und Metall dichtet auf Metall.',
    note: 'Alle haben Bögen, damit sich der Motor bewegen und dehnen kann. Verschließe die Enden sofort, denn ein Staubkorn zerstört einen Injektor.',
    wear: [
      ['Dieselgeruch oben am Motor', 'eine Mutter ist nicht fest.'],
      ['Pulsierendes Geräusch', 'eine Leitung berührt ein anderes Teil.'],
    ],
    service: [
      'Wurde Metall im System gefunden, ersetzt Volkswagen sie alle.',
      'Teilenummern für 2015: Pumpenleitung 04L 130 321, Injektorleitungen 03L 130 301 AR, AS, AT und BA.',
    ],
  },
  fuelhoses: {
    name: 'Kraftstoffschläuche',
    material: 'Gummi und Kunststoff',
    what: 'Die Schläuche mit niedrigem Druck: der Zulauf der Pumpe und der Rücklauf von Pumpe, Rail und Injektoren.',
    purpose:
      'Pumpen im Tank schicken Kraftstoff mit 3,5 bis 5 bar. Was nicht verbrennt, fließt zurück und nimmt Wärme mit.',
    note: 'Ein kleines Ventil hält den Rücklauf der Injektoren bei 0,4 bis 1 bar. Das brauchen die Magnet-Injektoren, um sauber zu schalten.',
    wear: [
      ['Motor springt nach einer Nacht schlecht an', 'an einem Schlauch dringt Luft ein.'],
      ['Kraftstoff unter dem Auto', 'ein brüchiger Schlauch.'],
    ],
    service: [
      'Teilenummer der Rücklaufleitung der Injektoren für 2015: 04L 130 235 G.',
      'Volkswagen schreibt alle 20.000 Meilen einen neuen Kraftstofffilter vor.',
    ],
  },
  hpump: {
    name: 'Hochdruckpumpe',
    material: 'Stahl und Aluminium, ein Kolben',
    what: 'Eine Pumpe mit einem Kolben über einem Nocken mit zwei Erhebungen, vorn auf der Ansaugseite.',
    purpose:
      'Sie presst Diesel in das Rail. Ein Ventil am Eingang lässt nur so viel Kraftstoff hinein, wie der Motor braucht.',
    note: 'Der Kraftstoff ist ihr einziger Schmierstoff. Benzin im Tank kann sie in Minuten zerstören, und ihre Späne zerstören dann alles andere.',
    wear: [
      ['Metallspäne am Dosierventil', 'die Pumpe löst sich auf; die ganze Kraftstoffanlage muss erneuert werden.'],
      ['Motor geht während der Fahrt aus', 'kein Druck im Rail.'],
    ],
    service: [
      'Mitteilung 2041118: baue das Dosierventil aus und suche nach Metall. Findet sich welches, ersetze Pumpe, Rail, Leitungen, Injektoren und Filter und reinige den Tank.',
      'Das Dosierventil wird erst von Hand angezogen, dann mit 2 Nm, dann mit 6,5 bis 7 Nm.',
      'Teilenummer für 2015: 04L 130 755 E.',
    ],
  },
  glow: {
    name: 'Glühkerzen mit Drucksensoren',
    material: 'Stahlhülse, Heizstab',
    what: 'Vier Glühkerzen, die unter den Einlasskanälen in die Brennräume ragen. Jede misst auch den Druck.',
    purpose:
      'Vor dem Kaltstart erhitzen sie die Luft, damit der Kraftstoff zündet. Später bewegt der Druck den Stab ein wenig, und eine Membran macht daraus ein Signal.',
    note: 'Sie erreichen 1.000 °C in 2 Sekunden. Nur die US-Version misst in allen vier Zylindern, um das Abgas sauber zu halten.',
    wear: [
      ['Weißer Rauch und Schütteln nach dem Kaltstart', 'eine defekte Glühkerze.'],
      ['Warnlampe und ein Code zum Druck', 'der Sensor, sein Stecker oder das Kabel.'],
    ],
    service: [
      'Mitteilung 2037386: prüfe zuerst, ob der Stecker ganz eingerastet ist. Tausche dann die Kerze mit der des Nachbarn und sieh, ob der Fehler mitwandert.',
      'Teilenummer: 03L 905 061 G.',
    ],
  },
  intake: {
    name: 'Ansaugrohr',
    material: 'Aluminium',
    what: 'Ein kurzes Verteilerrohr am Kopf, das die Luft auf die acht Kanäle verteilt.',
    purpose: 'Es bekommt gekühlte Luft vom Kühler daneben und gibt sie auf kürzestem Weg weiter.',
    note: 'Lange Rohre zwischen Turbolader und Zylindern würden den Motor träge machen. Hier liegen nur wenige Zentimeter zwischen Kühler und Ventilen.',
    wear: [
      ['Pfeifen unter Last', 'eine undichte Dichtung.'],
      ['Ruß in den Kanälen', 'Ölnebel und zurückgeführtes Abgas sind verbacken.'],
    ],
    service: ['Seine Schrauben brauchen das Vielzahn-Werkzeug T10501 mit 10 mm.'],
  },
  aircooler: {
    name: 'Ladeluftkühler',
    material: 'Aluminium, mit Kühlmittel gekühlt',
    what: 'Ein Block aus Platten und Lamellen direkt neben dem Kopf, in einem Gehäuse mit dem Ansaugrohr.',
    purpose:
      'Der Turbolader erhitzt die Luft. Der Kühler holt diese Wärme heraus, und kühlere Luft enthält mehr Sauerstoff und verbrennt sauberer.',
    note: 'Die meisten Autos kühlen diese Luft vorn am Stoßfänger mit langen Schläuchen. Hier bringt ein kleiner Kreislauf mit eigener Pumpe Kühlmittel zum Motor.',
    wear: [
      ['Schwacher Durchzug im Sommer', 'die Pumpe dieses Kreislaufs läuft nicht.'],
      ['Kühlmittelverlust und weißer Rauch', 'ein Leck im Kühler.'],
    ],
    service: ['Der getrennte Kreislauf hat eine eigene elektrische Pumpe, V188.'],
  },
  throttle: {
    name: 'Drosselklappe',
    material: 'Aluminium, mit Elektromotor',
    what: 'Eine Klappe im Rohr vor dem Ladeluftkühler, von einem kleinen Motor gedreht.',
    purpose:
      'Normalerweise steht sie offen. Sie schließt ein Stück, um mehr Abgas anzusaugen und den Filter zu heizen, und ganz beim Abstellen.',
    note: 'Ein Diesel regelt seine Leistung mit Kraftstoff, nicht mit Luft. Diese Klappe ist also kein Gaspedal, sondern hilft beim Reinigen und beim sanften Stopp.',
    wear: [
      ['Schütteln beim Abstellen', 'die Klappe schließt nicht.'],
      ['Weniger Leistung', 'Ruß lässt die Klappe klemmen.'],
    ],
  },
  chargepipe: {
    name: 'Ladeluftrohr',
    material: 'Kunststoff mit Gummimuffen',
    what: 'Das dicke Rohr vom Turbolader zur Drosselklappe, quer über das Schwungradende des Motors.',
    purpose: 'Es bringt verdichtete, heiße Luft auf die andere Seite des Motors, wo der Kühler wartet.',
    note: 'Es steht unter Ladedruck und hat an beiden Enden eine Gummimuffe. Der Motor bewegt sich, darum müssen die Schellen gerade sitzen.',
    wear: [
      ['Zischen unter Last und wenig Kraft', 'ein Rohr ist abgerutscht oder gerissen.'],
      ['Ölfilm an der Verbindung', 'wenig ist normal, mehr heißt: der Turbolader ist verschlissen.'],
    ],
    service: ['Audis Anleitung 23Y9: Schelle auf der Turboseite 8 Nm. Dichtung erneuern.'],
  },
  egrvalve: {
    name: 'Hochdruck-AGR-Ventil',
    material: 'Aluminium, mit Kühlmittel gekühlt',
    what: 'Ein Ventil am hinteren Ende des Ansaugrohrs, wo ein Kanal durch den Kopf heißes Abgas heranführt.',
    purpose:
      'Es lässt etwas Abgas direkt in die Ansaugluft. Das senkt die Spitzen der Verbrennungshitze und damit die Stickoxide.',
    note: 'Dieser kurze Weg dient vor allem dem kalten Motor. Warm nimmt er gereinigtes und gekühltes Gas von hinter dem Filter.',
    wear: [
      ['Schütteln im Leerlauf und schwarzer Rauch', 'das Ventil bleibt offen.'],
      ['Fehlercode zur Abgasrückführung', 'Ruß blockiert das Ventil.'],
    ],
  },
  intakepipe: {
    name: 'Ansaugleitung mit Luftmassenmesser',
    material: 'Kunststoff',
    what: 'Das Rohr vom Luftfilter zum Verdichter, mit dem Messer für die Luft am Anfang.',
    purpose: 'Es bringt saubere Luft zum Turbolader. Unterwegs nimmt es das Gas aus der Entlüftung auf.',
    note: 'Kurz vor dem Verdichter kommt das gekühlte Abgas dazu. Der Turbolader saugt also eine Mischung an, der Messer zählt aber nur die frische Luft.',
    wear: [
      ['Schwacher Durchzug und hoher Verbrauch', 'ein falsches Signal des Luftmassenmessers.'],
      ['Heulen unter Last', 'ein Riss im Rohr, der auch Staub einlässt.'],
    ],
    service: ['Audis Anleitung 23Y9: Schrauben des Luftkanalrohrs und der Luftführung 8 Nm.'],
  },
} satisfies Partial<DieselText['parts']>;
