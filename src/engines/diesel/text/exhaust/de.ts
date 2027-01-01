import type { DieselText } from '../../catalog';

export const exhaust = {
  exhaust: {
    name: 'Abgaskrümmer mit Turbinengehäuse',
    material: 'Hitzebeständiges Gusseisen',
    what: 'Ein Gussteil: vier Arme am Kopf, ein Sammelrohr und die Schnecke um das Turbinenrad.',
    purpose:
      'Er führt das Abgas auf kürzestem Weg zur Turbine. Wenig Wärme geht verloren, und Turbolader und Katalysator wachen schnell auf.',
    note: 'Krümmer und Turbinengehäuse lassen sich nicht trennen. Der kurze Weg hält das Abgas auch für die Reinigung heiß.',
    wear: [
      ['Ticken, das beim Warmwerden nachlässt', 'ein Riss oder eine undichte Dichtung.'],
      ['Abgasgeruch', 'ein gebrochener Stehbolzen.'],
    ],
    service: ['Erneuere Dichtung, Muttern und die Schelle zum Abgasmodul.'],
  },
  compressorhousing: {
    name: 'Verdichtergehäuse',
    material: 'Aluminiumguss',
    what: 'Die Schnecke um das Verdichterrad, am Schwungradende des Turboladers.',
    purpose:
      'Das Rad schleudert die Luft nach außen. In der Schnecke wird sie langsamer, und ihr Tempo verwandelt sich in Druck.',
    note: 'Auch das zurückgeführte Abgas tritt hier ein. Es kommt von hinter dem Filter und verrußt das Rad nicht.',
    wear: [
      ['Schleifgeräusch', 'das Rad berührt das Gehäuse, weil die Lager verschlissen sind.'],
      ['Öl im Ausgang', 'verschlissene Dichtungen oder eine verstopfte Entlüftung.'],
    ],
  },
  rotor: {
    name: 'Läufer des Turboladers',
    material: 'Nickellegierung und Aluminium',
    what: 'Eine Welle mit Turbinenrad und Verdichterrad an den Enden und dazwischen das Lagergehäuse.',
    purpose: 'Abgas treibt das eine Rad, und das andere presst frische Luft in den Motor. Die Welle schwimmt auf Öl.',
    note: 'Er dreht um ein Vielfaches schneller als die Kurbelwelle. Lass den Motor nach scharfer Fahrt kurz im Leerlauf laufen, damit das Öl das Lager kühlt.',
    wear: [
      ['Heulen wie eine Sirene', 'ein verbogenes oder unwuchtiges Rad.'],
      ['Blauer Rauch und Ölverlust', 'verschlissene Lager.'],
    ],
  },
  vanes: {
    name: 'Leitschaufeln und Unterdruckdose',
    material: 'Nickelstahl, Dose mit Sensor',
    what: 'Ein Ring beweglicher Schaufeln um das Turbinenrad, eine Unterdruckdose, die sie dreht, und ihr elektrisches Ventil.',
    purpose:
      'Etwas geschlossen machen sie das Gas schneller, und der Turbo spricht früh an. Offen lassen sie bei hoher Drehzahl viel Gas durch.',
    note: 'So zieht ein kleiner Motor ab etwa 1.750/min kräftig. Ein Sensor in der Dose meldet die Stellung der Schaufeln.',
    wear: [
      ['Leistung bricht bei Vollgas ein', 'die Schaufeln stecken im Ruß fest.'],
      ['Zögern bei niedriger Drehzahl', 'ein rissiger Unterdruckschlauch.'],
    ],
  },
  turbolines: {
    name: 'Ölleitungen des Turboladers',
    material: 'Stahlrohr und Schlauch',
    what: 'Ein dünnes Rohr bringt von oben Öl zum Turbolader, ein weites führt es zurück in den Block.',
    purpose: 'Das Öl schmiert und kühlt die Lager des Läufers. Zurück fließt es ohne Druck, nur durch sein Gewicht.',
    note: 'Darum ist der Rücklauf so weit und hat keine Senken. Ist er verstopft, drückt das Öl durch die Dichtungen.',
    wear: [
      ['Blauer Rauch nach dem Leerlauf', 'das Rücklaufrohr ist verstopft.'],
      ['Neuer Turbolader geht bald kaputt', 'verkoktes Öl im Zulauf.'],
    ],
  },
  resonator: {
    name: 'Schalldämpfer am Verdichter',
    material: 'Kunststoff',
    what: 'Eine runde Dose mit mehreren Kammern am Ausgang des Verdichters.',
    purpose:
      'Die Schaufeln des Verdichters pfeifen. In den Kammern laufen die Schallwellen gegeneinander und löschen sich aus.',
    note: 'Viele Diesel verstecken das Pfeifen mit Schaum in der Motorabdeckung. Hier wird es gleich an der Quelle gestoppt.',
    wear: [
      ['Lautes Pfeifen unter Last', 'eine gerissene Kammer.'],
      ['Öl an der Verbindung', 'ein alter Dichtring.'],
    ],
    service: ['Audis Anleitung 23Y9: Schrauben 8 Nm, mit neuer Dichtung.'],
  },
  catalyst: {
    name: 'Oxidationskatalysator',
    material: 'Stahldose, Keramik mit Edelmetall',
    what: 'Die obere Dose des Abgasmoduls, direkt hinter der Turbine.',
    purpose:
      'Er verbrennt Kohlenmonoxid und unverbrannten Kraftstoff. Dabei macht er das Gas heiß und bereit für den Filter darunter.',
    note: 'Er sitzt nah am Motor und wird in Sekunden heiß. Bei älteren Dieseln sitzt er weit hinten unter dem Auto und bleibt lange kalt.',
    wear: [
      ['Scharfer Geruch nach dem Start', 'die Beschichtung ist verbraucht.'],
      ['Klappern', 'der Keramikkern ist gebrochen.'],
    ],
    service: ['Schelle zwischen Turbolader und Modul 8 Nm, mit neuer Dichtung.'],
  },
  dpf: {
    name: 'Partikelfilter mit SCR-Beschichtung',
    material: 'Stahldose, Keramik mit Kupferschicht',
    what: 'Die große untere Dose und davor das Gehäuse, das das Abgas in sie umlenkt.',
    purpose:
      'Seine Wände halten Ruß zurück. Ihre Schicht macht aus Stickoxiden Stickstoff und Wasser, mit dem Ammoniak aus dem Reduktionsmittel.',
    note: 'Filter und SCR-Katalysator sind meist zwei Teile. Hier sind sie eins, darum sitzen beide nah am Motor und arbeiten bald nach dem Start.',
    wear: [
      ['Warnlampe des Filters', 'zu viele kurze Fahrten; er kann sich nicht freibrennen.'],
      ['Starker Leistungsverlust', 'Asche hat ihn gefüllt.'],
    ],
    service: [
      'Plan von Volkswagen für den Jetta TDI 2015: Asche bei 120.000 Meilen prüfen, danach alle 20.000.',
      'Ausbau nach Audis Anleitung 23Y9: Luftfilter und Batterie, Sensoren, vorderes Rohr, Kühlmittel, Luftrohre, Kühler, dann mit T10511 nach unten heraus.',
      'Alle Schrauben des Moduls werden ersetzt. Danach im Tester „Replacing ECM or DPF“ ausführen.',
    ],
  },
  modulemounts: {
    name: 'Halter des Abgasmoduls',
    material: 'Stahlhülsen mit Linksgewinde',
    what: 'Vier Halter tragen das Abgasmodul. Gewindehülsen zwischen ihnen und dem Motor schließen die Spalte.',
    purpose:
      'Jede Hülse dreht sich heraus, bis sie den Halter berührt. Dann zieht die Schraube alles fest, ohne das heiße Modul zu verbiegen.',
    note: 'Ein so schweres Modul würde reißen, wenn man es in seine Lage zwingt. Die Hülsen müssen vorher leicht drehen, sonst wirkt das Ganze nicht.',
    wear: [
      ['Riss neben einem Halter', 'das Modul wurde unter Spannung eingebaut.'],
      ['Dröhnen bei einer Drehzahl', 'eine lose Schraube.'],
    ],
    service: [
      'Die Hülsen haben Linksgewinde. Nimm immer neue Schrauben.',
      'Anleitung 23Y9, Nummern ihrer Zeichnung: 2, 4 und 3 in dieser Folge mit 20 Nm; am Kopf nach dem Anliegen 90° weiter; zuletzt 5 mit 20 Nm, dann 90° und 45°.',
    ],
  },
  reductant: {
    name: 'Reduktionsmittel-Injektor',
    material: 'Edelstahl, mit Kühlmittel gekühlt',
    what: 'Ein Ventil oben auf dem Gehäuse hinter dem Katalysator, mit einer beheizten Leitung vom Tank.',
    purpose:
      'Es sprüht eine wässrige Harnstofflösung ins heiße Gas. Bleche darunter mischen sie, und Hitze macht daraus Ammoniak für die Schicht des Filters.',
    note: 'Die Lösung gefriert bei −11 °C, darum sind Tank und Leitung beheizt. Wo sie austritt, wachsen weiße Kristalle.',
    wear: [
      ['Weiße Kruste am Injektor', 'ein Leck.'],
      ['Countdown bis zur Startsperre im Display', 'wenig Druck, falsche Flüssigkeit oder ein Defekt.'],
    ],
    service: [
      'Etwa 6,5 bar in der Leitung. Schelle 5 Nm, mit neuer Schelle und Dichtung.',
      'Mitteilung 2039436: bei einem Leck am Anschluss und P20E8 wird die Zuleitung ersetzt.',
    ],
  },
  exhaustsensors: {
    name: 'Abgassensoren',
    material: 'Stahlfühler, zwei Druckrohre',
    what: 'Fühler im Abgas für Temperatur, Sauerstoff und Stickoxide und zwei Rohre zu einem Drucksensor.',
    purpose:
      'Sie sagen dem Steuergerät, ob die Katalysatoren heiß genug sind und arbeiten und wie voll der Filter ist.',
    note: 'Manche sehen gleich aus, unterscheiden sich aber in Biegung und Steckerfarbe. Audi warnt: ihre Plätze dürfen nie vertauscht werden.',
    wear: [
      ['Warnlampe und keine Filterreinigung', 'ein defekter Temperaturfühler.'],
      ['Falscher Rußwert', 'ein rissiges oder verstopftes Druckrohr.'],
    ],
    service: [
      'Anleitung 23Y9: G648 (beige, gerade) 60 Nm, G495 (braun, 90° gebogen) 45 Nm, G448 (schwarz, 120° gebogen) 60 Nm.',
      'Lambdasonde GX10 und beide NOx-Sensoren 52 Nm; Drucksensoren und ihr Rohr 8 Nm.',
    ],
  },
  egrcooler: {
    name: 'Niederdruck-AGR-Kühler',
    material: 'Aluminium mit Stahlrohren',
    what: 'Ein Kühler hinter dem Partikelfilter mit einem Ventil am Ende und einem Rohr hinauf zum Verdichter.',
    purpose:
      'Er nimmt sauberes Abgas, kühlt es und schickt es in den Turbolader. Das senkt die Stickoxide bei jeder Last.',
    note: 'Das Gas ist rußfrei und schon kühl, so bleiben Ansaugrohr und Kühler sauber. Ein Sieb fängt Bröckchen des Filters auf.',
    wear: [
      ['Kühlmittelverlust ohne Pfütze', 'ein Leck im Kühler.'],
      ['Fehlercode zur Abgasrückführung', 'das Ventil klemmt.'],
    ],
    service: [
      'Anleitung 23Y9: Schrauben erst alle handfest, dann 20 Nm, Schelle 7 Nm. Linkes Kühlmittelrohr: Mutter 10 Nm, Schrauben 8 Nm.',
    ],
  },
  frontpipe: {
    name: 'Vorderes Abgasrohr mit Abgasklappe',
    material: 'Edelstahl',
    what: 'Das erste Stück des Auspuffs, mit einem biegsamen Teil und einer Klappe, die ein Motor dreht.',
    purpose:
      'Der biegsame Teil lässt dem Motor Bewegung. Die Klappe schließt ein wenig, und der höhere Druck schiebt Abgas in den Kühler darüber.',
    note: 'Die Klappe hebt den Druck nur um 30 bis 40 mbar. Fällt ihr Motor aus, bleibt sie offen, und das Auto fährt weiter.',
    wear: [
      ['Dröhnen unter dem Auto', 'der biegsame Teil ist gerissen.'],
      ['Fehlercodes P0475, P0477 oder P0478', 'der Motor der Klappe.'],
    ],
    service: [
      'Anleitung 23Y9: Flanschschrauben 23 Nm, Schelle 7 Nm, Hülse nach hinten 30 Nm.',
      'Mitteilung 2038752: Motor 5Q0 253 692 mit zwei neuen Schrauben und Muttern, 11 Nm, danach anlernen.',
    ],
  },
} satisfies Partial<DieselText['parts']>;
