import type { JetText } from '../../catalog';

export const fuelPower = {
  fuelpump: {
    name: 'Kraftstoffpumpe',
    material: 'Aluminium, Stahlräder',
    what: 'Eine Doppelpumpe hinten am Getriebe, mit einer Niederdruck- und einer Hochdruckstufe.',
    purpose:
      'Sie bringt den Kraftstoff aus dem Flügel auf hohen Druck. Sie liefert immer mehr, als verbrennt, und der Rest fließt zurück.',
    note: 'Beim Anlassen dreht der Kern langsam, und dann reicht diese Größe gerade. Im Reiseflug läuft das meiste nur im Kreis.',
    wear: [
      ['Langsames Zünden beim Start', 'verschlissene Pumpenräder.'],
      ['Kraftstoff am Ablauf', 'die Wellendichtung ist undicht.'],
    ],
    service: ['EASA-Zertifikat E.004: Mit Jet A darf der Kraftstoff am Pumpeneinlass zwischen −43 und +54 °C haben.'],
  },
  fuelfilter: {
    name: 'Kraftstofffilter',
    material: 'Aluminiumglocke, Papiereinsatz',
    what: 'Eine Glocke an der Kraftstoffpumpe. Der Einsatz darin lässt sich von unten wechseln.',
    purpose: 'Er hält Schmutz von den feinen Ventilen des Reglers und von den Kraftstoffdüsen fern.',
    note: 'Setzt sich der Filter zu, öffnet ein Ventil einen Umweg, und die Besatzung wird gewarnt. Ein Automotor bliebe einfach stehen.',
    wear: [
      ['Filterwarnung an beiden Triebwerken', 'schmutziger Kraftstoff aus demselben Tankwagen.'],
      ['Warnung nur bei Kälte', 'Eis im Kraftstoff.'],
    ],
    service: [
      'FAA AD 2006-26-01: Filter mit den Teilenummern WF337661, WF337017, 7595983-101 und 7588133 dürfen nicht eingebaut werden.',
    ],
  },
  hmu: {
    name: 'Hydromechanischer Regler (HMU)',
    material: 'Aluminium, viele kleine Ventile',
    what: 'Das Zumessgerät hinter dem Getriebe. Ein einziges Kraftstoffrohr führt von ihm zum Kern.',
    purpose:
      'Es lässt genau so viel Kraftstoff durch, wie der Rechner verlangt, und schickt den Rest zur Pumpe zurück. Sein Kraftstoffdruck bewegt auch Schaufeln und Ventile.',
    note: 'Der Rechner entscheidet, dieses Gerät führt aus. Dreht der Kern zu schnell, begrenzt ein Fliehkraftregler den Kraftstoff ganz ohne Rechner.',
    wear: [
      ['Schwankender Schub', 'hängendes Ventil oder schlechter Stellungssensor.'],
      ['Kraftstoff tropft am Ablauf', 'eine gealterte Dichtung.'],
    ],
    service: [
      'FAA AD 98-19-20: Bei Geräten mit den Teilenummern 1853M56P04 und 1853M56P05 ist das Ventil des Fliehkraftreglers alle 300 Stunden zu prüfen. Nummer 1853M56P06 beendet das.',
    ],
  },
  manifold: {
    name: 'Kraftstoffringleitung',
    material: 'Stahlrohr',
    what: 'Ein Ringrohr um das Brennkammergehäuse, mit einem Abzweig zu jeder Düse.',
    purpose:
      'Es verteilt den Kraftstoff gleichmäßig auf alle Düsen, und sein Ablauf sammelt, was an einer Verbindung austritt.',
    note: 'Jede Verbindung sitzt über heißem Metall. Darum bedeutet ein Leck Brandgefahr, und die Verbindungen werden bei laufendem Triebwerk geprüft.',
    wear: [
      ['Kraftstoffgeruch am Kern', 'eine lose Verbindung.'],
      ['Blanke Stellen am Rohr', 'eine lose Schelle lässt es scheuern.'],
    ],
  },
  nozzles: {
    name: 'Kraftstoffdüsen',
    material: 'Stahl, Nickellegierung',
    what: 'Düsen rund um das Gehäuse. Jede ragt mit gebogenem Stiel durch die Wand und endet vorn in der Brennkammer.',
    purpose:
      'Sie machen aus dem Kraftstoff einen feinen, drehenden Nebel, der auf wenigen Zentimetern vollständig verbrennt.',
    note: 'Ein Dieselinjektor arbeitet in kurzen Stößen. Diese Düsen sprühen ohne Pause während des ganzen Fluges.',
    wear: [
      ['Ungleiche Abgastemperatur', 'eine verstopfte Düse hinterlässt eine heiße Strähne.'],
      ['Ölkohle an der Spitze', 'Kraftstoff, der nach dem Abstellen in der heißen Düse blieb.'],
    ],
  },
  igniters: {
    name: 'Zündkerzen',
    material: 'Stahl, Keramik',
    what: 'Zwei Kerzen tief unten am Gehäuse. Ihre Spitzen reichen in die Brennkammer.',
    purpose: 'Sie zünden das Gemisch beim Start mit kräftigen Funken. Danach hält sich die Flamme selbst am Leben.',
    note: 'Meist arbeitet nur eine, und sie wechseln sich ab. Bei starkem Regen schaltet die Besatzung beide ein.',
    wear: [
      ['Keine Zündung, aber Kraftstoffgeruch', 'abgenutzte Spitze. Erst den Kraftstoff ablaufen lassen.'],
      ['Start klappt nur mit dem anderen System', 'defekte Kerze, Leitung oder defektes Gerät.'],
    ],
  },
  exciters: {
    name: 'Zündgeräte & Leitungen',
    material: 'Aluminiumkästen, geschirmte Leitungen',
    what: 'Zwei Metallkästen am Fangehäuse. Von jedem führt eine dicke Leitung zu seiner Zündkerze.',
    purpose:
      'Jeder Kasten sammelt Energie in einem Kondensator und gibt sie als kräftige Funken ab, einen nach dem anderen.',
    note: 'Ein Funke trägt hier viel mehr Energie als im Auto. Er muss auch kalten, nassen Kraftstoff hoch über dem Boden zünden.',
    wear: [
      ['Kein Klicken beim Anlassen', 'kein Strom oder ein defektes Gerät.'],
      ['Verschmorte Leitung', 'gerissener Schirm oder lose Schelle.'],
    ],
    service: [
      'Die Ladung in den Kästen ist tödlich. Strom abschalten und so lange warten, wie das Handbuch verlangt, bevor man eine Leitung berührt.',
    ],
  },
  ecu: {
    name: 'Triebwerksrechner',
    material: 'Aluminiumkasten auf Gummilagern',
    what: 'Der blaue Kasten an der rechten Seite des Fangehäuses. Er heißt EEC oder FADEC.',
    purpose:
      'Er liest Drehzahlen, Drücke und Temperaturen viele Male pro Sekunde und stellt Kraftstoff, Schaufeln und Ventile auf den gewünschten Schub ein.',
    note: 'Er enthält zwei vollständige Rechner. Fällt einer aus, übernimmt sofort der andere.',
    wear: [
      ['Meldung über einen Kanal', 'oft ein loser Stecker oder ein Sensor, selten der Rechner.'],
      ['Fehler, die kommen und gehen', 'Feuchte im Stecker oder ein durchgescheuertes Kabel.'],
    ],
    service: [
      'FAA AD 2015-04-02: Software der Version 7.B.V4 und älter musste entfernt werden, weil sie den Schub instabil machen konnte.',
    ],
  },
  ratingplug: {
    name: 'Kennstecker',
    material: 'Stahlstecker, mit Schnur gesichert',
    what: 'Ein kleiner Stecker am Triebwerksrechner. Eine Schnur hält ihn am Fangehäuse.',
    purpose:
      'Er sagt dem Rechner, welchen Schub dieses Triebwerk liefern darf. Die mechanischen Teile der Versionen sind fast gleich.',
    note: 'Er gehört zum Triebwerk, nicht zum Rechner. Beim Tausch des Rechners bleibt der Stecker da.',
    wear: [
      ['Falsche Schubklasse', 'der Stecker eines anderen Triebwerks.'],
      ['Kein Start nach Rechnertausch', 'der Stecker fehlt.'],
    ],
    service: [
      'EASA-Zertifikat E.004: Der Startschub reicht von 91,63 kN (-7B20) bis 121,43 kN (-7B27). Der Stecker wählt die Version.',
    ],
  },
  alternator: {
    name: 'Steuergenerator',
    material: 'Aluminium, Dauermagnete',
    what: 'Ein kleiner Generator am Getriebe. Sein Läufer sitzt direkt auf der Radwelle und hat keine Lager.',
    purpose:
      'Er versorgt nur den Triebwerksrechner. So läuft das Triebwerk weiter, selbst wenn das Flugzeug keinen Strom mehr hat.',
    note: 'Bei niedriger Drehzahl, beim Anlassen, versorgt das Flugzeug den Rechner. Darüber übernimmt der Steuergenerator von selbst.',
    wear: [
      ['Meldung über die Versorgung eines Kanals', 'eine gebrochene Wicklung.'],
      ['Öl im Stecker', 'die Wellendichtung hinter dem Läufer ist undicht.'],
    ],
  },
  generator: {
    name: 'Bordgenerator',
    material: 'Aluminium, Kupfer, Stahl',
    what: 'Das größte Gerät am Getriebe, mit eigenem Antrieb im selben Gehäuse.',
    purpose:
      'Er erzeugt den Strom des Flugzeugs. Sein Antrieb gleicht die Drehzahl des Kerns aus, damit die Frequenz gleich bleibt.',
    note: 'Er gehört zum Flugzeug, nicht zum Triebwerk. Die Lichtmaschine im Auto ändert ihre Frequenz mit der Drehzahl, und ihr Strom wird gleichgerichtet.',
    wear: [
      ['Warnung vor niedrigem Öldruck', 'der Generator hat eigenes Öl. Stand prüfen.'],
      ['Vom Getriebe getrennt', 'das kann die Besatzung im Flug tun, verbinden kann ihn nur ein Mechaniker am Boden.'],
    ],
    service: [
      'EASA-Zertifikat E.004: Der Antrieb dreht mit dem 0,565-Fachen der Kerndrehzahl im Uhrzeigersinn und darf bis zu 135 kW aufnehmen.',
    ],
  },
  hydpump: {
    name: 'Hydraulikpumpe',
    material: 'Aluminium, Stahlkolben',
    what: 'Eine Kolbenpumpe vorn am Getriebe, mit einem dicken Saugrohr und einem dünnen Druckrohr.',
    purpose: 'Sie liefert Druck für Steuerung, Fahrwerk und Bremsen.',
    note: 'Eine schräge Scheibe bewegt die Kolben. Braucht niemand Druck, steht die Scheibe fast gerade, und die Pumpe arbeitet kaum.',
    wear: [
      ['Metall im Filter des Ablaufs', 'die Pumpe zerfällt. Auch das System spülen.'],
      ['Nasses Ablaufrohr', 'die Wellendichtung ist undicht.'],
    ],
    service: ['EASA-Zertifikat E.004: Der Antrieb dreht im Uhrzeigersinn mit dem 0,256-Fachen der Kerndrehzahl.'],
  },
  starter: {
    name: 'Druckluftanlasser',
    material: 'Aluminium, Stahl',
    what: 'Eine kleine Turbine mit Getriebe und Kupplung, vorn am Hilfsgerätegetriebe.',
    purpose:
      'Druckluft aus dem Heck oder vom anderen Triebwerk treibt sie an. Über das Getriebe dreht sie den Kern, bis die Flamme allein weitermacht.',
    note: 'Ein Elektromotor dieser Leistung wäre viel schwerer. Die Kupplung löst von selbst, sobald der Kern schneller wird.',
    wear: [
      ['Kern bleibt zum Zünden zu langsam', 'wenig Luftdruck oder ein Ventil, das nur halb öffnet.'],
      ['Heulen nach dem Start', 'die Kupplung hat nicht gelöst. Luft abstellen.'],
    ],
    service: ['EASA-Zertifikat E.004: Der Anlasser gehört zum zugelassenen Triebwerk.'],
  },
  startvalve: {
    name: 'Anlasserventil & Luftrohr',
    material: 'Stahl, Nickellegierung',
    what: 'Ein rundes Ventil im Luftrohr, das von oben am Triebwerk herabführt.',
    purpose: 'Es lässt Luft zum Anlasser und schließt, wenn der Kern schnell genug ist.',
    note: 'Ein Mechaniker kann es mit einem Schlüssel von Hand öffnen, während die Besatzung startet. So hält eine defekte Magnetspule das Flugzeug nicht am Boden.',
    wear: [
      ['Keine Drehung, obwohl Luft da ist', 'das Ventil klemmt.'],
      ['Anlasserwarnung bleibt an', 'das Ventil hat nicht geschlossen.'],
    ],
  },
} satisfies Partial<JetText['parts']>;
