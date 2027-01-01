import type { TankText } from '../../catalog';

export const fuel = {
  supplypump: {
    name: 'Kraftstoff-Förderpumpe',
    material: 'Aluminium, Stahlzahnräder',
    what: 'Eine Zahnradpumpe am vorderen Deckel, angetrieben vom vorderen Ende der Kurbelwelle.',
    purpose: 'Sie saugt Kraftstoff aus dem Tank und drückt ihn durch den Wasserabscheider zur Einspritzpumpe.',
    note: 'Die Autodiesel hier überlassen das einer elektrischen Pumpe im Tank. Diese arbeitet ohne Strom.',
    wear: [
      ['Motor geht unter Last aus', 'verschlissene Pumpe oder verstopfter Vorfilter.'],
      ['Schlechtes Anspringen nach dem Stehen', 'Luft dringt auf der Saugseite ein.'],
    ],
    service: ['Druck 55–60 psi (3,8–4,1 bar) in WP 0003, 40–60 psi in WP 0004.'],
  },
  primaryfilter: {
    name: 'Kraftstoff-Vorfilter',
    material: 'Stahlbehälter',
    what: 'Ein Behälter vorn rechts, vor der Förderpumpe.',
    purpose: 'Er hält groben Schmutz zurück, bevor er die Zahnräder der Pumpe beschädigt.',
    note: 'Weitere Filter folgen: der Wasserabscheider und ein letzter feiner in der Einspritzpumpe.',
    wear: [
      ['Niedriger Kraftstoffdruck', 'voller Filter.'],
      ['Luft im Kraftstoff', 'undichter Deckel.'],
    ],
    service: ['Wechsel des Einsatzes: WP 0086.'],
  },
  separator: {
    name: 'Wasserabscheider',
    material: 'Kasten aus Aluminiumguss',
    what: 'Ein Kasten vorn links mit drei Filtereinsätzen.',
    purpose:
      'Er holt Wasser und feinen Schmutz aus dem Kraftstoff. Zwei Fühler spüren das Wasser, und ein Ventil lässt es von selbst ab.',
    note: 'Wasser im Kraftstoff wäscht den Ölfilm von den Teilen der Einspritzpumpe, darum wird es hier abgefangen.',
    wear: [
      ['Motor läuft unruhig und bleibt stehen', 'Wasser im Kraftstoff.'],
      ['Abscheider lässt nie ab', 'defekte Steuerung oder defektes Ventil.'],
    ],
    service: [
      'Die letzte Stufe hält Schmutz über 5 Mikrometer zurück. Einsätze: WP 0085.',
      'Ziehe die Fühler nie von der Steuerung. Sie sind daran befestigt, und die Steuerung wäre zerstört (WP 0084).',
    ],
  },
  injectionpump: {
    name: 'Einspritzpumpe',
    material: 'Stahl und Aluminium',
    what: 'Die Pumpe in der Mitte des V, mit zwei Köpfen für je sechs Zylinder.',
    purpose:
      'Sie misst den Kraftstoff für jeden Takt ab und drückt ihn in der Zündfolge zu den Düsen. Ihr Regler hält die Drehzahl.',
    note: 'Ein Kolben und ein drehender Verteiler bedienen sechs Zylinder. Common-Rail-Motoren halten den Druck in einem Rohr, und ein Computer öffnet die Düsen.',
    wear: [
      ['Wenig Leistung ohne Rauch', 'zu wenig Kraftstoff oder verschlissener Kopf.'],
      ['Motor geht durch', 'klemmende Regelstange; sperre sofort den Kraftstoff.'],
    ],
    service: [
      'Zündfolge 1R, 2L, 5R, 4L, 3R, 1L, 6R, 5L, 2R, 3L, 4R, 6L.',
      'Abregeldrehzahl 2.400/min, Leerlauf 700/min. Bei 1.800/min zieht der Motor am stärksten.',
      'Pumpe am Sockel, WP 0174: 600–625 in-lb (68–71 Nm).',
    ],
  },
  pumpbase: {
    name: 'Sockel der Einspritzpumpe',
    material: 'Aluminiumguss',
    what: 'Der Halter, der die Einspritzpumpe über dem Rohr zwischen den Lüftertürmen trägt.',
    purpose: 'Er hält die Einspritzpumpe in der richtigen Höhe und in einer Linie mit ihrem Antrieb.',
    note: 'Die Pumpe muss genau fluchten, sonst verschleißt ihre Kupplung.',
    wear: [
      ['Kupplung verschleißt immer wieder', 'Sockel, der nicht fluchtet.'],
      ['Pumpe zittert', 'lose Schrauben darunter.'],
    ],
    service: ['Schrauben am Kurbelgehäuse, WP 0174: 675–725 in-lb (76–82 Nm).'],
  },
  injectiontubes: {
    name: 'Einspritzleitungen',
    material: 'Dickwandiger Stahl',
    what: 'Zwölf dünne Rohre von der Pumpe zu den Düsen.',
    purpose:
      'Sie leiten die Druckwellen des Kraftstoffs. Alle sind gleich lang, damit jeder Zylinder seinen Kraftstoff im selben Moment bekommt.',
    note: 'Darum machen die Rohre zu den nahen Zylindern einen Umweg.',
    wear: [
      ['Kraftstoffnebel auf heißem Motor', 'gerissenes Rohr; stelle den Motor ab.'],
      ['Ein Zylinder setzt aus', 'Luft oder eine lose Verschraubung.'],
    ],
    service: [
      'Verschraubungen, WP 0174: 300 in-lb (34 Nm) an der Düse, 425 in-lb (48 Nm) am Pumpenkopf.',
      'Schellen 160–180 in-lb (18–20 Nm). Ohne seine Schellen bricht ein Rohr bald.',
    ],
  },
  injectors: {
    name: 'Einspritzdüsen',
    material: 'Gehärteter Stahl',
    what: 'Eine Düse in der Mitte jedes Zylinders, von oben eingeschraubt.',
    purpose:
      'Sie sprüht den Kraftstoff als feinen Nebel in die heiße Luft. Der Druck des Kraftstoffs selbst hebt die Nadel.',
    note: 'Die Düsen der neueren Diesel hier öffnen auf elektrischen Befehl, mehrmals je Takt. Diese öffnen einmal.',
    wear: [
      ['Weißer Rauch und Klopfen', 'tropfende Düse.'],
      ['Schwarzer Rauch', 'verschlissene Düse mit schlechtem Strahl.'],
    ],
    service: [
      'Öffnet bei mehr als 3.300 psi (228 bar). Düsen: WP 0114. Der Strahl beim Prüfen dringt durch die Haut: Hände weg.',
      'Mutter, WP 0174: 1.275–1.325 in-lb (144–150 Nm) mit starrer Hülse, aber 490–510 in-lb (55–58 Nm) mit federnder Hülse.',
    ],
  },
  returnhoses: {
    name: 'Kraftstoff-Rücklaufschläuche',
    material: 'Gummi, Stahlrohre',
    what: 'Kurze Schläuche von Düse zu Düse und eine Leitung zurück zum Tank.',
    purpose:
      'Etwas Kraftstoff leckt mit Absicht an jeder Nadel vorbei und schmiert sie. Die Schläuche bringen ihn zurück.',
    note: 'Sie führen keinen Druck, liegen aber über heißem Metall. Darum zählen auch kleine Lecks.',
    wear: [
      ['Kraftstoffgeruch von oben', 'harter oder loser Schlauch.'],
      ['Kraftstoff im Öl', 'verstopfte Rücklaufleitung.'],
    ],
    service: ['Rücklaufschläuche und ihre Teile: WP 0080.'],
  },
  linkage: {
    name: 'Gasgestänge',
    material: 'Stahlstangen und Hebel',
    what: 'Stangen und Hebel vom Pedal des Fahrers zum Regler der Pumpe.',
    purpose: 'Sie geben die Drehzahl vor, die der Regler hält. Ein zweiter Hebel sperrt den Kraftstoff von Hand.',
    note: 'Eine Drosselklappe gibt es nicht: Ein Diesel bekommt alle Luft, die er ansaugen kann, und nur der Kraftstoff ändert sich.',
    wear: [
      ['Motor erreicht nicht die volle Drehzahl', 'zu kurz eingestelltes Gestänge.'],
      ['Leerlauf schwankt', 'Spiel in den Gelenken.'],
    ],
    service: ['Gasbetätigung und Abschaltung von Hand: WP 0122. Einstellung: WP 0043.'],
  },
} satisfies Partial<TankText['parts']>;
