import type { VTwinText } from '../../catalog';

export const drive = {
  stator: {
    name: 'Spulen der Lichtmaschine',
    material: 'Kupferdraht auf Eisen',
    what: 'Ein Kranz aus Spulen, an der linken Gehäusehälfte verschraubt.',
    purpose:
      'Die Magnete drehen sich um ihn, und die Spulen erzeugen Wechselstrom. Ein Regler macht daraus 14 Volt für die Batterie.',
    note: 'Nichts berührt sich, also verschleißt nichts. In den Autos hier treibt ein Riemen die Lichtmaschine an, hier sitzt sie direkt auf der Kurbelwelle.',
    wear: [
      ['Batterie wird leer', 'eine verbrannte Spule oder ein schlechter Stecker am Kurbelgehäuse.'],
      ['Öl am Stecker', 'eine undichte Dichtung.'],
    ],
  },
  rotor: {
    name: 'Rotor der Lichtmaschine',
    material: 'Stahl mit Magneten',
    what: 'Ein Stahltopf mit zehn Magneten am linken Ende der Kurbelwelle.',
    purpose: 'Er dreht sich um die Spulen, und sein Gewicht hilft auch den Schwungscheiben, ruhig zu laufen.',
    note: 'Die Magnete sind so stark, dass sie dir Werkzeug aus der Hand reißen. S&S nennt auch den Distanzring, den die größere Lichtmaschine mit 45 A dahinter braucht.',
    wear: [
      ['Schleifgeräusch', 'ein loser Magnet.'],
      ['Wenig Strom', 'Magnete, die zu heiß wurden.'],
    ],
    service: ['Eine Lichtmaschine mit 45 A braucht den S&S-Distanzring 31-4033, 0,325 Zoll (8,25 mm) dick.'],
  },
  compensator: {
    name: 'Motorritzel & Federpaket',
    material: 'Stahl',
    what: 'Das Ritzel der Primärkette mit gestapelten Federscheiben und einer großen Mutter.',
    purpose: 'Die Federn geben bei jedem Arbeitstakt etwas nach. So spürt die Kette einen sanfteren Zug.',
    note: 'Der Motor drückt zweimal in zwei Umdrehungen, mit langen Pausen. Ohne die Federn träfe jeder Stoß Kette und Getriebe.',
    wear: [
      ['Klopfen auf der Antriebsseite im Leerlauf', 'ermüdete Federn.'],
      ['Lauter Schlag beim Start', 'eine lose Mutter.'],
    ],
  },
  primarychain: {
    name: 'Primärkette',
    material: 'Stahl, zweireihig',
    what: 'Eine Doppelkette, die vom Motor zur Kupplung in Öl läuft.',
    purpose: 'Sie bringt die Leistung zur Kupplung und übersetzt sie in diesem Modell 24 zu 37 ins Langsame.',
    note: 'Bei den Autos hier sitzt das Getriebe direkt an der Kurbelwelle. Hier ist es eine eigene Einheit hinter dem Motor, und diese Kette verbindet beide.',
    wear: [
      ['Klappern aus dem linken Deckel', 'eine lose Kette.'],
      ['Rucken beim Gasgeben', 'eine ungleich gelängte Kette.'],
    ],
    service: ['S&S verlangt, dass Motorritzel und Kupplung auf 0,030 Zoll (0,762 mm) genau fluchten.'],
  },
  chainshoe: {
    name: 'Spannschuh der Kette',
    material: 'Kunststoff auf Stahl',
    what: 'Ein Kunststoffschuh unter dem oberen Trum der Kette, auf einem Halter mit einer Schraube.',
    purpose: 'Er hindert die Kette am Schlagen. Wenn die Kette sich längt, wird er nach oben gesetzt.',
    note: 'Die Steuerketten der Autos haben Spanner, die von selbst nachstellen. Dieser hier wartet auf den Mechaniker.',
    wear: [
      ['Kette schlägt an den Deckel', 'ein verschlissener Schuh.'],
      ['Kette summt', 'zu stramm eingestellt.'],
    ],
  },
  clutch: {
    name: 'Kupplungskorb',
    material: 'Stahl',
    what: 'Ein großes Rad mit Zähnen für die Kette, einem Kranz für den Anlasser und zwölf Fingern.',
    purpose: 'Die Kette dreht ihn ständig. Seine Finger nehmen die belegten Scheiben mit.',
    note: 'Er trägt auch die Zähne, in die der Anlasser greift. Beim Auto sitzen sie an der Schwungscheibe.',
    wear: [
      ['Rupfende Kupplung', 'Kerben in den Fingern.'],
      ['Krachen beim Start', 'verschlissene Zähne am Kranz.'],
    ],
  },
  clutchplates: {
    name: 'Kupplungslamellen',
    material: 'Stahl und Reibbelag',
    what: 'Sieben belegte und sieben blanke Scheiben im Wechsel, von einer Tellerfeder zusammengedrückt.',
    purpose:
      'Zusammengedrückt geben sie die Leistung ans Getriebe weiter. Ziehst du den Hebel, trennen sie sich und laufen in Öl.',
    note: 'Einem Auto genügt eine Scheibe, weil sie viel größer ist. Viele kleine leisten dasselbe auf weniger Raum.',
    wear: [
      ['Motor dreht hoch, das Motorrad nicht', 'verschlissene Beläge.'],
      ['Leerlauf schwer zu finden', 'verzogene Scheiben.'],
    ],
  },
  innerprimary: {
    name: 'Inneres Primärgehäuse',
    material: 'Aluminiumguss',
    what: 'Das Gehäuse hinter der Primärkette. Es ist am Motor und am Getriebe verschraubt.',
    purpose: 'Es hält beide im richtigen Abstand und bewahrt das Öl der Kette.',
    note: 'Werden seine Schrauben angezogen, während Motor und Getriebe nicht fluchten, muss sich etwas verbiegen. Setze es also zuerst an und ziehe deren Füße zuletzt fest.',
    wear: [
      ['Schrauben brechen immer wieder', 'Motor und Getriebe fluchten nicht.'],
      ['Öl zwischen Motor und Gehäuse', 'eine gerissene Dichtung.'],
    ],
  },
  primarycover: {
    name: 'Primärdeckel',
    material: 'Poliertes Aluminium',
    what: 'Der lange Deckel auf der linken Seite, mit einem runden Deckelchen über der Kupplung.',
    purpose:
      'Er schließt den Primärantrieb. Durch die Öffnungen stellst du Kupplung und Kette ein, ohne ihn abzunehmen.',
    note: 'Er ist links das breiteste Teil. Suche nach einem Sturz zuerst hier nach Rissen.',
    wear: [
      ['Öl an der Unterkante', 'eine alte Dichtung.'],
      ['Schleifgeräusch', 'eine Delle, die die Kette berührt.'],
    ],
  },
  gearcase: {
    name: 'Getriebegehäuse',
    material: 'Aluminiumguss',
    what: 'Das eigenständige Getriebe des Motorrads, hinter dem Motor.',
    purpose: 'Es trägt die Wellen in Kugellagern und nimmt den Zug von Kette und Riemen auf.',
    note: 'Es gehört nicht zum S&S-Motor und steht hier nur, damit der Antrieb verständlich wird. Seine Form ist ein Beispiel.',
    wear: [
      ['Öl unter dem Getriebe', 'ein undichter Wellendichtring.'],
      ['Gang springt heraus', 'verschlissene Klauen oder Schaltgabeln.'],
    ],
  },
  gears: {
    name: 'Zahnräder & Wellen',
    material: 'Gehärteter Stahl',
    what: 'Zwei Wellen mit fünf Räderpaaren und eine Walze, die die Schaltgabeln bewegt.',
    purpose:
      'Die Paare drehen sich ständig. Eine Gabel verbindet eines davon mit seiner Welle, und das bestimmt die Übersetzung.',
    note: 'Der Fahrer schaltet die Walze mit dem Fuß, Stufe für Stufe. Einen Gang kann man also nicht überspringen wie im Auto.',
    wear: [
      ['Gang springt unter Last heraus', 'abgerundete Klauen.'],
      ['Heulen in einem Gang', 'Grübchen an den Zähnen.'],
    ],
  },
  pulley: {
    name: 'Riemenscheibe',
    material: 'Stahl, schwarz',
    what: 'Das Zahnrad für den Riemen zum Hinterrad.',
    purpose: 'Es sitzt hinter der Kupplung und gibt die Leistung an den Riemen weiter.',
    note: 'Der Riemen braucht kein Öl und läuft leise. Zum Wechseln muss der ganze Primärantrieb ab, weil die Scheibe dahinter sitzt.',
    wear: [
      ['Quietschen und Ticken', 'ein trockener oder beschädigter Riemen.'],
      ['Zähne sehen wie Haken aus', 'von Sand abgeschliffen.'],
    ],
  },
  starter: {
    name: 'Anlasser',
    material: 'Stahl, Kupferwicklungen',
    what: 'Ein Elektromotor oben auf dem Getriebe, mit seinem Schalter auf dem Rücken.',
    purpose: 'Sein kleines Ritzel rückt in den Kranz der Kupplung ein und dreht den Motor, bis er zündet.',
    note: 'Er muss gegen einen Zylinder mit einem Liter drücken. Dekompressoren und eine kräftige Batterie machen das möglich.',
    wear: [
      ['Nur ein Klicken', 'eine leere Batterie oder verbrannte Kontakte.'],
      ['Er dreht, der Motor nicht', 'ein verschlissenes Ritzel.'],
    ],
  },
  harness: {
    name: 'Kabelbaum',
    material: 'Kupferdraht im Kunststoffrohr',
    what: 'Die Kabel zwischen Motorsteuergerät, Sensoren, Einspritzventilen und Zündspule.',
    purpose:
      'Er bringt die Werte der Sensoren zum Steuergerät und die Befehle zurück. Die Farben folgen dem Schaltplan von S&S.',
    note: 'Ein Motor mit Vergaser braucht nur wenige dieser Kabel. Die Einspritzung braucht sie alle und dazu einen Sensor gegen Umkippen.',
    wear: [
      ['Motor geht bei Schlaglöchern aus', 'ein loser Stecker oder ein durchgescheuertes Kabel.'],
      ['Schlechter Lauf nach dem Einbau', 'Stecker von vorn und hinten vertauscht.'],
    ],
    service: [
      'S&S sichert jeden Stromkreis mit 15 A ab.',
      'Die Kabel von Klopfsensor und Kurbelwellensensor sind verdrillt, etwa 8 Schläge pro Fuß (30 cm).',
      'Halte den Kabelbaum von heißen und bewegten Teilen fern und lass ihm Spiel für die Bewegungen des Motors.',
    ],
  },
} satisfies Partial<VTwinText['parts']>;
