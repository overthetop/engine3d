import type { JetText } from '../../catalog';

export const turbine = {
  lptshaft: {
    name: 'Welle der Niederdruckturbine',
    material: 'Hochfester Stahl',
    what: 'Eine lange, dünne Hohlwelle durch die Mitte des ganzen Triebwerks.',
    purpose: 'Sie trägt die Leistung der hinteren Turbine nach vorn zu Fan und Booster.',
    note: 'Sie läuft im hohlen Kernrotor und dreht etwa ein Drittel so schnell. Ein Kolbenmotor hat nur eine Kurbelwelle.',
    wear: [
      ['Vibration im Takt der Fandrehzahl', 'Unwucht oder verschlissene Verzahnung.'],
      ['Lässt sich schwer ziehen', 'verkoktes Öl an der Verzahnung.'],
    ],
    service: ['FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Magnetpulver prüfen (Handbuch 72-55-01).'],
  },
  lptsupport: {
    name: 'Träger der Niederdruckturbine',
    material: 'Geschmiedete Nickellegierung',
    what: 'Ein weiter Kegel zwischen den Turbinenscheiben und der langen Welle.',
    purpose: 'Er sammelt die Kraft aller vier Scheiben und leitet sie zur Welle in der Mitte.',
    note: 'Der Kegel ist dünn und kann etwas nachgeben. So wachsen die heißen Scheiben, ohne die Welle zu verschieben.',
    wear: [
      ['Risse am Schraubenkreis', 'Ermüdung.'],
      ['Abgenutzte Dichtzähne', 'Kontakt mit der festen Dichtung.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen (Handbuch 72-54-05).',
    ],
  },
  lptdisks: {
    name: 'Scheiben der Niederdruckturbine',
    material: 'Geschmiedete Nickellegierung',
    what: 'Vier dünne Scheiben, um die lange Welle zu einer Trommel verschraubt.',
    purpose: 'Sie halten die Schaufeln der hinteren Turbine und geben deren Kraft an den Kegel weiter.',
    note: 'Sie drehen viel langsamer als die Scheibe vor ihnen. Darum dürfen sie dünn sein, obwohl sie größer sind.',
    wear: [
      ['Risse in einer Nut', 'Ermüdung.'],
      ['Angeriebene Dichtungen zwischen den Scheiben', 'Kontakt mit den Leitschaufeln.'],
    ],
    service: [
      'FAA AD 2002-13-03: bei jeder vollständigen Zerlegung mit Farbeindringmittel prüfen (Handbuch 72-54-03).',
      'FAA AD 2010-13-09: Gelistete Scheiben der Stufe 3 mit Teilenummer 336-002-006-0 mussten vor 9.500 Zyklen heraus.',
    ],
  },
  lptblades: {
    name: 'Schaufeln der Niederdruckturbine',
    material: 'Nickellegierung',
    what: 'Vier Schaufelreihen, die nach hinten wachsen. Ihre Spitzen schließen sich zu Ringen.',
    purpose: 'Sie holen den größten Teil der restlichen Energie aus dem Gas und drehen damit den Fan.',
    note: 'Sie brauchen keine Kühllöcher, denn das Gas hat schon viel Wärme verloren. Lang sind sie, weil es sich ausgedehnt hat.',
    wear: [
      ['Metall im Abgasrohr', 'eine gebrochene Schaufel. Triebwerk nicht mehr starten.'],
      ['Verschlissene Spitzenkanten', 'die Schaufeln vibrieren aneinander.'],
    ],
  },
  lptnozzles: {
    name: 'Leitschaufeln der Niederdruckturbine',
    material: 'Nickellegierung, Wabendichtungen',
    what: 'Vier Reihen fester Schaufeln vor den vier Laufreihen.',
    purpose: 'Sie lenken das Gas auf jedes Rad. Waben an ihrer Innenkante dichten gegen die Scheiben ab.',
    note: 'Die Fühler für die Abgastemperatur ragen in die zweite Reihe. Dort ist das Gas kühl genug für sie.',
    wear: [
      ['Gerissene Schaufeln', 'heiße Strähne einer schlechten Kraftstoffdüse.'],
      ['Loses Segment', 'verschlissene Haken im Gehäuse.'],
    ],
    service: [
      'FAA-Vorschlag von 2002 (FR 02-8173): bestimmte Leitapparate der Stufen 2 und 3 bis 25.000 Zyklen ersetzen. Prüfen, ob er zur Vorschrift wurde.',
    ],
  },
  lptcase: {
    name: 'Gehäuse der Niederdruckturbine',
    material: 'Nickellegierung',
    what: 'Ein sich weitendes Gehäuse um die hintere Turbine, innen mit Haken für die Leitschaufeln.',
    purpose:
      'Es hält die Leitschaufeln und würde eine gebrochene Schaufel auffangen. Es verbindet auch Brennkammergehäuse und hinteren Rahmen.',
    note: 'Es wird weiter, weil das Gas sich bei sinkendem Druck ausdehnt. Im Kolbenmotor wächst der Raum nur mit der Bewegung des Kolbens.',
    wear: [
      ['Risse an einem Anschluss', 'Hitze und Vibration.'],
      ['Blaue oder braune Flecken', 'ein Loch in den Kühlrohren am Gehäuse.'],
    ],
  },
  lptcooling: {
    name: 'Kühlrohre des Turbinengehäuses',
    material: 'Stahlrohr',
    what: 'Ringe aus dünnem Rohr um das Turbinengehäuse, mit vielen kleinen Löchern.',
    purpose:
      'Sie blasen kühle Fanluft auf das Gehäuse. Es schrumpft, und der Spalt an den Spitzen schließt sich. Das spart Kraftstoff im Reiseflug.',
    note: 'Beim Start bekommt das Gehäuse weniger Luft, denn die Schaufeln wachsen dann schnell und brauchen Platz.',
    wear: [
      ['Höherer Verbrauch im Reiseflug', 'gebrochene Rohre oder ein Ventil, das zu bleibt.'],
      ['Klappern im Leerlauf', 'ein loser Halter.'],
    ],
  },
  clearancevalves: {
    name: 'Ventile der Spaltregelung',
    material: 'Stahl, Nickellegierung',
    what: 'Zwei Ventile mit kurzen Rohren seitlich am Kern.',
    purpose:
      'Eines dosiert die Kühlluft für die vordere Turbine, das andere für die hintere. So steuern sie die Spalte an den Schaufelspitzen.',
    note: 'Der Rechner bewegt sie mit Kraftstoffdruck. Aus Drehzahl und Temperatur weiß er, wie weit das Metall gewachsen ist.',
    wear: [
      ['Abgastemperatur steigt im Reiseflug', 'ein Ventil bleibt geschlossen.'],
      ['Gestreifte Spitzen nach schnellen Schubwechseln', 'ein Ventil bleibt offen.'],
    ],
  },
  egtprobes: {
    name: 'Abgastemperaturfühler',
    material: 'Nickellegierung, Stahlkabel',
    what: 'Acht Fühler rund um das Turbinengehäuse, durch ein Kabel verbunden.',
    purpose:
      'Sie messen die Temperatur des Gases zwischen den Turbinenstufen. Die Besatzung sieht sie als EGT, das wichtigste Zeichen für Verschleiß.',
    note: 'Direkt hinter der Flamme würde kein Fühler überleben. Darum misst man weiter hinten und vergleicht mit den Grenzen für diese Stelle.',
    wear: [
      ['Springende Anzeige', 'gebrochener Fühler oder Kabel.'],
      ['Langsamer Anstieg über Monate', 'das Triebwerk verschleißt. Das ist normal, bis die Grenze naht.'],
    ],
    service: [
      'EASA-Zertifikat E.004, Grenzen an Stufe 2 der hinteren Turbine: 950 °C beim Start, 925 °C auf Dauer, 725 °C beim Anlassen. Für 20 Sekunden sind 960 °C erlaubt.',
    ],
  },
  bearing5: {
    name: 'Lager Nr. 5',
    material: 'Gehärteter Stahl',
    what: 'Ein Rollenlager ganz am Ende der langen Welle, in der Nabe des hinteren Rahmens.',
    purpose:
      'Es trägt die hintere Turbine und lässt die Welle beim Erwärmen nach hinten wachsen. Ölleitungen erreichen es durch eine Strebe.',
    note: 'Es sitzt mitten im Abgas. Kühle Luft und Öl müssen ständig fließen, um es zu schützen.',
    wear: [
      ['Rauch nach dem Abstellen', 'Öl tropft auf heißes Metall.'],
      ['Öl am Abgaskegel', 'eine undichte Dichtung.'],
    ],
  },
  rearframe: {
    name: 'Hinterer Turbinenrahmen',
    material: 'Nickellegierung',
    what: 'Ein Ring mit Streben quer durch das Abgas und einer Nabe für das hintere Lager. Die Ösen oben gehören zur hinteren Aufhängung.',
    purpose: 'Er trägt das Ende der langen Welle, und an ihm hängt das hintere Triebwerk am Flugzeug.',
    note: 'Die Streben stehen im heißen Gas, die Nabe wird mit Öl gekühlt. Sie stehen schräg, damit der Rahmen wachsen kann, ohne zu reißen.',
    wear: [
      ['Risse, wo eine Strebe auf den Ring trifft', 'Nabe und Ring dehnen sich zu verschiedenen Zeiten.'],
      ['Öl im Abgas', 'ein Leck in einer Strebe.'],
    ],
    service: [
      'FAA AD 2010-01-05: gelistete Rahmen vor 25.000 Zyklen mit Wirbelstrom prüfen, bei einigen Versionen vor 19.000. Einen Rahmen ausbauen, wenn seine Risse zusammen 20 mm (0,79 in) erreichen.',
    ],
  },
  exhaustnozzle: {
    name: 'Schubdüse',
    material: 'Blech aus Nickellegierung oder Titan',
    what: 'Eine enger werdende Hülse aus Blech, an den hinteren Rahmen geschraubt.',
    purpose: 'Sie macht aus dem letzten Druck des heißen Gases Geschwindigkeit und ergänzt so den Schub des Fans.',
    note: 'Sie hat keine beweglichen Teile. Kampfjets haben Düsen zum Öffnen und Schließen, weil ein Nachbrenner mehr Weite braucht.',
    wear: [
      ['Risse im Blech', 'Hitze und starker Lärm rütteln am dünnen Metall.'],
      ['Spalt am Flansch', 'lose Schrauben.'],
    ],
    service: [
      'Sie gehört zum Flugzeug, nicht zum Triebwerk. FAA AD 2025-04-03 verlangt, ihre Teilenummer zu prüfen und betroffene Düsen mit Haltern zu verstärken.',
    ],
  },
  plug: {
    name: 'Abgaskegel',
    material: 'Blech aus Nickellegierung oder Titan',
    what: 'Der spitze Kegel ganz am Ende des Triebwerks, hinter der Nabe.',
    purpose:
      'Er schließt die Nabe mit einer glatten Form ab, damit dort keine Wirbel entstehen. Diese würden Schub kosten.',
    note: 'In seiner Spitze endet die Entlüftung des Ölsystems. Etwas Öl dort ist darum normal.',
    wear: [
      ['Falten oder Dellen', 'Überhitzung oder unachtsame Arbeit am Heck.'],
      ['Viel Öl an der Spitze', 'eine undichte Lagerdichtung.'],
    ],
  },
  mounts: {
    name: 'Triebwerksaufhängung',
    material: 'Hochfester Stahl, Titan',
    what: 'Zwei Gruppen von Lenkern oben am Triebwerk, eine am Fanrahmen und eine am hinteren Rahmen.',
    purpose:
      'Sie halten das Triebwerk unter dem Flügel und leiten den Schub weiter. Die hintere lässt es bei Wärme wachsen.',
    note: 'Jeder Lenker hat einen zweiten Lastweg. Bricht einer, bleibt das Triebwerk trotzdem am Flugzeug.',
    wear: [
      ['Ausgeschlagene Gelenke', 'viele Flüge. Spiel messen.'],
      ['Gerissene Schraube', 'falsches Drehmoment oder Korrosion. Nur neue, zugelassene Schrauben verwenden.'],
    ],
  },
  harness: {
    name: 'Triebwerks-Kabelbaum',
    material: 'Vernickeltes Kupfer, hitzefeste Hüllen, Schraubstecker',
    what: 'Die Kabel vom Rechner zu jedem Sensor, Motor und Ventil. Sie laufen über das Fangehäuse, zum Getriebe und durch den Nebenstrom zum Kern.',
    purpose:
      'Er trägt winzige Signale zum Rechner und Befehle zurück. Alle paar Zentimeter hält ihn eine Schelle, denn ein zitternder Draht scheuert durch.',
    note: 'In echten Triebwerken gibt es die meisten Stromkreise doppelt, je einen pro Rechnerhälfte. Hier ist jeder einmal gezeichnet.',
    wear: [
      ['Meldung, die mit der Vibration kommt und geht', 'durchgescheuerter Draht oder loser Stift.'],
      ['Mehrere Sensoren fallen zugleich aus', 'beschädigter Stecker oder gebrochene Schelle.'],
    ],
  },
} satisfies Partial<JetText['parts']>;
