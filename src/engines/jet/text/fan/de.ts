import type { JetText } from '../../catalog';

export const fan = {
  fancase: {
    name: 'Fangehäuse',
    material: 'Aluminium',
    what: 'Der große Ring um den Fan, von Rippen versteift und mit Flanschen an beiden Enden.',
    purpose:
      'Es führt die Luft in den Fan und trägt den Einlauf. Bricht eine Schaufel, muss das Gehäuse sie aufhalten, bevor sie Flügel oder Kabine erreicht.',
    note: 'Im Versuch wird bei voller Drehzahl eine Schaufel abgesprengt, und nichts darf hindurch. Kein Kolbenmotorgehäuse hat eine solche Aufgabe.',
    wear: [
      ['Dellen oder Risse im Ring', 'etwas Hartes ist durch den Fan geflogen.'],
      ['Lose Kästen und Halter', 'Vibration. Auch die Ursache suchen.'],
    ],
    service: [
      'NTSB-Bericht AAR-19/03: Das Gehäuse ist aus Aluminium. Der Einlauf sitzt mit 24 Schrauben am vorderen Flansch A1.',
    ],
  },
  fanlining: {
    name: 'Auskleidung des Fangehäuses',
    material: 'Verbundplatten, Einlaufbelag',
    what: 'Platten mit unzähligen winzigen Löchern und ein weicher Streifen um die Schaufelspitzen.',
    purpose:
      'Die Löcher schlucken Lärm. Den Streifen dürfen die Schaufeln abreiben. So bleibt der Spalt klein, und kein Metall trifft auf Metall.',
    note: 'Ein enger Spalt spart Kraftstoff. Die Zylinderwand eines Kolbenmotors braucht dafür Öl und Ringe.',
    wear: [
      ['Rillen im Streifen', 'die Schaufelspitzen haben gestreift, oft nach einer harten Landung.'],
      ['Lauteres Triebwerk', 'beschädigte oder mit Wasser vollgesogene Platten.'],
    ],
  },
  spinnerfront: {
    name: 'Vorderer Nabenkegel',
    material: 'Aluminium, lackiert',
    what: 'Der schwarze Kegel ganz vorn. Er ist an den Kegel dahinter geschraubt und dreht sich mit dem Fan.',
    purpose: 'Er führt die Luft glatt zu den Schaufelfüßen und schleudert Regen und Hagel nach außen, weg vom Kern.',
    note: 'Die weiße Markierung ist eine Warnung. Sie zeigt Menschen am Boden, dass das Triebwerk läuft, denn am Lärm allein erkennt man es schwer.',
    wear: [
      ['Abgeplatzter Lack an der Spitze', 'Hagel, Sand oder kleine Steine.'],
      ['Vibration nach dem Abbau', 'er sitzt nicht mehr in der alten Stellung.'],
    ],
  },
  spinnerrear: {
    name: 'Hinterer Nabenkegel',
    material: 'Aluminium',
    what: 'Der breitere Kegel zwischen dem vorderen Kegel und der Fanscheibe, mit einem Kranz aus Schrauben.',
    purpose:
      'Er führt die glatte Form bis zu den Plattformen weiter und hindert sie und die Unterlagen am Herausrutschen. Schrauben in seinem Rand wuchten den Fan aus.',
    note: 'Hier beginnt der Ausbau einer Schaufel. Beide Kegel lassen sich am Flügel abnehmen, das Triebwerk bleibt an seinem Platz.',
    wear: [
      ['Vibration nach der Wartung', 'Wuchtschrauben fehlen oder sitzen im falschen Loch.'],
      ['Ausgeschlagene Löcher', 'lose Schrauben oder zu viele Ausbauten.'],
    ],
    service: ['Vor dem Abbau die Stellung beider Kegel und jeder Wuchtschraube markieren.'],
  },
  platforms: {
    name: 'Plattformen der Fanschaufeln',
    material: 'Aluminium',
    what: 'Vierundzwanzig gebogene Platten zwischen den Füßen der Fanschaufeln. Zusammen bilden sie einen glatten Boden für die Luft.',
    purpose:
      'Sie schließen die Lücken zwischen den Schaufeln, damit keine Luft zur Scheibe entweicht, und leiten den Strom in Kern und Nebenstromkanal.',
    note: 'Schaufel und Plattform sind hier getrennt. So braucht die Schaufel keinen eigenen Absatz und wiegt weniger.',
    wear: [
      ['Kratzer an den Kanten', 'die seitlichen Dichtungen sind verschlissen.'],
      ['Klappern beim Drehen von Hand', 'im Stand normal. Bei Drehzahl legen sich die Teile an.'],
    ],
    service: ['NTSB-Bericht AAR-19/03: Auf beiden Seiten jeder Schaufel sitzen Plattformen aus Aluminium.'],
  },
  fanblades: {
    name: 'Fanschaufeln',
    material: 'Titanlegierung Ti-6-4, beschichtete Füße',
    what: 'Vierundzwanzig breite, verdrehte Schaufeln. Der Fuß jeder Schaufel, der Schwalbenschwanz, steckt in einer Nut der Scheibe.',
    purpose:
      'Sie werfen eine große Luftmasse nach hinten und erzeugen den größten Teil des Schubs. Beim Start hält die Scheibe jede Schaufel gegen einen Zug von vielen Tonnen.',
    note: 'Dieser Schwalbenschwanz ist die am strengsten überwachte Stelle des Triebwerks. Risse dort ließen 2016 und 2018 Schaufeln im Flug brechen.',
    wear: [
      ['Kerben an der Vorderkante', 'Steine oder Vögel. Das Handbuch sagt, welche glatt gefeilt werden dürfen.'],
      ['Riss im Schwalbenschwanz', 'Ermüdung. Bei eingebauter Schaufel nicht zu sehen.'],
      ['Abgenutzte Schicht am Fuß', 'zu wenig Schmierstoff.'],
    ],
    service: [
      'FAA AD 2026-22-14: beide Seiten des Schwalbenschwanzes vor 17.000 Zyklen seit neu mit Ultraschall oder Wirbelstrom prüfen, danach spätestens alle 1.600 Zyklen. Eine Schaufel mit Befund vor dem nächsten Flug ersetzen.',
      'FAA-Vorschlag FR 2026-21852: Schaufeln innerhalb von 400 Zyklen oder 90 Tagen ansehen. Prüfen, ob er inzwischen gilt.',
      'NTSB-Bericht AAR-19/03: Eine Schaufel wiegt 10,83 lb (4,91 kg). Die Schaufeln sind von vorn gesehen gegen den Uhrzeigersinn von 1 bis 24 nummeriert.',
    ],
  },
  shims: {
    name: 'Schutzbleche der Fanschaufeln',
    material: 'Nickellegierung 718',
    what: 'Ein dünnes Blech, um den Schwalbenschwanz jeder Schaufel gebogen.',
    purpose:
      'Es liegt zwischen Schaufel und Scheibe, die sich bei jedem Flug aneinanderpressen und ein wenig bewegen. So verschleißt das Blech und nicht die Schaufel.',
    note: 'Ein billiges Blech schützt zwei teure Teile. Die Lagerschalen im Kolbenmotor folgen derselben Idee.',
    wear: [
      ['Gerissenes Blech', 'Verschleiß. Ersetzen und den Schaufelfuß prüfen.'],
      ['Blanke Stellen', 'der Schmierstoff ist verbraucht.'],
    ],
    service: [
      'NTSB-Bericht AAR-19/03: Das Blech besteht aus Legierung 718. Der beschichtete Fuß bekommt zusätzlich einen Trockenfilm aus Molybdändisulfid.',
    ],
  },
  spacers: {
    name: 'Unterlagen der Fanschaufeln',
    material: 'Titanlegierung Ti-6-4',
    what: 'Eine lange, schmale Leiste unter dem Fuß jeder Schaufel, in derselben Nut der Scheibe.',
    purpose:
      'Sie hebt die Schaufel nach außen, bis sie fest in der Nut sitzt. Zieht man sie nach vorn heraus, sinkt die Schaufel ab und kommt frei.',
    note: 'So lässt sich eine einzelne Schaufel im Freien tauschen, ohne besondere Maschinen. Kein anderes Rotorteil hier erlaubt das.',
    wear: [
      ['Schaufel mit zu viel Spiel', 'eine verschlissene Unterlage.'],
      ['Kratzer an der Leiste', 'Schmutz in der Nut beim Einbau.'],
    ],
    service: ['NTSB-Bericht AAR-19/03: Die Unterlage ist aus Titan Ti-6-4.'],
  },
  fandisk: {
    name: 'Fanscheibe',
    material: 'Geschmiedete Titanlegierung Ti-6-4',
    what: 'Ein schwerer Ring mit 24 Nuten, vorn an die Fanwelle geschraubt.',
    purpose: 'Sie hält die Schaufeln gegen den Zug der Drehung und gibt ihnen die Leistung der Welle weiter.',
    note: 'Eine gebrochene Schaufel kann das Gehäuse auffangen, eine gebrochene Scheibe nicht. Darum darf sie nur eine feste Zahl von Flügen machen und wird dann verschrottet.',
    wear: [
      ['Spuren an den Flanken einer Nut', 'ein fehlendes Blech oder kein Schmierstoff.'],
      ['Riss in Nut oder Bohrung', 'Ermüdung. Die Scheibe darf nicht mehr fliegen.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen, Bohrung und Nuten mit Wirbelstrom (Handbuch 72-21-03).',
    ],
  },
  boosterspool: {
    name: 'Boostertrommel',
    material: 'Geschmiedete Titanlegierung',
    what: 'Eine hohle Trommel direkt hinter der Fanscheibe, mit drei Nuten für Schaufeln.',
    purpose: 'Sie trägt die drei Schaufelreihen des Boosters und dreht sie zusammen mit dem Fan.',
    note: 'Eine Trommel ersetzt drei einzelne Scheiben. Das spart Gewicht, und weniger Schrauben können sich lösen.',
    wear: [
      ['Vibration im Takt der Fandrehzahl', 'verlorene Wuchtgewichte oder Schmutz in der Trommel.'],
      ['Angeriebene Ringe zwischen den Reihen', 'Kontakt mit den Dichtungen der Leitschaufeln.'],
    ],
  },
  boosterblades: {
    name: 'Boosterschaufeln',
    material: 'Titanlegierung',
    what: 'Drei Reihen kleiner Schaufeln auf der Trommel hinter dem Fan.',
    purpose:
      'Sie nehmen die Luft vom inneren Teil des Fans und verdichten sie ein erstes Mal, bevor der Hauptverdichter sie bekommt.',
    note: 'Sie drehen so langsam wie der Fan, daher bringt jede Reihe nur wenig Druck. Ein Turbolader schafft mit einem Rad mehr, aber bei viel höherer Drehzahl.',
    wear: [
      ['Matte, raue Flächen', 'Sand und Staub. Eine Triebwerkswäsche hilft.'],
      ['Verbogene Kanten', 'Eis oder ein kleiner Gegenstand, der durch den Fan kam.'],
    ],
  },
  boostervanes: {
    name: 'Leitschaufeln des Boosters',
    material: 'Titan und Aluminium',
    what: 'Ringe aus festen Schaufeln vor, zwischen und hinter den Boosterschaufeln.',
    purpose: 'Sie richten die wirbelnde Luft nach jeder Reihe gerade und wandeln ihre Geschwindigkeit in Druck um.',
    note: 'Lauf- und Leitschaufeln arbeiten immer paarweise. Die einen geben der Luft Tempo, die anderen machen daraus Druck.',
    wear: [
      ['Lose Schaufeln', 'gealterter Kleber oder Nieten im Ring.'],
      ['Zerkratzte innere Dichtungen', 'die Trommel hat gestreift, etwa beim Pumpen.'],
    ],
  },
  boostercase: {
    name: 'Boostergehäuse & Trennkante',
    material: 'Titan, Aluminium',
    what: 'Der Ring um den Booster. Seine Vorderkante ist scharf und teilt die Luft des Fans.',
    purpose:
      'Luft innerhalb der Kante strömt in den Kern. Luft außerhalb fließt durch den Nebenstromkanal daran vorbei.',
    note: 'Diese Kante bestimmt das Nebenstromverhältnis. Auf jeden Teil Luft für die Flamme kommen rund fünf Teile außen vorbei.',
    wear: [
      ['Eis an der Kante', 'Flug in kalten Wolken. Es kann in den Booster fallen.'],
      ['Höherer Verbrauch', 'eine verbeulte Kante oder verschlissene Streifen an den Spitzen.'],
    ],
  },
  fanshaft: {
    name: 'Fanwelle',
    material: 'Geschmiedeter Stahl',
    what: 'Ein kurzer, hohler Kegel, der vorn Fanscheibe und Booster trägt. Hinten verbindet ihn eine Verzahnung mit der langen Turbinenwelle.',
    purpose: 'Sie gibt die Leistung der hinteren Turbine an den Fan weiter und den Zug des Fans an das vordere Lager.',
    note: 'Die lange Welle endet hier. Darum lässt sich der Fan abbauen, ohne das heiße Ende zu öffnen.',
    wear: [
      ['Vibration im Takt der Fandrehzahl', 'verschlissenes vorderes Lager oder Unwucht.'],
      ['Verschleiß an der Verzahnung', 'ohne Öl montiert.'],
    ],
    service: ['FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Magnetpulver prüfen (Handbuch 72-22-01).'],
  },
  frontbearings: {
    name: 'Lager Nr. 1 & 2',
    material: 'Gehärteter Stahl',
    what: 'Ein Kugellager und dahinter ein Rollenlager um die Fanwelle.',
    purpose:
      'Das Kugellager hält die Welle in Längsrichtung und nimmt den Schub des Fans auf. Das Rollenlager trägt nur Gewicht und lässt die Welle sich bei Wärme dehnen.',
    note: 'Fast jede Welle hier hat ein solches Paar. Kurbelwellen laufen stattdessen in glatten Schalen auf einem Ölfilm.',
    wear: [
      ['Stahlflitter am Spanmelder', 'ein Lager zerfällt.'],
      ['Steigende Vibration und Öltemperatur', 'eine beschädigte Laufbahn.'],
    ],
  },
  bearingsupport: {
    name: 'Vorderer Lagerträger',
    material: 'Titan',
    what: 'Ein Kegel im Inneren des Boosters, vorn an den Rahmen geschraubt.',
    purpose:
      'Er trägt die beiden vorderen Lager und leitet die Last des Fans in den Rahmen. Ölleitungen und eine Dichtung sitzen darin.',
    note: 'Der Kegel reicht weit nach vorn, damit der schwere Fan nah an seinem Lager hängt. So biegt sich die Welle nicht.',
    wear: [
      ['Ölgeruch in der Kabine', 'eine undichte Dichtung vor dem Verdichter.'],
      ['Ölspuren hinter dem Fan', 'dieselbe Dichtung oder eine gerissene Leitung.'],
    ],
  },
  frame: {
    name: 'Fanrahmen',
    material: 'Aluminium geschmiedet und gegossen, Stahl',
    what: 'Das Rückgrat des Triebwerks. Hohle Streben verbinden die Nabe mit dem äußeren Ring.',
    purpose:
      'Er hält die vorderen Lager beider Wellen, und an ihm sitzt die vordere Aufhängung. So gelangt der meiste Schub zum Flügel.',
    note: 'In den Streben laufen Ölleitungen, Kabel und die Welle zum Getriebe. Im Modell bleibt dieses Teil stehen, alle anderen entfernen sich von ihm.',
    wear: [
      ['Risse am Ende einer Strebe', 'Ermüdung.'],
      ['Ölspuren im Nebenstromkanal', 'eine undichte Leitung in einer Strebe.'],
    ],
    service: ['NTSB-Bericht AAR-19/03: Fanrahmen, Fangehäuse und Austrittsleitschaufeln bilden eine Baugruppe.'],
  },
  ogv: {
    name: 'Austrittsleitschaufeln',
    material: 'Aluminium oder Verbundwerkstoff',
    what: 'Ein Ring fester Schaufeln im Nebenstromkanal, vor den Streben.',
    purpose:
      'Der Fan hinterlässt einen Drall in der Luft. Die Schaufeln nehmen ihn heraus, damit die Luft gerade nach hinten austritt und voll schiebt.',
    note: 'Der meiste Schub geht durch diesen Ring. Ohne ihn würde ein Teil der Fanleistung die Luft nur drehen.',
    wear: [
      ['Verbeulte Vorderkanten', 'Teile, die durch den Fan kamen.'],
      ['Lose Schaufel', 'eine verschlissene Schraube oder ein gerissener Fuß.'],
    ],
  },
  vbv: {
    name: 'Variable Abblasventile (VBV)',
    material: 'Aluminium, Stahlgestänge',
    what: 'Ein Ring kleiner Klappen zwischen Booster und Kern, alle durch ein Gestänge verbunden.',
    purpose:
      'Bei wenig Schub liefert der Booster mehr Luft, als der Kern aufnehmen kann. Die Klappen lassen den Rest dann in den Nebenstrom.',
    note: 'Sie werfen auch Regen und Sand hinaus, bevor sie die Flamme erreichen. Bei viel Schub sind sie geschlossen.',
    wear: [
      ['Knall oder Rütteln beim Zurücknehmen des Schubs', 'Klappen, die spät oder nicht ganz öffnen.'],
      ['Meldung des Triebwerksrechners', 'schwergängiges Gestänge oder verschlissener Antrieb.'],
    ],
  },
  bearing3: {
    name: 'Lager Nr. 3',
    material: 'Gehärteter Stahl',
    what: 'Ein Kugel- und ein Rollenlager am vorderen Ende des Kernrotors, in der Nabe des Rahmens.',
    purpose:
      'Sie halten den Kernrotor vorn. Das Kugellager sichert seine Lage in Längsrichtung, damit Lauf- und Leitschaufeln sich nie berühren.',
    note: 'Gleich dahinter sitzt das Rad für den Getriebeantrieb. Welle, Lager und Rad werden zusammen eingebaut.',
    wear: [
      ['Stahlflitter am Spanmelder', 'Verschleiß an Kugeln oder Laufbahnen.'],
      ['Vibration im Takt der Kerndrehzahl', 'beschädigtes Lager oder Unwucht.'],
    ],
    service: [
      'FAA AD 2023-05-05: Hat sich die Wabe der inneren Turbinendichtung gelöst, muss auch dieses Kugellager ersetzt werden.',
    ],
  },
} satisfies Partial<JetText['parts']>;
