import type { RearDriveText } from '../../catalog';

export const gears = {
  bigwheel: {
    name: 'Großes Vorgelegerad',
    material: 'Einsatzgehärteter Stahl',
    what: 'Ein breites Zahnrad mit 81 schrägen Zähnen auf der Vorgelegewelle. Das erste Rad des Rotors treibt es an.',
    purpose:
      'Es ist die erste von zwei Stufen: Es dreht 2,6-mal langsamer als der Rotor, mit dem 2,6-fachen Drehmoment.',
    note: 'Schräge Zähne laufen leise, weil immer mehrere im Eingriff sind. Ohne Motorengeräusch würde der Fahrer schon einen kleinen Fehler hören.',
    wear: [
      ['Heulen bei einer bestimmten Geschwindigkeit', 'verschlissene Zahnflanken.'],
      ['Ticken einmal pro Umdrehung', 'ein ausgebrochener Zahn.'],
    ],
  },
  countershaft: {
    name: 'Vorgelegewelle mit kleinem Rad',
    material: 'Einsatzgehärteter Stahl',
    what: 'Die Hohlwelle zwischen Rotor und Achse. Ein kleines Zahnrad mit 24 Zähnen ist angeschnitten.',
    purpose: 'Sie gibt die Kraft vom großen Vorgelegerad an das Achszahnrad weiter, langsamer und mit mehr Drehmoment.',
    note: 'Beide Räder auf dieser Welle sind in dieselbe Richtung geschrägt, daher heben sich ihre Seitenkräfte zum Teil auf. Das entlastet die Lager.',
    wear: [
      ['Heulen, das der Geschwindigkeit folgt', 'verschlissene Zähne am kleinen Rad.'],
      ['Klopfen beim Lastwechsel', 'Spiel zwischen Rad und Welle.'],
    ],
  },
  counterbearings: {
    name: 'Lager der Vorgelegewelle',
    material: 'Kegelrollen aus Stahl',
    what: 'Zwei Lager mit kegeligen Rollen, eines an jedem Ende der Vorgelegewelle.',
    purpose: 'Sie tragen die Welle und nehmen den seitlichen Druck beider Zahnräder auf.',
    note: 'Kegelrollen arbeiten paarweise und brauchen eine genaue Vorspannung. In Motoren sind sie selten, in Getrieben sehr häufig.',
    wear: [
      ['Rumpeln, das der Geschwindigkeit folgt', 'verschlissene Rollen.'],
      ['Glitzer im Ölfilter', 'ausgebrochene Laufbahnen.'],
    ],
  },
  finalwheel: {
    name: 'Achszahnrad',
    material: 'Einsatzgehärteter Stahl',
    what: 'Das größte Zahnrad der Einheit, mit 83 Zähnen. Es ist an den Korb des Differenzials geschraubt.',
    purpose:
      'Es ist die zweite Stufe und dreht 9,04-mal langsamer als der Rotor. So werden aus 400 Nm am Motor etwa 3.600 Nm an den Rädern.',
    note: 'An den Zahnrädern gibt es keine Parksperre: In „Parken“ halten elektrische Bremsen die Hinterräder. In dieses Rad rastet also nichts ein.',
    wear: [
      ['Heulen im Schubbetrieb', 'verschlissene Zahnflanke.'],
      ['Rhythmisches Geräusch bei Schritttempo', 'beschädigter Zahn.'],
    ],
  },
  wheelbolts: {
    name: 'Schrauben des Achszahnrads',
    material: 'Hochfester Stahl',
    what: 'Zwölf Schrauben, die das Achszahnrad mit dem Korb des Differenzials verbinden.',
    purpose: 'Das ganze Drehmoment des Autos geht über diese Verbindung, beim Fahren wie beim Bremsen.',
    note: 'Die Schrauben tragen die Kraft nicht selbst. Sie pressen Rad und Korb so fest zusammen, dass die Reibung es tut.',
    wear: [
      ['Lautes Schlagen aus dem Getriebe', 'gebrochene Schraube.'],
      ['Spiel an den Rädern', 'das Zahnrad hat sich auf dem Korb gelockert.'],
    ],
  },
  differential: {
    name: 'Differenzialkorb',
    material: 'Gusseisen',
    what: 'Der gegossene Korb in der Mitte der Achse. Durch Fenster in seiner Seite sieht man die Kegelräder.',
    purpose: 'Er dreht sich mit dem Achszahnrad und nimmt das Kreuz mit vier kleinen Zahnrädern mit.',
    note: 'Verbrenner brauchen dasselbe Teil hinter ihrem Getriebe. Hier sitzt es nur eine Handbreit neben dem Motor.',
    wear: [
      ['Schlag beim Anfahren', 'Verschleiß dort, wo das Kreuz im Korb sitzt.'],
      ['Vibration unter Last', 'gerissener Korb.'],
    ],
  },
  sidegears: {
    name: 'Achswellenräder',
    material: 'Schmiedestahl',
    what: 'Zwei Kegelräder im Korb, eines für jede Radwelle.',
    purpose:
      'Die Verzahnungen der Radwellen stecken in ihnen. In Kurven drehen sie sich gegeneinander, so kann das äußere Rad vorauseilen.',
    note: 'Auf gerader Straße stehen sie im Korb still und verschleißen kaum.',
    wear: [
      ['Schlag beim Richtungswechsel', 'zu viel Spiel zwischen den Rädern.'],
      ['Spiel an einer Radwelle', 'verschlissene Verzahnung.'],
    ],
  },
  pinions: {
    name: 'Ausgleichsräder mit Kreuz',
    material: 'Geschmiedeter, gehärteter Stahl',
    what: 'Vier kleine Kegelräder auf einem Kreuz aus zwei Bolzen, zwischen den beiden Achswellenrädern.',
    purpose:
      'Sie verteilen das Drehmoment gleichmäßig nach links und rechts und drehen sich nur in Kurven auf ihren Bolzen.',
    note: 'Hier teilen sich vier Räder die Last, statt zwei wie im anderen Elektroantrieb auf dieser Seite.',
    wear: [
      ['Mahlen in engen Kurven', 'ein Rad hat auf seinem Bolzen gefressen.'],
      ['Metallspäne im Öl', 'gebrochener Zahn.'],
    ],
  },
  diffbearings: {
    name: 'Lager des Differenzials',
    material: 'Kegelrollen aus Stahl',
    what: 'Zwei Lager mit kegeligen Rollen, die den Korb tragen, eines in jeder Gehäusehälfte.',
    purpose: 'Sie halten die größten Kräfte der Einheit, denn an der Achse ist das Drehmoment am höchsten.',
    note: 'Sie drehen langsam, neunmal langsamer als die Rotorlager, doch jedes muss weit mehr halten.',
    wear: [
      ['Rumpeln, das sich in Kurven ändert', 'verschlissene Rollen.'],
      ['Wellendichtring bald wieder undicht', 'die Welle bewegt sich wegen Spiel in diesem Lager.'],
    ],
  },
  leftshaft: {
    name: 'Linke Antriebswelle',
    material: 'Gehärteter Stahl, Gummimanschette',
    what: 'Die Welle zum linken Hinterrad, hier kurz abgeschnitten. Sie beginnt mit einem Gelenk unter einer gefalteten Gummimanschette, direkt neben dem Wechselrichter.',
    purpose:
      'Sie überträgt das halbe Drehmoment auf ihr Rad. Das Gelenk lässt sie auf Unebenheiten schwenken und ihre Länge ändern.',
    note: 'Das Gelenk wird nur einmal im Werk mit Fett gefüllt. Nur ein Riss in der Manschette verkürzt sein Leben.',
    wear: [
      ['Schütteln bei voller Leistung', 'verschlissenes Gelenk.'],
      ['Fett innen am Rad', 'gerissene Manschette.'],
    ],
    service: [
      '„Halfshaft - Rear Drive Unit - LH“: Die Öffnung des Sprengrings nach unten drehen, einschieben, bis es klickt, dann zur Probe ziehen.',
      'Die Welle beim Einschieben gerade halten, sonst zerschneidet ihre Verzahnung den Dichtring.',
    ],
  },
  rightshaft: {
    name: 'Rechte Antriebswelle',
    material: 'Gehärteter Stahl, Gummimanschette',
    what: 'Die Welle zum rechten Hinterrad, hier kurz abgeschnitten. Sie läuft dicht unter dem Motor vorbei.',
    purpose: 'Sie überträgt die andere Hälfte des Drehmoments auf ihr Rad, über Unebenheiten und durch Kurven.',
    note: 'Der Motor liegt neben der Achse, nicht auf ihr. So bleibt die Einheit niedrig und lässt darüber Platz für einen Kofferraum.',
    wear: [
      ['Klicken in Kurven', 'verschlissenes äußeres Gelenk.'],
      ['Öl an der Manschette', 'der Dichtring dahinter ist undicht.'],
    ],
    service: [
      'Tesla beschreibt sie wie die linke: neuer Sprengring, Öffnung nach unten, einschieben, bis es klickt, zur Probe ziehen.',
    ],
  },
  circlips: {
    name: 'Sprengringe der Antriebswellen',
    material: 'Federstahl',
    what: 'Zwei offene Ringe aus Federdraht, einer am inneren Ende jeder Radwelle.',
    purpose: 'Sie rasten in eine Nut der Achswellenräder ein und verhindern, dass die Wellen herausrutschen.',
    note: 'Keine Schraube hält eine Radwelle im Getriebe, nur dieser dünne Ring. Deshalb lohnt es sich, den Sitz zweimal zu prüfen.',
    wear: [
      ['Eine Welle rutscht aus dem Getriebe', 'der Ring ist nicht eingerastet oder wurde erneut verwendet.'],
      ['Ölleck nach einer Reparatur', 'die Welle sitzt nicht ganz im Getriebe.'],
    ],
    service: ['„Halfshaft - Rear Drive Unit - LH“: Den Ring immer ersetzen, wenn die Welle draußen war.'],
  },
} as const satisfies Partial<RearDriveText['parts']>;
