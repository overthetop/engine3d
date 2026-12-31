import type { AudiText } from '../../catalog';

export const ancillaries = {
  coolantmodule: {
    name: 'Kühlmittelmodul',
    material: 'Kunststoff',
    what: 'Ein Gehäuse auf der Einlassseite für die Kühlmittelpumpe und zwei Drehschieber.',
    purpose:
      'Es ersetzt den üblichen Thermostat. Das Steuergerät stellt jede Temperatur zwischen 85 °C und 107 °C ein und lässt das Kühlmittel nach einem Kaltstart stehen.',
    note: 'Fallen die Schieber aus, öffnet bei 113 °C ein Notthermostat mit Wachs. Die Drehzahl ist dann auf 4.000/min begrenzt.',
    wear: [
      ['Pfütze oder rosa Kruste unter dem Saugrohr', 'Pumpe oder Dichtung undicht.'],
      ['Motor wird langsam warm oder zu heiß', 'ein Drehschieber klemmt.'],
    ],
    service: [
      'Das Kühlsystem fasst etwa 10 Liter: G13, gemischt mit destilliertem Wasser (Audis Tabelle von 2017).',
      'Audi: Pumpe und Gehäuse nicht zusammen ersetzen. Zuerst das Leck finden und nur das undichte Teil ersetzen (Mitteilung 2052657).',
    ],
  },
  rotaryvalves: {
    name: 'Drehschieber',
    material: 'Kunststofftrommeln mit Fenstern',
    what: 'Zwei Trommeln im Modul, eine hinter der anderen.',
    purpose: 'Fenster darin öffnen oder schließen die Wege zu Kühler, Heizung, Ölkühler und Block.',
    note: 'Ein kleines Laternenzahnrad koppelt die beiden Trommeln, deshalb genügt ein Motor für zwei Schieber.',
    wear: [
      ['Heizung bleibt kalt', 'eine Trommel klemmt.'],
      ['Lüfter läuft nach jeder Fahrt', 'Kühlmittel kommt nicht zum Kühler.'],
    ],
    service: ['Nach dem Abstellen kann das Kühlmittel noch bis zu 15 Minuten weiterfließen (920243).'],
  },
  valveactuator: {
    name: 'Drehschiebersteller N493',
    material: 'Kunststoff, Elektromotor',
    what: 'Ein flacher Kasten am Modul mit Motor, Zahnrädern und Platine.',
    purpose: 'Er dreht die Drehschieber und misst ihren Winkel. Das Steuergerät gibt ihm das Ziel vor.',
    note: 'Der Geber meldet seinen Winkel als digitale Nachricht namens SENT, nicht als Spannung.',
    wear: [
      ['Fehlercode für die Motortemperatur', 'Motor oder Zahnräder sind verschlissen.'],
      ['Motor wird zu heiß', 'die Trommeln drehen sich nicht.'],
    ],
    service: ['Stecker: Pin 1 Gebermasse, Pin 2 Signal, Pin 3 Geberversorgung 5 V, Pin 4 Minus, Pin 5 Plus (920243).'],
  },
  pumpwheel: {
    name: 'Kühlmittelpumpe',
    material: 'Kunststoffrad, Stahlwelle',
    what: 'Ein Deckel mit Welle, Dichtung und Flügelrad. Er schließt das Modul zum Getriebe hin.',
    purpose:
      'Sie drückt das Kühlmittel durch Block, Zylinderkopf, Turbo und Kühler, sobald der Motor dreht und die Drehschieber es durchlassen.',
    note: 'Man kann sie ohne das Gehäuse ersetzen. Eine kleine Leckbohrung zeigt, ob ihre Dichtung undicht ist.',
    wear: [
      ['Kühlmittel aus der Leckbohrung', 'die Wellendichtung ist verschlissen.'],
      ['Heulen mit der Motordrehzahl', 'verschlissenes Lager.'],
    ],
    service: [
      'Audi: Nur ersetzen, wenn Kühlmittel aus der Leckbohrung kommt. Immer eine neue Dichtung nehmen (Mitteilung 2052657).',
    ],
  },
  pumpbelt: {
    name: 'Riemen der Kühlmittelpumpe',
    material: 'Zahnriemen aus Gummi, zwei Räder',
    what: 'Ein kleiner Zahnriemen hinten am Block.',
    purpose: 'Er treibt die Kühlmittelpumpe vom hinteren Ende einer Ausgleichswelle an.',
    note: 'Deshalb hängt die Pumpe nicht am Keilrippenriemen vorn. Er muss trocken laufen, ohne Öl und Kühlmittel.',
    wear: [
      ['Motor überhitzt plötzlich', 'gerissener Riemen oder fehlende Zähne.'],
      ['Zirpen hinten', 'der Riemen ist nass geworden.'],
    ],
  },
  beltcover: {
    name: 'Abdeckung des Pumpenriemens',
    material: 'Kunststoff',
    what: 'Ein kleiner Deckel über dem Zahnriemen, direkt vor dem Schwungrad.',
    purpose: 'Er hält Schmutz, Öl und Finger vom Riemen fern, der nass bald versagen würde.',
    note: 'Zwischen ihm und dem Schwungrad ist wenig Platz. An der Getriebeseite des Motors ist es also eng.',
    wear: [
      ['Kratzendes Geräusch', 'der Deckel ist lose und streift am Rad.'],
      ['Riemen nass von Öl', 'der Deckel war gerissen oder fehlte.'],
    ],
  },
  ribbedbelt: {
    name: 'Keilrippenriemen',
    material: 'Gummi mit Fasern',
    what: 'Der Riemen vorn, mit langen Rippen auf der Innenseite.',
    purpose: 'Er treibt von der Kurbelwelle aus die Lichtmaschine und den Klimakompressor an.',
    note: 'Die Lenkhilfe ist elektrisch, und die Kühlmittelpumpe hat ihren eigenen Riemen. Dieser hat es also leicht.',
    wear: [
      ['Quietschen nach dem Start', 'verschlissener Riemen oder schwacher Spanner.'],
      ['Batterielampe und heißer Geruch', 'der Riemen rutscht oder ist gerissen.'],
    ],
    service: [
      'Alle 80.000 Meilen (128.000 km) prüfen und bei Bedarf ersetzen (Audi USA, 2017).',
      'Die Laufrichtung markieren, wenn er wieder verwendet werden soll.',
    ],
  },
  tensioner: {
    name: 'Riemenspanner',
    material: 'Aluminiumarm, Feder, Rolle',
    what: 'Eine Rolle an einem federbelasteten Arm, am Aggregatehalter verschraubt.',
    purpose: 'Die Feder drückt die Rolle auf den Rücken des Riemens, damit er nicht rutscht.',
    note: 'Er stellt sich selbst nach. Der Ansatz für sein Werkzeug und seine genaue Form fehlen hier.',
    wear: [
      ['Riemen flattert', 'schwache Feder oder schwacher Dämpfer im Arm.'],
      ['Brummen vorn', 'verschlissenes Lager in der Rolle.'],
    ],
  },
  alternator: {
    name: 'Lichtmaschine',
    material: 'Aluminium, Kupferwicklungen',
    what: 'Der Generator vorn auf der Einlassseite.',
    purpose: 'Er versorgt das Bordnetz und lädt die Batterie.',
    note: 'Das Steuergerät gibt seine Spannung vor und lässt ihn mehr laden, wenn das Auto langsamer wird. Ort und Form sind hier geschätzt.',
    wear: [
      ['Batterielampe', 'verschlissene Kohlen, Riemen oder Regler.'],
      ['Heulen, das sich mit dem Licht ändert', 'defekte Diode oder defektes Lager.'],
    ],
    service: ['Zuerst die Batterie abklemmen: Das dicke Kabel steht immer unter Strom.'],
  },
  compressor: {
    name: 'Klimakompressor',
    material: 'Aluminium, Kolben im Inneren',
    what: 'Das untere Gerät am Riemen, unter der Lichtmaschine.',
    purpose:
      'Er verdichtet das Kältemittel, das das Auto kühlt. Das Gas gibt seine Wärme vorn im Auto ab und wird kalt, wenn es sich ausdehnt.',
    note: 'Eine schwenkbare Scheibe ändert den Hub seiner Kolben. Ort und Form sind hier geschätzt.',
    wear: [
      ['Klimaanlage kühlt nicht', 'zu wenig Kältemittel oder defektes Ventil.'],
      ['Brummen vorn', 'verschlissenes Lager in der Riemenscheibe.'],
    ],
    service: [
      'Für Arbeiten am Motor mit angeschlossenen Schläuchen zur Seite binden. Den Kältemittelkreis dürfen nur geschulte Personen öffnen.',
    ],
  },
  starter: {
    name: 'Anlasser',
    material: 'Elektromotor mit Planetengetriebe',
    what: 'Ein kleiner, starker Elektromotor neben dem Schwungrad, auf der Auslassseite. An ihm sitzt ein Magnetschalter mit dicken Anschlüssen.',
    purpose:
      'Der Magnetschalter schiebt ein kleines Zahnrad in die Zähne des Schwungrads und schließt den Hauptkontakt. Dann dreht der Elektromotor den Motor mit etwa 250 U/min, bis er selbst läuft, und das kleine Rad zieht sich zurück.',
    note: 'In Autos, die an der Ampel abschalten, startet er den Motor viel öfter als früher. Darum hat er stärkere Lager, Bürsten und Zahnräder.',
    wear: [
      ['Nur ein Klicken', 'schwache Batterie oder verschlissene Kontakte im Magnetschalter.'],
      ['Surren, ohne den Motor zu drehen', 'das kleine Zahnrad greift nicht ein.'],
    ],
  },
  harness: {
    name: 'Kabelbaum',
    material: 'Kupferleitungen, Kunststoffhülle, abgedichtete Stecker',
    what: 'Gebündelte Leitungen, die 41 Sensoren, Ventile, Spulen und Motoren mit dem Steuergerät verbinden. Zweige laufen über die Spulen, am Turbolader entlang und über und unter den Einlasskanälen.',
    purpose:
      'Er bringt die Signale zum Steuergerät und trägt dessen Befehle in Tausendstelsekunden zurück. Die Batteriekabel von Anlasser und Generator sind viel dicker, denn dort können Hunderte Ampere fließen.',
    note: 'Allein die acht Magnete für den Ventilhub brauchen sechzehn Leitungen. Darum hat dieser kleine Motor mehr Stecker als der BMW mit sechs Zylindern. Im Auto sitzt das Steuergerät in einem Kasten in der Nähe. Hier ist es hinten am Zylinderkopf gezeigt.',
    wear: [
      ['Fehlercode für einen gesunden Sensor', 'korrodierter Kontakt oder ein Bruch der Leitung in ihrer Isolierung'],
      ['Aussetzer bei feuchtem Wetter', 'Wasser in einem Stecker mit beschädigter Dichtung'],
      ['Mehrere Fehler zugleich', 'lockerer Massepunkt oder ein durchgescheuerter Zweig'],
    ],
  },
} satisfies Partial<AudiText['parts']>;
