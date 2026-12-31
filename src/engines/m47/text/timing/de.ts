import type { M47Text } from '../../catalog';

export const timing = {
  pumpchain: {
    name: 'Kette der Ölpumpe',
    material: 'Rollenkette aus Stahl, Kettenrad an der Pumpe',
    what: 'Eine kurze Kette ganz hinten im Kettenkasten. Sie läuft von der Kurbelwelle hinunter zur Ölpumpe.',
    purpose:
      'Sie dreht die Ölpumpe, solange der Motor läuft. Einen Spanner hat sie nicht, denn der Weg ist kurz und die Last gleichmäßig.',
    note: 'Ein Diesel hängt doppelt an seiner Ölpumpe: Lager und Turbolader brauchen gleich nach dem Start Öl.',
    wear: [
      ['Öldruck ist weg, Motor läuft weiter', 'Kette oder Schraube gebrochen. Sofort abstellen.'],
      ['Leises Rasseln von unten', 'eine verschlissene Kette.'],
    ],
    service: ['Das Rad an der Pumpe hält eine Schraube M8 × 35.'],
  },
  crankwheel: {
    name: 'Kettenrad der Kurbelwelle',
    material: 'Gehärteter Stahl, eine Hülse mit zwei Zahnreihen',
    what: 'Eine Hülse auf dem vorderen Ende der Kurbelwelle mit Zähnen für die untere Steuerkette und die Kette der Ölpumpe.',
    purpose: 'Sie treibt beide Ketten an. Auf ihrem glatten vorderen Teil läuft der Dichtring des Steuergehäuses.',
    note: 'Eine kleine Passfeder in einer Nut legt die Stellung fest, damit sich die Steuerzeiten nicht verstellen. Viele neuere Motoren halten ihr Kettenrad nur durch Reibung.',
    wear: [
      ['Öl hinter der Riemenscheibe', 'der Dichtring hat eine Rille in die Hülse geschliffen.'],
      ['Steuerzeiten nach Arbeiten vorn völlig falsch', 'eine abgescherte Passfeder.'],
    ],
    service: ['Es ist eine Scheibenfeder von 5 × 6,5 mm. Prüfe sie, wann immer die Riemenscheibe lose war.'],
  },
  lowerchain: {
    name: 'Untere Steuerkette',
    material: 'Rollenkette aus Stahl',
    what: 'Die erste der beiden Steuerketten. Sie läuft von der Kurbelwelle hinauf zur Hochdruckpumpe.',
    purpose:
      'Sie dreht die Kraftstoffpumpe mit zwei Dritteln der Kurbelwellendrehzahl und über sie die Nockenwellen. Sie läuft im Motoröl.',
    note: 'Der Antrieb ist auf zwei kurze Ketten verteilt, weil eine lange schwingen würde. Die Pumpe in der Mitte trägt die Räder beider Ketten.',
    wear: [
      ['Rasseln für ein paar Sekunden nach dem Kaltstart', 'schwacher Spanner oder verschlissene Schiene.'],
      [
        'Motor geht aus und startet nicht mehr',
        'Kette gerissen. Die Ventile haben wahrscheinlich die Kolben getroffen.',
      ],
    ],
    service: ['Sie sitzt vorn am Motor hinter dem Steuergehäuse, das Getriebe kann also bleiben.'],
  },
  lowerguides: {
    name: 'Untere Führungsschienen',
    material: 'Nylon mit Glasfaser',
    what: 'Zwei Schienen an der unteren Kette. Eine ist fest, die andere schwenkt um eine Schraube.',
    purpose:
      'Die feste führt die ziehende Seite der Kette. Die andere wird vom Spanner gegen die lose Seite gedrückt und nimmt den Durchhang auf.',
    note: 'Der Kunststoff wird mit Alter und Hitze spröde. Stücke davon in der Ölwanne sind das erste Zeichen.',
    wear: [
      ['Kunststoffsplitter im Öl oder im Sieb', 'eine gebrochene Schiene.'],
      ['Rasseln vorn, das nicht verschwindet', 'eine bis auf den Grund verschlissene Schiene.'],
    ],
    service: [
      'Schienen, Spanner und Kette zusammen wechseln. Danach den Motor zweimal von Hand durchdrehen, bevor du den Anlasser benutzt.',
    ],
  },
  pumpwheel: {
    name: 'Doppelkettenrad der Pumpe',
    material: 'Gehärteter Stahl',
    what: 'Zwei Zahnreihen auf der Welle der Hochdruckpumpe. Die hintere gehört zur unteren Kette, die vordere zur oberen.',
    purpose:
      'Es gibt den Antrieb an die Nockenwelle weiter und dreht unterwegs die Pumpe. So wird die Drehzahl in zwei Stufen verringert.',
    note: 'Es sitzt ohne Passfeder auf einem Kegel und wird nur von seiner Mutter gehalten. Ein runder Stopfen im Steuergehäuse führt zu ihr.',
    wear: [
      ['Steuerzeiten falsch nach dem Pumpenwechsel', 'das Rad hat sich auf dem Kegel gedreht.'],
      ['Pumpe lässt sich nicht herausziehen', 'der Kegel hält noch; dafür gibt es einen Spezialabzieher.'],
    ],
    service: [
      'Die Mutter ist M14 × 1,5. Der Stopfen davor ist M40 × 1,5 mit einem Ring von 35 × 2 mm.',
      'Mit dem richtigen Haltewerkzeug lässt sich die Pumpe wechseln, ohne die Ketten abzunehmen.',
    ],
  },
  upperchain: {
    name: 'Obere Steuerkette',
    material: 'Rollenkette aus Stahl',
    what: 'Die zweite Steuerkette. Sie läuft von der Hochdruckpumpe hinauf zur Einlassnockenwelle.',
    purpose:
      'Sie dreht die Einlassnockenwelle halb so schnell wie die Kurbelwelle. Ein Paar Zahnräder nimmt die Auslassnockenwelle mit.',
    note: 'Ihr Kasten ist Teil des Zylinderkopfs. Der Kopf geht also erst ab, wenn diese Kette von ihrem Rad genommen ist.',
    wear: [
      ['Rasseln von oben nach dem Kaltstart', 'ein Spanner, der sein Öl verliert.'],
      ['Startet schlecht, Motor schüttelt, Fehler zur Nockenwelle', 'eine gelängte Kette.'],
    ],
    service: ['Kurbelwelle und Nockenwellen mit den Spezialwerkzeugen feststellen, bevor du sie öffnest.'],
  },
  upperguides: {
    name: 'Obere Führungsschienen',
    material: 'Nylon mit Glasfaser',
    what: 'Zwei Schienen an der oberen Kette, halb im Steuergehäuse und halb im Kopf.',
    purpose:
      'Sie verhindern, dass die Kette zwischen Pumpe und Nockenwelle schwingt. Eine ist fest, auf die andere drückt der Spanner.',
    note: 'Ihre Lagerschrauben erreicht man durch die Vorderseite des Kopfs. Sie müssen heraus, bevor sich der Kopf abheben lässt.',
    wear: [
      ['Rasseln, das sich mit der Drehzahl ändert', 'eine verschlissene Schiene.'],
      ['Riefen innen im Kopf', 'die Kette hat sich durch eine Schiene gefressen.'],
    ],
    service: ['Sieh sie dir mit einer Kamera durch den Öleinfüllstutzen an, bevor du den Motor öffnest.'],
  },
  tensioners: {
    name: 'Kettenspanner',
    material: 'Stahlkolben mit Feder und Öldruck',
    what: 'Zwei gleiche Kolben im Steuergehäuse, einer für jede Kette.',
    purpose:
      'Feder und Motoröl drücken den Kolben gegen die Schwenkschiene. So bleibt die Kette straff, auch wenn sie verschleißt und länger wird.',
    note: 'BMW verwendet für beide Ketten den gleichen Spanner. Nach langem Stehen sind sie leer, und die Ketten rasseln, bis das Öl da ist.',
    wear: [
      ['Rasseln für ein paar Sekunden nach dem Start', 'Öl läuft aus dem Spanner.'],
      ['Rasseln bei jeder Drehzahl', 'der Kolben ist am Ende seines Wegs.'],
    ],
    service: ['Jeden halten Schrauben M6 × 30. Kolben eindrücken und mit einem Stift sichern, bevor du ihn abnimmst.'],
  },
  camwheel: {
    name: 'Nockenwellenrad',
    material: 'Gehärteter Stahl, Langlöcher für die Schrauben',
    what: 'Das Rad der oberen Kette am vorderen Ende der Einlassnockenwelle. Vier Schrauben halten es.',
    purpose:
      'Es hat ein Drittel mehr Zähne als das obere Rad an der Pumpe. Zusammen drehen beide Ketten die Nockenwelle genau halb so schnell.',
    note: 'Die Schrauben sitzen in Langlöchern. Vor dem Festziehen lässt sich die Nockenwelle etwas drehen, und so werden die Steuerzeiten genau eingestellt.',
    wear: [
      ['Unruhiger Leerlauf nach einer Reparatur', 'die Steuerzeiten wurden ohne Werkzeug eingestellt.'],
      ['Zähne sehen aus wie Haken', 'Rad und Kette sind gemeinsam verschlissen.'],
    ],
    service: ['Die Schrauben sind M7 × 18. Nur festziehen, während Nockenwelle und Kurbelwelle festgestellt sind.'],
  },
  timingcase: {
    name: 'Steuergehäuse',
    material: 'Aluminiumguss mit vorderem Dichtring',
    what: 'Der Deckel über der unteren Kette vorn am Block. Er reicht bis zum Zylinderkopf.',
    purpose:
      'Er hält das Öl zurück und trägt innen die Spanner. Außen sind Wasserpumpe, Riemenspanner und Lichtmaschine angeschraubt.',
    note: 'Zwei runde Stopfen geben von außen Zugang. Hinter dem größeren liegt die Mutter der Hochdruckpumpe. Das obere Gehäuse ist ein Stück mit dem Kopf.',
    wear: [
      ['Öl hinter der unteren Riemenscheibe', 'der vordere Dichtring ist verhärtet.'],
      ['Öl an der Ecke zwischen Kopf und Gehäuse', 'die Kopfdichtung ist vorn undicht.'],
    ],
    service: [
      'Die Schrauben sind M7 × 38, die Stahldichtung ist jedes Mal neu. Der Dichtring misst 55 × 68 × 8 mm.',
      'Die Stopfen sind M40 × 1,5 und M30 × 1.',
    ],
  },
} satisfies Partial<M47Text['parts']>;
