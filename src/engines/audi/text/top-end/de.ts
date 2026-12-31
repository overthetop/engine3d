import type { AudiText } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Zylinderkopfdichtung',
    material: 'Zwei Lagen Stahl mit Sicken um die Bohrungen',
    what: 'Ein dünnes Blech zwischen Block und Zylinderkopf mit vier großen Löchern für die Bohrungen und kleinen für Kühlmittel und Öl.',
    purpose:
      'Sie hält Verbrennungsgas, Kühlmittel und Öl getrennt. Zehn Schrauben pressen sie zusammen. Um jede Bohrung läuft eine erhabene Sicke, die wie eine Feder wirkt. So bleibt sie dicht, auch wenn der Druck den Kopf ein wenig anhebt.',
    note: 'Zwischen zwei Bohrungen bleiben nur 5,5 mm Metall, und der Ladedruck belastet diesen Streifen zusätzlich. Ein Motor, der einmal überhitzt war, versagt meist zuerst an dieser Stelle.',
    wear: [
      ['Weißer Rauch und sinkender Kühlmittelstand', 'Kühlmittel läuft in einen Zylinder.'],
      ['Rauer Lauf auf zwei benachbarten Zylindern', 'die Dichtung ist zwischen ihnen durchgebrannt.'],
    ],
    service: ['Zwei Lagen Metall (920243). Nur einmal verwenden.'],
  },
  headbolts: {
    name: 'Zylinderkopfschrauben',
    material: 'Hochfester Stahl',
    what: 'Zehn lange Schrauben, die durch den Kopf bis in den Block reichen.',
    purpose: 'Sie pressen die Dichtung zusammen und halten den Kopf gegen den Druck der Verbrennung.',
    note: 'Sie sitzen unter den Nockenwellen, die deshalb zuerst herausmüssen. Ihre Länge ist hier geschätzt.',
    wear: [
      ['Kühlmittel oder Öl an der Fuge', 'Schrauben nicht in der richtigen Reihenfolge angezogen.'],
      ['Gebrochene Schraube', 'eine alte wurde wieder benutzt.'],
    ],
    service: [
      'Volkswagen nummeriert sie beim Schwestermotor von 1 bis 10 und ersetzt alle Schrauben, die nach Drehwinkel angezogen werden.',
    ],
  },
  head: {
    name: 'Zylinderkopf',
    material: 'Aluminiumguss mit eingegossenem Abgaskrümmer',
    what: 'Das Gussteil aus Aluminium über dem Block. Es trägt 16 Ventile, vier Zündkerzen und vier Einspritzventile. Der Abgaskrümmer gehört dazu: Alle vier Kanäle enden in einem Flansch.',
    purpose:
      'Seine Unterseite bildet die Dächer der Brennräume. Die Kanäle der Zylinder 1 und 4 vereinen sich im Gussteil, ebenso die von 2 und 3. So stört ein Druckstoß nicht den nächsten.',
    note: 'Kühlmittel umströmt die Abgaskanäle. Es kühlt das Gas vor dem Turbolader, darum braucht der Motor bei Volllast keinen zusätzlichen Kraftstoff zum Kühlen. Nach dem Kaltstart wärmt dieselbe Hitze den Motor schnell auf.',
    wear: [
      ['Kühlmittel im Öl oder Öl im Kühlmittel', 'ein Riss oder eine undichte Dichtung.'],
      [
        'Ruckeln und rauer Leerlauf im kalten Zustand',
        'Ablagerungen an den Einlassventilen, die kein Benzin abwäscht.',
      ],
    ],
    service: [
      'Schwestermotor: Volkswagen nimmt Haube, Nockenwellen und Turbo ab, bevor die zehn Kopfschrauben gelöst werden.',
    ],
  },
  intakevalves: {
    name: 'Einlassventile',
    material: 'Gehärteter Stahl',
    what: 'Acht Ventile, zwei je Zylinder. Sie sind größer als die auf der Auslassseite.',
    purpose: 'Sie lassen die verdichtete Luft herein. Der Kraftstoff wird an ihnen vorbei in den Zylinder gespritzt.',
    note: 'Kein Benzin wäscht sie je ab, deshalb wächst auf ihrer Rückseite Kohle aus Ölnebel.',
    wear: [
      ['Ruckeln und unrunder kalter Leerlauf', 'Kohle auf den Ventilen.'],
      ['Aussetzer in einem Zylinder', 'ein Ventil schließt nicht ganz.'],
    ],
  },
  exhaustvalves: {
    name: 'Auslassventile',
    material: 'Zwei Stähle, hohl, mit Natrium gefüllt',
    what: 'Acht Ventile, die das heiße Gas hinauslassen. Ihre Schäfte sind hohl.',
    purpose: 'Das Natrium darin schmilzt und schwappt auf und ab. Es trägt Wärme vom Ventilteller in den Schaft.',
    note: 'Audi verwendet sie, weil diese Version 252 PS leistet. Die Ventile öffnen 10 mm weit.',
    wear: [
      ['Wenig Kompression in einem Zylinder', 'ein verbranntes Ventil.'],
      ['Klappern und Leistungsverlust', 'gebrochene Feder oder verbogenes Ventil.'],
    ],
    service: ['Den Schaft nie aufschneiden oder aufschleifen: Natrium brennt, wenn es auf Wasser trifft.'],
  },
  springs: {
    name: 'Ventilfedern',
    material: 'Federstahl',
    what: 'Eine Feder an jedem der 16 Ventile, unter einem kleinen Teller.',
    purpose:
      'Sie schließen die Ventile und halten die Rolle am Nocken. Ohne sie würden die Ventile bei hoher Drehzahl flattern.',
    note: 'Diese Generation hat schwächere Federn als zuvor, weil die Schlepphebel leichter sind. Das spart Kraftstoff.',
    wear: [
      ['Aussetzer bei hoher Drehzahl', 'müde oder gebrochene Feder.'],
      ['Klappern im Zylinderkopf', 'eine Feder ist gerissen.'],
    ],
  },
  fingers: {
    name: 'Rollenschlepphebel und Abstützelemente',
    material: 'Gepresster Stahl, Nadellager',
    what: '16 kleine Hebel zwischen Nocken und Ventil, jeder auf einer Stütze, die sich mit Öl füllt.',
    purpose:
      'Der Nocken drückt auf die Rolle, und der Hebel öffnet das Ventil. Die Stütze gleicht mit Öldruck alles Spiel aus.',
    note: 'Ventilspiel muss man hier nie einstellen. Beim BMW S54 macht das ein Mechaniker mit Plättchen.',
    wear: [
      ['Ticken in den ersten Sekunden nach dem Start', 'eine Stütze hat ihr Öl verloren.'],
      ['Ticken, das bleibt', 'verschlissene Rolle oder verschlissener Nocken.'],
    ],
    service: ['Jeden Hebel wieder auf sein eigenes Ventil und seine eigene Stütze setzen.'],
  },
  intakecam: {
    name: 'Einlassnockenwelle',
    material: 'Hohle Stahlwelle',
    what: 'Die Welle über den Einlassventilen, mit zwei Nocken je Zylinder.',
    purpose:
      'Sie dreht halb so schnell wie die Kurbelwelle und öffnet die Einlassventile. Ein Ring vorn zeigt dem Geber ihre Stellung.',
    note: 'Diese ist einfach gebaut. Bei der Version des Motors mit B-Zyklus sitzen die verschiebbaren Stücke hier und nicht auf der Auslassseite.',
    wear: [
      ['Ticken mit halber Motordrehzahl', 'verschlissener Nocken.'],
      ['Langes Anlassen', 'der Ring für den Geber ist beschädigt.'],
    ],
    service: ['Beim Schwestermotor lassen sich die Nockenwellen herausheben, sobald die Haube ab ist.'],
  },
  exhaustcam: {
    name: 'Auslassnockenwelle mit Valvelift',
    material: 'Stahlwelle, vier Schiebestücke',
    what: 'Die Welle über den Auslassventilen. Vier Stücke mit zwei Sätzen Nocken können auf ihr gleiten.',
    purpose:
      'Ein Stift fällt in eine Spiralnut, und die drehende Welle verschiebt das Stück selbst. Dann öffnet ein niedrigerer Nocken die Ventile.',
    note: 'Audi nennt das Valvelift-System. Bei niedriger Drehzahl stört das Abgas eines Zylinders dann nicht mehr den nächsten.',
    wear: [
      ['Leistung fällt ab, Fehlercode für den Valvelift', 'ein Schiebestück oder ein Steller klemmt.'],
      ['Niedriger Kraftstoffdruck', 'verschlissener Nocken der Hochdruckpumpe.'],
    ],
    service: ['An ihrem hinteren Ende treibt sie auch die Vakuumpumpe und die Hochdruckpumpe an.'],
  },
  cover: {
    name: 'Zylinderkopfhaube',
    material: 'Aluminium-Druckguss',
    what: 'Der Deckel über den Nockenwellen und zugleich die obere Hälfte ihrer Lager.',
    purpose:
      'Sie hält die Nockenwellen gegen die Ventilfedern unten und das Öl im Motor. Die Zündspulen stehen in der Rinne in ihrer Mitte.',
    note: 'Bei anderen Motoren nimmt man diesen Deckel schnell ab. Hier sind die Nockenwellen nicht mehr gehalten, sobald er lose ist.',
    wear: [
      ['Geruch nach verbranntem Öl', 'Dichtmittel undicht, Öl läuft auf heiße Teile.'],
      ['Nockenwelle nach einer Reparatur schwergängig', 'Schmutz oder zu viel Dichtmittel in den Lagern.'],
    ],
    service: ['Stahlschrauben und Flüssigdichtmittel, keine Dichtung (920243).'],
  },
  liftactuators: {
    name: 'Valvelift-Steller F366–F373',
    material: 'Magnetspulen mit Stahlstiften',
    what: 'Acht Magnete auf der Auslassseite der Haube, zwei je Zylinder.',
    purpose:
      'Jeder schießt einen Stift in die Nut eines Schiebestücks. Der eine schaltet auf den hohen Nocken, der andere zurück.',
    note: 'Die Nut drückt den Stift von selbst zurück. Dabei entsteht eine kleine Spannung, und das Steuergerät weiß, dass das Umschalten geklappt hat.',
    wear: [
      ['Fehlercode für einen Zylinder', 'schwacher Steller oder klemmendes Schiebestück.'],
      ['Öl unter einem Steller', 'seine Dichtung ist undicht.'],
    ],
    service: [
      'F366 bis F373 sitzen bei dieser Version auf der Auslassseite, bei der mit B-Zyklus auf der Einlassseite (920163).',
    ],
  },
  separator: {
    name: 'Ölabscheider',
    material: 'Gespritzter Kunststoff',
    what: 'Ein flacher schwarzer Kasten oben auf dem Motor. Er enthält enge, gewundene Kanäle, eine breite Membran und zwei Ausgänge für das gereinigte Gas.',
    purpose:
      'Etwas Gas strömt immer an den Kolbenringen vorbei und nimmt Ölnebel mit. Die Kanäle verwirbeln das Gas, das Öl prallt an die Wände und läuft zurück. Das Gas wird im Motor noch einmal verbrannt.',
    note: 'Ein Turbomotor braucht zwei Wege: ins Saugrohr, solange dort Unterdruck herrscht, und zum Eingang des Turboladers bei Ladedruck. Ventile im Inneren wählen den richtigen.',
    wear: [
      ['Pfeifen im Leerlauf, Öldeckel lässt sich schwer abheben', 'die Membran ist gerissen und lässt Luft ein.'],
      ['Öl in den Ansaugrohren', 'die Kanäle sind mit Ölschlamm verstopft.'],
    ],
    service: [
      'Das Druckregelventil hält das Kurbelgehäuse 100 mbar unter dem Außendruck (920243).',
      'Schwestermotor: Die Dichtung bei jedem Abnehmen ersetzen.',
    ],
  },
  breather: {
    name: 'Entlüftungsrohre',
    material: 'Kunststoff, Schnellkupplungen',
    what: 'Zwei Rohre vom Ölabscheider, eines zum Turbo und eines zum Saugrohr.',
    purpose: 'Sie führen das gereinigte Gas aus dem Kurbelgehäuse zurück in den Motor, wo es verbrennt.',
    note: 'Bei geringer Last geht das Gas zum Saugrohr. Unter Ladedruck schließen Ventile diesen Weg, und der Turbo saugt das Gas an.',
    wear: [
      ['Unrunder Leerlauf und mageres Gemisch', 'ein gerissenes Rohr zieht Luft.'],
      ['Rohr außen ölig', 'lose Kupplung.'],
    ],
    service: [
      'In den USA wird das Rohr zum Turbo überwacht. Ist es ab, speichert das Steuergerät einen Fehler (920163).',
    ],
  },
  coils: {
    name: 'Zündspulen',
    material: 'Kunststoff, Kupferwicklungen',
    what: 'Vier Spulen, jede auf ihre Zündkerze gesteckt und mit einer Schraube gehalten.',
    purpose: 'Jede macht aus den 12 V des Autos die Hochspannung für den Funken.',
    note: 'Jede Spule hat ihr eigenes Massekabel. Das hält das Signal sauber und die Funken kräftig.',
    wear: [
      ['Schütteln bei Vollgas', 'eine Spule mit einem Riss.'],
      ['Motorlampe blinkt', 'Zündaussetzer. Unverbrannter Kraftstoff kann den Katalysator schmelzen.'],
    ],
    service: ['Gerade nach oben ziehen. Volkswagen nimmt beim Schwestermotor den Abzieher T10530.'],
  },
  plugs: {
    name: 'Zündkerzen',
    material: 'Stahl, Keramik, langes Gewinde',
    what: 'Vier Kerzen in der Mitte der Brennräume, tief unter den Spulen.',
    purpose: 'Kurz bevor der Kolben oben ankommt, springt der Funke über und zündet das Gemisch.',
    note: 'Das lange Gewinde lässt mehr Platz für Kühlmittel um die Kerze. Dichte Ladeluft braucht einen starken Funken, deshalb verschleißen Kerzen hier schneller.',
    wear: [
      ['Aussetzer unter Last', 'der Elektrodenabstand ist zu groß geworden.'],
      ['Unruhiger Kaltstart', 'verschlissene oder nasse Kerze.'],
    ],
    service: ['Alle 40.000 Meilen (64.000 km) oder 6 Jahre ersetzen, je nachdem, was zuerst kommt (Audi USA, 2017).'],
  },
} satisfies Partial<AudiText['parts']>;
