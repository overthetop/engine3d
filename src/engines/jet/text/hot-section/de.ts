import type { JetText } from '../../catalog';

export const hotSection = {
  combcase: {
    name: 'Brennkammergehäuse',
    material: 'Geschmiedete Nickellegierung',
    what: 'Die starke Hülle zwischen Verdichter und Turbine. Ein sich weitender Kanal vorn bremst die Luft ab.',
    purpose:
      'Es hält den vollen Druck des Triebwerks und trägt die Last zwischen vorn und hinten. Die Kraftstoffdüsen sind daran verschraubt.',
    note: 'Die Wand bleibt viel kühler als die Flamme, weil Druckluft zwischen ihr und der Brennkammer strömt.',
    wear: [
      ['Risse an einem Gewindeloch', 'Ermüdung durch Hitze und Druck bei jedem Flug.'],
      ['Heiße Stelle außen', 'ein beschädigtes Flammrohr lässt die Flamme zu nah heran.'],
    ],
  },
  ps3line: {
    name: 'PS3-Leitung',
    material: 'Stahlrohr',
    what: 'Ein dünnes Rohr vom Brennkammergehäuse zum Triebwerksrechner.',
    purpose:
      'Es bringt den Druck hinter dem Verdichter zu einem Sensor im Rechner. Daraus berechnet dieser, wie viel Kraftstoff sicher ist.',
    note: 'Eine lose Verschraubung an diesem Rohr hat schon Triebwerke im Flug stillgelegt. Der Rechner sieht dann zu wenig Druck und drosselt den Kraftstoff.',
    wear: [
      ['Schubverlust ohne Schaden', 'undichte Verschraubung oder Eis in der Leitung.'],
      ['Träges Beschleunigen', 'Wasser im Rohr.'],
    ],
    service: [
      'FAA AD 2001-02-12 für frühe Triebwerke: Verbindung 1 mit 140 in-lb (15,8 Nm), Verbindungen 3, 5 und 6 mit 285 in-lb (32,2 Nm), Verbindung 4 mit 100 in-lb (11,3 Nm) anziehen.',
      'Gleiche AD, Verbindung 2: von Hand prüfen, ob sie lose ist. Nur dann mit 285 in-lb (32,2 Nm) anziehen. Die Leitung gegen Verdrehen halten.',
    ],
  },
  liner: {
    name: 'Flammrohr der Brennkammer',
    material: 'Kobalt- oder Nickellegierung, Keramikschicht',
    what: 'Zwei dünne Ringe, einer im anderen. Im Raum dazwischen verbrennt der Kraftstoff.',
    purpose:
      'Nur ein Teil der Luft nährt die Flamme. Der Rest tritt durch die Löcher ein, kühlt die Wände und mischt sich mit dem heißen Gas.',
    note: 'Die Flamme ist heißer als der Schmelzpunkt des Metalls. Nur Luftfilm und Beschichtung halten die Wände am Leben.',
    wear: [
      ['Risse zwischen den Löchern', 'viele Wechsel von heiß und kalt. Das Handbuch nennt Grenzen.'],
      ['Verbrannte oder fehlende Schicht', 'eine schlechte Kraftstoffdüse.'],
    ],
  },
  dome: {
    name: 'Brennkammerkopf',
    material: 'Nickellegierung, Hitzeschilde',
    what: 'Die Stirnwand der Brennkammer, mit einem Drallerzeuger für jede Kraftstoffdüse.',
    purpose:
      'Die Drallerzeuger drehen die Luft um den Kraftstoffnebel. Dahinter entsteht eine ruhige Zone, in der die Flamme sich hält.',
    note: 'Bei so starkem Wind ginge eine Flamme sonst sofort aus. Ein Campingkocher hat aus demselben Grund eine Kappe.',
    wear: [
      ['Verbranntes Hitzeschild', 'eine Düse sprüht zur Seite.'],
      ['Schlechtes Anspringen', 'verschlissene Drallerzeuger oder Ölkohle daran.'],
    ],
  },
  hptnozzle: {
    name: 'Leitapparat der Hochdruckturbine',
    material: 'Einkristall-Nickellegierung N5, beschichtet',
    what: 'Ein Ring hohler Leitschaufeln direkt hinter der Flamme.',
    purpose:
      'Er beschleunigt das Gas und lenkt es seitlich auf die Turbinenschaufeln. Ihn trifft das heißeste Gas im ganzen Triebwerk.',
    note: 'Aus kleinen Löchern strömt Luft und legt einen kühlen Film um jede Schaufel. Ohne ihn würden sie in Sekunden schmelzen.',
    wear: [
      ['Verbrannte Hinterkanten', 'verstopfte Kühllöcher, oft durch Asche oder Wüstenstaub.'],
      ['Weniger Schub bei gleicher Temperatur', 'die Kanäle haben sich durch Verschleiß geweitet.'],
    ],
    service: [
      'GE-Mitteilung von 1997: Schaufeln und Leitapparat dieser Turbine sind aus der Einkristall-Legierung N5.',
    ],
  },
  hptinnerseal: {
    name: 'Innere feste Turbinendichtung',
    material: 'Nickellegierung, Wabe',
    what: 'Ein fester Ring innen im Leitapparat. Seine Innenseite ist eine Wabe aus dünnem Blech.',
    purpose:
      'Die Zähne der drehenden vorderen Dichtung laufen dicht über der Wabe. Zusammen halten sie die Kühlluft dort, wo sie gebraucht wird.',
    note: 'Berührt ein Zahn die Wabe, schneidet er eine Rille in das weiche Blech und bleibt selbst scharf.',
    wear: [
      ['Stücke der Wabe fehlen', 'eine schlechte Lötung. Das kann die drehende Dichtung reißen lassen.'],
      ['Höhere Abgastemperatur', 'eine verschlissene Dichtung vergeudet Kühlluft.'],
    ],
    service: [
      'FAA AD 2023-05-05: Betroffene Dichtungen sind beim nächsten Werkstattbesuch zu ersetzen. Hat sich die Wabe gelöst, auch die drehende vordere Dichtung, die Turbinenschaufeln und Kugellager Nr. 3.',
      'FAA-Vorschlag FR 2026-18752: vordere Dichtung mit dem Boroskop prüfen, spätestens alle 800 Zyklen wieder. Prüfen, ob er inzwischen gilt.',
    ],
  },
  hptshroud: {
    name: 'Mantelring der Hochdruckturbine',
    material: 'Nickellegierung, Keramik',
    what: 'Ein Ring aus Segmenten um die Spitzen der Turbinenschaufeln.',
    purpose:
      'Er schließt den Spalt an den Spitzen. Luft aus dem Verdichter bestimmt seine Temperatur und damit seinen Durchmesser.',
    note: 'Hier zählt ein Zehntelmillimeter. Durch einen größeren Spalt strömt heißes Gas ungenutzt, und der Verbrauch steigt.',
    wear: [
      ['Abgastemperatur nahe der Grenze', 'abgenutzte Fläche, also ein größerer Spalt.'],
      ['Verbranntes Segment', 'heiße Strähne einer schlechten Kraftstoffdüse.'],
    ],
  },
  hptfrontshaft: {
    name: 'Vordere Welle der Hochdruckturbine',
    material: 'Geschmiedete Nickellegierung',
    what: 'Ein kurzes, weites Rohr zwischen Turbinenscheibe und Verdichter.',
    purpose:
      'Sie trägt die ganze Leistung der Turbine nach vorn zum Verdichter und macht aus beiden einen steifen Rotor.',
    note: 'Sie ist kurz und dick, denn sie überträgt weit mehr Leistung als alle Automotoren auf dieser Seite zusammen.',
    wear: [
      ['Spuren am Flansch', 'ungleich angezogene Schrauben.'],
      ['Vibration im Takt der Kerndrehzahl', 'die Verbindung hat sich verschoben.'],
    ],
  },
  hptfrontseal: {
    name: 'Vordere drehende Turbinendichtung',
    material: 'Geschmiedete Nickellegierung',
    what: 'Eine Scheibe mit scharfen Zähnen vor der Turbinenscheibe. Sie dreht sich mit ihr.',
    purpose: 'Sie leitet Kühlluft in die Schaufeln und hält das heiße Gas aus dem Raum vor der Scheibe fern.',
    note: 'Sie sieht einfach aus, ist aber so kritisch wie die Scheibe. Risse hier führten zu mehreren FAA-Anweisungen.',
    wear: [
      ['Risse an den Zähnen', 'Hitze durch Reiben an gelöster Wabe.'],
      ['Abgenutzte Zähne', 'Kontakt mit der festen Dichtung.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen, die Bohrung mit Wirbelstrom und die Schraubenlöcher mit gezielter Farbprüfung (Handbuch 72-52-03).',
      'FAA AD 2021-16-08: Betroffene Dichtungen, die an eine andere Scheibe gebaut wurden, mussten vor 6.500 Zyklen heraus.',
    ],
  },
  hptdisk: {
    name: 'Scheibe der Hochdruckturbine',
    material: 'Geschmiedete Nickellegierung',
    what: 'Eine dicke Scheibe mit tannenbaumförmigen Nuten im Rand.',
    purpose:
      'Sie hält die Turbinenschaufeln gegen sehr starken Zug nach außen und gibt ihre Kraft an die Wellen weiter.',
    note: 'In der Mitte ist sie am dicksten, weil dort die Last am größten ist. Der Rand ist heiß, die Mitte muss kühl bleiben.',
    wear: [
      ['Risse in Nut oder Bohrung', 'Ermüdung. Die Scheibe wird verschrottet.'],
      ['Verfärbter Rand', 'zu wenig Kühlluft.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen, die Bohrung mit Wirbelstrom (Handbuch 72-52-02).',
    ],
  },
  hptblades: {
    name: 'Schaufeln der Hochdruckturbine',
    material: 'Einkristall-Nickellegierung N5, beschichtet',
    what: 'Eine Reihe kurzer, hohler Schaufeln mit feinen Kühllöchern.',
    purpose: 'Sie holen die Leistung für den Verdichter aus dem heißesten Gas und machen daraus Drehung.',
    note: 'Jede Schaufel ist ein einziger Kristall. Ohne Korngrenzen dehnt sie sich kaum, selbst wenn sie glüht.',
    wear: [
      [
        'Abgastemperatur nahe der Grenze',
        'abgenutzte Spitzen. Oft entscheidet das, wann das Triebwerk in die Werkstatt muss.',
      ],
      ['Beschichtung blättert ab', 'Hitze und Salz. Mit dem Boroskop sichtbar.'],
    ],
    service: [
      'GE-Mitteilung von 1997: Schaufeln aus der Einkristall-Legierung N5, mit dreidimensional berechneter Form.',
    ],
  },
  hptrearshaft: {
    name: 'Hintere Welle der Hochdruckturbine',
    material: 'Geschmiedete Nickellegierung',
    what: 'Eine kurze Hohlwelle, hinten an die Turbinenscheibe geschraubt.',
    purpose: 'Sie trägt das hintere Ende des Kernrotors. Ihr Lager sitzt zwischen ihr und der langen Welle des Fans.',
    note: 'So stützt sich der Kernrotor hier nicht auf das Gehäuse, sondern auf die andere Welle. Das spart einen Rahmen an der heißesten Stelle.',
    wear: [
      ['Verschlissener Lagersitz', 'ein beschädigtes Lager Nr. 4.'],
      ['Verkoktes Öl', 'heiß abgestellt, ohne Zeit zum Abkühlen.'],
    ],
    service: [
      'FAA AD 2024-06-09: Gelistete Wellen müssen ersetzt werden, weil elektrische Funken sie beschädigt haben können.',
    ],
  },
  bearing4: {
    name: 'Lager Nr. 4',
    material: 'Gehärteter Stahl',
    what: 'Ein Rollenlager zwischen den beiden Wellen, hinter der Hochdruckturbine.',
    purpose: 'Es trägt den Kernrotor hinten. Seine beiden Ringe drehen sich, mit verschiedenen Drehzahlen.',
    note: 'Ein solches Lager zwischen zwei Wellen ist anderswo selten. Es spart Gewicht, ist aber schwer erreichbar.',
    wear: [
      ['Späne im hinteren Ölweg', 'Verschleiß an Rollen oder Laufbahnen.'],
      ['Vibration bei beiden Drehzahlen', 'ein beschädigtes Lager.'],
    ],
    service: [
      'FAA AD 2001-11-05: Verdächtige Lager mussten ersetzt werden. Bis dahin wurden die Melder öfter geprüft, und je Flugzeug war nur ein solches Triebwerk erlaubt.',
    ],
  },
} satisfies Partial<JetText['parts']>;
