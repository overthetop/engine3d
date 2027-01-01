import type { VTwinText } from '../../catalog';

export const valveDrive = {
  camshaft: {
    name: 'Nockenwelle',
    material: 'Gehärteter Stahl',
    what: 'Eine kurze Welle mit vier Nocken und einem großen Zahnrad, rechts im Steuerraum.',
    purpose:
      'Sie dreht halb so schnell wie die Kurbelwelle. Jeder Nocken hebt einen Stößel und über eine Stoßstange ein Ventil.',
    note: 'Eine Nockenwelle unten im Motor leistet, wofür die Autos hier zwei oder vier brauchen. Zahnräder treiben sie an, also kann sich keine Kette und kein Riemen längen.',
    wear: [
      ['Ticken, das lauter wird', 'ein verschlissener Nocken.'],
      ['Heulen aus dem Steuerraum', 'Zahnräder, deren Größe nicht zusammenpasst.'],
    ],
    service: [
      'S&S-Nockenwelle 640: 265° Öffnungsdauer und 0,640 Zoll (16,26 mm) Ventilhub.',
      'Axialspiel: 0,005–0,015 Zoll (0,127–0,381 mm), verschlissen höchstens 0,016 Zoll (0,406 mm).',
    ],
  },
  cambearing: {
    name: 'Nockenwellenlager & Scheiben',
    material: 'Stahlnadeln, Bronzescheibe',
    what: 'Ein Nadellager tief im Steuerraum, davor eine Anlaufscheibe und eine Ausgleichsscheibe.',
    purpose:
      'Es trägt das innere Ende der Nockenwelle. Die Dicke der Ausgleichsscheibe bestimmt, wie weit sich die Welle längs bewegen kann.',
    note: 'Das andere Ende läuft in einer Bronzebuchse im Deckel. Die richtige Scheibe findet man nur, wenn man bei angeschraubtem Deckel misst.',
    wear: [
      ['Nadeln im Öl', 'ein zerstörtes Lager, Motor zerlegen.'],
      ['Klopfen aus dem Steuerraum', 'zu viel Axialspiel.'],
    ],
    service: [
      'Nockenwelle in der Buchse des Deckels: 0,0007–0,0020 Zoll (0,018–0,051 mm), verschlissen höchstens 0,0035 Zoll (0,089 mm).',
    ],
  },
  tappets: {
    name: 'Hydrostößel',
    material: 'Gehärteter Stahl, Rollen',
    what: 'Vier kleine Zylinder mit einer Rolle am unteren Ende, die auf der Nockenwelle läuft.',
    purpose:
      'Sie geben den Hub der Nocken an die Stoßstangen weiter. Öl im Inneren gleicht jedes Spiel aus, die Ventile müssen also nie eingestellt werden.',
    note: 'Luftgekühlte Zylinder wachsen beim Warmwerden deutlich. Das Öl in den Stößeln gleicht das ohne jede Arbeit aus.',
    wear: [
      ['Klappern in den ersten Sekunden', 'Öl ist herausgelaufen.'],
      ['Ständiges Klappern', 'Schmutz im Stößel oder falsche Länge der Stoßstange.'],
    ],
    service: [
      'Spiel in der Führung: 0,0006–0,0017 Zoll (0,015–0,043 mm), verschlissen höchstens 0,0022 Zoll (0,056 mm).',
    ],
  },
  tappetguides: {
    name: 'Stößelführungen',
    material: 'Gefrästes Aluminium',
    what: 'Zwei Blöcke oben auf dem Steuerraum, jeder mit zwei Bohrungen.',
    purpose: 'Sie führen die Stößel und hindern sie am Verdrehen, damit die Rollen gerade auf den Nocken laufen.',
    note: 'Jeder Block steht in der Richtung seines Zylinders. Beide lassen sich wechseln, ohne das Kurbelgehäuse zu öffnen.',
    wear: [
      ['Öl unter den Stoßstangenrohren', 'eine undichte Dichtung.'],
      ['Rolle einseitig verschlissen', 'eine Führung, die nicht fluchtet.'],
    ],
    service: ['Schrauben: 90–120 in-lb (10–14 Nm).'],
  },
  tappetscreen: {
    name: 'Ölsieb der Stößel',
    material: 'Messinggewebe',
    what: 'Ein kleines Sieb im Ölzulauf der Stößel, unter einem Schlitzstopfen.',
    purpose: 'Es hält Schmutz zurück, der die feinen Ventile in den Stößeln verstopfen würde.',
    note: 'Man vergisst es leicht, weil es unter einem unscheinbaren Stopfen sitzt. Bei diesem Motor gehört es zu jedem zweiten Ölwechsel.',
    wear: [
      ['Stößel klappern nach dem Ölwechsel', 'ein verstopftes Sieb.'],
      ['Öl am Stopfen', 'ein alter O-Ring.'],
    ],
    service: ['Alle 2.500 Meilen prüfen und alle 5.000 Meilen ersetzen.'],
  },
  pushrods: {
    name: 'Einstellbare Stoßstangen',
    material: 'Stahlrohr mit Einsteller',
    what: 'Vier dünne Stangen von den Stößeln hinauf zu den Kipphebeln. Eine Schraube am unteren Ende stellt ihre Länge ein.',
    purpose: 'Sie tragen die Bewegung der Nockenwelle an den Zylindern vorbei zu den Köpfen.',
    note: 'Man kann sie so weit kürzen, dass sie bei montierten Kipphebelgehäusen herauskommen. Alle vier sind verschieden lang, die vordere des Auslasses am längsten.',
    wear: [
      ['Loses Klappern nach der Arbeit', 'eine Kontermutter, die sich gelöst hat.'],
      ['Ventil bleibt offen, keine Kompression', 'eine zu lange Stoßstange.'],
    ],
    service: [
      'Am kalten Motor arbeiten, ein Zylinder nach dem anderen, mit dessen Kolben im oberen Totpunkt der Verdichtung.',
      'Mit S&S-Stößeln HL2T: verlängern, bis die Stange den Kolben des Stößels berührt, dann vier Umdrehungen weiter, sodass das Ventil öffnet. 20 bis 30 Minuten warten. Kürzen, bis sie sich gerade drehen lässt, dann eine Umdrehung mehr (6 Schlüsselflächen).',
      'Das Gewinde hat 32 Gänge pro Zoll, eine Umdrehung sind also 0,031 Zoll (0,787 mm). Kontermutter: 90–120 in-lb (10–14 Nm).',
      'Den Motor erst drehen, wenn sich beide Stoßstangen mit den Fingern drehen lassen.',
    ],
  },
  pushrodcovers: {
    name: 'Stoßstangenrohre',
    material: 'Verchromter Stahl',
    what: 'Vier Rohre um die Stoßstangen, jedes aus zwei Hälften, die ineinander gleiten.',
    purpose: 'Sie halten das Öl innen und leiten es von den Köpfen zurück in den Steuerraum.',
    note: 'Ziehe die Federklammer heraus, und die obere Hälfte rutscht nach unten. Dann kommst du an den Einsteller der Stoßstange.',
    wear: [
      ['Öl am unteren Ende', 'ein verhärteter O-Ring.'],
      ['Rohr klappert', 'eine Klammer, die falsch sitzt.'],
    ],
  },
  pinion: {
    name: 'Kurbelwellenrad & Pumpenschnecke',
    material: 'Gehärteter Stahl',
    what: 'Zwei Räder auf der rechten Welle der Schwungscheiben, von einer Mutter gehalten.',
    purpose: 'Das große dreht die Nockenwelle. Das kleine ist eine Schnecke und dreht die Welle der Ölpumpe.',
    note: 'Ohne diese Schnecke gibt es kein Öl. S&S betont, dass ihr angefastes Ende zu den Schwungscheiben zeigt.',
    wear: [
      ['Heulen im Takt der Drehzahl', 'zu wenig Spiel zwischen den Zahnrädern.'],
      ['Gar kein Öldruck', 'ein abgescherter Keil an der Schnecke.'],
    ],
    service: ['Mutter: 50 ft-lb (68 Nm), mit Schraubensicherung 272.'],
  },
  breather: {
    name: 'Entlüfterrad',
    material: 'Stahl',
    what: 'Ein hohles Zahnrad mit Fenstern, das so schnell dreht wie die Kurbelwelle.',
    purpose:
      'Es öffnet, wenn die Kolben abwärts gehen und Luft hinausschieben, und schließt, wenn sie aufwärts gehen. So entsteht unter ihnen wenig Druck.',
    note: 'Beide Kolben bewegen sich fast gemeinsam und schieben bei jeder Umdrehung einen ganzen Liter Luft hinaus. Im Auto mit vier Zylindern wandert die Luft nur von einem zum anderen.',
    wear: [
      ['Ölt an vielen Stellen', 'Druck im Kurbelgehäuse.'],
      ['Öl im Luftfilter', 'ein verschlissenes Rad oder ein zu voller Tank.'],
    ],
    service: [
      'Axialspiel, mit der Scheibe eingestellt: 0,005–0,015 Zoll (0,127–0,381 mm), verschlissen höchstens 0,016 Zoll (0,406 mm).',
      'Spiel im Gehäuse: 0,0015–0,0030 Zoll (0,038–0,076 mm), verschlissen höchstens 0,0040 Zoll (0,102 mm).',
    ],
  },
  gearcover: {
    name: 'Steuerdeckel',
    material: 'Poliertes Aluminium',
    what: 'Der Deckel des Steuerraums mit seinem Kegel und dem runden Deckelchen, auf der rechten Seite.',
    purpose:
      'Er trägt die äußeren Enden von Nockenwelle und rechter Kurbelwelle in Bronzebuchsen. Durch ihn gelangt das Öl in die Kurbelwelle.',
    note: 'Im Kegel saßen früher die Zündkontakte. Mit elektronischer Einspritzung ist er leer, gibt dem Motor aber noch immer sein Gesicht.',
    wear: [
      ['Sinkender Öldruck bei Hitze', 'eine verschlissene Buchse an der Kurbelwelle.'],
      ['Öl unter dem Deckel', 'eine gerissene Dichtung.'],
    ],
    service: [
      'Schrauben: 100–120 in-lb (11–14 Nm).',
      'Kurbelwelle in ihrer Buchse: 0,0010–0,0025 Zoll (0,025–0,064 mm), verschlissen höchstens 0,0035 Zoll (0,089 mm).',
    ],
  },
  covergasket: {
    name: 'Dichtung des Steuerdeckels',
    material: 'Beschichtetes Blech',
    what: 'Die dünne Dichtung zwischen dem Steuerraum und seinem Deckel.',
    purpose:
      'Sie hält das Öl zurück. Ihre Dicke zählt auch beim Spiel von Nockenwelle und Entlüfterrad, nimm also die Sorte, mit der du gemessen hast.',
    note: 'Bei den Motoren mit Steuerkette dichtet oft eine Raupe Silikon den Deckel. Hier könnte ein loses Stück die Ölpumpe verstopfen.',
    wear: [
      ['Öl an der untersten Schraube', 'eine geschrumpfte Dichtung.'],
      ['Nockenwelle klemmt nach der Arbeit', 'eine dünnere Dichtung als vorher.'],
    ],
  },
} satisfies Partial<VTwinText['parts']>;
