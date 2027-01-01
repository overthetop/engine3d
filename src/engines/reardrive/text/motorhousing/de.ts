import type { RearDriveText } from '../../catalog';

export const motorhousing = {
  motorcase: {
    name: 'Motorgehäuse',
    material: 'Aluminiumdruckguss',
    what: 'Eine schlichte Trommel um den Stator. Dünne Rippen kreuzen sich außen wie ein Netz, und ein Kranz Schrauben verbindet sie mit dem Getriebegehäuse.',
    purpose:
      'Es hält den Stator gegen das volle Drehmoment fest und schließt die Ölkanäle nach außen ab. Die gekreuzten Rippen machen es zudem leise.',
    note: 'In dieser Wand gibt es keine Kühlmittelkanäle, denn Öl im Stator übernimmt die Kühlung. Dadurch ist sie dünner als ein Gehäuse mit Wassermantel.',
    wear: [
      ['Ölfilm unter dem Motor', 'defekte Dichtung an einem Ende der Trommel.'],
      ['Lautes Heulen bei einer Drehzahl', 'lose Schrauben lassen das Gehäuse schwingen.'],
    ],
    service: [
      '„Drive Unit Number“: Das Etikett oben auf dem Motor verrät, welche Ausführung es ist. Vor dem Bestellen von Teilen oder Öl ablesen.',
    ],
  },
  motorbolts: {
    name: 'Schrauben des Motorgehäuses',
    material: 'Verzinkter Stahl',
    what: 'Zwölf Schrauben rund um den Flansch, die den Motor am Getriebegehäuse halten.',
    purpose: 'Sie tragen das Gewicht des Motors und die ganze Drehkraft zwischen Stator und Zahnrädern.',
    note: 'Wenn ein Elektroauto bremst, kehrt sich diese Kraft um. Diese Schrauben spüren auf jeder Fahrt viele Male beide Richtungen.',
    wear: [
      ['Öl am Flansch', 'Schrauben, die nicht mehr fest genug sitzen.'],
      ['Klopfen beim Wechsel zwischen Fahren und Bremsen', 'lockere Verbindung.'],
    ],
  },
  endcover: {
    name: 'Motorenddeckel',
    material: 'Aluminiumdruckguss',
    what: 'Der gewölbte Deckel am freien Ende des Motors. Seine Rippen gabeln sich zum Rand hin, und ein Arm trägt das rechte Lager.',
    purpose: 'Er hält das hintere Lager des Rotors und einen Teil des Gewichts der Einheit.',
    note: 'Mit drei weit auseinanderliegenden Lagern widersteht die Einheit dem Verdrehen gut. Das ist hier wichtig, denn das volle Drehmoment kommt in Sekundenbruchteilen.',
    wear: [
      ['Brummen von diesem Ende des Motors', 'verschlissener Lagersitz.'],
      ['Öl am runden Deckel', 'defekter Dichtring.'],
    ],
  },
  endseal: {
    name: 'Dichtring des Enddeckels',
    material: 'Gummi',
    what: 'Ein großer, dünner Gummiring zwischen dem Motorgehäuse und seinem Enddeckel.',
    purpose: 'Er hält das Öl innen, das auf die Wicklungen gespritzt wird, und das Wasser außen.',
    note: 'Die Wicklungen dieses Motors sitzen im Ölnebel. Ein nur mit Wasser gekühlter Motor bleibt innen trocken und braucht keinen solchen Ring für Öl.',
    wear: [
      ['Ölfilm am freien Ende des Motors', 'eingeklemmter oder verhärteter Ring.'],
      ['Isolationswarnung nach tiefem Wasser', 'Wasser ist am Ring vorbeigekommen.'],
    ],
  },
  endbolts: {
    name: 'Schrauben des Enddeckels',
    material: 'Verzinkter Stahl',
    what: 'Zwölf Schrauben rund um den Rand des Motorenddeckels.',
    purpose:
      'Sie drücken den Deckel auf seinen Ring und halten das hintere Lager genau in einer Flucht mit dem an den Zahnrädern.',
    note: 'Der Luftspalt um den Rotor misst nur 0,7 mm. Säße der Deckel schief, würde der Rotor den Stator berühren.',
    wear: [
      ['Öl am Rand', 'lose oder fehlende Schraube.'],
      ['Brummen nach einer Reparatur', 'der Deckel wurde zuerst auf einer Seite angezogen.'],
    ],
  },
  leftmount: {
    name: 'Linkes Lager',
    material: 'Aluminiumguss, Gummilager',
    what: 'Ein eigener Halter, der über den Wechselrichter greift. Drei Schrauben halten seinen Fuß am Getriebegehäuse.',
    purpose:
      'Er hängt die linke Seite der Einheit in den Hilfsrahmen. Das Gummi in seinem Auge hält das Heulen der Zahnräder vom Innenraum fern.',
    note: 'Er versperrt dem Wechselrichter den Weg und muss deshalb zuerst heraus. Die anderen beiden Lager sitzen in Armen der Gehäuse.',
    wear: [
      ['Schlag beim Drücken oder Loslassen des Pedals', 'gerissenes Gummi.'],
      ['Mehr Getriebegeräusch im Innenraum', 'verhärtetes Gummi.'],
    ],
    service: [
      '„Mount - Rear Drive Unit - LH (3DU)“: Eine weitere Schraube verbindet das Auge mit dem Hilfsrahmen. Die Einheit abstützen, bevor sie herauskommt.',
    ],
  },
  mountbolts: {
    name: 'Schrauben des linken Lagers',
    material: 'Verzinkter Stahl',
    what: 'Drei Schrauben, die aufrecht im Fuß des linken Lagers stehen.',
    purpose: 'Sie nehmen den Zug des linken Lagers auf, der bei jedem Beschleunigen und Bremsen die Richtung wechselt.',
    note: 'Sie sehen wie gewöhnliche Schrauben aus, doch Tesla zählt sie zu denen, die nur einmal verwendet werden dürfen.',
    wear: [
      ['Klicken beim Anfahren', 'eine Schraube sitzt nicht mehr fest.'],
      ['Blanke Stellen am Fuß', 'das Lager bewegt sich auf dem Gehäuse.'],
    ],
    service: [
      '„Inverter - Rear Drive Unit (3DU) (Remove and Replace)“: Diese drei Schrauben wegwerfen und neue einbauen.',
    ],
  },
  rearbushing: {
    name: 'Buchse des hinteren Lagers',
    material: 'Gummi, Aluminiumhülsen',
    what: 'Ein Gummilager, eingepresst in den Arm des Getriebegehäuses über den Radwellen.',
    purpose:
      'Es trägt die Einheit hinten und lässt ihr etwas Spielraum, damit Stöße und Geräusche nicht ins Auto gelangen.',
    note: 'Das Gummi hat absichtlich Öffnungen: Es ist nach oben und unten weich und in Richtung des Drehmoments fest.',
    wear: [
      ['Schlag bei jedem Anfahren', 'das Gummi hat sich von der Hülse gelöst.'],
      ['Vibration bei einer Geschwindigkeit', 'verhärtetes Gummi.'],
    ],
    service: ['„Bushing - Rear Drive Unit - Rear (3DU)“ zeigt den Austausch.'],
  },
  rightbushing: {
    name: 'Buchse des rechten Lagers',
    material: 'Gummi, Aluminiumhülsen',
    what: 'Ein Gummilager im Arm des Motorenddeckels, am freien Ende des Motors.',
    purpose: 'Es trägt den schweren Motor und verhindert, dass die lange Einheit pendelt.',
    note: 'Es sitzt am weitesten von den Zahnrädern entfernt, hat also den längsten Hebel gegen das Verdrehen und am wenigsten Geräusch zu dämpfen.',
    wear: [
      ['Poltern auf Unebenheiten', 'gerissenes Gummi.'],
      ['Manschetten scheuern', 'die Einheit hängt auf dieser Seite zu tief.'],
    ],
    service: [
      '„Bushing - Rear Drive Unit - RH (3DU)“ zeigt den Austausch. „Mount and Bushings Set - Rear Drive Unit (3DU)“ behandelt alle drei Lager zusammen.',
    ],
  },
  groundstrap: {
    name: 'Masseband',
    material: 'Kupfergeflecht',
    what: 'Ein kurzes geflochtenes Kabel vom Getriebegehäuse zur Karosserie.',
    purpose:
      'Es verbindet das Metall der Einheit mit dem Auto. Versagt einmal die Isolierung, kann das Auto es bemerken, und niemand bekommt am Gehäuse einen Schlag.',
    note: 'Die Einheit hängt in Gummi, das nicht leitet. Ohne dieses Band wäre das Gehäuse elektrisch vom Auto getrennt.',
    wear: [
      ['Meldung wegen Isolation oder Masse', 'loses oder korrodiertes Band.'],
      ['Störungen im Radio', 'schlechter Kontakt an einem Ende.'],
    ],
    service: ['„Ground Strap - Rear Drive Unit“ zeigt den Austausch.'],
  },
  couplings: {
    name: 'Kühlmittelstutzen des Wechselrichters',
    material: 'Kunststoff, Gummiringe',
    what: 'Zwei Stutzen aus Kunststoff am Wechselrichter: ein gerader, wo Kühlmittel eintritt, und ein gebogener, wo es austritt.',
    purpose: 'Hier werden die Schläuche aufgesteckt. Je eine Schraube und ein Gummiring halten und dichten sie.',
    note: 'Sie lassen sich einzeln ersetzen, ohne den Wechselrichter abzunehmen und ohne Hochvolt zu berühren.',
    wear: [
      ['Kühlmittel am Rand des Wechselrichters', 'gerissener Stutzen oder verschlissener Ring.'],
      ['Schlauch rutscht ab', 'der Kragen des Stutzens ist beschädigt.'],
    ],
    service: [
      '„Fluid Coupling (Straight) - Rear Drive Unit“ und „Fluid Coupling (55 Degrees) - Rear Drive Unit“ zeigen beide.',
    ],
  },
  inlethose: {
    name: 'Zulaufschlauch',
    material: 'Gummi mit Gewebe, Stahlschelle',
    what: 'Der Schlauch, der kühle Flüssigkeit von vorn im Auto zum Wechselrichter bringt.',
    purpose:
      'Der Wechselrichter bekommt das kälteste Kühlmittel, denn seine Chips sind klein und werden schneller warm als alles andere hier.',
    note: 'Kühlmittel gelangt nie in den Motor oder zu den Zahnrädern, das tut nur Öl. Ein undichter Schlauch erreicht also die Wicklungen nicht.',
    wear: [
      ['Kühlmittelpfütze unter dem Auto', 'verhärteter Schlauch oder lose Schelle.'],
      ['Gluckern nach einer Reparatur', 'Luft im Kreislauf.'],
    ],
    service: [
      '„Hose - Inlet - Inverter - Rear Drive Unit (3DU)“ zeigt den Austausch. Am neuen Schlauch ziehen und drücken, um zu prüfen, ob er eingerastet ist.',
    ],
  },
  linkhose: {
    name: 'Schlauch zum Wärmetauscher',
    material: 'Gummi mit Gewebe, Stahlschellen',
    what: 'Der Schlauch, der vom Wechselrichter über das Getriebegehäuse zum Wärmetauscher führt.',
    purpose:
      'Er gibt das Kühlmittel von der Elektronik an das Öl weiter. Dann ist es etwas wärmer, aber immer noch viel kühler als das Öl.',
    note: 'Die Reihenfolge zählt: erst die empfindlichen Chips, dann das robuste Öl. Umgekehrt würde heißes Öl den Wechselrichter aufheizen.',
    wear: [
      ['Nasses Getriebegehäuse', 'lose Schelle an diesem Schlauch.'],
      ['Motor und Wechselrichter zu heiß', 'geknickter Schlauch nach einer Reparatur.'],
    ],
    service: [
      '„Hose - Inverter to Heat Exchanger - Rear Drive Unit (3DU)“: Man erreicht ihn erst, wenn der Hilfsrahmen abgesenkt ist.',
    ],
  },
  outlethose: {
    name: 'Rücklaufschlauch',
    material: 'Gummi mit Gewebe, Stahlschelle',
    what: 'Der Schlauch, der das warme Kühlmittel vom Wärmetauscher zurück nach vorn ins Auto führt.',
    purpose:
      'Er bringt die Wärme von Wechselrichter, Motor und Zahnrädern zum Kühler oder dorthin, wo das Auto sie braucht.',
    note: 'Bei Kälte nutzt das Auto diese Wärme für Batterie und Innenraum. Auch deshalb arbeitet seine Wärmepumpe so gut.',
    wear: [
      ['Geruch nach Kühlmittel nach der Fahrt', 'kleines Leck an der Schelle.'],
      ['Schlauch bleibt kalt, obwohl der Antrieb heiß ist', 'kein Durchfluss oder Luft im Kreislauf.'],
    ],
    service: [
      '„Hose - Outlet - Rear Drive Unit (3DU)“ zeigt den Austausch. Am neuen Schlauch ziehen und drücken, um zu prüfen, ob er eingerastet ist.',
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
