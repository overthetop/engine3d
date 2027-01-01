import type { SubmarineText } from '../../catalog';

export const air = {
  receiver: {
    name: 'Luftkästen',
    material: 'Stahlblech',
    what: 'Zwei lange Kästen an den Seiten des Gestells, je einer links und rechts, unter dem oberen Kurbelraum.',
    purpose: 'Sie speichern die Luft des Gebläses und geben sie allen Zylindern mit gleichem Druck.',
    note: 'Die Stößel der Nockenwellen gehen mitten hindurch. In einem engen U-Boot bleibt kein Platz ungenutzt.',
    wear: [
      ['Zischen an der Kante', 'undichte Dichtung.'],
      ['Öl auf dem Boden des Kastens', 'undichte Stößel oder Öl aus dem Gebläse.'],
    ],
    service: ['Engineman 3 (1957): Der Spülluftraum um die Laufbuchsen heißt dort „air receiver“.'],
  },
  aircovers: {
    name: 'Deckel der Luftkästen',
    material: 'Aluminiumguss',
    what: 'Runde Deckel an der Außenseite der Luftkästen.',
    purpose: 'Durch sie kommen Hand, Lampe und Spiegel an die Luftschlitze der Laufbuchsen.',
    note: 'So lassen sich die Ringe der oberen Kolben prüfen, ohne etwas zu zerlegen.',
    wear: [
      ['Pfeifen', 'gequetschte Dichtung.'],
      ['Deckel ist warm', 'heißes Gas schlägt durch die Luftschlitze zurück.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Die oberen Gasringe durch die Luftschlitze auf Verschleiß und Brüche prüfen.',
    ],
  },
  ducts: {
    name: 'Luftleitungen',
    material: 'Stahlrohr',
    what: 'Zwei gebogene Rohre vom Auslass unter dem Gebläse zu den beiden Luftkästen.',
    purpose: 'Sie teilen die Luft gleichmäßig auf die linke und die rechte Motorseite auf.',
    note: 'Große Bögen und glatte Wände sind hier wichtig: Jeden verlorenen Druck muss das Gebläse neu erzeugen.',
    wear: [
      ['Luftdruck links und rechts verschieden', 'lose Verbindung.'],
      ['Brummen bei einer bestimmten Drehzahl', 'loser Halter.'],
    ],
  },
  blower: {
    name: 'Spülgebläse',
    material: 'Aluminiumguss',
    what: 'Ein geripptes Gehäuse, das über das Motorende hinausragt, mit zwei Rotoren darin.',
    purpose:
      'Es drückt Frischluft in die Zylinder und treibt das verbrannte Gas hinaus. Ohne es springt dieser Zweitakter gar nicht an.',
    note: 'Die Kolben saugen hier keine Luft an. In einem Viertakter wären sie ihre eigene Luftpumpe.',
    wear: [
      ['Abgas wird dunkel', 'zu wenig Luft, oft ein schmutziger Schalldämpfer.'],
      ['Metallisches Schleifen', 'die Rotoren berühren sich. Sofort abstellen.'],
    ],
    service: [
      'Engineman 3 (1957): Zahnräder von der oberen Kurbelwelle treiben dieses Gebläse. Eine spätere Ausführung mit Turbolader versorgt den Motor anders.',
    ],
  },
  blowercover: {
    name: 'Gebläse-Enddeckel',
    material: 'Aluminiumguss',
    what: 'Der ovale Deckel am äußeren Ende des Gebläses.',
    purpose: 'Er schließt das Gehäuse und trägt die äußeren Lager der beiden Rotoren.',
    note: 'Die Lager bestimmen den Spalt zwischen Rotoren und Gehäuse. Berühren dürfen sie sich nie, denn sie laufen ohne Öl.',
    wear: [
      ['Öl in der Luft', 'verschlissene Wellendichtung.'],
      ['Heißer Deckel', 'trockenes Lager.'],
    ],
  },
  silencer: {
    name: 'Ansaug-Schalldämpfer',
    material: 'Stahlblech, Filz',
    what: 'Ein Kasten mit Lamellen oben auf dem Gebläse.',
    purpose: 'Er lässt die Luft ein und schluckt das Heulen der Rotoren.',
    note: 'Die Luft kommt aus dem Maschinenraum selbst. Über Wasser strömt sie durch einen Mast oder ein offenes Luk ins Boot.',
    wear: [
      ['Weniger Leistung bei Volllast', 'verstopfte Lamellen.'],
      ['Lauter als sonst', 'gelöster Filz.'],
    ],
  },
  rotors: {
    name: 'Gebläserotoren',
    material: 'Aluminiumlegierung',
    what: 'Zwei Rotoren mit je drei verdrehten Flügeln, einer über dem anderen.',
    purpose: 'Sie tragen die Luft außen am Gehäuse entlang und schieben sie unten hinaus.',
    note: 'Durch die Verdrehung wird die Luft nach und nach abgegeben. Gerade Flügel würden sie pulsieren und dröhnen lassen.',
    wear: [
      ['Blanke Linien auf den Flügeln', 'Berührung durch verschlissene Lager.'],
      ['Luftdruck sinkt', 'zu großer Spalt zwischen den Flügeln.'],
    ],
    service: [
      'Engineman 3 (1957): Jeder Rotor hat drei schraubenförmige Flügel. Der untere wird angetrieben und dreht den oberen.',
    ],
  },
  timinggears: {
    name: 'Rotorzahnräder',
    material: 'Legierter Stahl',
    what: 'Zwei gleiche Zahnräder auf den beiden Rotorwellen.',
    purpose: 'Das untere treibt das obere. Gemeinsam halten sie die Flügel auf Abstand.',
    note: 'Die Rotoren können sich nicht gegenseitig antreiben, denn sie dürfen sich nicht berühren.',
    wear: [
      ['Rotoren streifen auf einer Seite', 'ein Zahnrad ist auf seiner Welle gerutscht.'],
      ['Rasseln im Leerlauf', 'verschlissene Zähne.'],
    ],
    service: ['Engineman 3 (1957): Das Zahnrad des unteren Rotors greift in das des oberen.'],
  },
  blowergear: {
    name: 'Elastisches Gebläserad',
    material: 'Stahl, Schraubenfedern',
    what: 'Ein großes Zahnrad am Ende der oberen Kurbelwelle, mit Federn zwischen Nabe und Kranz.',
    purpose: 'Es treibt das Gebläse. Die Federn halten die Stöße der Kurbelwelle von den Rotoren fern.',
    note: 'Die Nabe dreht mit der Welle, der Kranz folgt weich. Ohne die Endplatte sieht man die Federn.',
    wear: [
      ['Klappern beim Abstellen', 'gebrochene Federn.'],
      ['Kranz lässt sich von Hand drehen', 'verschlissene Federsitze.'],
    ],
    service: [
      'Engineman 3 (1957): Die Nabe sitzt mit einer Passfeder auf der Welle. Federn und Abstandsstücke liegen zwischen Nabe und Rad. Gewindebohrungen nehmen einen Abzieher auf.',
    ],
  },
  blowerpinion: {
    name: 'Gebläseritzel',
    material: 'Legierter Stahl',
    what: 'Ein kleines Zahnrad auf der Welle des unteren Rotors.',
    purpose: 'Es greift in das große elastische Rad und lässt die Rotoren schneller drehen als den Motor.',
    note: 'Mit 60 Zähnen am Rad und 36 hier drehen die Rotoren bei voller Drehzahl 1.200-mal in der Minute.',
    wear: [
      ['Mutter hat sich gelöst', 'fehlendes Sicherungsblech.'],
      ['Zahn gebrochen', 'harter Stoß beim Anlassen.'],
    ],
    service: [
      'Engineman 3 (1957): Das Ritzel sitzt mit Passfeder auf der unteren Rotorwelle, eine Sicherungsmutter hält es. Die Zähnezahlen sind von uns geschätzt.',
    ],
  },
  separator: {
    name: 'Ölabscheider',
    material: 'Stahl, Kupferband',
    what: 'Ein Zylinder mit einem Sieb aus Kupferband, durch ein Rohr mit dem Gebläse verbunden.',
    purpose: 'Das Gebläse saugt Ölnebel aus beiden Kurbelräumen. Das Sieb fängt das Öl auf und lässt es zurücktropfen.',
    note: 'So herrscht im Kurbelraum leichter Unterdruck. Öl bleibt innen, und es sammelt sich kein explosiver Nebel.',
    wear: [
      ['Unterdruck fehlt', 'gerissener Kolben, undichte Dichtung oder verstopftes Sieb.'],
      ['Öl im Gebläse', 'gerissenes Sieb.'],
    ],
    service: [
      'Engineman 3 (1957): Beim 38D sitzt der Abscheider im Raum des Vertikaltriebs.',
      'Bericht der Küstenwache 1978: Ändert sich der Unterdruck plötzlich, muss man sofort handeln.',
    ],
  },
  exhaust: {
    name: 'Abgassammler',
    material: 'Gusseisen, wassergekühlt',
    what: 'Zwei lange Kanäle im Gestell, je einer pro Seite, mit einem Abschnitt je Zylinder.',
    purpose: 'Sie sammeln das Abgas aller Zylinder und leiten es zum Bedienende.',
    note: 'Wasser umgibt sie. Ein heißes Rohr wäre in einem engen Raum voller Öl eine Gefahr.',
    wear: [
      ['Gas an einer Fuge', 'verbrannte Dichtung oder verzogener Flansch.'],
      ['Dampf im Abgas', 'Riss zur Wasserseite.'],
    ],
    service: [
      'Engineman 3 (1957): Das Kühlwasser tritt meist durch die Mäntel der Abgaskrümmer und Abgassammler in den Motor ein.',
      'Bericht der Küstenwache 1978: Keine Fuge weiter lecken lassen. Auslaufendes Öl und heißes Gas lösten hier Brände aus.',
    ],
  },
  exhaustcovers: {
    name: 'Handlochdeckel am Abgas',
    material: 'Gusseisen, Kupferdichtung',
    what: 'Runde Deckel an der Außenwand der Abgassammler, einer vor jedem Zylinder.',
    purpose: 'Sie geben den Weg frei, um Ölkohle aus den Auslassschlitzen zu kratzen.',
    note: 'Durch dieselbe Öffnung sieht man die unteren Kolbenringe. Ein Deckel reicht für zwei Arbeiten.',
    wear: [
      ['Ruß am Rand', 'undichte Dichtung.'],
      ['Schlitze halb zugesetzt', 'zu viel Öl oder zu wenig Last.'],
    ],
    service: ['Bericht der Küstenwache 1978: Die unteren Gasringe durch die Auslassschlitze ansehen.'],
  },
  elbows: {
    name: 'Abgaskrümmer',
    material: 'Gusseisen, wassergekühlt',
    what: 'Zwei dicke Bögen am Bedienende, die das Abgas nach oben führen.',
    purpose: 'Sie leiten das Gas zum Hauptabgasventil des Boots. Durch sie tritt das Kühlwasser in den Motor ein.',
    note: 'Das Ventil darüber muss vor dem Tauchen zu sein, sonst liefe die See in den Motor.',
    wear: [
      ['Wasser tropft nach dem Abstellen', 'Riss im Mantel.'],
      ['Krümmer wird zu heiß', 'kein Wasserdurchfluss. Motor abstellen.'],
    ],
    service: ['Engineman 3 (1957): Bei manchen Motoren tritt das Wasser stattdessen an der Laufbuchse ein.'],
  },
} satisfies Partial<SubmarineText['parts']>;
