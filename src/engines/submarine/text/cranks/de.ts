import type { SubmarineText } from '../../catalog';

export const cranks = {
  crank: {
    name: 'Untere Kurbelwelle',
    material: 'Gusseisen mit Kugelgraphit, hohl',
    what: 'Die untere der beiden Kurbelwellen, fast 4 m lang. Zehn Kröpfungen im Abstand von 36° tragen die unteren Pleuel.',
    purpose:
      'Sie macht aus dem Schub der unteren Kolben Drehung, nimmt die Leistung der oberen Welle auf und treibt den Generator.',
    note: 'Sie eilt der oberen Welle um 12° voraus. Beim höchsten Druck laufen ihre Kolben schon nach außen, deshalb liefert sie den größten Teil der Leistung.',
    wear: [
      ['Metallflitter im Ölsieb', 'ein Grund- oder Pleuellager zerfällt. Motor abstellen.'],
      ['Klopfen einmal je Umdrehung', 'zu viel Spiel an einem Kurbelzapfen.'],
    ],
    service: [
      'Engineman 3 (1957): Die untere Kurbelwelle eilt um 12° voraus. Engineman 3 & 2: Bei manchen Motoren liefert sie 70 bis 80 % der Leistung.',
    ],
  },
  uppercrank: {
    name: 'Obere Kurbelwelle',
    material: 'Gusseisen mit Kugelgraphit, hohl',
    what: 'Die zweite Kurbelwelle, die kopfüber oben im Motor hängt.',
    purpose:
      'Sie sammelt den Schub der oberen Kolben. Ein Teil treibt Gebläse und Nockenwellen, der Rest geht durch den Vertikaltrieb nach unten.',
    note: 'Sie dreht entgegengesetzt zur unteren Welle und bleibt 12° hinter ihr.',
    wear: [
      ['Rasseln an der Stirnseite', 'lose Steuerkette.'],
      ['Schwache Leistung nach einer Reparatur', 'die Wellen wurden mit falscher Voreilung verbunden.'],
    ],
    service: ['Bericht der Küstenwache 1978: Diese Welle lässt sich erst herausheben, wenn der Stirndeckel ab ist.'],
  },
  ringgears: {
    name: 'Kegelräder der Kurbelwellen',
    material: 'Legierter Stahl, gehärtete Zähne',
    what: 'Ein großes Kegelrad auf jeder Kurbelwelle am Generatorende, mit schrägen Zähnen.',
    purpose: 'Jedes greift in ein kleines Ritzel auf der senkrechten Welle und verbindet so beide Kurbelwellen.',
    note: 'Schräge Zähne gleiten nach und nach ineinander. Gerade würden unter den Stößen von zehn Zylindern hämmern.',
    wear: [
      ['Heulen am Generatorende', 'verschlissene oder falsch eingestellte Zähne.'],
      ['Grübchen auf den Zahnflanken', 'Überlast oder schlechtes Öl.'],
    ],
    service: ['Engineman 3 (1957): Ein senkrechter Zahnradtrieb verbindet die beiden Kurbelwellen.'],
  },
  damper: {
    name: 'Drehschwingungsdämpfer',
    material: 'Stahl, lose Gewichte',
    what: 'Eine Scheibe mit schweren Blöcken am Rand, am vorderen Ende der unteren Kurbelwelle.',
    purpose:
      'Jede Zündung verdreht die lange Welle ein wenig. Die Blöcke schwingen dagegen und beruhigen sie, bevor sie brechen kann.',
    note: 'Die Blöcke sind absichtlich lose. Je schneller die Welle dreht, desto steifer wirken sie, und so passen sie zu jeder Drehzahl.',
    wear: [
      ['Zahnräder vorn rasseln', 'verschlissene Bolzen oder Buchsen im Dämpfer.'],
      ['Kurbelwelle reißt', 'der Dämpfer schwingt nicht mehr.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Der Dämpfer gehört zu den wenigen Teilen, die nach festen Stunden gewartet werden sollen, nicht nach Zustand.',
    ],
  },
  rods: {
    name: 'Untere Pleuel',
    material: 'Gesenkgeschmiedeter legierter Stahl',
    what: 'Zehn Pleuel zwischen der unteren Kurbelwelle und den unteren Kolben.',
    purpose:
      'Sie tragen die Gaskraft zur Kurbel. Durch das gebohrte Pleuel steigt Öl zum Kolbenbolzen und in den Kolbenboden.',
    note: 'Sie sind 4 Zoll, etwa 102 mm, länger als die oberen. Vertauschen lassen sie sich nicht.',
    wear: [
      ['Klopfen an der Kurbel', 'verschlissenes Pleuellager oder gelängte Schrauben.'],
      ['Kolben läuft heiß', 'die Ölbohrung im Pleuel ist verstopft.'],
    ],
    service: ['Engineman 3 & 2: Die Buchse für den Kolbenbolzen ist eingepresst und hat außen eine Ölnut.'],
  },
  lowerbigends: {
    name: 'Untere Pleueldeckel & Schrauben',
    material: 'Geschmiedeter Stahl, Kronenmuttern',
    what: 'Deckel, die die unteren Pleuelfüße schließen, mit je vier Schrauben und Muttern.',
    purpose:
      'Sie klemmen die Lagerschalen um den Kurbelzapfen und halten das Pleuel bei jeder Umdrehung an der Kurbel.',
    note: 'Hier gehen die Schrauben zuerst durch den Deckel. An der oberen Kurbelwelle ist es umgekehrt.',
    wear: [
      ['Splint ist gebrochen', 'die Mutter kann sich lösen. Abstellen und ersetzen.'],
      ['Blanke Trennfläche', 'zu lose Schrauben.'],
    ],
    service: [
      'Engineman 3 & 2: Bei unteren Pleueln liegt der Schraubenkopf am Deckel. Bericht der Küstenwache 1978: Splinte jedes Mal erneuern.',
    ],
  },
  lowerpinshells: {
    name: 'Untere Pleuellagerschalen',
    material: 'Aluminiumlegierung, gegossen',
    what: 'Zwei Halbschalen im großen Auge jedes unteren Pleuels.',
    purpose: 'Sie tragen die volle Gaskraft auf den Kurbelzapfen, über einen Ölfilm, der dünner ist als ein Haar.',
    note: 'Das Öl kommt durch die Kurbelwelle und geht weiter ins Pleuel. Eine verschlissene Schale lässt deshalb auch den Kolben hungern.',
    wear: [
      ['Dumpfes Klopfen unter Last', 'zu viel Spiel.'],
      ['Graue Flitter im Öl', 'das Lagermetall ist ermüdet.'],
    ],
  },
  upperrods: {
    name: 'Obere Pleuel',
    material: 'Gesenkgeschmiedeter legierter Stahl',
    what: 'Zehn kürzere Pleuel, die an der oberen Kurbelwelle hängen und die oberen Kolben tragen.',
    purpose: 'Sie bringen den Schub der oberen Kolben zur oberen Kurbel und führen den Kolben Kühlöl zu.',
    note: 'Kürzere Pleuel sparen Höhe. Jeder Zentimeter zählt, denn der Motor muss unter das Deck des Boots passen.',
    wear: [
      ['Riefen auf einer Seite des Kolbens', 'verbogenes Pleuel.'],
      ['Blaue Farbe am kleinen Auge', 'zu wenig Öl.'],
    ],
    service: ['Engineman 3 & 2: Die unteren Pleuel sind 4 Zoll, etwa 102 mm, länger als diese.'],
  },
  upperbigends: {
    name: 'Obere Pleueldeckel & Schrauben',
    material: 'Geschmiedeter Stahl, Kronenmuttern',
    what: 'Deckel, die die oberen Pleuelfüße schließen, gegenüber den unteren auf den Kopf gestellt.',
    purpose: 'Sie klemmen die Schalen um die oberen Kurbelzapfen. Man erreicht sie durch die Schaudeckel der Haube.',
    note: 'Hier gehen die Schrauben zuerst durch das Pleuel. So liegt die Mutter oben, wo man sie mit der Hand erreicht.',
    wear: [
      ['Mutter dreht sich zu leicht', 'gelängte Schraube. Ersetzen.'],
      ['Splint liegt im Öl', 'der Deckel löst sich bald.'],
    ],
    service: ['Engineman 3 & 2: Bei oberen Pleueln geht die Schraube zuerst durch das Pleuel.'],
  },
  upperpinshells: {
    name: 'Obere Pleuellagerschalen',
    material: 'Aluminiumlegierung, gegossen',
    what: 'Zwei Halbschalen im großen Auge jedes oberen Pleuels.',
    purpose:
      'Sie lassen das Pleuel auf dem Kurbelzapfen schwingen und geben das Öl weiter, das den oberen Kolben kühlt.',
    note: 'Sie tragen weniger Last als die unteren, weil die obere Kurbelwelle den kleineren Teil der Leistung liefert.',
    wear: [
      ['Klopfen von oben', 'verschlissene Schale.'],
      ['Riefen im Kurbelzapfen', 'Schmutz im Öl.'],
    ],
  },
  lowershaft: {
    name: 'Vertikaltrieb, untere Hälfte',
    material: 'Legierter Stahl',
    what: 'Eine kurze stehende Welle mit einem Kegelritzel am unteren Ende, über der unteren Kurbelwelle.',
    purpose: 'Sie nimmt Leistung von oben auf und gibt sie über das Ritzel an die untere Kurbelwelle ab.',
    note: 'Durch das kleine Ritzel dreht diese Welle zweieinhalbmal so schnell wie der Motor. Eine schnelle Welle darf dünner sein.',
    wear: [
      ['Ausgebrochene Ritzelzähne', 'ein Fremdkörper fiel in die Zahnräder.'],
      ['Heulen mit wechselnder Tonhöhe', 'verschlissene Lager.'],
    ],
    service: [
      'Bericht der Küstenwache 1978: Metall im Ölsieb kann von den Zahnrädern oder Lagerkäfigen dieses Triebs stammen.',
    ],
  },
  uppershaft: {
    name: 'Vertikaltrieb, obere Hälfte',
    material: 'Legierter Stahl',
    what: 'Eine kurze stehende Welle mit einem Kegelritzel oben, unter der oberen Kurbelwelle.',
    purpose: 'Sie bringt die überschüssige Leistung der oberen Kurbelwelle hinunter zur Federkupplung.',
    note: 'Sie hält auch beide Kurbelwellen im Takt. Bräche sie, träfen sich obere und untere Kolben nicht mehr.',
    wear: [
      ['Tragbild nur auf einem Teil der Zahnbreite', 'falsch eingestelltes Ritzel.'],
      ['Spiel zwischen den Kurbelwellen', 'verschlissene Zähne oder Kupplungsfedern.'],
    ],
  },
  springs: {
    name: 'Federkupplung',
    material: 'Stahl, Schraubenfedern',
    what: 'Die Verbindung in der Mitte des Vertikaltriebs, mit einem Kranz kräftiger Schraubenfedern.',
    purpose: 'Die Federn geben die Drehkraft von einer Hälfte an die andere weiter und dämpfen ihre Stöße.',
    note: 'Hier trennt man den Trieb, um einzustellen, wie weit eine Kurbelwelle der anderen vorauseilt.',
    wear: [
      ['Klappern im Leerlauf', 'gebrochene Feder.'],
      ['Voreilung hat sich verstellt', 'die Kupplung ist gerutscht.'],
    ],
    service: [
      'Engineman 3 (1957) nennt 12° Voreilung. Den Ablauf der Einstellung dem Handbuch des Herstellers entnehmen.',
    ],
  },
  drivebearings: {
    name: 'Lager des Vertikaltriebs',
    material: 'Gehärteter Stahl',
    what: 'Rollenlager führen beide Wellenhälften, und Kugellager nehmen ihren Axialschub auf.',
    purpose: 'Sie halten die Ritzel genau im Eingriff, während die Kegelräder sie wegdrücken wollen.',
    note: 'Die meisten Lager dieses Motors sind Gleitlager. Wälzlager passen hier, weil wenig Öl an diese Welle kommt.',
    wear: [
      ['Rumpeln im Takt der Drehzahl', 'Grübchen an Kugel oder Rolle.'],
      ['Messingspäne im Sieb', 'gebrochener Käfig.'],
    ],
    service: ['Bericht der Küstenwache 1978: Bei jeder Reinigung das Sieb nach Stücken des Lagerkäfigs absuchen.'],
  },
  drivegear: {
    name: 'Elastisches Antriebsrad',
    material: 'Stahl, Schraubenfedern',
    what: 'Ein Zahnrad mit Federn im Inneren, an den vorderen Flansch der unteren Kurbelwelle geschraubt.',
    purpose:
      'Es treibt alle Pumpen und den Regler. Seine Federn halten die Stöße der Welle von den kleinen Rädern fern.',
    note: 'Das Gebläse hat ein ähnliches Rad am anderen Ende des Motors, auf der oberen Kurbelwelle.',
    wear: [
      ['Rasseln am Bedienende', 'müde oder gebrochene Federn.'],
      ['Pumpenräder verschleißen schnell', 'die Federn geben nicht mehr nach.'],
    ],
    service: [
      'Engineman 3 (1957): Das Rad ist an einen Flansch der Kurbelwelle geschraubt. Gewindebohrungen nehmen einen Abzieher auf.',
    ],
  },
  governordrive: {
    name: 'Reglerantrieb',
    material: 'Stahlzahnräder',
    what: 'Ein Zahnrad über dem Kurbelwellenrad, eine kurze Welle und zwei Kegelräder, die die Drehung nach oben lenken.',
    purpose: 'Es treibt die Ölpumpe direkt. Zugleich dreht es den Regler, der oben auf dem Deckel steht.',
    note: 'Eine Innenverzahnung verbindet es mit der Ölpumpe. So lässt sich die Pumpe ohne dieses Rad ausbauen.',
    wear: [
      ['Drehzahl pendelt', 'Spiel in den Kegelrädern.'],
      ['Kein Öldruck trotz guter Pumpe', 'gebrochene Kupplungsverzahnung.'],
    ],
    service: ['Engineman 3 (1957): Die Antriebswelle der Ölpumpe dreht über Kegelräder auch den Regler.'],
  },
} satisfies Partial<SubmarineText['parts']>;
