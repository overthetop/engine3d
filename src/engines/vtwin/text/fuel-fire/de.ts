import type { VTwinText } from '../../catalog';

export const fuelFire = {
  manifold: {
    name: 'Ansaugkrümmer',
    material: 'Aluminiumguss',
    what: 'Ein kurzes Rohr mit zwei Armen, zwischen Drosselklappengehäuse und beiden Köpfen.',
    purpose:
      'Es verteilt die Luft auf die Zylinder und trägt die zwei Einspritzventile. Die Wege sind nur wenige Zentimeter lang.',
    note: 'Beide Zylinder saugen in ungleichen Abständen aus einer Drosselklappe. Darum gibt der Computer jedem seine eigene Kraftstoffmenge.',
    wear: [
      ['Unruhiger Leerlauf, Patschen', 'Falschluft an einer Fuge.'],
      ['Ein Zylinder läuft heiß', 'mageres Gemisch.'],
    ],
    service: ['Schrauben zu den Köpfen: 16 ft-lb (22 Nm). Schrauben zum Drosselklappengehäuse: 18 ft-lb (24 Nm).'],
  },
  intakeseals: {
    name: 'Ansaugflansche & Dichtringe',
    material: 'Stahl, Gummi',
    what: 'Ein Flansch und ein Gummiring an jedem Ende des Krümmers.',
    purpose:
      'Sie dichten den Krümmer zu den Köpfen ab und lassen ihm trotzdem etwas Bewegung, wenn der Motor warm wird.',
    note: 'Die beiden Zylinder wachsen bei Hitze auseinander. Eine starre Verbindung würde reißen oder undicht werden, ein weicher Ring macht die Bewegung mit.',
    wear: [
      ['Leerlauf ändert sich, wenn du Reiniger daneben sprühst', 'ein undichter Ring.'],
      ['Patschen im Auspuff', 'Falschluft.'],
    ],
  },
  throttlebody: {
    name: 'Drosselklappengehäuse',
    material: 'Aluminiumguss, Messingklappe',
    what: 'Eine runde Bohrung mit einer Klappe, die die Züge des Gasgriffs öffnen und schließen.',
    purpose: 'Es bestimmt, wie viel Luft der Motor bekommt. Ein kleiner Motor lässt im Leerlauf etwas Luft vorbei.',
    note: 'Eine große Drosselklappe versorgt beide Zylinder. Der Reihensechszylinder von BMW auf dieser Seite hat eine für jeden Zylinder.',
    wear: [
      ['Leerlauf schwankt', 'ein verschmutztes Leerlaufventil.'],
      ['Klappe schnappt nicht zu', 'ein klemmender Zug.'],
    ],
    service: ['S&S verlangt, dass die Klappe von selbst ganz zuschnappt, in jeder Stellung des Lenkers.'],
  },
  injectors: {
    name: 'Einspritzventile',
    material: 'Stahl, Kunststoff',
    what: 'Zwei elektrische Ventile im Krümmer, je eines über jedem Einlasskanal.',
    purpose:
      'Sie spritzen Kraftstoff auf die Rückseite des Einlassventils. Wie lange sie offen sind, bestimmt die Menge.',
    note: 'Ihre Stecker sehen gleich aus, dürfen aber nicht vertauscht werden. S&S nennt das als Ursache für schlechten Lauf nach dem Einbau.',
    wear: [
      ['Motor läuft auf einem Zylinder', 'ein verstopftes Ventil oder ein loser Stecker.'],
      ['Kraftstoffgeruch', 'ein beschädigter O-Ring.'],
    ],
  },
  fuelrail: {
    name: 'Kraftstoffleiste & Schlauch',
    material: 'Aluminium, Gummi',
    what: 'Ein kurzes Rohr oben auf beiden Einspritzventilen, mit dem Schlauch vom Tank.',
    purpose: 'Sie hält Kraftstoff an den Ventilen bereit, mit demselben Druck für beide.',
    note: 'Die Pumpe sitzt im Tank des Motorrads. Lass den Druck ab, bevor du den Schlauch öffnest, denn er bleibt nach dem Abstellen bestehen.',
    wear: [
      ['Langes Anlassen', 'Druck, der im Stand abfällt.'],
      ['Schwacher Zug bei hohem Tempo', 'ein verstopfter Filter im Tank.'],
    ],
    service: [
      'Druck an der Leiste: 58 psi (4,0 bar).',
      'Die Pumpe muss mindestens 45 Liter pro Stunde fördern, durch einen Filter mit 10 Mikrometern.',
    ],
  },
  backplate: {
    name: 'Grundplatte des Luftfilters',
    material: 'Stahl, schwarz',
    what: 'Die Platte hinter dem Luftfilter, an beiden Köpfen verschraubt.',
    purpose:
      'Sie trägt den Filter und nimmt dem Drosselklappengehäuse sein Gewicht ab. Hier gelangt Luft aus dem Kurbelgehäuse in die Ansaugung.',
    note: 'Weil sie beide Köpfe verbindet, stützt sie auch das Drosselklappengehäuse, das an diesem Motor sonst stark zittern würde.',
    wear: [
      ['Klappern auf der rechten Seite', 'lose Schrauben.'],
      ['Öl tropft aus dem Luftfilter', 'zu viel Öl im Tank.'],
    ],
  },
  airfilter: {
    name: 'Luftfilter',
    material: 'Baumwollgewebe in Gummi',
    what: 'Ein ovaler Ring aus gefalteter, geölter Baumwolle, zwischen der Grundplatte und dem Chromdeckel.',
    purpose: 'Er hält Staub aus den Zylindern fern. Zwei Liter Hubraum saugen viel Luft durch ihn.',
    note: 'Er sitzt offen neben dem Knie des Fahrers. Darum fängt er Regen und Staub und braucht öfter einen Blick als im Auto.',
    wear: [
      ['Motor wird schwach und läuft fett', 'ein verstopfter Filter.'],
      ['Staub hinter dem Filter', 'ein eingerissener Rand.'],
    ],
    service: ['Alle 2.500 Meilen prüfen und alle 5.000 Meilen ersetzen.'],
  },
  aircover: {
    name: 'Luftfilterdeckel',
    material: 'Verchromter Stahl',
    what: 'Der verchromte Tropfen auf der rechten Seite des Motors.',
    purpose: 'Er deckt den Filter ab und hält Regen fern. Die Luft kommt rings um seinen Rand herein.',
    note: 'Seine Form ist seit Jahrzehnten ein Zeichen getunter V2-Motoren. Drei Schrauben halten ihn, und dahinter erreichst du den Filter, ohne sonst etwas zu bewegen.',
    wear: [
      ['Blaue Farbe oder abblätternder Chrom', 'Hitze und Salz.'],
      ['Deckel brummt', 'eine lose Schraube.'],
    ],
  },
  breatherhoses: {
    name: 'Entlüftungsschläuche',
    material: 'Gummi, Messing',
    what: 'Zwei Schläuche an den Kipphebelgehäusen: vom vorderen Kopf zum Krümmer und vom hinteren zum Luftfilter.',
    purpose:
      'Sie führen die Luft ab, die die Kolben aus dem Kurbelgehäuse schieben. Ein kleines Ventil lässt sie nur in eine Richtung durch.',
    note: 'Bei S&S-Motoren mit dieser Bohrung hilft Unterdruck aus dem Krümmer, die Luft abzusaugen. Die Schläuche dürfen also nicht vertauscht werden oder offen bleiben.',
    wear: [
      ['Öl im Luftfilter', 'ein Ventil, das klemmt.'],
      ['Schlechter Leerlauf', 'ein abgerutschter Schlauch.'],
    ],
  },
  sparkplugs: {
    name: 'Zündkerzen',
    material: 'Stahl, Keramik',
    what: 'Eine Kerze in jedem Kopf, von der linken Seite eingeschraubt.',
    purpose: 'Ihr Funke zündet das Gemisch, kurz bevor der Kolben oben ankommt.',
    note: 'Ein breiter Brennraum mit einer Kerze brennt langsam. Der Funke kommt daher früh, und ein Klopfsensor wacht darüber, dass er nicht zu früh kommt.',
    wear: [
      ['Schwarz und trocken', 'fettes Gemisch.'],
      ['Weiß und blasig', 'zu heiß oder mager.'],
    ],
    service: [
      'S&S 55-1320 oder Champion RA8HC, Gewinde 12 mm. Elektrodenabstand: 0,038–0,042 Zoll (0,965–1,067 mm).',
      'Drehmoment: 11–18 ft-lb (15–24 Nm).',
      'Alle 5.000 Meilen prüfen und alle 10.000 Meilen ersetzen.',
    ],
  },
  coil: {
    name: 'Zündspule & Zündkabel',
    material: 'Kunststoff, Kupferwicklungen',
    what: 'Ein Gehäuse mit zwei Spulen und ein Kabel zu jeder Zündkerze.',
    purpose: 'Sie macht aus 12 Volt viele Tausend. Jede Spule zündet nur ihren eigenen Zylinder.',
    note: 'Ältere Motoren dieser Art zündeten beide Kerzen zugleich, eine davon umsonst. Mit einer Spule pro Zylinder kann der Computer jeden für sich einstellen.',
    wear: [
      ['Aussetzer bei Nässe', 'rissige Kabel.'],
      ['Gar kein Funke', 'keine Spannung oder ein defekter Stecker.'],
    ],
    service: ['Der Funke kommt höchstens 34° vor dem oberen Totpunkt, bei Vollgas und 5.000/min sind es 29°.'],
  },
  exhaustflanges: {
    name: 'Auspuffflansche & Dichtungen',
    material: 'Verchromter Stahl, Geflechtdichtung',
    what: 'Ein Flansch mit zwei Muttern und eine runde Dichtung an jedem Auslasskanal.',
    purpose: 'Sie pressen das Rohr in den Kopf und dichten es ab. Die Dichtung gibt nach, bis das Rohr passt.',
    note: 'Die Rohre hängen am Motor, und der schüttelt mehr als in einem Auto. Sieh also nach den Muttern, sobald alles einmal heiß war.',
    wear: [
      ['Ticken im kalten Zustand', 'eine undichte Dichtung.'],
      ['Patschen im Schiebebetrieb', 'Luft, die an der Fuge eindringt.'],
    ],
    service: ['Muttern: 15–18 ft-lb (20–24 Nm).'],
  },
  headers: {
    name: 'Auspuffrohre',
    material: 'Verchromter Stahl',
    what: 'Zwei Rohre, die nach vorn und unten führen und sich auf der rechten Seite treffen.',
    purpose: 'Sie leiten das heiße Gas von den Köpfen weg. Jedes hat eine Gewindemuffe für seine Lambdasonde.',
    note: 'Die Farben nahe den Kanälen kommen von der Hitze. Die Autos auf dieser Seite verstecken ihren Auspuff, hier gehört er zum Aussehen.',
    wear: [
      ['Blau bis weit unten am Rohr', 'mageres Gemisch oder späte Zündung.'],
      ['Ticken und Ruß', 'ein Riss an einer Schweißnaht.'],
    ],
    service: ['S&S verlangt in jedem Rohr eine eingeschweißte Muffe mit Gewinde M18 × 1,5 für die Lambdasonde.'],
  },
  muffler: {
    name: 'Schalldämpfer',
    material: 'Verchromter Stahl',
    what: 'Ein Schalldämpfer für beide Zylinder, rechts hinten.',
    purpose: 'Löcher und Kammern im Inneren beruhigen die Stöße des Gases und machen sie leiser.',
    note: 'Der ungleiche Takt von 315° und 405° kommt unverändert hindurch. Schalldämpfer mindern den Lärm, aber nicht den Rhythmus.',
    wear: [
      ['Lauter als früher', 'innen ausgebrannt.'],
      ['Rost von innen', 'viele kurze Fahrten.'],
    ],
  },
} satisfies Partial<VTwinText['parts']>;
