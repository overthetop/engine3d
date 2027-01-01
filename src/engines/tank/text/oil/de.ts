import type { TankText } from '../../catalog';

export const oil = {
  pan: {
    name: 'Ölwanne',
    material: 'Aluminiumguss',
    what: 'Die lange Wanne unter dem Motor, vom Dämpfergehäuse bis zum Räderkasten.',
    purpose:
      'Sie sammelt das Öl und schließt das Kurbelgehäuse von unten. Zwei Deckel im Boden führen zu den Ölsieben.',
    note: 'Sie reicht über die ganze Länge des Motors, denn ein Panzer klettert steile Hänge hinauf, und die Pumpen brauchen trotzdem Öl.',
    wear: [
      ['Öl auf dem Boden des Panzers', 'Ablassschraube oder Dichtung.'],
      ['Metall in der Wanne', 'Schaden an Lager oder Zahnrad; nicht mehr starten.'],
    ],
    service: [
      '20,0 US-Gallonen (75,7 l) nach einer Reparatur, 17,0 US-Gallonen (64,4 l) beim Filterwechsel. Öl MIL-L-45199, OE 30.',
      'Muttern, WP 0174: 275–300 in-lb (31–34 Nm). Ablassschrauben 1.000–1.050 in-lb (113–119 Nm).',
    ],
  },
  panbaffle: {
    name: 'Schwallblech',
    material: 'Aluminiumblech',
    what: 'Ein Blech mit Schlitzen zwischen der Kurbelwelle und dem Öl.',
    purpose: 'Es hält die drehende Kurbelwelle aus dem Öl und beruhigt das Öl, wenn der Panzer schaukelt.',
    note: 'Ohne das Blech würde die Kurbelwelle das Öl zu Schaum schlagen, und Schaum trägt kein Lager.',
    wear: [
      ['Öldruck schwankt am Hang', 'loses Blech.'],
      ['Schaum am Peilstab', 'zu viel Öl.'],
    ],
    service: ['Schrauben, WP 0174: 120–125 in-lb (14 Nm).'],
  },
  oilpump: {
    name: 'Ölpumpe',
    material: 'Aluminium, Stahlzahnräder',
    what: 'Vier Zahnradpumpen auf zwei Wellen, die unter dem Räderkasten hängen.',
    purpose: 'Eine macht den Öldruck, eine hält den Stand, eine holt Öl vom fernen Ende zurück, und eine ist Reserve.',
    note: 'Ein Auto kommt mit einer Pumpe aus. Ein Panzer steht in jeder Neigung, darum muss das Öl dorthin zurück, wo es angesaugt wird.',
    wear: [
      ['Niedriger Druck bei jeder Drehzahl', 'verschlissene Pumpe oder klemmendes Druckventil.'],
      ['Druck fällt am Hang', 'eine der Rückförderpumpen ist verschlissen.'],
    ],
    service: [
      'Fördermenge bei 2.400/min: Druckpumpe 97, Standpumpe 32, Rückförderpumpe 121, Reserve 17 US-Gallonen in der Minute (367, 121, 458 und 64 l/min).',
      'Schrauben am Kurbelgehäuse, WP 0174: 275–300 in-lb (31–34 Nm).',
    ],
  },
  damperhousing: {
    name: 'Dämpfer- und Filtergehäuse',
    material: 'Aluminiumguss',
    what: 'Das Gehäuse vorn, unten mit dem Dämpfer und oben mit beiden Ölfiltern.',
    purpose:
      'Das Öl der Pumpe fließt durch seine Wände zu Kühlern, Filtern und Lagern. Die Ölsensoren sind hineingeschraubt.',
    note: 'Es arbeitet wie ein großer Ventilblock. Im Auto sind Ölfilter und vorderer Deckel zwei Teile.',
    wear: [
      ['Öl vorn am Motor', 'die Dichtung zum Kurbelgehäuse.'],
      ['Druck geht im Inneren verloren', 'ein Ventil, das nicht schließt.'],
    ],
    service: ['Muttern am Kurbelgehäuse, WP 0174: 225–250 in-lb (25–28 Nm).'],
  },
  oilfilters: {
    name: 'Ölfilter',
    material: 'Papier auf Stahlrohren',
    what: 'Zwei große runde Filtereinsätze nebeneinander im vorderen Gehäuse.',
    purpose:
      'Alles Öl geht durch sie, bevor es ein Lager erreicht. Sie halten alles zurück, was größer als 25 Mikrometer ist.',
    note: 'Sind sie verstopft, öffnet ein Ventil bei einem Druckunterschied von 35,6 psi (2,5 bar). Schmutziges Öl ist dann immer noch besser als keines.',
    wear: [
      ['Niedriger Öldruck nach langer Zeit', 'verstopfte Filter.'],
      ['Metallflitter in den Falten', 'suche das Lager, von dem sie stammen.'],
    ],
    service: [
      'Filterwechsel mit neuen Dichtungen: WP 0073. Öffne zuerst das Ablassventil sechs Umdrehungen, damit sich das Gehäuse leert.',
    ],
  },
  filtercover: {
    name: 'Ölfilterdeckel',
    material: 'Aluminiumguss',
    what: 'Der ovale Deckel vor den zwei Filtern, gehalten von zehn Muttern.',
    purpose: 'Er schließt die Filterkammer und hält dem vollen Öldruck darin stand.',
    note: 'Er sitzt vorn oben, darum kommen die Filter heraus, ohne dass man unter den Panzer muss.',
    wear: [
      ['Öl am Rand des Deckels', 'alte Dichtung.'],
      ['Deckel sitzt schief', 'ein Filter, der nicht richtig sitzt.'],
    ],
    service: [
      'Er hat zehn selbstsichernde Muttern. Drücke ihn mit zwei Abdrückschrauben 3/8-24 ab, nie mit einem Hebel (WP 0073).',
    ],
  },
  oilvalves: {
    name: 'Öldruck- und Umgehungsventile',
    material: 'Stahl, Federn',
    what: 'Zwei Federventile seitlich im Dämpfergehäuse.',
    purpose:
      'Eines lässt Öl in die Wanne ab, wenn der Druck zu hoch wird. Das andere leitet es an verstopften Filtern vorbei.',
    note: 'Man erreicht sie von außen. So lässt sich ein Fehler im Druck prüfen, bevor der Motor geöffnet wird.',
    wear: [
      ['Öldruck immer niedrig', 'ein durch Schmutz offen gehaltenes Ventil.'],
      ['Öldruck kalt sehr hoch', 'ein Ventil, das geschlossen klemmt.'],
    ],
    service: ['Öldruck: mindestens 15 psi (1,0 bar) bei 700/min und 40–70 psi (2,8–4,8 bar) bei 2.400/min (WP 0003).'],
  },
  oilhoses: {
    name: 'Ölschläuche und Leitungen',
    material: 'Gummi mit Stahlgeflecht',
    what: 'Schläuche zu den Kühlern und dünne Leitungen zu Turboladern, Lüftern und Einspritzpumpe.',
    purpose: 'Sie bringen das Öl überall hin, wo die Kanäle im Metall nicht hinreichen.',
    note: 'Ein luftgekühlter Motor hat viele davon, dafür keinen einzigen Wasserschlauch.',
    wear: [
      ['Ölspritzer auf der heißen Seite', 'durchgescheuerter Schlauch; Brandgefahr.'],
      ['Trockenes Turboladerlager', 'verstopfte dünne Leitung.'],
    ],
    service: [
      'Ölzulauf eines Turboladers, WP 0174: 140–160 in-lb (16–18 Nm). Markiere jeden Schlauch, bevor du ihn abnimmst.',
    ],
  },
  fillertube: {
    name: 'Öleinfüllrohr und Peilstab',
    material: 'Stahlrohr',
    what: 'Ein Rohr von der Ölwanne hinauf zum Deck, daneben ein Peilstab.',
    purpose: 'Hier wird Öl eingefüllt und sein Stand geprüft, während der Motor im Panzer sitzt.',
    note: 'Die Besatzung arbeitet von oben, durch eine Klappe im Deck des Panzers.',
    wear: [
      ['Ölstand steigt', 'Kraftstoff im Öl, aus einer undichten Pumpe oder Düse.'],
      ['Ölgeruch am Deck', 'Verschluss ohne Dichtung.'],
    ],
    service: ['17,0 US-Gallonen (64,4 l) nach einem Filterwechsel. Einfüllrohr: WP 0075. Peilstab: WP 0076.'],
  },
} satisfies Partial<TankText['parts']>;
