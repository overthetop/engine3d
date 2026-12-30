import type { JetText } from '../catalog';
import { wiring } from './wiring/de';

const text: JetText = {
  name: 'Zweiwellen-Turbofan',
  tagline:
    'Ein Flugzeugtriebwerk mit zwei Wellen, eine in der anderen, und einem Fan fast so breit wie ein Kleinwagen.',
  specs: [
    ['Startschub', '120 kN'],
    ['Fandurchmesser', '1.550 mm'],
    ['Nebenstromverh.', '5,3 : 1'],
    ['Druckverhältnis', '32 : 1'],
    ['Drehzahlen', '5.000 / 14.000 U/min'],
  ],
  subsystems: { all: 'Alle', rotating: 'Rotoren', topend: 'Luftweg', fuel: 'Heißteil', block: 'Gehäuse & Systeme' },
  noteTitle: 'Typisch Turbofan',
  primer: {
    title: 'So erzeugt ein Turbofan Schub',
    steps: [
      ['Fan.', 'Er wirft eine große Luftmasse nach hinten. Fünf Sechstel davon strömen am Kern vorbei.'],
      ['Verdichter.', 'Zwölf Schaufelkränze verdichten den Rest auf das 32-Fache des Drucks, bei etwa 550 °C.'],
      ['Brennkammer.', 'Hier brennt Kraftstoff ohne Pause. Das Gas verlässt sie mit etwa 1.400 °C.'],
      ['Turbinen.', 'Das Gas dreht fünf Räder, die Verdichter und Fan antreiben, und tritt durch die Düse aus.'],
    ],
    noteTitle: 'Alles gleichzeitig',
    note: 'Ein Kolbenmotor erledigt seine vier Takte nacheinander im selben Zylinder. Hier hat jeder Schritt seinen eigenen Platz und hört nie auf. So kann ein kleines Triebwerk viel Kraftstoff gleichmäßig verbrennen. Die gezeigten Temperaturen sind typisch für den Start.',
    hint: 'Schalte „Röntgen“ und „Starten“ ein und folge der Luft: Blau ist kalt, Gelb verdichtet, Orange heiß.',
  },
  parts: {
    fancase: {
      name: 'Fangehäuse',
      material: 'Aluminiumlegierung, schalldämpfende Auskleidung',
      what: 'Der große Ring um den Fan. Rippen versteifen ihn, innen liegen Platten mit vielen winzigen Löchern, und ein dickes Band umgibt die Schaufeln.',
      purpose:
        'Es führt die Luft in den Fan und hält den Spalt an den Schaufelspitzen klein. Bricht je eine Schaufel, muss das dicke Band sie auffangen, bevor sie Flügel oder Kabine erreicht.',
      note: 'Triebwerke müssen das im Versuch beweisen: Bei voller Drehzahl wird eine Schaufel abgesprengt, und nichts darf durch das Gehäuse dringen. Kein Kolbenmotorgehäuse hat eine solche Aufgabe.',
      wear: [
        ['Rillen im Streifen um die Schaufeln', 'die Spitzen haben gestreift, oft nach einer harten Landung.'],
        ['Triebwerk am Boden lauter', 'beschädigte oder mit Wasser vollgesogene Dämmplatten.'],
      ],
    },
    spinner: {
      name: 'Nabenhaube',
      material: 'Beschichtetes Aluminium, aufgemalte Spirale',
      what: 'Der schwarze Kegel ganz vorn. Er ist am Fan verschraubt und dreht sich mit ihm.',
      purpose:
        'Er leitet die Luft sanft zu den Füßen der Fanschaufeln und schleudert Regen und Hagel nach außen, weg vom Kern. Seine Form erschwert auch die Eisbildung.',
      note: 'Die weiße Spirale ist eine Warnung. Sie zeigt den Leuten am Boden, dass sich das Triebwerk dreht, denn auf einem vollen Vorfeld lässt sich Lärm schwer zuordnen.',
      wear: [
        ['Abgeplatzter Lack an der Spitze', 'Hagel, Sand oder kleine Steine.'],
        ['Vibration nach der Wartung', 'Wuchtschrauben fehlen oder sitzen am falschen Platz.'],
      ],
    },
    fan: {
      name: 'Fanschaufeln & Scheibe',
      material: 'Titanlegierung, Vorderkanten aus Metall',
      what: 'Vierundzwanzig breite, verdrehte Schaufeln, jede mit ihrem Fuß in einer Nut der Scheibe. Die Scheibe ist vorn an die innere Welle geschraubt.',
      purpose:
        'Der Fan liefert etwa 80 % des Schubs. Beim Start bewegen sich seine Spitzen schneller als der Schall, und jede Schaufel zieht mit rund 60 Tonnen an der Scheibe.',
      note: 'Die Schaufeln sind verdreht, weil die Spitze viel schneller läuft als der Fuß und die Luft in einem anderen Winkel trifft. Wenige breite Schaufeln halten Vögeln besser stand als viele schmale.',
      wear: [
        [
          'Kerben in der Vorderkante',
          'Steine oder Vögel. Kleine werden glatt gefeilt, bei großen ist eine neue Schaufel fällig.',
        ],
        [
          'Klicken, wenn der Wind den Fan dreht',
          'normal: Die losen Füße setzen sich erst bei Drehzahl in ihren Nuten fest.',
        ],
      ],
    },
    booster: {
      name: 'Niederdruckverdichter',
      material: 'Trommel und Schaufeln aus Titan',
      what: 'Drei Schaufelkränze auf einer Trommel direkt hinter dem Fan, auch Booster genannt. Er dreht sich mit dem Fan auf derselben Welle.',
      purpose:
        'Er nimmt die Luft vom inneren Teil des Fans und erhöht ihren Druck weiter, bevor sie in den Hauptverdichter kommt. So kann der Kern mehr Kraftstoff verbrennen, ohne größer zu werden.',
      note: 'Er muss so langsam drehen wie der Fan, darum bringt jeder Kranz nur wenig Druck. In einem Triebwerk mit Getriebe zwischen Fan und Welle könnte er schneller drehen und mehr leisten.',
      wear: [
        ['Matte, raue Schaufeln', 'Sand und Staub. Eine Triebwerkswäsche bringt einen Teil der Leistung zurück.'],
        ['Verbogene Schaufelkanten', 'Eis oder ein kleiner Gegenstand, der durch den Fan kam.'],
      ],
    },
    boostercase: {
      name: 'Boosterleitrad & Strömungsteiler',
      material: 'Titangehäuse, Leitschaufeln aus Aluminium',
      what: 'Der feststehende Ring um den Booster, innen mit vier Reihen Leitschaufeln. Seine scharfe Vorderlippe teilt die Luft in zwei Ströme.',
      purpose:
        'Luft innerhalb der Lippe geht in den Kern, Luft außerhalb strömt an ihm vorbei. Die Leitschaufeln richten die wirbelnde Luft nach jedem Schaufelkranz aus und wandeln ihr Tempo in Druck um.',
      note: 'Die Lippe legt das Nebenstromverhältnis fest: Hier strömen 5,3 Teile Luft außen vorbei, ein Teil innen. Mehr Nebenstrom bedeutet weniger Verbrauch und Lärm bei gleichem Schub.',
      wear: [
        ['Eis an der Lippe', 'Flug in kalten Wolken. Bei vielen Triebwerken hält warme Luft aus dem Kern sie frei.'],
        ['Höherer Verbrauch', 'eine abgenutzte Lippe oder abgenutzte Streifen um die Schaufelspitzen.'],
      ],
    },
    frame: {
      name: 'Fanrahmen & Austrittsleitrad',
      material: 'Aluminium und Titan, gegossen und geschweißt',
      what: 'Das Rückgrat des Triebwerks. Zwölf Streben verbinden die Nabe mit dem Außenring, davor stehen 52 Leitschaufeln.',
      purpose:
        'Er hält die vorderen Lager beider Wellen und gibt den größten Teil des Schubs an den Flügel weiter. Die Leitschaufeln nehmen dem Mantelstrom den Drall, damit er gerade nach hinten austritt.',
      note: 'Die Streben sind hohl. In ihnen verlaufen Ölleitungen, Kabel und die Welle zum Getriebe. Die unterste Strebe ist dicker, weil in ihr die Welle sitzt.',
      wear: [
        ['Risse an den Enden einer Strebe', 'Ermüdung. Man sucht sie mit Farbeindringmittel oder Ultraschall.'],
        ['Ölspuren im Nebenstromkanal', 'eine undichte Lagerdichtung oder Leitung in einer Strebe.'],
      ],
    },
    shaft: {
      name: 'Niederdruckwelle',
      material: 'Hochfester Stahl',
      what: 'Eine lange, schlanke Hohlwelle durch die Mitte des Triebwerks. Der Konus vorn trägt den Fan, die Verzahnung hinten hält die Turbine.',
      purpose:
        'Sie bringt die Leistung der hinteren Turbine nach vorn zu Fan und Booster, mit 5.000 Umdrehungen pro Minute. Beide ziehen in Längsrichtung gegeneinander, was die Lager entlastet.',
      note: 'Sie läuft im hohlen Kernrotor, ohne ihn zu berühren. So können zwei Wellen verschieden schnell drehen. Ein Kolbenmotor hat nur eine Kurbelwelle.',
      wear: [
        ['Vibration im Takt der Fandrehzahl', 'Unwucht oder ein verschlissenes vorderes Lager.'],
        ['Metallspäne am Magnetstopfen', 'ein Lager zerfällt. Das Triebwerk muss vom Flügel.'],
      ],
    },
    hpc: {
      name: 'Hochdruckverdichter',
      material: 'Vorn Titan, hinten Nickellegierung',
      what: 'Neun Schaufelkränze auf einer Trommel. Die Schaufeln werden nach hinten kürzer, weil die Luft immer weniger Platz braucht.',
      purpose:
        'Er verdichtet die Kernluft auf das 32-Fache des Außendrucks und erhitzt sie dabei auf etwa 550 °C. Dafür braucht er rund 20 MW, die ihm die Turbine direkt hinter der Flamme liefert.',
      note: 'Er dreht 14.000-mal pro Minute, fast dreimal so schnell wie der Fan. Der Diesel auf dieser Seite verdichtet mit einem Kolben 16:1. Hier sind es viele kleine Schritte.',
      wear: [
        [
          'Laute Knalle und Flammen',
          'die Strömung ist abgerissen, man nennt das Pumpen. Schaufeln auf Schäden prüfen.',
        ],
        ['Höhere Abgastemperatur bei gleichem Schub', 'schmutzige Schaufeln oder größere Spalte an ihren Spitzen.'],
      ],
    },
    hpccase: {
      name: 'Verdichtergehäuse & Verstellleitrad',
      material: 'Titan und Stahl, in der Mitte geteilt',
      what: 'Zwei Halbschalen um den Verdichter, mit einer Leitschaufelreihe zwischen allen Schaufelkränzen. Die ersten vier Reihen sind drehbar, jede Schaufel auf ihrem Zapfen.',
      purpose:
        'Die Leitschaufeln lenken die Luft auf die nächsten Laufschaufeln. Bei niedriger Drehzahl schließen die ersten Reihen teilweise, damit vorn nicht mehr Luft eintritt, als hinten weiterkommt.',
      note: 'Jede drehbare Schaufel hat einen Hebel, und ein Ring bewegt alle Hebel einer Reihe zugleich. Zwei Kolben, vom Kraftstoffdruck bewegt, verschieben die Ringe auf Befehl des Triebwerksrechners.',
      wear: [
        ['Träge oder ungleichmäßige Beschleunigung', 'verschlissene Zapfen oder ein klemmender Ring.'],
        ['Pumpen bei niedriger Drehzahl', 'die Schaufeln stehen nicht im Winkel, den der Rechner verlangt.'],
      ],
    },
    bleed: {
      name: 'Zapfluftrohre & Ventile',
      material: 'Rohre aus Titan und Nickellegierung',
      what: 'Die Rohre oben auf dem Kern. Sie entnehmen Luft aus der fünften Verdichterstufe und, wenn das nicht reicht, aus der neunten.',
      purpose:
        'Diese heiße Druckluft versorgt die Kabine, hält die Flügel eisfrei und startet das andere Triebwerk. Die Ventile wählen die Quelle und begrenzen den Druck.',
      note: 'Die Luft ist sauber, weil sie vor der Kraftstoffzugabe entnommen wird. Umsonst ist sie nicht: Je mehr Luft hier abgeht, desto mehr Kraftstoff braucht das Triebwerk für denselben Schub.',
      wear: [
        ['Druckwarnung im Cockpit', 'ein klemmendes Ventil oder eine undichte Schelle.'],
        ['Hitzeschäden neben einem Rohr', 'austretende Heißluft. Fühler am Rohr hätten das melden müssen.'],
      ],
    },
    combcase: {
      name: 'Brennkammergehäuse & Diffusor',
      material: 'Geschmiedete Nickellegierung',
      what: 'Die feste Hülle um die Brennkammer. Vorn nimmt ein sich weitender Kanal, der Diffusor, die Luft aus dem Verdichter auf.',
      purpose:
        'Der Diffusor bremst die Luft, damit sie die Flamme nicht ausbläst. Das Gehäuse hält den vollen Druck des Triebwerks aus, etwa 32 bar, und überträgt die Kräfte zwischen vorn und hinten.',
      note: 'Das Gehäuse selbst bleibt recht kühl. Zwischen ihm und der Kammer strömt Luft mit etwa 550 °C und hält die Hitze der Flamme von der Wand fern.',
      wear: [
        ['Risse um eine Gewindebohrung', 'Ermüdung durch Druck und Hitze, einmal bei jedem Flug.'],
        ['Heiße Stellen außen', 'eine beschädigte Kammer lässt die Flamme zu nah heran.'],
      ],
    },
    fuel: {
      name: 'Kraftstoffdüsen & Zündkerzen',
      material: 'Edelstahl und Nickellegierung',
      what: 'Zwanzig Düsen rund um das Gehäuse, versorgt von einer Ringleitung. Unten sitzt auf jeder Seite eine Zündkerze mit dickem Kabel.',
      purpose:
        'Jede Düse macht aus dem Kraftstoff einen feinen, wirbelnden Nebel, der auf wenigen Zentimetern verbrennt. Die Zündkerzen entzünden ihn beim Start mit kräftigen Funken.',
      note: 'Einmal entzündet, brennt die Flamme von selbst weiter, und die Zündung wird abgeschaltet. Ein Benzinmotor braucht für jeden Arbeitstakt einen neuen Funken, tausende Male pro Minute.',
      wear: [
        ['Ungleichmäßige Abgastemperatur', 'eine verstopfte Düse sprüht schlecht und erzeugt eine heiße Strähne.'],
        [
          'Zündet nicht, riecht aber nach Kraftstoff',
          'verschlissene Zündkerze. Vor dem nächsten Versuch Kraftstoff ablaufen lassen.',
        ],
      ],
    },
    combustor: {
      name: 'Brennkammer',
      material: 'Nickel- oder Kobaltlegierung, Keramikschicht',
      what: 'Eine ringförmige Kammer zwischen Verdichter und Turbine. Jede Kraftstoffdüse endet in einem Drallerzeuger in ihrer Vorderwand.',
      purpose:
        'Hier brennt der Kraftstoff bei etwa 2.000 °C, heißer als der Schmelzpunkt des Metalls. Nur ein Teil der Luft speist die Flamme. Der Rest kommt durch die Löcher, kühlt die Wände und verdünnt das heiße Gas.',
      note: 'Anders als im Zylinder steigt der Druck nicht, er sinkt sogar leicht. Stattdessen dehnt sich das Gas aus und wird schneller, und genau das treibt die Turbinen an.',
      wear: [
        ['Risse zwischen den Löchern', 'viele Heiz- und Kühlzyklen. Kurze Risse sind erlaubt und werden beobachtet.'],
        ['Verbrannte oder fehlende Schicht', 'eine schlechte Kraftstoffdüse oder verstopfte Kühllöcher.'],
      ],
    },
    hptnozzle: {
      name: 'Turbinenleitrad',
      material: 'Nickel-Feinguss, Keramikschicht',
      what: 'Ein Ring aus 42 hohlen Leitschaufeln direkt hinter der Flamme, dazu der Ring, in dem die erste Turbine läuft.',
      purpose:
        'Die Leitschaufeln verengen den Weg, sodass das Gas etwa Schallgeschwindigkeit erreicht, und lenken es seitlich auf die Turbinenschaufeln. Sie treffen auf das heißeste Gas im ganzen Triebwerk.',
      note: 'Luft aus dem Verdichter strömt durch die hohlen Schaufeln und aus kleinen Löchern heraus. Sie legt sich als kühler Film darüber. Ohne ihn würden sie in Sekunden schmelzen.',
      wear: [
        ['Verbrannte Hinterkanten', 'verstopfte Kühllöcher, oft durch Vulkanasche oder Wüstenstaub.'],
        ['Weniger Schub bei gleicher Temperatur', 'die Durchgänge haben sich durch Verschleiß geweitet.'],
      ],
    },
    hpt: {
      name: 'Hochdruckturbine',
      material: 'Einkristallschaufeln aus Nickel, geschmiedete Scheibe',
      what: 'Eine Scheibe mit 62 kurzen, gekühlten Schaufeln. Ihre Welle verbindet sie mit dem Verdichter davor, zusammen bilden sie den Kernrotor.',
      purpose:
        'Sie holt etwa 20 MW aus dem heißen Gas und treibt damit den Verdichter an. Die Scheibe hält die Schaufeln an tannenbaumförmigen Füßen gegen einen sehr starken Zug nach außen.',
      note: 'Jede Schaufel ist ein einziger Metallkristall. Ohne Korngrenzen dehnt sie sich unter Hitze und Last kaum. Ein Turbolader wie am Diesel nutzt dasselbe Prinzip im Kleinen.',
      wear: [
        [
          'Abgastemperatur nahe am Grenzwert',
          'abgenutzte Schaufelspitzen. Meist bestimmt das den Zeitpunkt der Überholung.',
        ],
        ['Schicht blättert von den Schaufeln', 'Hitze und Salz. Zu sehen mit dem Boroskop.'],
      ],
    },
    lptcase: {
      name: 'Turbinengehäuse & Leitschaufeln',
      material: 'Nickellegierung, Wabendichtungen',
      what: 'Ein sich weitendes Gehäuse, innen mit vier Reihen Leitschaufeln. Außen umgeben es Rohre mit kleinen Löchern, und neun Fühler messen die Gastemperatur.',
      purpose:
        'Die Leitschaufeln lenken das Gas auf ein Rad nach dem anderen. Die Rohre blasen kühle Fanluft auf das Gehäuse: Es schrumpft, und der Spalt an den Schaufelspitzen schließt sich. Das spart Kraftstoff im Reiseflug.',
      note: 'Das Gehäuse weitet sich, weil sich das Gas bei fallendem Druck ausdehnt. Die Fühler zeigen den Piloten die wichtigste Temperatur des Triebwerks, kurz EGT.',
      wear: [
        ['Mehr Verbrauch im Reiseflug', 'das Kühlluftventil klemmt, die Spalte bleiben offen.'],
        ['Springende Temperaturanzeige', 'ein defekter Fühler oder ein defektes Kabel.'],
      ],
    },
    lpt: {
      name: 'Niederdruckturbine',
      material: 'Schaufeln und Scheiben aus Nickellegierung',
      what: 'Vier miteinander verschraubte Räder, die nach hinten größer werden. Die Schaufelspitzen bilden zusammen geschlossene Ringe.',
      purpose:
        'Sie entnimmt dem Gas den größten Teil der übrigen Energie und leitet sie über die lange innere Welle zum Fan. Dabei kühlt das Gas auf etwa 600 °C ab.',
      note: 'Sie braucht vier Räder, weil sie so langsam dreht wie der Fan. Die erste Turbine leistet Ähnliches mit einem einzigen Rad bei fast dreifacher Drehzahl.',
      wear: [
        ['Metallteile im Abgasrohr', 'eine gebrochene Schaufel. Das Triebwerk darf nicht mehr gestartet werden.'],
        ['Vibration im Takt der Fandrehzahl', 'beschädigte Schaufelspitzen oder ein loses Wuchtgewicht.'],
      ],
    },
    rearframe: {
      name: 'Hinterer Turbinenrahmen',
      material: 'Gegossene Nickellegierung',
      what: 'Ein Ring mit vierzehn Streben quer durch das Abgas. In seiner Mitte sitzt das Gehäuse des hinteren Lagers, oben stehen drei Ösen.',
      purpose:
        'Er trägt das hintere Ende der inneren Welle und hängt das Heck des Triebwerks am Flugzeug auf. Die leicht gebogenen Streben richten zudem das Gas aus, bevor es austritt.',
      note: 'Die Streben stehen in etwa 600 °C heißem Gas, das Lager in der Mitte braucht dagegen kühles Öl. Dazwischen strömt Luft, und der Rahmen kann sich dehnen, ohne sich zu verziehen.',
      wear: [
        ['Risse am Übergang von Strebe zu Ring', 'Nabe und Ring dehnen sich bei Hitze zu verschiedenen Zeiten.'],
        ['Rauch nach dem Abstellen', 'Öl aus dem hinteren Lager tropft auf heißes Metall.'],
      ],
    },
    exhaust: {
      name: 'Schubdüse & Abgaskegel',
      material: 'Blech aus Titan und Nickellegierung',
      what: 'Eine sich verengende Hülse und ein spitzer Kegel ganz am Ende des Triebwerks. Das heiße Gas tritt durch den Ring dazwischen aus.',
      purpose:
        'Der enger werdende Kanal wandelt den restlichen Druck des Gases in Geschwindigkeit um. Dieser heiße Strahl liefert etwa 20 % des Schubs, und der Kegel verhindert Wirbel hinter der Nabe.',
      note: 'Hier bewegt sich nichts. Kampfjets haben Düsen, die sich öffnen und schließen, weil ein Nachbrenner einen weiteren Austritt braucht. Ein Verkehrsflugzeug braucht das nicht.',
      wear: [
        ['Falten oder Risse im Blech', 'Hitze und starker Schall rütteln am dünnen Metall.'],
        ['Dunkle Streifen', 'ein Ölleck oder eine Düse, die schlecht verbrennt.'],
      ],
    },
    drive: {
      name: 'Radialwelle & Zahnräder',
      material: 'Einsatzgehärteter Stahl',
      what: 'Eine dünne Welle vom Kern durch die unterste Strebe nach unten, mit Kegelrädern an beiden Enden, und sieben Zahnräder nebeneinander im Getriebe.',
      purpose:
        'Sie bringt Leistung vom Kernrotor zu den Pumpen und zum Generator. Beim Start läuft es umgekehrt: Der Anlasser dreht über sie den Kern.',
      note: 'Der Kern treibt sie an, weil er sich beim Start zuerst dreht und nie sehr langsam wird. Die Welle macht 21.000 Umdrehungen pro Minute, mehr als alles andere im Triebwerk.',
      wear: [
        ['Der Kern dreht beim Start nicht', 'eine abgescherte Welle oder ein defekter Anlasser.'],
        ['Stahlspäne im Öl', 'Grübchen an den Zähnen oder ein verschlissenes Lager.'],
      ],
    },
    gearbox: {
      name: 'Hilfsgerätegetriebe',
      material: 'Gehäuse aus Aluminiumguss',
      what: 'Ein gebogenes Gehäuse unter dem Triebwerk. Daran sind der Generator, die Hydraulikpumpe, die Ölpumpen und weitere Geräte angeschraubt.',
      purpose:
        'Es treibt alles an, was Flugzeug und Triebwerk brauchen: Strom, Hydraulikdruck, Kraftstoff und Öl. Jedes Gerät lässt sich von außen wechseln, ohne das Triebwerk zu zerlegen.',
      note: 'Der Diesel treibt Pumpen und Lichtmaschine mit Riemen an. Bei diesen Drehzahlen und vielen Stunden Flug sind nur Zahnräder im Ölnebel zuverlässig genug.',
      wear: [
        ['Öl tropft am tiefsten Punkt', 'eine verschlissene Dichtung an einem angebauten Gerät.'],
        ['Generatorfehler im Cockpit', 'zu wenig Öl im Generator oder verschlissene Wicklungen.'],
      ],
    },
    starter: {
      name: 'Luftturbinenanlasser',
      material: 'Aluminium und Stahl, kleines Turbinenrad',
      what: 'Eine kleine Turbine am Getriebe mit eigenem Luftrohr und einem runden Ventil davor.',
      purpose:
        'Druckluft aus einer kleinen Turbine im Heck des Flugzeugs treibt ihn an. Über das Getriebe dreht er den Kern, bis Kraftstoff zugegeben wird, und kuppelt bei etwa halber Drehzahl aus.',
      note: 'Ein Elektromotor gleicher Leistung wäre viel schwerer. Die Autoanlasser auf dieser Seite brauchen etwa 2 kW, dieser hier leistet mehr als 50.',
      wear: [
        ['Das Triebwerk dreht zu langsam zum Zünden', 'zu wenig Luftdruck oder ein Ventil, das nicht ganz öffnet.'],
        ['Heulen auch nach dem Start', 'die Kupplung hat nicht gelöst. Luft sofort abstellen.'],
      ],
    },
    fuelpump: {
      name: 'Kraftstoffpumpe & Zumesseinheit',
      material: 'Aluminiumgehäuse, Zahnräder aus Stahl',
      what: 'Ein Block hinter dem Getriebe mit Zahnradpumpe, Filter, Wärmetauscher und einer Einheit voller kleiner Ventile.',
      purpose:
        'Die Pumpe fördert immer mehr als nötig. Die Zumesseinheit lässt auf Befehl des Rechners die richtige Menge durch und schickt den Rest zurück. Beim Start fließen etwa 4.500 kg Kraftstoff pro Stunde.',
      note: 'Im Wärmetauscher kühlt der Kraftstoff das Öl, und das Öl wärmt den Kraftstoff. Das schmilzt Eis in Kraftstoff, der stundenlang in kalten Flügeltanks war.',
      wear: [
        ['Filterwarnung', 'Schmutz oder Eis im Kraftstoff.'],
        ['Schub schwankt von selbst', 'ein klemmendes Ventil in der Zumesseinheit.'],
      ],
    },
    oil: {
      name: 'Öltank',
      material: 'Edelstahl',
      what: 'Ein Tank für etwa 20 Liter synthetisches Öl, mit Bändern am Fangehäuse befestigt. Gelber Deckel und Schauglas zeigen zum Mechaniker.',
      purpose:
        'Er versorgt die Pumpen, die Öl auf Lager und Zahnräder spritzen und sie so kühlen. Andere Pumpen holen das heiße, schäumende Öl zurück, und der Tank trennt es von der Luft.',
      note: 'Die Wellen laufen hier in Kugel- und Rollenlagern, und das Öl berührt nie brennenden Kraftstoff. Es bleibt jahrelang sauber und wird nachgefüllt, nicht gewechselt wie im Auto.',
      wear: [
        ['Ölstand sinkt schnell', 'eine undichte Dichtung an einem der Lager.'],
        ['Öl riecht nach Kraftstoff', 'ein Leck im Wärmetauscher.'],
      ],
    },
    ecu: {
      name: 'Triebwerksrechner',
      material: 'Aluminiumgehäuse, Gummilager',
      what: 'Der blaue Kasten am Fangehäuse. Er enthält zwei vollständige Rechner. Piloten kennen das System als FADEC, eine digitale Regelung mit voller Befugnis.',
      purpose:
        'Er liest viele Male pro Sekunde Drehzahlen, Drücke und Temperaturen und stellt Kraftstoff, Leitschaufeln und Ventile ein. Der Pilot verlangt nur Schub. Der Rechner entscheidet, wie er sicher erreicht wird.',
      note: 'Fällt ein Rechner aus, übernimmt sofort der andere. Das Triebwerk hat für sie einen eigenen kleinen Generator, sie arbeiten also weiter, auch wenn das Flugzeug den Strom verliert.',
      wear: [
        ['Fehlermeldung für einen Kanal', 'oft ein loser Stecker oder ein Fühler, selten der Rechner.'],
        ['Fehler, die im Flug kommen und gehen', 'Feuchtigkeit in einem Stecker oder ein scheuerndes Kabel.'],
      ],
    },
    harness: {
      name: 'Triebwerkskabelbaum',
      material: 'Vernickelte Kupferleitungen, hitzefeste Schläuche, verschraubte Metallstecker',
      what: 'Das Leitungsbündel, das den Triebwerksrechner mit allen Sensoren, Motoren und Ventilen verbindet. Ein Arm läuft über das Fangehäuse, einer hinunter zum Getriebe und einer durch den Nebenstrom zum heißen Kern.',
      purpose:
        'Er führt winzige Signale von den Sensoren zum Rechner und Befehle zurück an Kraftstoff, Leitschaufeln und Ventile. Metallschellen halten ihn alle paar Zentimeter, denn eine Leitung, die vibriert, scheuert durch.',
      note: 'Ein Kabel nahe der Turbine muss weit mehr Hitze aushalten als jedes im Auto. Echte Triebwerke haben die meisten Stromkreise außerdem doppelt, einen für jede Hälfte des Rechners. Hier ist jeder nur einmal gezeichnet.',
      wear: [
        ['Eine Meldung, die mit den Vibrationen kommt und geht', 'Leitung durchgescheuert oder Pin lose.'],
        ['Mehrere Sensoren fallen zugleich aus', 'gemeinsamer Stecker beschädigt oder Schelle gebrochen.'],
        ['Harte, rissige Schläuche', 'Hitze aus einem undichten Luftrohr in der Nähe.'],
      ],
    },
  },
  wiring,
};

export default text;
