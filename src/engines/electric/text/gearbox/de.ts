import type { ElectricText } from '../../catalog';

export const gearbox = {
  gearcase: {
    name: 'Getriebedeckel',
    material: 'Aluminium-Druckguss',
    what: 'Die äußere Hälfte des Getriebes. Rippen laufen über seine Fläche von den drei Wellen zum verschraubten Rand.',
    purpose:
      'Er hält das zweite Lager jeder Welle und das Öl. Die Rippen halten die Wellen in Linie, während die Zähne sie auseinanderdrücken.',
    note: 'Dieses Getriebe hat eine feste Übersetzung und wiegt mit allen Teilen rund 21 kg. Ein Auto mit Verbrennungsmotor braucht sechs Gänge oder mehr und eine Kupplung.',
    wear: [
      ['Ölfilm unter der Fuge', 'gealterte Dichtmasse oder eine lose Schraube.'],
      ['Heulen, das sich zwischen Antrieb und Bremsen ändert', 'verschlissene Zahnräder oder Lager im Inneren.'],
    ],
    service: [
      'Volkswagen SSP 891213 (Ausgabe von 2024): Getriebecode UMF, Übersetzung 12,976. Die erste Ausgabe nennt den Code UMG mit 11,53, also den Code am Gehäuse ablesen.',
    ],
  },
  casebolts: {
    name: 'Getriebeschrauben',
    material: 'Stahl',
    what: 'Die Reihe von Schrauben rund um den Rand des Getriebes.',
    purpose:
      'Sie pressen beide Hälften gleichmäßig zusammen und halten sie gegen die Kräfte der Zahnräder. Löse sie über Kreuz, jeweils ein kleines Stück.',
    note: 'Kurze Schrauben in gleichen Abständen dichten besser als wenige starke. Der Zylinderkopf eines Motors folgt derselben Regel.',
    wear: [
      ['Öl an einer einzelnen Schraube', 'hier fehlt die Spannung.'],
      ['Ausgerissenes Gewinde im Aluminium', 'eine überdrehte oder schief angesetzte Schraube.'],
    ],
    service: [
      'Anzugsmoment und Reihenfolge stehen im Reparaturleitfaden von Volkswagen. Sie sind nicht öffentlich und fehlen deshalb hier.',
    ],
  },
  gearseal: {
    name: 'Getriebedichtung',
    material: 'Silikonkautschuk',
    what: 'Eine dünne Raupe Dichtmasse zwischen beiden Hälften des Getriebes.',
    purpose:
      'Sie hält das Öl im Gehäuse. Zugleich lässt sie fast keinen Spalt, daher behalten die Lager ihre genaue Lage.',
    note: 'Eine dicke Dichtung würde den Abstand der Lager verändern. Deshalb liegt hier Metall auf Metall, und die Paste füllt nur die feinen Riefen.',
    wear: [
      ['Feuchter Staub am Rand', 'eine Unterbrechung in der Raupe.'],
      ['Leck kurz nach einer Reparatur', 'beim Auftragen war Öl auf den Flächen.'],
    ],
  },
  inputshaft: {
    name: 'Eingangswelle mit Zahnrad Z1',
    material: 'Einsatzgehärteter Stahl',
    what: 'Die erste Welle des Getriebes mit einem kleinen Zahnrad mit 23 Zähnen. Ihre Verzahnung schiebt sich in die Rotorwelle.',
    purpose: 'Sie bringt die vollen 310 Nm des Motors zu den Zahnrädern. Sie dreht sich so schnell wie der Rotor.',
    note: 'Gerade Zähne würden bei dieser Drehzahl kreischen. Schräge Zähne lösen sich allmählich ab und laufen viel leiser.',
    wear: [
      ['Singen bei einem bestimmten Tempo', 'verschlissene oder beschädigte Zähne am ersten Räderpaar.'],
      ['Schlag beim Lastwechsel', 'verschlissene Steckverzahnung.'],
    ],
    service: ['Volkswagen SSP 891213: Z1 hat 23 Zähne, und der Eingang verträgt bis zu 310 Nm und 16.000/min.'],
  },
  inputbearing: {
    name: 'Lager der Eingangswelle',
    material: 'Wälzlagerstahl',
    what: 'Das Kugellager am hinteren Ende der Eingangswelle, im Getriebedeckel.',
    purpose:
      'Es nimmt die Seitenkraft des ersten Räderpaars auf. Beim Fahren tropft Öl aus dem Ölfänger darüber darauf.',
    note: 'Es ist das schnellste Lager, das im Getriebeöl läuft. Im Schaltgetriebe würde dieselbe Welle nicht halb so schnell drehen.',
    wear: [
      ['Heulen, das mit dem Tempo wächst', 'verschlissene Laufbahnen, oft durch altes oder zu wenig Öl.'],
      ['Glänzende Flitter am Ablassstopfen', 'ein Lager oder Zahnrad löst sich auf.'],
    ],
  },
  bigwheel: {
    name: 'Zahnrad Z2',
    material: 'Einsatzgehärteter Stahl',
    what: 'Das große Rad der ersten Stufe mit 68 Zähnen. Löcher in seinem dünnen Steg sparen Gewicht.',
    purpose:
      'Das kleine Rad Z1 treibt es an. Die Welle dreht fast dreimal langsamer als der Motor, mit fast dreifachem Drehmoment.',
    note: 'Jedes Gramm, das sich dreht, kostet beim Beschleunigen Energie. Darum ist der Steg dünn, und nur Rand und Nabe sind dick.',
    wear: [
      ['Ticken einmal pro Umdrehung', 'ein ausgebrochener Zahn.'],
      ['Zähne mit Grübchen', 'altes Öl oder Metallstaub darin.'],
    ],
    service: ['Volkswagen SSP 891213: 68 Zähne, und die erste Stufe hat die Übersetzung 2,957.'],
  },
  countershaft: {
    name: 'Abtriebswelle mit Zahnrad Z3',
    material: 'Einsatzgehärteter Stahl',
    what: 'Die Welle in der Mitte trägt das große Rad Z2 und das kleine Rad Z3 mit 18 Zähnen.',
    purpose:
      'Sie verbindet beide Stufen des Getriebes. Ihr kleines Rad gibt das Drehmoment an das größte Rad am Differenzial weiter.',
    note: 'Sie liegt zwischen den beiden anderen Wellen, so passen beide Stufen in ein kurzes Gehäuse. Ein Rückwärtsgang ist unnötig, der Motor dreht einfach rückwärts.',
    wear: [
      ['Brummen unter Last', 'Grübchen an den Zähnen der zweiten Stufe.'],
      ['Metallstaub im Öl', 'Verschleiß dieser stark belasteten Zähne.'],
    ],
    service: ['Volkswagen SSP 891213 (Ausgabe von 2024): Z3 hat im Getriebe mit dem Code UMF 18 Zähne.'],
  },
  counterbearings: {
    name: 'Lager der Abtriebswelle',
    material: 'Wälzlagerstahl',
    what: 'Zwei Kegelrollenlager, je eines an jedem Ende der mittleren Welle.',
    purpose:
      'Sie tragen die Welle und fangen den Schub der schrägen Zähne in beide Richtungen ab, beim Antreiben wie beim Bremsen.',
    note: 'Rollen berühren auf einer langen Linie und tragen mehr als Kugeln. Dafür müssen sie mit Scheiben genau vorgespannt werden.',
    wear: [
      ['Tiefes Brummen bei langsamer Fahrt', 'Grübchen an Rollen oder Laufbahnen.'],
      ['Zahnradgeräusche nach einer Reparatur', 'falsche Vorspannung.'],
    ],
    service: [
      'EV Clinic verkauft einen Reparatursatz mit zwei Lagern für diese Welle. Die Vorspannung veröffentlicht Volkswagen nicht.',
    ],
  },
  shims: {
    name: 'Einstellscheiben',
    material: 'Federstahl',
    what: 'Dünne Ringe hinter den Lagern im Getriebedeckel. Es gibt sie in vielen Dicken, abgestuft in wenigen Hundertstelmillimetern.',
    purpose:
      'Ihre Dicke bestimmt, wie straff die Lager sitzen. Zu viel Spiel macht Geräusche, zu viel Druck macht die Lager heiß.',
    note: 'Miss sie, markiere sie und lege sie an dieselbe Stelle zurück. Bei neuen Lagern oder neuem Gehäuse muss neu gemessen werden.',
    wear: [
      ['Heißes Lager bald nach einer Reparatur', 'eine zu dicke Scheibe.'],
      ['Spiel in der Welle', 'eine Scheibe fehlt oder ist zu dünn.'],
    ],
  },
  finalwheel: {
    name: 'Tellerrad Z4',
    material: 'Einsatzgehärteter Stahl',
    what: 'Das größte Zahnrad des Antriebs mit 79 Zähnen, am Differenzial verschraubt. Unten taucht es ins Öl.',
    purpose:
      'Es bildet die zweite, größere Stufe. An den Rädern werden aus den 310 Nm des Motors rund 4.000 Nm, ohne Verluste gerechnet.',
    note: 'Es ersetzt auch eine Ölpumpe: Seine Zähne werfen Öl bis zum Ölfänger hinauf. Ein großer Panzermotor bräuchte dafür Pumpen.',
    wear: [
      ['Heulen bei gleichmäßiger Fahrt', 'verschlissene Zähne der zweiten Stufe.'],
      ['Brandgeruch und dunkles Öl', 'zu wenig Öl, das dieses Rad aufnehmen kann.'],
    ],
    service: ['Volkswagen SSP 891213 (Ausgabe von 2024): 79 Zähne, Übersetzung dieser Stufe 4,388, insgesamt 12,976.'],
  },
  wheelbolts: {
    name: 'Tellerradschrauben',
    material: 'Hochfester Stahl',
    what: 'Ein Kreis aus Schrauben, die das Tellerrad am Korb des Differenzials halten.',
    purpose:
      'Sie pressen das Rad so fest an den Flansch, dass die Reibung das Drehmoment überträgt. Seitlich werden die Schrauben kaum belastet.',
    note: 'Solche Schrauben werden beim Anziehen gedehnt und oft nur einmal verwendet. Der Reparaturleitfaden sagt, ob neue nötig sind.',
    wear: [
      ['Klopfen einmal pro Radumdrehung', 'eine lose Schraube.'],
      ['Schraubenkopf im Öl', 'der Antrieb darf nicht weiterlaufen.'],
    ],
  },
  differential: {
    name: 'Differenzialkorb',
    material: 'Gusseisen',
    what: 'Ein hohles Gussteil mit zwei Fenstern. Außen trägt es das Tellerrad, innen vier Kegelräder.',
    purpose:
      'Es teilt das Drehmoment auf beide Räder auf und lässt sie verschieden schnell drehen. In Kurven hat das äußere Rad den längeren Weg.',
    note: 'Autos mit Verbrennungsmotor brauchen dasselbe Teil. Hier leitet es beim Bremsen auch Kraft zurück zum Motor, der dann die Batterie lädt.',
    wear: [
      ['Schlag beim Anfahren', 'verschlissene Kegelräder oder ihr Bolzen.'],
      ['Brummen von der Achse nur in Kurven', 'verschlissene Lager des Korbs.'],
    ],
  },
  sidegears: {
    name: 'Achswellenräder',
    material: 'Schmiedestahl',
    what: 'Zwei Kegelräder im Korb. Die Antriebswellen stecken in den Nuten ihrer Bohrungen.',
    purpose:
      'Jedes treibt ein Rad an. Bei Geradeausfahrt drehen sie sich mit dem Korb und bewegen sich nicht gegen die kleinen Räder.',
    note: 'Ihre Zähne sind fertig geschmiedet und nie geschliffen. Das reicht, denn sie rollen nur in Kurven langsam ab.',
    wear: [
      ['Ächzen in engen Kurven', 'verschlissene Scheiben hinter diesen Rädern.'],
      ['Antriebswelle mit Spiel', 'verschlissene Nuten in der Bohrung.'],
    ],
  },
  pinions: {
    name: 'Ausgleichsräder mit Bolzen',
    material: 'Schmiedestahl',
    what: 'Zwei kleine Kegelräder auf einem Stahlbolzen quer durch die Mitte des Korbs.',
    purpose:
      'Sie gleichen die beiden Räder aus wie der Balken einer Waage. Wird ein Rad langsamer, rollen sie ab und machen das andere schneller.',
    note: 'Auf Eis kann ein Rad fast ohne Kraft durchdrehen. Dann bremst das Auto dieses Rad, damit das andere noch Drehmoment bekommt.',
    wear: [
      ['Klicken in langsamen Kurven', 'ein gebrochener Zahn.'],
      ['Bolzen mit blauen Stellen', 'ein Rad hat lange durchgedreht.'],
    ],
  },
  diffbearings: {
    name: 'Differenziallager',
    material: 'Wälzlagerstahl',
    what: 'Zwei Kegelrollenlager an beiden Enden des Korbs. Die Antriebswellen laufen durch sie hindurch.',
    purpose:
      'Sie halten das Tellerrad in genauem Eingriff mit seinem kleinen Gegenrad, obwohl die Zähne es zur Seite und nach außen drücken.',
    note: 'Sie drehen nur so schnell wie die Räder, tragen aber die größten Kräfte im Getriebe. Darum sind sie breit und haben Rollen.',
    wear: [
      ['Brummen, das vom Tempo abhängt, nicht von der Last', 'verschlissene Lager.'],
      ['Ölleck an einer Antriebswelle', 'Spiel im Lager schadet der Dichtung.'],
    ],
  },
  axleseals: {
    name: 'Antriebswellendichtungen',
    material: 'Gummi, Stahlfeder',
    what: 'Zwei Gummiringe, wo die Antriebswellen das Getriebe verlassen, einer links und einer rechts.',
    purpose:
      'Sie halten das wenige Öl innen und Schmutz und Wasser außen. Eine Feder drückt die Lippe an die drehende Welle.',
    note: 'Dieses Getriebe enthält weniger als einen Liter. Ein langsames Tropfen, das ein Verbrennungsmotor monatelang übersteht, kann hier gefährlich werden.',
    wear: [
      ['Öl an der Innenseite eines Rades oder an einer Manschette', 'eine verschlissene Lippe.'],
      ['Leck direkt nach Arbeiten an der Antriebswelle', 'die Verzahnung hat die Lippe zerschnitten.'],
    ],
    service: ['Wartungsplan von Volkswagen: Getriebe und Manschetten alle 2 Jahre auf Lecks und Schäden prüfen.'],
  },
  oilcollector: {
    name: 'Ölfänger',
    material: 'Kunststoff',
    what: 'Eine Kunststoffwanne unter dem Dach des Getriebes. Sie fängt das Öl auf, das das große Zahnrad hochwirft.',
    purpose:
      'Sie lässt das Öl Tropfen für Tropfen zu den Lagern laufen. So steht unten weniger Öl, das die Zahnräder bremst.',
    note: 'Ein Verbrennungsmotor pumpt sein Öl durch Kanäle. Dieses Getriebe braucht weder Pumpe noch Filter noch Ölkühler, nur diese Wanne.',
    wear: [
      ['Trockenes, lautes Eingangslager', 'eine verstopfte oder gebrochene Wanne.'],
      ['Kunststoffteile im Öl', 'eine beim Einbau beschädigte Wanne.'],
    ],
    service: [
      'Zerlegung eines ID.4 durch Munro: Spritzöl schmiert Zahnräder und Lager, mit einer Kunststoffwanne und ohne Pumpe.',
    ],
  },
  oilplugs: {
    name: 'Einfüll- und Ablassstopfen',
    material: 'Stahl, Kupferdichtringe',
    what: 'Zwei Stopfen im Getriebedeckel. Der obere dient zum Füllen und Prüfen, der untere zum Ablassen.',
    purpose:
      'Sie geben Zugang zum Öl, ohne das Getriebe zu öffnen. Öffne immer zuerst den oberen, sonst ist das Öl abgelassen und lässt sich nicht nachfüllen.',
    note: 'Das Öl soll ein Autoleben halten, daher prüfen es viele nie. Doch fehlendes oder verbranntes Öl zerstört diese schnellen Zahnräder ohne Warnlampe.',
    wear: [
      ['Tropfen unter dem Getriebe', 'ein verschlissener Dichtring.'],
      ['Dunkles Öl oder glänzende Flitter', 'Überhitzung oder verschlissene Zahnräder.'],
    ],
    service: [
      'Volkswagen SSP 891213: 0,81 + 0,1 Liter auf Lebenszeit. Menge und Sorte immer im aktuellen Reparaturleitfaden prüfen.',
      'EV Clinic, 2026: Ein festgefressener Antrieb hatte nach 214.000 km nur noch etwa 0,2 Liter Öl.',
    ],
  },
  vent: {
    name: 'Getriebeentlüftung',
    material: 'Messing, Kunststoffkappe',
    what: 'Eine kleine Kappe oben auf dem Getriebe mit einer feinen Öffnung unter dem Rand.',
    purpose:
      'Sie lässt warme Luft hinaus und kühle hinein. Ohne sie würde der Druck das Öl durch die Dichtungen pressen.',
    note: 'Bei einem Panzermotor strömt viel Gas an den Kolben vorbei. Hier bewegt sich nur wenig Luft, also genügt eine fingerkuppengroße Kappe.',
    wear: [
      ['Mehrere Dichtungen lecken zugleich', 'eine verstopfte Entlüftung.'],
      ['Milchiges Öl', 'nach einer Fahrt durch Hochwasser wurde Wasser angesaugt.'],
    ],
  },
  leftshaft: {
    name: 'Linke Antriebswelle',
    material: 'Stahl, Gummimanschette',
    what: 'Die Welle zum linken Hinterrad, gezeigt bis zur Schnittstelle. Sie läuft neben dem Motor entlang.',
    purpose:
      'Ihr Zapfen steckt im Differenzial. Das Gelenk unter der Gummimanschette lässt das Rad federn, während es angetrieben wird.',
    note: 'Im Getriebe ist nichts verschraubt: Ein Federring hält den Zapfen, der mit einem Ruck herausgezogen wird. Stelle vorher eine Wanne darunter.',
    wear: [
      ['Klicken in Kurven', 'ein verschlissenes Gelenk, oft nach einer gerissenen Manschette.'],
      ['Fett rund um das Rad verteilt', 'eine gerissene Manschette.'],
    ],
    service: ['Volkswagen SSP 811213: Die Antriebswellen sind in das Getriebe eingesteckt.'],
  },
  rightshaft: {
    name: 'Rechte Antriebswelle',
    material: 'Stahl, Gummimanschette',
    what: 'Die Welle zum rechten Hinterrad auf der Seite des Getriebedeckels, gezeigt bis zur Schnittstelle.',
    purpose:
      'Sie bringt das halbe Drehmoment zu ihrem Rad. Beim Bremsen läuft es andersherum und dreht den Motor als Generator.',
    note: 'Ein Elektromotor gibt sein volles Drehmoment schon aus dem Stand. Gelenke und Verzahnung spüren das bei jedem Anfahren, mehr als hinter den meisten Verbrennungsmotoren.',
    wear: [
      ['Vibration beim Beschleunigen', 'ein verschlissenes inneres Gelenk.'],
      ['Schlag beim Wechsel von Antrieb zu Bremsen', 'Spiel in Gelenk oder Verzahnung.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
