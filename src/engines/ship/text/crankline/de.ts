import type { ShipText } from '../../catalog';

export const crankline = {
  mains: {
    name: 'Grundlagerdeckel',
    material: 'Geschmiedeter Stahl, hydraulisch gespannte Stehbolzen',
    what: 'Stahldeckel über den Grundzapfen der Kurbelwelle, jeder mit vier Stehbolzen befestigt.',
    purpose: 'Sie halten die oberen Lagerschalen und die Welle im Sitz, wenn eine Kurbel nach oben zieht.',
    note: 'Das Gas drückt die Welle fast immer nach unten. Die Deckel tragen daher viel weniger als die unteren Hälften.',
    wear: [
      ['Weißmetallflitter im Öl', 'das Lager löst sich auf.'],
      ['Der Deckel arbeitet an seinem Bolzen', 'verlorene Vorspannung.'],
    ],
    service: [
      'Service-Letter SL09-509: Lagerspiel und Wangenatmung einmal im Jahr messen, aber kein Lager ohne Grund öffnen.',
    ],
  },
  mainshells: {
    name: 'Grundlagerschalen',
    material: 'Stahl mit dünner Lagermetallschicht',
    what: 'Zwei dünne Halbringe um jeden Zapfen, einer in der Grundplatte und einer im Deckel.',
    purpose: 'Ihre weiche Oberfläche trägt die Welle auf einem Ölfilm und lässt kleine Schmutzteilchen einsinken.',
    note: 'Die untere Hälfte lässt sich um die Welle herausdrehen, sobald hydraulische Heber sie etwas angehoben haben.',
    wear: [
      ['Risse oder fehlende Stücke am Rand', 'Überlast oder eine Welle, die nicht fluchtet.'],
      ['Blanke Linien ringsum', 'Schmutz im Öl.'],
    ],
    service: [
      'Service-Letter SL09-509: Richtwert für die Lebensdauer 96.000 Stunden. Ränder einmal im Jahr mit Drahtlehren prüfen.',
      'Service-Letter SL12-552: Normal ist ein Verschleiß von höchstens 0,01 mm in 10.000 Stunden.',
    ],
  },
  thrust: {
    name: 'Drucklagersegmente',
    material: 'Stahl mit Weißmetall',
    what: 'Dicke Stahlklötze vor und hinter dem Bund am hinteren Ende der Kurbelwelle.',
    purpose:
      'Sie nehmen den Schub des Propellers von der drehenden Welle ab und geben ihn an Grundplatte und Schiff weiter.',
    note: 'Jeder Klotz kann ein wenig kippen. Das zieht einen Ölkeil hinein, und Metall berührt nie Metall.',
    wear: [
      ['Die Temperatur der Segmente steigt schnell', 'zu wenig Öl oder ein beschädigtes Segment.'],
      ['Die Kurbelwelle hat zu viel Längsspiel', 'verschlissene Segmente.'],
    ],
    service: [
      'Service-Letter SL09-509: Richtwert für die Lebensdauer 96.000 Stunden. Lagerspiel einmal im Jahr prüfen.',
    ],
  },
  crank: {
    name: 'Kurbelwelle',
    material: 'Geschmiedeter Stahl, Kröpfungen auf die Zapfen geschrumpft',
    what: 'Das größte bewegte Teil: sechs Kröpfungen mit ihren Wangen, mit den Grundzapfen zu einer Welle zusammengeschrumpft.',
    purpose: 'Sie macht aus dem Druck der Pleuelstangen eine Drehung und treibt den Propeller ohne Getriebe an.',
    note: 'Sie ist aus vielen Stücken gebaut, erhitzt und aufgeschrumpft. Die Kurbelwelle eines Autos ist aus einem Stück.',
    wear: [
      ['Die Strichmarken an den Wangen passen nicht mehr', 'der Schrumpfsitz ist gerutscht.'],
      ['Veränderte Wangenatmung', 'ein verschlissenes Lager oder eine verbogene Welle.'],
    ],
    service: ['Projekthandbuch S50MC-C8: Die Kurbelwelle wiegt 42,0 t.'],
  },
  damper: {
    name: 'Axialschwingungsdämpfer',
    material: 'Stahl',
    what: 'Ein Bund am vorderen Ende der Kurbelwelle, der in einem geteilten, ölgefüllten Gehäuse läuft.',
    purpose:
      'Jede Zündung macht die Welle ein klein wenig kürzer und länger. Öl, das durch eine Drossel gepresst wird, bremst das.',
    note: 'Diese Bewegung geht längs der Welle, nicht um sie herum. Lange, schlanke Kurbeln machen sie in so einem Motor stark.',
    wear: [
      ['Alarm der Schwingungsüberwachung', 'kein Öldruck oder verschlissene Dichtungen.'],
      ['Das vordere Gehäuse zittert', 'der Dämpfer wirkt nicht.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: Bei 5 oder 6 Zylindern ist eine Überwachung der Axialschwingungen vorgeschrieben.',
    ],
  },
  chain: {
    name: 'Nockenwellenkette',
    material: 'Einsatzgehärteter Stahl',
    what: 'Zwei Rollenketten nebeneinander, am hinteren Ende von der Kurbelwelle hinauf zur Nockenwelle.',
    purpose:
      'Sie treiben die Nockenwelle genau so schnell an wie die Kurbelwelle. Diese öffnet die Ventile und betätigt die Einspritzpumpen.',
    note: 'Beim Zweitakter drehen beide Wellen gleich schnell. Ein Viertakter braucht eine Nockenwelle mit halber Drehzahl.',
    wear: [
      ['Ventile und Kraftstoff an allen Zylindern zu spät', 'eine gelängte Kette.'],
      ['Glieder mit Rissen oder steifen Gelenken', 'die Kette ist verschlissen.'],
    ],
    service: [
      'Service-Letter SL09-509: Alle 3.000–4.000 Stunden spannen, eine neue auch nach 500 und 1.500. Richtwert für die Lebensdauer: 96.000 Stunden.',
    ],
  },
  chainwheels: {
    name: 'Kettenräder',
    material: 'Stahl',
    what: 'Zwei Paar gleich große Zahnräder, eines auf der Kurbelwelle und eines auf der Nockenwelle.',
    purpose:
      'Ihre Zähne halten die Kette im Takt, damit Nockenwelle und Kurbelwelle nicht gegeneinander rutschen können.',
    note: 'Alle Räder sind hier gleich groß. Beim Viertakter hat das Rad auf der Nockenwelle doppelt so viele Zähne.',
    wear: [
      ['Hakenförmige oder dünne Zähne', 'eine verschlissene oder lose Kette.'],
      ['Blanke Flanken', 'die Räder fluchten nicht.'],
    ],
    service: [
      'Service-Letter SL09-509: Alle 3.000–4.000 Stunden ansehen. Richtwert für die Lebensdauer: 96.000 Stunden.',
    ],
  },
  tightener: {
    name: 'Kettenspanner',
    material: 'Stahl',
    what: 'Ein Schwenkarm mit einem dritten Kettenrad, gezogen von einer langen Schraube mit Federn.',
    purpose:
      'Er holt das Spiel heraus, wenn die Kette verschleißt, und verhindert, dass beide Ketten auf dem langen freien Stück schwingen.',
    note: 'Er arbeitet nicht von selbst. Die Besatzung spannt die Schraube nach den Marken an den Federn.',
    wear: [
      ['Die Kette schwingt trotz Nachspannens', 'eine gebrochene Feder.'],
      ['Die Marken sind nicht mehr erreichbar', 'die Kette ist zu stark gelängt.'],
    ],
  },
  guidebars: {
    name: 'Führungsschienen & Ölspritzrohre',
    material: 'Stahl mit Gummi',
    what: 'Lange gummibelegte Schienen neben den geraden Strecken der Kette und Rohre, die Öl darauf spritzen.',
    purpose: 'Die Schienen halten die Kette ruhig, und das Öl kühlt und schmiert ihre Rollen und die Räder.',
    note: 'Der Gummi berührt die Kette nur ganz leicht. Tiefe Rillen zeigen, dass sie zu lose ist.',
    wear: [
      ['Tiefe Rillen im Gummi', 'eine lose Kette.'],
      ['Die Kette ist trocken und blau', 'ein verstopftes Spritzrohr.'],
    ],
    service: ['Service-Letter SL09-509: Richtwert für die Lebensdauer der Schienen 32.000 Stunden.'],
  },
  wheel: {
    name: 'Törnrad',
    material: 'Stahlblech',
    what: 'Das große Zahnrad am hinteren Flansch der Kurbelwelle, mit Marken alle zehn Grad.',
    purpose:
      'Über dieses Rad bewegt die Törnmaschine den Motor, und Sensoren zählen seine Zähne, um die Drehzahl zu messen.',
    note: 'Es ist kein Schwungrad: Sechs schwere Kurbeln und der Propeller halten den Motor schon ruhig in Gang.',
    wear: [
      ['Abgebrochener Zahn', 'die Törnmaschine war eingerückt, während sich die Welle drehte.'],
      ['Lose Schrauben am Flansch', 'verlorene Vorspannung.'],
    ],
  },
  turninggear: {
    name: 'Törnmaschine',
    material: 'Elektromotor mit Getriebe',
    what: 'Ein Elektromotor mit Getriebe neben dem Törnrad. Sein Ritzel lässt sich in die Zähne schieben.',
    purpose:
      'Sie dreht den ganzen Motor sehr langsam, damit die Besatzung für Prüfung und Reparatur an jede Kurbel kommt.',
    note: 'Ist sie eingerückt, sperrt ein Schalter die Anlassluft. Ein Start würde sie sonst abreißen.',
    wear: [
      ['Der Start bleibt gesperrt', 'das Ritzel ist noch im Eingriff, oder sein Schalter ist verrutscht.'],
      ['Der Motorschutz löst aus', 'eine Tür, ein Werkzeug oder eine Bremse hält den Motor noch fest.'],
    ],
    service: ['Projekthandbuch S50MC-C8: Der Motor hat 2,6 kW bei 440 V und 60 Hz.'],
  },
} satisfies Partial<ShipText['parts']>;
