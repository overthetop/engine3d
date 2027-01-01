import type { TankText } from '../../catalog';

export const bottomEnd = {
  crankcase: {
    name: 'Kurbelgehäuse',
    material: 'Aluminiumguss',
    what: 'Ein leichtes Gussteil mit sieben Lagerwänden. Alles andere ist daran verschraubt, und die zwölf Zylinder stehen auf seinen zwei schrägen Flächen.',
    purpose:
      'Es hält die Kurbelwelle gegen den Druck der Kolben und trägt Zylinder, Lüfter und Zahnräder. Ein Ölkanal läuft an der Seite entlang zu den Hauptlagern.',
    note: 'Anders als die Blöcke der Automotoren hier hat es weder Zylinder noch Wassermantel. Ein beschädigter Zylinder wird einzeln getauscht, das Gehäuse bleibt an seinem Platz.',
    wear: [
      ['Öl an der Trennfuge zur Ölwanne', 'müde Dichtung oder lose Mutter.'],
      ['Stehbolzen aus dem Metall gerissen', 'überdrehtes Gewinde im Aluminium.'],
    ],
    service: ['Reparatur des Kurbelgehäuses: WP 0137. Prüfung der Hauptlager: WP 0138.'],
  },
  maincaps: {
    name: 'Hauptlagerdeckel',
    material: 'Geschmiedetes Aluminium',
    what: 'Sieben Deckel unter der Kurbelwelle, jeder an vier Stehbolzen und mit beiden Wänden des Gehäuses verspannt.',
    purpose: 'Sie halten die Kurbelwelle im Gehäuse. Jeder Arbeitstakt zieht am Deckel neben sich.',
    note: 'Die Deckel sind von vorn nach hinten mit 1 bis 7 markiert. Sie sind zusammen mit dem Gehäuse gebohrt, darum passt keiner an den Platz eines anderen.',
    wear: [
      ['Öldruck sinkt bei warmem Motor', 'Lager über die Grenze verschlissen.'],
      ['Tiefes Klopfen unter Last', 'loser Deckel oder beschädigte Schale.'],
    ],
    service: [
      'Muttern der Stehbolzen, WP 0174: erst 500, dann 700–825 in-lb (79–93 Nm), mit einer Dehnung von 0,019–0,022 Zoll (0,48–0,56 mm), nie über 0,024 Zoll (0,61 mm).',
      'Ziehe nie eine einzelne Mutter nach. Löse den ganzen Deckel und ziehe ihn neu an.',
    ],
  },
  tierods: {
    name: 'Queranker',
    material: 'Hochfester Stahl',
    what: 'Vierzehn lange Stangen quer durch das Kurbelgehäuse, zwei durch jeden Hauptlagerdeckel.',
    purpose:
      'Sie verhindern, dass sich die Gehäusewände spreizen, wenn die Zylinder daran ziehen, und halten die Deckel seitlich.',
    note: 'Das V ist unter der Kurbelwelle offen, und die Wände würden sich bewegen. Große Lkw-Motoren lösen das mit kurzen seitlichen Schrauben.',
    wear: [
      ['Öl an den Muttern außen', 'plattgedrückte Dichtscheibe.'],
      ['Spuren zwischen Deckel und Gehäuse', 'Anker ohne Vorspannung.'],
    ],
    service: ['Muttern, WP 0174: 640 in-lb (53 lb-ft, 72 Nm), nachdem die Deckel fest sind.'],
  },
  mainbearings: {
    name: 'Hauptlager',
    material: 'Stahlschalen, beschichtet',
    what: 'Vierzehn Halbschalen um die sieben Zapfen. Das Paar in der Mitte hat Bunde.',
    purpose:
      'Gepumptes Öl lässt die Kurbelwelle in ihnen schwimmen. Die Bunde in der Mitte, an Lager 4, halten sie in Längsrichtung fest.',
    note: 'Solche Gleitlager tragen plötzliche Lasten besser als Kugeln oder Rollen, solange der Öldruck stimmt.',
    wear: [
      ['Niedriger Öldruck im Leerlauf', 'Schalen über die Grenze verschlissen.'],
      ['Kurbelwelle wandert vor und zurück', 'verschlissene Bunde an Lager 4.'],
    ],
    service: [
      'Innendurchmesser eingebaut, WP 0139: 4,2520–4,2539 Zoll (108,00–108,05 mm), Verschleißgrenze 4,2549 Zoll (108,07 mm).',
      'Axialspiel der Kurbelwelle: 0,007–0,015 Zoll in WP 0003, aber 0,011–0,019 Zoll in WP 0139. Sieh im aktuellen Handbuch nach.',
    ],
  },
  crank: {
    name: 'Kurbelwelle',
    material: 'Geschmiedeter Stahl',
    what: 'Eine Welle mit sechs Kröpfungen auf sieben Zapfen. Zwei Pleuel teilen sich jede Kröpfung, eines von jeder Bank.',
    purpose:
      'Sie macht aus dem Druck von zwölf Kolben eine Drehung. Gegengewichte gleichen die Kröpfungen aus, und Bohrungen bringen Öl zu den Pleueln.',
    note: 'Bei 90° zwischen den Bänken folgen die Arbeitstakte abwechselnd nach 30° und 90°. Von vorn gesehen dreht sie im Uhrzeigersinn.',
    wear: [
      ['Riefige Kurbelzapfen', 'schmutziges Öl oder zu wenig davon.'],
      ['Schwingung bei einer Drehzahl', 'defekter Dämpfer oder verbogene Welle.'],
    ],
    service: [
      'Kurbelzapfen 3,7495–3,7505 Zoll (95,24–95,26 mm), Hauptzapfen 4,2495–4,2505 Zoll (107,94–107,96 mm), WP 0139.',
      'Schlag höchstens 0,025 Zoll (0,64 mm).',
      'Drehe sie vor dem Herausheben, bis die Gegengewichte der Kröpfungen 1 und 6 nach oben zeigen.',
    ],
  },
  damper: {
    name: 'Schwingungsdämpfer',
    material: 'Stahlring in Silikonöl',
    what: 'Ein geschlossenes ringförmiges Gehäuse vorn auf der Kurbelwelle, in dem ein schwerer Ring in zähem Öl schwimmt.',
    purpose:
      'Jeder Arbeitstakt verdreht die lange Kurbelwelle ein wenig. Der Ring hinkt hinterher, und das Öl macht aus dieser Schwingung Wärme.',
    note: 'Ein Gummidämpfer wie in den Automotoren hier altert. Dieser versagt, wenn sein Gehäuse verbeult oder undicht ist.',
    wear: [
      ['Gebrochene Kurbelwelle oder Zähne', 'ein Dämpfer, der nicht mehr wirkt.'],
      ['Ölfilm auf dem Dämpfer selbst', 'undichtes Gehäuse.'],
    ],
    service: [
      'Schrauben, WP 0174: 975–1.025 in-lb (110–116 Nm).',
      'Nie am Dämpfer hebeln oder darauf schlagen. Eine Beule blockiert den Ring im Inneren, und der Dämpfer muss ersetzt werden.',
    ],
  },
  accessorygear: {
    name: 'Zahnrad für Nebenantriebe',
    material: 'Gehärteter Stahl',
    what: 'Das große Zahnrad hinten auf der Kurbelwelle, im Räderkasten.',
    purpose:
      'Es treibt alles andere an: Nockenwellen, Lüfter und Einspritzpumpe darüber, den Generator rechts, das Anlasserrad links und die Ölpumpe darunter.',
    note: 'Die Kurbelwelle braucht weder Riemen noch Kette. Ein gebrochener Zahn hier legt den ganzen Motor still, darum wird das Spiel bei jeder Überholung gemessen.',
    wear: [
      ['Heulen im Takt der Drehzahl', 'verschlissene Zähne oder zu viel Spiel.'],
      ['Stahlspäne in der Ölwanne', 'gebrochener Zahn.'],
    ],
    service: [
      'Zahnspiel 0,004–0,009 Zoll (0,10–0,23 mm), Verschleißgrenze 0,012 Zoll (0,30 mm).',
      'Drehmoment: WP 0174 nennt 400–450 in-lb, WP 0141 nennt 52 lb-ft für die 12 Schrauben. Sieh im aktuellen Handbuch nach.',
    ],
  },
  oilseal: {
    name: 'Hinterer Wellendichtring',
    material: 'Aluminium, Gummilippe',
    what: 'Zwei Gehäusehälften, die den Räderkasten um das Ende der Kurbelwelle schließen, mit dem Dichtring dazwischen.',
    purpose: 'Er hält das Öl im Motor, wo die Kurbelwelle zum Getriebe austritt.',
    note: 'Das Gehäuse ist geteilt, damit es sich bei eingebauter Kurbelwelle montieren lässt.',
    wear: [
      ['Öl zwischen Motor und Getriebe', 'verhärtete Lippe.'],
      ['Neuer Ring sofort undicht', 'Rille in der Lauffläche.'],
    ],
    service: ['Gehäuse des Dichtrings: WP 0136.'],
  },
  flywheel: {
    name: 'Schwungrad',
    material: 'Geschmiedeter Stahl',
    what: 'Eine schwere Scheibe hinten an der Kurbelwelle, mit den Einstellmarken auf dem Rand.',
    purpose: 'Es gleicht die Drehung zwischen den Arbeitstakten aus und gibt das Drehmoment ans Getriebe weiter.',
    note: 'Hier dreht der Anlasser keinen Zahnkranz am Schwungrad wie im Auto. Er hat ein eigenes Zahnrad im Räderkasten.',
    wear: [
      ['Vibration nach einer Reparatur', 'Schlag über der Grenze.'],
      ['Klappern beim Kuppeln', 'verschlissene Verzahnung oder lose Schrauben.'],
    ],
    service: [
      'Die neun Schrauben, WP 0174: 1.300–1.350 in-lb (147–153 Nm). Schlag höchstens 0,015 Zoll (0,38 mm).',
      'Die Marke „1R INJ PORT CLOSE“ zeigt, wo die Einspritzung für Zylinder 1R beginnt.',
    ],
  },
  adapter: {
    name: 'Schwungradgehäuse',
    material: 'Aluminiumguss',
    what: 'Das ringförmige Gehäuse hinter dem Räderkasten, rund um das Schwungrad.',
    purpose:
      'Es schließt den Motor hinten ab und trägt das Getriebe. Motor und Getriebe verlassen den Panzer in einem Stück.',
    note: 'Es hält auch die Adapter von Anlasser und Generator, darum kommen beide zuerst heraus.',
    wear: [
      ['Öl an der Unterkante', 'der Wellendichtring oder die Dichtung.'],
      ['Risse um ein Schraubenloch', 'ein hart abgesetzter Motor.'],
    ],
    service: ['Schwungrad, Gehäuse und Dichtring kommen nach den Zylindern und vor der Kurbelwelle heraus (WP 0178).'],
  },
  rods: {
    name: 'Pleuel',
    material: 'Geschmiedeter Stahl, I-Profil',
    what: 'Zwölf gleiche Pleuel. Die beiden auf jeder Kröpfung sitzen nebeneinander.',
    purpose: 'Sie geben den Druck der Kolben an die Kurbelwelle weiter. Öl steigt in ihnen hoch zum Kolbenbolzen.',
    note: 'Die Pleuel der rechten Bank sitzen zum Dämpfer hin, die der linken zum Schwungrad hin. Darum steht die linke Bank etwas weiter hinten.',
    wear: [
      ['Klopfen, das mit der Last zunimmt', 'verschlissenes Pleuellager.'],
      ['Verbogenes Pleuel', 'Wasser oder Kraftstoff im Zylinder beim Anlassen.'],
    ],
    service: [
      'Muttern, WP 0174: 100–150, dann 600–650, dann 1.250–1.300 in-lb (141–147 Nm).',
      'Seitenspiel 0,009–0,017 Zoll (0,23–0,43 mm), Verschleißgrenze 0,020 Zoll (0,51 mm).',
      'Die Nummern auf Pleuel und Deckel zeigen zur Ölwanne. Vertausche nie Deckel.',
    ],
  },
  rodbearings: {
    name: 'Pleuellager',
    material: 'Stahlschalen, beschichtet',
    what: 'Zwei Halbschalen aus Stahl und Bleibronze im großen Auge jedes Pleuels.',
    purpose: 'Jedes Paar trägt den vollen Druck seines Kolbens auf einem Ölfilm, der dünner als ein Haar ist.',
    note: 'Sie lassen sich von unten wechseln, wenn Ölwanne und Schwallblech ab sind. Die Kurbelwelle bleibt drin.',
    wear: [
      ['Blankes Metall im Ölfilter', 'ein Lager, das sich auflöst.'],
      ['Leichtes Klopfen im Leerlauf', 'zu viel Spiel.'],
    ],
    service: [
      'Innendurchmesser eingebaut, WP 0135: 3,7525–3,7540 Zoll (95,31–95,35 mm), Verschleißgrenze 3,7550 Zoll (95,38 mm).',
    ],
  },
  pins: {
    name: 'Kolbenbolzen',
    material: 'Gehärteter Stahl, hohl',
    what: 'Kurze dicke Rohre, die Kolben und Pleuel verbinden, mit einem Sicherungsring an beiden Enden.',
    purpose: 'Sie geben die Gaskraft vom Kolben an das Pleuel weiter, während beide gegeneinander schwenken.',
    note: 'Der Bolzen kann sich in beiden frei drehen. So verteilt sich der Verschleiß gleichmäßig auf seine Oberfläche.',
    wear: [
      ['Scharfes doppeltes Klopfen im Leerlauf', 'verschlissene Buchse im Pleuel.'],
      ['Riefen im Zylinder', 'herausgesprungener Sicherungsring.'],
    ],
    service: [
      'Bohrung im Kolben 2,1268–2,1270 Zoll (54,02–54,03 mm), Verschleißgrenze 2,1280 Zoll (54,05 mm).',
      'Buchse im Pleuel 2,1275–2,1277 Zoll (54,04 mm).',
    ],
  },
  pistons: {
    name: 'Kolben',
    material: 'Aluminiumlegierung',
    what: 'Zwölf Kolben mit gewölbtem Boden und einer flachen Mulde in der Mitte, in der der Kraftstoff verbrennt.',
    purpose:
      'Sie pressen die Luft auf ein Sechzehntel zusammen, bis sie den Kraftstoff zündet, und nehmen den Druck des brennenden Gases auf. Öl von unten kühlt sie.',
    note: 'Die Wölbung folgt dem runden Dach des Zylinders. Die meisten Diesel hier haben einen flachen Kolbenboden und ein flaches Dach.',
    wear: [
      ['Blauer Rauch', 'verschlissene Ringe oder ein riefiger Schaft.'],
      ['Loch im Kolbenboden', 'tropfende Düse.'],
    ],
    service: [
      'Schaft 5,7410–5,7420 Zoll (145,82–145,85 mm), Verschleißgrenze 5,7380 Zoll (145,75 mm).',
      'Der Pfeil am Bolzenauge zeigt zur Auslassseite, also zum V.',
    ],
  },
  rings: {
    name: 'Kolbenringe',
    material: 'Gusseisen, beschichtet',
    what: 'Drei Verdichtungsringe und ein Ölring auf jedem Kolben. Eine Feder hinter dem Ölring drückt ihn nach außen.',
    purpose:
      'Die oberen Ringe halten das Gas über dem Kolben. Der unterste streift das Öl ab, sodass nur ein Film bleibt.',
    note: 'Die Autos hier haben zwei Verdichtungsringe. Ein dritter hilft einem großen Zylinder, bei Kälte anzuspringen.',
    wear: [
      ['Ölverbrauch und blauer Rauch', 'verschlissene oder festsitzende Ringe.'],
      ['Druck im Kurbelgehäuse', 'Gas, das an ihnen vorbeibläst.'],
    ],
    service: [
      'Stoßspiel, WP 0135: Verdichtungsringe 0,025–0,035 Zoll (0,64–0,89 mm), Ölring 0,035–0,045 Zoll (0,89–1,14 mm).',
      'Höhenspiel: zweiter Ring 0,0055–0,0075, dritter 0,0045–0,0065, Ölring 0,0015–0,0035 Zoll (0,14–0,19, 0,11–0,17 und 0,04–0,09 mm).',
    ],
  },
  sprayers: {
    name: 'Kolben-Spritzdüsen',
    material: 'Stahlrohre',
    what: 'Kleine Düsen im Kurbelgehäuse, eine unter jedem Zylinder.',
    purpose:
      'Jede spritzt einen Ölstrahl von unten gegen ihren Kolben. Das nimmt Wärme mit, die Luft allein nicht abführen könnte.',
    note: 'Eine verstopfte Düse zeigt keine Anzeige an. Der Kolben darüber wird einfach zu heiß.',
    wear: [
      ['Ein Kolben frisst, die anderen sind gut', 'verstopfte oder verbogene Düse.'],
      ['Öldruck etwas zu niedrig', 'lose Düse.'],
    ],
    service: ['Schrauben, WP 0174: 125–150 in-lb (14–17 Nm). Blase jede Düse vor dem Einbau durch.'],
  },
} satisfies Partial<TankText['parts']>;
