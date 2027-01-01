import type { TankText } from '../../catalog';

export const topEnd = {
  basenuts: {
    name: 'Zylinderfußmuttern',
    material: 'Stahl, beschichtet',
    what: 'Achtzehn Muttern rund um den Fuß jedes Zylinders, zusammen 216.',
    purpose: 'Sie pressen den Zylinder auf das Kurbelgehäuse und halten ihn dort gegen den Gasdruck.',
    note: 'Zylinder und Kopf sind hier ein Stück, darum tun diese Muttern die Arbeit der Kopfschrauben eines Automotors.',
    wear: [
      ['Öl rund um einen Zylinderfuß', 'lose Muttern oder beschädigte Dichtung.'],
      ['Gebrochener Stehbolzen', 'ungleichmäßig angezogene Muttern.'],
    ],
    service: [
      'Muttern, WP 0174: 840–860 in-lb (70–72 lb-ft, 95–97 Nm).',
      'Gibt eine Mutter beim Lösen schon unter 70 lb-ft (95 Nm) nach, ersetze ihren Stehbolzen.',
    ],
  },
  cylinders: {
    name: 'Zylinder',
    material: 'Stahlbuchse, Kopf und Rippen aus Aluminium',
    what: 'Zwölf einzelne Zylinder. Buchse, Rippen und Kopf sind für immer zu einem Stück verbunden.',
    purpose:
      'Unter dem gewölbten Dach verbrennt das Gas. Die Rippen geben die Wärme an die Luft ab, die von den Lüftern hindurchgedrückt wird.',
    note: 'Es gibt keine Kopfdichtung, die undicht werden könnte, und kein Kühlwasser. Ein schlechter Zylinder wird gezogen und ersetzt, die anderen elf bleiben stehen.',
    wear: [
      ['Ein Zylinder bleibt kalt', 'defekte Düse oder defektes Ventil.'],
      ['Gebrochene Rippen', 'grobe Behandlung; fehlt zu viel Fläche, muss ein neuer Zylinder her.'],
    ],
    service: [
      'Bohrung 5,751–5,753 Zoll (146,08–146,13 mm). Übermaße 0,010, 0,020, 0,030 und 0,040 Zoll (0,25, 0,51, 0,76 und 1,02 mm).',
      'Ersetze einen Zylinder, dem mehr als 6,25 in² (40 cm²) Rippenfläche fehlen.',
    ],
  },
  intakevalves: {
    name: 'Einlassventile',
    material: 'Legierter Stahl',
    what: 'Das größere Ventil jedes Zylinders, an der Außenseite der Bank.',
    purpose: 'Es öffnet, um die Luft aus dem Krümmer einzulassen, und dichtet ab, während der Kraftstoff verbrennt.',
    note: 'Jeder Zylinder hat ein Einlassventil, viele Automotoren haben zwei. Der große Hub von 0,460 Zoll (11,7 mm) gleicht das aus.',
    wear: [
      ['Schwache Verdichtung', 'verbrannter Sitz oder verbogener Schaft.'],
      ['Ticken unter dem Deckel', 'zu viel Spiel.'],
    ],
    service: [
      'Öffnet 25° vor dem oberen Totpunkt, schließt 55° nach dem unteren Totpunkt (WP 0003).',
      'Schaft 0,4975–0,4980 Zoll (12,64–12,65 mm), Verschleißgrenze 0,4970 Zoll (12,62 mm). Länge 6,355–6,369 Zoll (161,4–161,8 mm).',
    ],
  },
  exhaustvalves: {
    name: 'Auslassventile',
    material: 'Hitzefester Stahl',
    what: 'Das kleinere Ventil, auf der Seite zum V hin.',
    purpose: 'Es lässt das verbrannte Gas in den Krümmer im V. Der größte Teil seiner Wärme geht über den Sitz ab.',
    note: 'Sein Schaft ist dicker als der des Einlassventils, denn er muss viel mehr Wärme ableiten.',
    wear: [
      ['Zischen im Auspuff', 'verbrannter Ventilrand.'],
      ['Ventil klemmt, wenn es warm ist', 'Ölkohle am Schaft.'],
    ],
    service: [
      'Öffnet 45° vor dem unteren Totpunkt, schließt 20° nach dem oberen Totpunkt (WP 0003).',
      'Schaft 0,5570–0,5580 Zoll (14,15–14,17 mm), Verschleißgrenze 0,5565 Zoll (14,14 mm). Länge 7,010–7,024 Zoll (178,1–178,4 mm).',
    ],
  },
  springs: {
    name: 'Ventilfedern',
    material: 'Federstahl',
    what: 'Drei ineinander gesteckte Federn an jedem der 24 Ventile.',
    purpose: 'Sie schließen das Ventil und halten seinen Kipphebel bei jeder Drehzahl am Nocken.',
    note: 'Drei dünne Federn teilen sich die Last und schwingen nicht bei derselben Drehzahl. Bricht eine, halten die anderen das Ventil.',
    wear: [
      ['Aussetzer bei hoher Drehzahl', 'müde Feder.'],
      ['Gebrochene Windung unter dem Deckel', 'alte Feder; tausche alle drei.'],
    ],
    service: [
      'Drehe die Kurbelwelle, bis die Federn entlastet sind, bevor du die letzten vier Schrauben eines Kipphebeldeckels löst.',
    ],
  },
  retainers: {
    name: 'Federteller und Keile',
    material: 'Gehärteter Stahl',
    what: 'Eine Scheibe auf den Federn und ein Kegel aus zwei Hälften, der den Schaft greift.',
    purpose:
      'Die Keile klemmen sich in der Rille des Schafts fest. So halten die Federn das Ventil mit ihrer eigenen Kraft.',
    note: 'Die Idee ist dieselbe wie in jedem Motor auf dieser Seite, nur für drei Federn zugleich.',
    wear: [
      ['Ventil fällt in den Zylinder', 'ein Keil, der nicht richtig saß.'],
      ['Verschlissene Rille im Schaft', 'ein Keil, der sich bewegt.'],
    ],
    service: ['Ventile, Federn und Keile: WP 0145.'],
  },
  rockerarms: {
    name: 'Kipphebel',
    material: 'Geschmiedeter Stahl, Stahlrolle',
    what: 'Zwei Hebel in jedem Kipphebeldeckel. Ein Ende hat eine Rolle am Nocken, das andere eine Schraube am Ventil.',
    purpose: 'Sie schwenken und machen aus der Erhebung des Nockens den Hub des Ventils.',
    note: 'Die Nockenwelle liegt zwischen den beiden Ventilen. Ihre Nocken wirken darum nach beiden Seiten, ohne Stoßstangen.',
    wear: [
      ['Lautes Ticken', 'lose Kontermutter oder verschlissene Rolle.'],
      ['Flache Stelle auf der Rolle', 'Ölmangel.'],
    ],
    service: [
      'Spiel der Rolle 0,0020–0,0030 Zoll (0,051–0,076 mm), Verschleißgrenze 0,0055 Zoll (0,140 mm).',
      'Seitenspiel im Deckel 0,006–0,014 Zoll (0,15–0,36 mm), Verschleißgrenze 0,020 Zoll (0,51 mm).',
      'Kontermutter der Einstellschraube, WP 0174: 200–225 in-lb (23–25 Nm).',
    ],
  },
  rockershafts: {
    name: 'Kipphebelachsen',
    material: 'Gehärteter Stahl',
    what: 'Eine kurze Achse für jeden Kipphebel, von der Seite in den Deckel geschoben und mit einem Stopfen verschlossen.',
    purpose: 'Die Kipphebel schwenken auf ihnen. Das Öl kommt durch die hohle Nockenwelle und den Deckel.',
    note: 'Jeder Hebel hat seine eigene Achse. So lässt sich einer wechseln, ohne den nächsten anzufassen.',
    wear: [
      ['Öl an einem Stopfen', 'fehlender oder harter Dichtring.'],
      ['Hebel mit viel Spiel', 'verschlissene Buchse.'],
    ],
    service: ['Buchse im Kipphebel 0,7495–0,7505 Zoll (19,04–19,06 mm), Verschleißgrenze 0,7520 Zoll (19,10 mm).'],
  },
  rockercovers: {
    name: 'Kipphebeldeckel',
    material: 'Aluminiumguss',
    what: 'Zwölf Deckel, die jeden Zylinder oben schließen und die Kipphebel und die Hälfte jedes Nockenwellenlagers tragen.',
    purpose: 'Sie halten die Kipphebelachsen am Platz und das Öl im Inneren. Die Düse geht durch die Mitte.',
    note: 'Im Auto ist der Deckel eine dünne Haube. Hier trägt er die volle Last der Ventile, darum brauchen seine Schrauben das richtige Drehmoment.',
    wear: [
      ['Öl auf den heißen Rippen', 'harte Dichtung.'],
      ['Nockenwelle dreht nach einer Reparatur schwer', 'schief angezogener Deckel.'],
    ],
    service: [
      'Schrauben, WP 0174: 150–175 in-lb (17–20 Nm), aber 275–325 in-lb (31–37 Nm) neben den Nockenwellenlagern.',
      'Deckel und Zylinder sind zusammen gebohrt. Halte sie als Paar zusammen.',
    ],
  },
  adjustcovers: {
    name: 'Einstelldeckel',
    material: 'Aluminium',
    what: 'Zwei kleine Deckel an jedem Kipphebeldeckel, zusammen 24.',
    purpose:
      'Dahinter sitzen die Einstellschrauben der Ventile. Durch die Öffnungen lässt sich das Spiel messen und einstellen, ohne die Kipphebeldeckel abzunehmen.',
    note: 'Die Automotoren hier haben Hydrostößel und kein Einstellen. Dieser Motor wird von Hand eingestellt.',
    wear: [
      ['Öl an einem Deckel', 'beschädigte Dichtung.'],
      ['Ventile ticken nach einer Wartung', 'Spiel am warmen Motor eingestellt.'],
    ],
    service: [
      'Spiel am kalten Motor: Einlass 0,010 Zoll (0,25 mm), Auslass 0,025 Zoll (0,64 mm). Ablauf: WP 0034.',
      'Schrauben der Deckel, WP 0174: 150–175 in-lb (17–20 Nm).',
    ],
  },
} satisfies Partial<TankText['parts']>;
