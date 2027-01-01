import type { ElectricText } from '../../catalog';

export const electronics = {
  capacitor: {
    name: 'Zwischenkreiskondensator C25',
    material: 'Kunststofffolie, Harz',
    what: 'Ein schwarzer Block im Boden des Wechselrichters. Er liegt zwischen der Batterie und den Schaltern.',
    purpose:
      'Er speichert Ladung und glättet den Strom. Die Schalter ziehen ihn in tausenden harten Stößen, von denen die Batterie nichts spüren soll.',
    note: 'Dieser Block kann tödlich geladen bleiben, wenn die Batterie schon getrennt ist. Darum ist hier eine zweite Spannungsmessung vorgeschrieben.',
    wear: [
      ['Fehlercode für einen nicht entladenen Kondensator', 'warten und eine Fachkraft messen lassen.'],
      ['Aufgeblähter Block', 'Überhitzung, der Wechselrichter muss ersetzt werden.'],
    ],
    service: [
      'Volkswagen SSP 811213: Weil der Kondensator eingebaut ist, ist nach dem Abschalten eine zweite Prüfung auf Spannungsfreiheit nötig.',
    ],
  },
  bleeder: {
    name: 'Entladewiderstand',
    material: 'Keramik im Aluminiumgehäuse',
    what: 'Ein kleiner gerippter Block im Boden des Wechselrichters, mit zwei Leitungen zum Kondensator.',
    purpose:
      'Er entleert den Kondensator langsam, sobald das System aus ist, ganz ohne Rechner. So wirkt er auch nach einem Unfall.',
    note: 'Er verbraucht immer ein klein wenig Leistung, auch beim Fahren. Das ist der Preis für einen Schutz ohne Schalter und Software.',
    wear: [
      ['Spannung fällt nach dem Abschalten zu langsam', 'defekter Widerstand oder gebrochene Leitung.'],
      ['Dunkler Fleck um den Block', 'er ist zu heiß geworden.'],
    ],
    service: ['Volkswagen SSP 811213: Ohne aktive Entladung fällt die Spannung in 2 Minuten unter 60 V.'],
  },
  powermodules: {
    name: 'Leistungsmodul A37',
    material: 'Halbleiter auf Kupfer',
    what: 'Ein flacher Block auf dem Kühler mit sechs elektronischen Schaltern, zwei je Phase. Jeder Schalter besteht aus mehreren kleinen Chips.',
    purpose:
      'Es zerhackt den Gleichstrom der Batterie in Pulse. Ihre Breite ändert sich ständig, sodass im Motor drei glatte Wechselströme fließen.',
    note: 'Die Ventile eines Motors öffnen bei voller Drehzahl bis zu 60-mal pro Sekunde. Diese Schalter tun es tausendfach, ohne verschleißende bewegte Teile.',
    wear: [
      ['Lauter Knall, dann kein Antrieb', 'ein Schalter ist durchgebrannt.'],
      ['Weniger Leistung bei Hitze', 'schlechte Kühlung des Moduls.'],
    ],
    service: [
      'Volkswagen SSP 811213: Das Leistungsmodul A37 gehört zum Wechselrichter JX1 und ist nicht einzeln ersetzbar.',
    ],
  },
  driverboard: {
    name: 'Treiberplatine',
    material: 'Leiterplatte',
    what: 'Eine grüne Platine direkt über dem Leistungsmodul. Reihen von Stiften verbinden sie mit den Schaltern darunter.',
    purpose:
      'Sie macht aus den schwachen Befehlen des Rechners starke Pulse für die Schalter. Sie trennt auch die 12-V-Seite vom Hochvolt.',
    note: 'Sie überwacht zudem jeden Schalter. Führt einer zu viel Strom, öffnet sie ihn in Millionstelsekunden, schneller als jede Sicherung.',
    wear: [
      ['Abschaltung mit Fehler in einer Phase', 'defekter Treiber oder Schalter.'],
      ['Verbrannte Stelle auf der Platine', 'Folgeschaden eines Schalters.'],
    ],
  },
  boardlink: {
    name: 'Platinenstecker',
    material: 'Kunststoff, Messingstifte',
    what: 'Ein hoher Stecker, der beide Platinen durch das Fenster im Abschirmblech verbindet.',
    purpose: 'Er leitet die Schaltbefehle nach unten und die Werte von Strom und Temperatur nach oben.',
    note: 'Zwei Platinen mit einem Blech dazwischen sind störungsärmer als eine große. Dafür brauchen sie diesen Stecker, und er muss gerade sitzen.',
    wear: [
      ['Wechselrichter antwortet nicht', 'verbogene Stifte, nachdem ihn jemand geöffnet hat.'],
      ['Fehler nur bei Kälte', 'eine gerissene Lötstelle.'],
    ],
  },
  controlboard: {
    name: 'Steuerplatine J841',
    material: 'Leiterplatte',
    what: 'Die obere Platine mit dem Prozessor. Sie liegt direkt unter dem Deckel.',
    purpose:
      'Sie liest Rotorwinkel, Ströme und Temperaturen und berechnet, wann jeder Schalter schließen muss. Über Datenleitungen meldet sie sich beim Auto.',
    note: 'Ein Motorsteuergerät trifft für jede Verbrennung ein paar Entscheidungen. Dieses stellt die Ströme rund zehntausendmal pro Sekunde neu ein.',
    wear: [
      ['Warnlampe für den Antrieb und weniger Leistung', 'zuerst den Fehlerspeicher auslesen.'],
      ['Kurze Pause im Antrieb, dann geht er wieder', 'bekannte Softwarefehler, also nach Updates sehen.'],
    ],
    service: [
      'Volkswagen SSP 811213: J841 gehört zum Wechselrichter und ist nicht einzeln ersetzbar.',
      'Volkswagen-Rückruf 97ZZ: Falsche interne Messwerte konnten den Wechselrichter abschalten. Abhilfe ist neue Software.',
    ],
  },
  filterboard: {
    name: 'Eingangsfilter',
    material: 'Folienkondensatoren, Eisenkern',
    what: 'Eine Platine mit weißen und blauen Kondensatoren und einem schwarzen Eisenring, direkt hinter der Batteriebuchse.',
    purpose:
      'Sie hält die Störungen der Schalter von den langen Kabeln fern. Sonst wirkten diese wie eine Antenne und störten Radio und Datenleitungen.',
    note: 'Die Hochvoltkabel dieses Autos haben kein Metallgeflecht. Also müssen die Filter in jedem Gerät die ganze Arbeit leisten.',
    wear: [
      ['Störungen im Radio beim Beschleunigen', 'ein beschädigter Filter.'],
      ['Isolationswarnung trotz heiler Kabel', 'einer der Kondensatoren lässt Strom durch.'],
    ],
    service: [
      'Volkswagen SSP 811213: Die Hochvoltleitungen sind nicht geschirmt, Filter in den Bauteilen dämpfen die Störungen.',
    ],
  },
  harness: {
    name: 'Kabelbaum des Antriebs',
    material: 'Kupferleitungen, Wellrohr aus Kunststoff, abgedichtete Stecker',
    what: 'Das Bündel dünner Leitungen, das den Wechselrichter mit den Motorsensoren und dem Auto verbindet. Es beginnt am schwarzen Stecker vorn.',
    purpose:
      'Er führt Signale und 12 V, niemals Hochvolt. Die dicken orangen Kabel nehmen einen eigenen Weg, weil ihr schnell wechselnder Strom die schwachen Signale stören würde.',
    note: 'Hier muss kein Funke und keine Einspritzung getaktet werden, daher ist der Kabelbaum sehr kurz. Ein Sensor zählt mehr als alle anderen: Ohne den Rotorwinkel kann der Motor nicht drehen.',
    wear: [
      ['Antrieb setzt auf Bodenwellen aus', 'durchgescheuerte Leitung oder loser Pin, oft am Rotorlagesensor.'],
      ['Grüner Belag auf den Pins', 'Wasser ist durch eine beschädigte Steckerdichtung gelangt.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
