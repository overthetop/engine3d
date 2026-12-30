import type { DieselText } from '../catalog';
import { wiring } from './wiring/de';

const text: DieselText = {
  name: 'Vierzylinder-Turbodiesel',
  tagline: 'Ein Automotor, der allein durch Verdichtungswärme zündet.',
  specs: [
    ['Hubraum', '1.968 cm³'],
    ['Bohrung × Hub', '81 × 95,5 mm'],
    ['Verdichtung', '16 : 1'],
    ['Ventile', '16, zwei Nockenw.'],
    ['Zündfolge', '1-3-4-2'],
  ],
  subsystems: {
    all: 'Alle',
    rotating: 'Kurbeltrieb',
    topend: 'Zylinderkopf',
    fuel: 'Kraftstoff & Luft',
    block: 'Block',
  },
  noteTitle: 'Typisch Diesel',
  primer: {
    title: 'So zündet ein Diesel',
    steps: [
      ['Ansaugen.', 'Der Kolben geht nach unten und saugt nur Luft an.'],
      ['Verdichten.', 'Die Luft wird etwa 16:1 verdichtet und über 500 °C heiß.'],
      ['Arbeiten.', 'Kraftstoff wird in die heiße Luft gespritzt und entzündet sich von selbst.'],
      ['Ausstoßen.', 'Der Kolben schiebt das verbrannte Gas zur Turbine.'],
    ],
    noteTitle: 'Keine Zündkerzen',
    note: 'Die Kraftstoffmenge bestimmt die Leistung, eine Drosselklappe zur Laststeuerung gibt es nicht. Vergleiche ihn mit dem V2-Benziner, der Funken und Drosselklappe braucht.',
    hint: 'Ziehe den Regler „Zerlegen“ und wähle dann ein Teil, um zu sehen, was es tut und wie es verschleißt.',
  },
  parts: {
    block: {
      name: 'Motorblock & Zylinderlaufbuchsen',
      material: 'Vermiculargraphitguss, gehonte Laufbuchsen',
      what: 'Das Hauptgussteil. Es enthält vier Zylinderbohrungen in Reihe, den Kühlmantel darum, die Ölkanäle und die fünf Lagerstühle, die die Kurbelwelle tragen.',
      purpose:
        'Der Verbrennungsdruck drückt den Kopf nach oben und gleichzeitig die Kurbelwelle nach unten. Der Block nimmt die Zugkraft dazwischen auf: von den Kopfschrauben über die Lagerstühle in die Hauptlagerdeckel. Die Wärme geht durch die Laufbuchsen ins Kühlmittel.',
      note: 'Der Spitzendruck im Zylinder liegt bei 160–200 bar, etwa doppelt so hoch wie bei einem typischen Benziner ohne Aufladung. Darum haben Dieselblöcke festeres Eisen, dickere Dichtflächen und tiefe Schürzen.',
      wear: [
        ['Blauer Rauch und viel Blow-by', 'verglaste oder verschlissene Laufbuchsen lassen Öl an den Ringen vorbei.'],
        [
          'Kühlmittelverlust ohne sichtbares Leck',
          'Verdacht auf Riss in Laufbuchse oder Dichtfläche, bei nassen Buchsen auch Kavitationsfraß.',
        ],
      ],
    },
    crank: {
      name: 'Kurbelwelle & Gegengewichte',
      material: 'Geschmiedeter legierter Stahl, induktiv gehärtete Zapfen',
      what: 'Eine geschmiedete Welle mit vier versetzten Kröpfungen und fünf Hauptlagerzapfen. Die Kröpfungen 1 und 4 stehen 180° zu 2 und 3, daher bewegen sich die Kolben paarweise.',
      purpose:
        'Die Pleuelkraft greift versetzt zur Wellenmitte an, und dieser Hebelarm macht aus Druck ein Drehmoment. Gegengewichte gleichen die umlaufende Masse aus und entlasten die Hauptlager. Das Drehmoment verlässt die Welle hinten über den Flansch zum Schwungrad.',
      note: 'Hoher Verbrennungsdruck bei niedriger Drehzahl verlangt größere Zapfen und gerollte Hohlkehlen. Diesel haben auch einen längeren Hub, hier 95,5 mm bei 81 mm Bohrung. Das bringt eher Drehmoment als Höchstdrehzahl.',
      wear: [
        [
          'Dumpfes Klopfen, das unter Last stärker wird',
          'verschlissene Haupt- oder Pleuellager; zuerst den Öldruck bei heißem Motor prüfen.',
        ],
        ['Risse an den Hohlkehlen der Zapfen', 'Torsionsermüdung, oft nach defektem Schwingungsdämpfer.'],
      ],
    },
    caps: {
      name: 'Hauptlagerdeckel & Schrauben',
      material: 'Sphäroguss, Schrauben 12.9, Dreistoff-Lagerschalen',
      what: 'Fünf Deckel, die die untere Hälfte jeder Hauptlagerbohrung schließen. Jeder hält eine austauschbare Lagerschale und wird von zwei hochfesten Schrauben geklemmt.',
      purpose:
        'Sie halten die Kurbelwelle gegen die nach unten gerichtete Zündkraft. Die Schraubenvorspannung hält die Fuge geschlossen, sodass die Last ohne Abheben in die Lagerstühle geht. Den drehenden Zapfen trägt ein Ölfilm, kein Metallkontakt.',
      note: 'Jeder Arbeitstakt belastet diese Deckel stärker als beim Benziner. Viele Diesel haben deshalb zusätzliche Querschrauben oder verbinden die Deckel zu einem gemeinsamen Leiterrahmen.',
      wear: [
        ['Niedriger Öldruck im heißen Leerlauf', 'das Lagerspiel ist zu groß geworden.'],
        ['Kupferfarbe auf den Lagerschalen', 'die Laufschicht ist durchgerieben; Schalen ersetzen und Zapfen messen.'],
      ],
    },
    pistons: {
      name: 'Kolben mit Brennraummulde',
      material: 'Geschmiedetes Aluminium, gekühlter Boden, Stahlbolzen',
      what: 'Vier bewegliche Dichtungen, die den Boden jedes Brennraums bilden. Die Mulde im Kolbenboden ist der Brennraum selbst.',
      purpose:
        'Der Gasdruck geht vom Kolbenboden über die Bolzenaugen auf Kolbenbolzen und Pleuel. Der Schaft nimmt die Seitenkraft gegen die Laufbuchse auf. Die Wärme verlässt den Boden über die Ringe und über Öl, das von unten angespritzt wird.',
      note: 'Die Mulde verwirbelt die Luft, damit sich der Kraftstoff in wenigen Millisekunden mischt. Der Kolben verdichtet nur Luft, etwa 16:1 und auf über 500 °C. So entzündet sich der Kraftstoff ohne Zündkerze.',
      wear: [
        [
          'Geschmolzener oder ausgewaschener Muldenrand',
          'zu viel einspritzender oder tropfender Injektor oder zu hohe Abgastemperatur.',
        ],
        ['Kolbenkippen, das warm verschwindet', 'verschlissener Schaft oder zu große Bohrung.'],
      ],
    },
    rings: {
      name: 'Kolbenringe',
      material: 'Nitrierter Stahl, verchromt; Ölring mit Feder',
      what: 'Drei geschlitzte Ringe pro Kolben: oben ein Verdichtungsring, darunter ein Abstreifring und ein Ölabstreifring. Sie sind gespreizt dargestellt, damit man die Ringstöße sieht.',
      purpose:
        'Der Verbrennungsdruck gelangt hinter den oberen Ring und presst ihn an die Laufbuchse, die Dichtkraft wächst also mit der Last. Die Ringe leiten auch viel Wärme vom Kolbenboden ab, und der Ölring führt überschüssiges Öl in die Wanne zurück.',
      note: 'Selbstzündung lebt von Dichtheit. Lassen die Ringe Gas durch, wird die Luft nie heiß genug für den Kraftstoff. Ringverschleiß zeigt sich deshalb zuerst als schlechter Kaltstart.',
      wear: [
        [
          'Schlechter Kaltstart mit weißem Rauch',
          'zu wenig Kompression; mit Kompressions- oder Druckverlusttest bestätigen.',
        ],
        ['Ölverbrauch und Überdruck im Kurbelgehäuse', 'Ringe durch Ölkohle festgebacken oder verschlissen.'],
      ],
    },
    rods: {
      name: 'Pleuel',
      material: 'Geschmiedeter Stahl, gecrackter Pleuelfuß, Bronzebuchse',
      what: 'Vier Verbindungsstangen mit I-Profil zwischen Kolbenbolzen und Kurbelzapfen. Der Pleuelfuß ist geteilt, damit er um den Kurbelzapfen geschraubt werden kann.',
      purpose:
        'Das Pleuel leitet die Gaskraft als Druckkraft zum Kurbelzapfen. Gegen Ende des Ausstoßtakts wird es auf Zug belastet, weil es den Kolben abbremst. Seine Schwenkbewegung macht aus Hub eine Drehung.',
      note: 'Das Pleuel trägt sehr hohe Druckkräfte bei mäßiger Drehzahl. Der Schaft ist deshalb dick und das obere Auge oft trapezförmig, damit der Bolzen unter Zündlast mehr Fläche hat.',
      wear: [
        ['Hartes Klopfen bei wenig Gas', 'zu großes Spiel im Pleuellager.'],
        [
          'Krummes Pleuel nach Wasseransaugung',
          'Flüssigkeit lässt sich nicht verdichten; prüfen, ob ein Kolben im oberen Totpunkt zu tief steht.',
        ],
      ],
    },
    head: {
      name: 'Zylinderkopf',
      material: 'Aluminiumguss, gehärtete Ventilsitzringe',
      what: 'Das Gussteil, das alle vier Zylinder oben schließt. Es enthält Kanäle, Ventilsitze, Kühlmittelwege, Injektorschächte und Nockenwellenlager.',
      purpose:
        'Er hält den Verbrennungsdruck und gibt die Kraft über die Kopfschrauben an den Block weiter. Die Luft strömt von der Einlass- zur Auslassseite, während Kühlmittel die Wärme aus den schmalen Stegen zwischen den Ventilen holt.',
      note: 'Die Brennraumseite ist fast eben, weil der Brennraum in der Kolbenmulde liegt. Jeder Zylinder hat einen mittigen Injektor und eine Glühkerze, aber keine Bohrung für eine Zündkerze.',
      wear: [
        ['Blasen im Kühlmittel oder Druck bei kaltem Motor', 'undichte Kopfdichtung.'],
        ['Wiederholtes Überhitzen', 'Dichtfläche auf Verzug und Ventilstege auf Risse prüfen.'],
      ],
    },
    valves: {
      name: 'Einlass- & Auslassventile + Federn',
      material: 'Chrom-Silizium-Stahl; Auslassteller aus Nickellegierung',
      what: 'Sechzehn Tellerventile, je zwei Einlass- und zwei Auslassventile pro Zylinder, jedes mit Feder, Federteller und Rollenschlepphebel. Die Auslassventile sind die bronzefarbene Reihe.',
      purpose:
        'Der Nockenhub geht über den Schlepphebel auf den Ventilschaft, die Feder holt das Ventil zurück auf den Sitz. Geschlossen presst der Zylinderdruck das Ventil noch fester an. Über diesen Sitz fließt auch die meiste Wärme ab.',
      note: 'Die Einlassventile lassen nur Luft ein, ohne Kraftstoff. Wegen der hohen Verdichtung ist der Abstand zum Kolben im oberen Totpunkt sehr klein. Springt der Steuertrieb über, verbiegen meist die Ventile.',
      wear: [
        ['Aussetzer auf einem Zylinder mit wenig Kompression', 'verbranntes oder verbogenes Ventil.'],
        ['Ticken oben am Motor', 'verschlissene Schlepphebelrolle oder defekter Spielausgleich.'],
      ],
    },
    cams: {
      name: 'Obenliegende Nockenwellen & Nocken',
      material: 'Gebautes Stahlrohr, gesinterte Nocken',
      what: 'Zwei Wellen, eine für die Einlass- und eine für die Auslassventile, mit je acht Nocken. Ein Zahnradpaar vorn dreht sie gemeinsam. Die Lagerdeckel sind mit dargestellt.',
      purpose:
        'Die Nockenwellen drehen mit halber Kurbelwellendrehzahl. Jeder Nocken macht aus der Drehung einen genau gesteuerten Ventilhub. Die Lagerdeckel leiten die Kraft der Ventilfedern in den Kopf.',
      note: 'Dieselnocken sind auf gute Füllung bei niedriger Drehzahl und kleine Ventilüberschneidung ausgelegt, denn der Kolben kommt den Ventilen sehr nahe. Oft treibt eine Nockenwelle auch die Vakuumpumpe an, weil ein Diesel ohne Drossel kaum Unterdruck erzeugt.',
      wear: [
        ['Leistungsverlust auf einem Zylinder mit Ticken', 'ein abgenutzter Nocken verringert den Ventilhub.'],
        ['Fehlercode Nocken-/Kurbelwelle', 'gelängter Antrieb oder übergesprungene Steuerzeiten.'],
      ],
    },
    injectors: {
      name: 'Common-Rail-Injektoren & Verteilerrohr',
      material: 'Gehärteter Stahl, Kupferdichtscheiben',
      what: 'Ein dickwandiges Rohr speichert Kraftstoff unter hohem Druck und versorgt vier elektronisch gesteuerte Injektoren, je einen in der Mitte jedes Zylinders.',
      purpose:
        'Eine Hochdruckpumpe hält das Rohr unter Druck. Das Steuergerät öffnet jede Düse für Bruchteile einer Millisekunde und spritzt direkt in die Kolbenmulde. Kupferscheiben dichten den Verbrennungsdruck ab und leiten Wärme von der Spitze weg.',
      note: 'Der Raildruck erreicht etwa 1.600–2.000 bar oder mehr, bei den meisten Benzin-Direkteinspritzern sind es 200–350 bar. Der Einspritzzeitpunkt bestimmt den Brennbeginn, und die Kraftstoffmenge, nicht eine Drosselklappe, die Last.',
      wear: [
        ['Unruhiger Leerlauf, Nageln oder schwarzer Rauch', 'schlechtes Strahlbild oder zu viel Rücklaufmenge.'],
        [
          'Zischen und teerartige Ablagerungen am Injektor',
          'defekte Kupferscheibe. Hochdrucklecks nie mit der Hand suchen: Der Strahl kann die Haut durchdringen.',
        ],
      ],
    },
    glow: {
      name: 'Glühkerzen',
      material: 'Metall- oder Keramikheizstab, Stahlkörper',
      what: 'Vier schlanke elektrische Heizstäbe, einer pro Zylinder, deren Spitzen in den Brennraum ragen.',
      purpose:
        'Sie ziehen Batteriestrom und erreichen in Sekunden etwa 1.000 °C. So entsteht ein heißer Punkt nahe am Kraftstoffstrahl. Mechanisch müssen sie nur den Zylinderdruck am Sitz abdichten.',
      note: 'Eine Glühkerze ist keine Zündkerze. Sie hilft beim Kaltstart und kann kurz weiterglühen, damit der Leerlauf ruhiger wird und weniger Rauch entsteht. Warm zündet der Motor allein durch Verdichtungswärme.',
      wear: [
        [
          'Schlechter Start und weißer Rauch nur bei Kälte',
          'Widerstand messen; ein offener Stromkreis heißt: Kerze defekt.',
        ],
        [
          'Kerze reißt beim Ausbau ab',
          'durch Ölkohle festgebacken. Motor erwärmen, Kriechöl verwenden und das Drehmoment einhalten.',
        ],
      ],
    },
    intake: {
      name: 'Ansaugkrümmer & Turbolader',
      material: 'Aluminiumguss und Verdichter; Turbine aus Nickelguss',
      what: 'Der Weg der Luft in den Motor. Eine vom Abgas getriebene Turbine dreht den Verdichter auf derselben Welle, und der Krümmer verteilt die verdichtete Luft auf die Zylinder.',
      purpose:
        'Abgasenergie, die sonst verloren wäre, dreht die Turbine mit bis zu etwa 200.000 U/min. Der Verdichter presst mehr Luft hinein, sodass mehr Kraftstoff verbrennen kann. Im echten Auto sitzt dazwischen ein Ladeluftkühler; er fehlt hier der Übersicht wegen.',
      note: 'Ein Diesel saugt nur Luft an, ohne Drosselklappe zur Laststeuerung. Er verträgt daher hohen Ladedruck ohne die Klopfgrenze eines Benziners. Verstellbare Turbinenschaufeln halten den Druck auch bei niedriger Drehzahl hoch.',
      wear: [
        ['Pfeifen oder Öl im Ansaugrohr', 'verschlissene Turbolager oder Dichtungen; Wellenspiel prüfen.'],
        ['Wenig Ladedruck und schwarzer Rauch', 'gerissener Schlauch oder durch Ruß klemmende Schaufeln.'],
      ],
    },
    exhaust: {
      name: 'Abgaskrümmer',
      material: 'Silizium-Molybdän-Sphäroguss',
      what: 'Ein gegossener Sammler auf der dem Einlass gegenüberliegenden Seite. Er führt vier Kanäle zusammen und speist die Turbine hinten am Motor.',
      purpose:
        'Er leitet heißes, pulsierendes Gas zum Turbolader und hält möglichst viel Wärme im Gas, denn sie treibt die Turbine an. Das Gussteil muss sich dehnen und zusammenziehen, ohne zu reißen.',
      note: 'Weil ein Diesel mit Luftüberschuss läuft, ist sein Abgas kühler als beim Benziner, bei Volllast oft unter 800 °C. Es enthält viel Sauerstoff. Ruß und NOx brauchen daher Partikelfilter und SCR statt eines einfachen Drei-Wege-Katalysators.',
      wear: [
        ['Ticken bei Kälte, das warm nachlässt', 'gerissener Krümmer oder undichte Dichtung.'],
        ['Rußspuren am Flansch', 'verzogener Flansch oder gebrochener Stehbolzen, was auch den Turbo bremst.'],
      ],
    },
    timing: {
      name: 'Steuertrieb & Wasserpumpe',
      material: 'Verstärkter Gummiriemen, gesinterte Zahnräder',
      what: 'Der Zahnriemen vorn am Motor. Er verbindet die Kurbelwelle mit der Einlassnockenwelle und dreht auch die Kühlmittelpumpe. Die große Scheibe unten ist der Schwingungsdämpfer.',
      purpose:
        'Das Nockenwellenrad hat doppelt so viele Zähne wie das Kurbelwellenrad, das ergibt genau die halbe Drehzahl. Die Pumpe drückt Kühlmittel durch Block und Kopf zum Kühler. Der Dämpfer schluckt die Drehschwingungen der Zündstöße.',
      note: 'Bei vielen Dieseln treibt dieser Riemen auch die Hochdruckpumpe an und trägt daher höhere Spitzenlasten. Reißt er, verbiegen meist die Ventile, weil sich Ventile und Kolben denselben Raum teilen.',
      wear: [
        [
          'Kühlmittelspuren oder Quietschen an der Pumpe',
          'Dichtung oder Lager am Ende; zusammen mit dem Riemen ersetzen.',
        ],
        ['Riemen über Alters- oder Kilometergrenze', 'vor dem Reißen ersetzen. Eine Vorwarnung gibt es oft nicht.'],
      ],
    },
    flywheel: {
      name: 'Schwungrad & Zahnkranz',
      material: 'Graugussscheibe, Zahnkranz aus gehärtetem Stahl',
      what: 'Eine schwere Scheibe, hinten an die Kurbelwelle geschraubt. In den Zahnkranz am Rand greift der Anlasser ein.',
      purpose:
        'Es speichert Energie aus jedem Arbeitstakt und gibt sie in den drei anderen wieder ab, damit der Lauf gleichmäßig bleibt. Zugleich ist es die Reibfläche der Kupplung, die das Drehmoment zum Getriebe überträgt.',
      note: 'Kräftige Zündstöße mit großem Abstand lassen Diesel bei niedriger Drehzahl stärker schütteln. Die meisten haben daher ein Zweimassenschwungrad mit inneren Federn. Auch der Anlasser arbeitet gegen 16:1 Verdichtung härter.',
      wear: [
        [
          'Rasseln im Leerlauf, das beim Kuppeln aufhört',
          'verschlissene Federn im Zweimassenschwungrad oder Getriebegeräusch.',
        ],
        ['Kratzen beim Anlassen', 'ausgebrochene Zähne am Zahnkranz.'],
      ],
    },
    pan: {
      name: 'Ölwanne',
      material: 'Stahlblech, schwarz tauchlackiert',
      what: 'Der tiefste Teil des Motors: ein an den Block geschraubter Behälter für den Ölvorrat. Der tiefe Bereich hält den Ansaugstutzen auch am Hang und in Kurven bedeckt.',
      purpose:
        'Das Öl läuft aus Lagern und Zylinderkopf hierher, gibt über die Wände Wärme ab und wird von der Ölpumpe wieder angesaugt. Tragende Kräfte nimmt sie bei dieser Bauart kaum auf.',
      note: 'Dieselöl muss Ruß in Schwebe halten, daher wird es schnell schwarz und braucht eine eigene Additivklasse. Bei der Regeneration des Partikelfilters kann auch unverbrannter Kraftstoff in die Wanne gelangen.',
      wear: [
        ['Ölstand am Messstab steigt', 'Kraftstoffeintrag durch abgebrochene Filterregeneration. Öl wechseln.'],
        ['Metallspäne an der Ablassschraube', 'Lager- oder Nockenverschleiß. Vor der Weiterfahrt klären.'],
      ],
    },
    cover: {
      name: 'Ventildeckel',
      material: 'Aluminium-Druckguss, Gummidichtung',
      what: 'Der Deckel über den Nockenwellen. Er hat vier Schächte für die Injektoren, einen Öleinfüllstutzen und eine Entlüftung, die Ölnebel vom Kurbelgehäusegas trennt.',
      purpose:
        'Er hält Öl drinnen und Schmutz vom Ventiltrieb fern. Verbrennungskräfte trägt er nicht, nur die Klemmkraft seiner Schrauben auf einer weichen Dichtung. Blow-by-Gas strömt durch die Entlüftung zurück in den Einlass.',
      note: 'Die Injektoren gehen direkt durch den Deckel, jeder Schacht braucht also eine eigene Dichtung. Die hohe Verdichtung drückt auch mehr Gas an den Ringen vorbei, der Ölabscheider hat mehr zu tun.',
      wear: [
        ['Öl am Deckelrand oder in den Injektorschächten', 'verhärtete Dichtung oder Dichtringe.'],
        ['Pfeifen oder überall Ölaustritt', 'eine verstopfte Entlüftung lässt den Kurbelgehäusedruck steigen.'],
      ],
    },
    gasket: {
      name: 'Zylinderkopfdichtung',
      material: 'Mehrlagiger Federstahl, elastomerbeschichtet',
      what: 'Ein dünner Stapel geprägter Stahlbleche zwischen Block und Kopf. Er hat vier Brennraumringe und eigene Öffnungen für Kühlmittel, Öl und Kopfschrauben.',
      purpose:
        'Sie trennt Gas, Kühlmittel und Öl in derselben Fuge voneinander. Die geprägten Sicken wirken wie Federn und dichten weiter, auch wenn sich der Kopf bei jeder Zündung um einige Hundertstelmillimeter hebt.',
      note: 'Dieseldichtungen gibt es oft in mehreren Dicken, erkennbar an Kerben. Beim Zusammenbau misst man den Kolbenüberstand und wählt die Dicke, die die richtige Verdichtung ergibt.',
      wear: [
        ['Weißer Abgasrauch mit süßlichem Geruch', 'Kühlmittel gelangt in einen Zylinder.'],
        ['Milchiges Öl', 'Kühlmittel- und Ölkanäle sind verbunden. Motor abstellen und Ursache suchen.'],
      ],
    },
    accessory: {
      name: 'Lichtmaschine, Klimakompressor & Riemen',
      material: 'Aluminiumgehäuse, Kupferwicklungen, EPDM-Rippenriemen',
      what: 'Der Nebenantrieb vor dem Zahnriemen. Ein Rippenriemen läuft von der Kurbelwellenscheibe zu Lichtmaschine, Klimakompressor und einer Umlenkrolle.',
      purpose:
        'Die Lichtmaschine liefert Strom und lädt die Batterie. Der Kompressor fördert Kältemittel. Der Riemen umschlingt jede Scheibe weit genug, damit seine Rippen ohne Schlupf greifen.',
      note: 'Die Kurbelwelle eines Diesels wird bei jeder Zündung merklich schneller und dann langsamer. Viele Lichtmaschinen haben deshalb eine Freilauf- oder Entkopplungsscheibe, damit der Riemen nicht hin- und hergerissen wird.',
      wear: [
        ['Quietschen beim nasskalten Start', 'verglaster Riemen oder schwacher Spanner.'],
        ['Ladekontrollleuchte im Leerlauf', 'verschlissene Kohlen, rutschender Riemen oder defekte Freilaufscheibe.'],
      ],
    },
    hpump: {
      name: 'Hochdruckpumpe',
      material: 'Geschmiedeter Stahlkopf, kohlenstoffbeschichteter Kolben',
      what: 'Eine kompakte Kolbenpumpe, angetrieben vom hinteren Ende der Auslassnockenwelle. Eine Stahlleitung verbindet sie mit dem Verteilerrohr.',
      purpose:
        'Ein Nocken drückt den Pumpenkolben in seine Bohrung und bringt den Kraftstoff auf Raildruck. Ein Zumessventil lässt nur so viel Kraftstoff ein, wie der Motor braucht. Das spart Antriebsleistung und hält den Kraftstoff kühler.',
      note: 'Pumpen mit diesem Druck, bis etwa 2.000 bar, haben nur moderne Diesel. Dieselkraftstoff ist ihr einziges Schmiermittel, Benzin im Tank kann sie daher in Minuten zerstören.',
      wear: [
        ['Langes Anlassen mit wenig Raildruck', 'verschlissener Kolben oder defektes Zumessventil.'],
        [
          'Metallpartikel im Kraftstofffilter',
          'die Pumpe löst sich auf. Das ganze Hochdrucksystem muss gereinigt oder ersetzt werden.',
        ],
      ],
    },
    egr: {
      name: 'AGR-Kühler & AGR-Ventil',
      material: 'Kühler aus Edelstahl, Ventilgehäuse aus Aluminium',
      what: 'Ein kleiner Wärmetauscher und ein elektrisches Ventil auf der Auslassseite. Sie führen einen dosierten Teil des Abgases zurück in den Einlass.',
      purpose:
        'Das zurückgeführte Gas ersetzt einen Teil des Sauerstoffs, die Verbrennung bleibt dadurch kühler. Kühlmittel umströmt die Rohre und kühlt das Gas vorher ab, damit die Füllung dicht bleibt.',
      note: 'Ein Diesel verbrennt mit Luftüberschuss, deshalb kann ein Drei-Wege-Katalysator sein NOx nicht abbauen. Die Abgasrückführung senkt NOx dort, wo es entsteht: im Zylinder.',
      wear: [
        ['Ruckeln oder Fehlercode „Ventil klemmt offen“', 'Ruß blockiert das Ventil.'],
        [
          'Kühlmittelverlust mit weißem Rauch',
          'gerissener Kühler. Schnell ersetzen: Kühlmittel kann in die Zylinder gelangen.',
        ],
      ],
    },
    oilpump: {
      name: 'Ölpumpe & Ansaugrohr',
      material: 'Aluminiumgehäuse, gesinterte Stahlrotoren',
      what: 'Eine Rotorpumpe unter der Kurbelwelle mit einem Rohr, das in den tiefsten Teil der Ölwanne reicht. Am Rohrende sitzt ein Sieb.',
      purpose:
        'Ineinandergreifende Rotoren fördern Öl vom Ansaugrohr durch den Filter in den Hauptkanal. Ein Überdruckventil begrenzt den Druck. Jedes Lager im Motor braucht diesen Strom, damit sich die Metallflächen nicht berühren.',
      note: 'Dieselpumpen sind großzügig ausgelegt, weil dasselbe Öl auch über Düsen die Kolbenböden kühlt und die Lager des Turboladers versorgt.',
      wear: [
        ['Öllampe in Kurven', 'niedriger Ölstand, die Pumpe saugt Luft.'],
        [
          'Niedriger Druck bei jeder Drehzahl',
          'verstopftes Sieb, klemmendes Überdruckventil oder verschlissene Rotoren. Motor sofort abstellen.',
        ],
      ],
    },
    starter: {
      name: 'Anlasser',
      material: 'Stahlgehäuse, Kupferwicklungen, gehärtetes Ritzel',
      what: 'Ein Elektromotor mit Untersetzung neben dem Schwungrad, oben mit Magnetschalter. Sein kleines Ritzel schiebt sich heraus und greift in den Zahnkranz.',
      purpose:
        'Der Magnetschalter schiebt das Ritzel in Eingriff und schaltet dann den Hauptstrom ein. Der Motor dreht die Kurbelwelle, bis der Diesel zündet, danach löst ein Freilauf das Ritzel.',
      note: 'Gegen 16:1 Verdichtung sind etwa 2 kW nötig, fast doppelt so viel wie bei einem ähnlichen Benziner. Auch die Drehzahl zählt: Ist sie zu niedrig, wird die Luft nie heiß genug zum Zünden.',
      wear: [
        [
          'Ein Klick, aber kein Durchdrehen',
          'schwache Batterie, schlechter Kabelkontakt oder verbrannter Kontakt im Magnetschalter.',
        ],
        ['Surren, ohne dass der Motor dreht', 'verschlissener Freilauf im Ritzel.'],
      ],
    },
    harness: {
      name: 'Motorkabelbaum',
      material: 'Kupferleitungen, Wellrohr aus Kunststoff, abgedichtete Stecker',
      what: 'Das Leitungsbündel, das das Motorsteuergerät mit allen Sensoren und Aktoren verbindet. Ein Arm läuft über die Injektoren, einer an der Auslassseite entlang und einer nach vorn.',
      purpose:
        'Er führt Signale von wenigen Volt in die eine Richtung und Befehle in die andere. Dicke Kabel daneben führen Anlasser- und Ladestrom. Wellrohr und Schellen halten die Leitungen von heißem, scharfem und bewegtem Metall fern.',
      note: 'Ein Common-Rail-Diesel braucht mehr Leitungen als ein gleich großer Benziner: Glühkerzen, Raildruckregelung und Abgasrückführung haben eigene Stromkreise. Der V2 kommt mit weniger aus.',
      wear: [
        ['Ein Fehler, der auf Bodenwellen kommt und geht', 'durchgescheuerte Leitung oder loser Pin im Stecker.'],
        ['Mehrere Sensoren fallen zugleich aus', 'gemeinsame Versorgung oder Masse unterbrochen.'],
        ['Grüner Belag auf den Pins', 'Wasser ist durch eine beschädigte Steckerdichtung gelangt.'],
      ],
    },
  },
  wiring,
};

export default text;
