import type { M264Text } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Motorblock',
    material: 'Aluminium-Druckguss, Buchsen aus Grauguss',
    what: 'Das Aluminiumgehäuse um die vier Bohrungen und die Kurbelwelle. Oben ist das Deck offen, sodass das Kühlmittel rund um die Bohrungen fließt.',
    purpose:
      'Er nimmt die Kraft der Verbrennung zwischen Zylinderkopf und Kurbelwelle auf und leitet Kühlmittel und Öl dorthin, wo sie gebraucht werden.',
    note: 'Der Hersteller weitet die Bohrungen nach unten leicht auf. Diese Form namens CONICSHAPE gibt dem heißen Kolben Platz und senkt die Reibung. Die Bohrungen stehen 90 mm auseinander, wie beim Vorgänger M274.',
    wear: [
      ['Kühlmittel unter dem Saugrohr', 'ein undichter Froststopfen oder ein rissiges Kühlmittelrohr.'],
      ['Öl an der Fuge zum Getriebe', 'der hintere Wellendichtring der Kurbelwelle.'],
    ],
  },
  liners: {
    name: 'Zylinderbuchsen',
    material: 'Grauguss, in das Aluminium eingegossen',
    what: 'Vier dünne Buchsen aus Eisen. Das Aluminium des Blocks ist um sie herum gegossen, und Rippen an der Außenseite halten sie fest.',
    purpose:
      'In ihnen gleiten die Kolben. Eisen verschleißt langsam und hält Öl, während das Aluminium ringsum die Wärme zum Kühlmittel leitet.',
    note: 'Viele andere Motoren haben nur eine aufgespritzte Eisenschicht auf dem Aluminium. Hier gibt es noch echte Buchsen, und auch sie werden nach unten um einige hundertstel Millimeter weiter.',
    wear: [
      ['Hoher Ölverbrauch', 'verschlissene oder verkratzte Buchsen.'],
      ['Ungleiche Verdichtung der Zylinder', 'eine verkratzte Bohrung.'],
    ],
  },
  crank: {
    name: 'Kurbelwelle',
    material: 'Gusseisen, hohle Hubzapfen',
    what: 'Die schwere Welle im Unterteil. Sie dreht sich in fünf Hauptlagern und hat für jeden Zylinder einen Hubzapfen, alle in einer Ebene.',
    purpose:
      'Sie macht aus dem Druck der Kolben eine Drehung. Gegengewichte an vier ihrer Wangen gleichen einen Teil der bewegten Masse aus.',
    note: 'Vier Gegengewichte statt acht sparen Gewicht und Reibung. So beschreibt das Handbuch des M274 diese Welle. Eine Wange trägt das Zahnrad für die Ausgleichswellen.',
    wear: [
      ['Tiefes Klopfen unter Last', 'verschlissene Lager.'],
      ['Niedriger Öldruck bei warmem Öl', 'zu viel Spiel in den Lagern.'],
    ],
  },
  mainbearings: {
    name: 'Hauptlager',
    material: 'Stahlschalen mit weicher Laufschicht',
    what: 'Zehn Halbschalen in fünf Lagern. Am mittleren halten dünne Scheiben die Kurbelwelle in Längsrichtung fest.',
    purpose:
      'Öl unter Druck hebt die Welle an, sodass sich im Betrieb nie Metall und Metall berühren. Eine Nut in den oberen Schalen gibt Öl an die Pleuel weiter.',
    note: 'Mit Start-Stopp läuft der Motor viele Male am Tag an, jedes Mal mit wenig Öl in den Lagern. Das muss die Laufschicht aushalten.',
    wear: [
      ['Dumpfes Rumpeln von unten', 'verschlissene Schalen.'],
      ['Metallflitter im Ölfilter', 'ein Lager löst sich auf.'],
    ],
  },
  caps: {
    name: 'Hauptlagerdeckel',
    material: 'Gusseisen, je zwei Schrauben',
    what: 'Fünf Brücken unter der Kurbelwelle. Jede hält die untere Schale eines Hauptlagers und ist von unten an den Block geschraubt.',
    purpose:
      'Die Verbrennung drückt die Kurbelwelle mit mehreren Tonnen nach unten. Die Deckel nehmen diese Kraft auf und geben sie über die Schrauben an den Block weiter.',
    note: 'Eisen dehnt sich bei Wärme weniger als Aluminium. So behalten die Lager bei heißem Motor ihr Spiel. Jeder Deckel gehört an seinen eigenen Platz.',
    wear: [
      ['Klopfen nach einer Reparatur', 'Deckel vertauscht oder verdreht.'],
      ['Welle dreht schwer', 'ein Deckel wurde schief angezogen.'],
    ],
  },
  pistons: {
    name: 'Kolben',
    material: 'Aluminiumguss, beschichtete Schäfte',
    what: 'Vier Kolben mit drei Ringnuten. Die Mulde im Boden liegt genau unter der Einspritzdüse.',
    purpose:
      'Sie dichten den Zylinder ab und geben die Kraft der Verbrennung an die Pleuel weiter. Öl fließt durch einen Kanal hinter den Ringen und trägt Wärme fort.',
    note: 'Die Mulde hält den Kraftstoffstrahl nahe an der Zündkerze. So sind bei Teillast magere, geschichtete Gemische möglich. Die Kanäle werden von unten mit Öl bespritzt.',
    wear: [
      ['Blauer Rauch', 'verschlissene Ringe oder verkokte Nuten.'],
      ['Rasseln bei kaltem Motor', 'zu viel Spiel in der Bohrung.'],
    ],
  },
  pins: {
    name: 'Kolbenbolzen',
    material: 'Gehärteter Stahl, hohl',
    what: 'Vier kurze Rohre, die jeden Kolben mit seinem Pleuel verbinden. Zwei Drahtringe verhindern, dass ein Bolzen herauswandert.',
    purpose:
      'Sie tragen die ganze Kraft der Verbrennung auf einem Lager, das so groß wie ein Daumen ist, während das Pleuel hin und her schwingt.',
    note: 'Das Auge des Pleuels ist oben schmal und unten breit. So liegt der Bolzen dort auf mehr Metall, wo das Gas drückt.',
    wear: [
      ['Scharfes doppeltes Klopfen im Leerlauf', 'Bolzen oder Buchse verschlissen.'],
      ['Riefen in der Bohrung in Richtung des Bolzens', 'ein Drahtring hat sich gelöst.'],
    ],
  },
  rings: {
    name: 'Kolbenringe',
    material: 'Stahl und Gusseisen, hart beschichtet',
    what: 'Drei Ringe an jedem Kolben: zwei gegen das Gas und darunter ein dünner, dreiteiliger Ölring.',
    purpose:
      'Die oberen zwei halten das Gas über dem Kolben. Der unterste streift das Öl von der Bohrung und leitet es durch den Kolben zurück.',
    note: 'Dünne Ringe mit wenig Spannung reiben weniger und sparen Kraftstoff. Sie reagieren auch früher, wenn altes Öl Kohle in den Nuten hinterlässt.',
    wear: [
      ['Hoher Ölverbrauch', 'festsitzende oder verschlissene Ringe.'],
      ['Öldunst am Öleinfüllstutzen', 'Gas bläst an den Ringen vorbei.'],
    ],
  },
  rods: {
    name: 'Pleuel',
    material: 'Geschmiedeter Stahl, gebrochene Deckel',
    what: 'Vier Stangen zwischen Kolben und Kurbelwelle. Das untere Auge lässt sich öffnen, zwei Schrauben halten seinen Deckel.',
    purpose:
      'Sie machen aus der geraden Bewegung der Kolben eine Drehung. Der Gasdruck staucht sie, und bei hoher Drehzahl zieht das Gewicht des Kolbens an ihnen.',
    note: 'Jedes Pleuel wird in einem Stück gefertigt, dann bricht man den Deckel ab. Die rauen Flächen passen nur zueinander. Die Länge von 138,6 mm in diesem Modell stammt aus dem Teilehandel.',
    wear: [
      ['Lautes Klopfen im Takt der Drehzahl', 'ein verschlissenes Pleuellager.'],
      ['Deckel schließt nicht ohne Spalt', 'Deckel von zwei Pleueln vertauscht.'],
    ],
  },
  rodbearings: {
    name: 'Pleuellager',
    material: 'Stahlschalen mit weicher Laufschicht',
    what: 'Acht Halbschalen, zwei um jeden Hubzapfen. Eine kleine Nase an jeder Schale zeigt ihre Lage im Pleuel.',
    purpose:
      'Auf einem Ölfilm lassen sie das Pleuel auf dem Hubzapfen drehen. Das Öl kommt durch Bohrungen in der Kurbelwelle.',
    note: 'Die obere Schale fängt den Schlag jeder Verbrennung ab. Bei niedriger Drehzahl und vollem Ladedruck ist der Ölfilm am dünnsten.',
    wear: [
      ['Klopfen unter Last', 'zu viel Spiel.'],
      ['Kupferfarbe auf der Schale', 'die weiche Schicht ist abgetragen.'],
    ],
  },
  balancers: {
    name: 'Ausgleichswellen',
    material: 'Stahl, ein Zahnradpaar',
    what: 'Zwei Wellen mit Gewichten neben der Mitte, unter der Kurbelwelle. Sie drehen sich doppelt so schnell wie diese und gegeneinander.',
    purpose:
      'Im Vierzylinder kehren alle Kolben im selben Moment um, und das schüttelt den Motor zweimal je Umdrehung. Die Gewichte drücken genau dann dagegen.',
    note: 'Der Teilekatalog führt für M264 und M274 denselben Satz Wellen. Der Antrieb über Zahnräder von einer Kurbelwange ist eine Annahme dieses Modells.',
    wear: [
      ['Summen, das mit der Drehzahl steigt', 'Zahnräder oder Lager verschlissen.'],
      ['Starkes Zittern nach einer Reparatur', 'Wellen in falscher Stellung eingebaut.'],
    ],
  },
  balancerhousing: {
    name: 'Gehäuse der Ausgleichswellen',
    material: 'Aluminium-Druckguss',
    what: 'Eine Wanne unter der Kurbelwelle. Sie trägt die Lager beider Ausgleichswellen und ist an die Hauptlagerdeckel geschraubt.',
    purpose:
      'Sie hält die Wellen im richtigen Abstand und schirmt sie ab, damit sie das Öl in der Wanne nicht zu Schaum schlagen.',
    note: 'Sie füllt den vorderen Teil der Ölwanne. Deshalb sammelt sich das Öl dahinter, im tiefen Teil am Heck.',
    wear: [
      ['Heulen aus der Ölwanne', 'verschlissene Lager im Gehäuse.'],
      ['Schaum im Öl', 'viel zu hoher Ölstand.'],
    ],
  },
  balancercover: {
    name: 'Deckel der Ausgleichswellen',
    material: 'Kunststoff',
    what: 'Eine dünne Wanne, die unter das Gehäuse der Ausgleichswellen geklipst ist. Durch kleine Schlitze läuft das Öl ab.',
    purpose:
      'Die Gewichte drehen mit bis zu 13.000/min. Der Deckel hält sie vom Öl in der Wanne fern, damit sie es nicht zu Schaum schlagen.',
    note: 'Ein kleines Teil, aber der Katalog führt es einzeln. Bei diesem Tempo durch Öl zu pflügen würde Leistung und Kraftstoff kosten.',
    wear: [
      ['Schleifgeräusch aus der Wanne', 'ein Clip hat sich gelöst.'],
      ['Kunststoffstücke im Ansaugsieb', 'der Deckel ist gebrochen.'],
    ],
  },
  damper: {
    name: 'Kurbelwellen-Riemenscheibe',
    material: 'Stahl, innen ein Gummiring',
    what: 'Die schwere Scheibe am vorderen Ende der Kurbelwelle. Ihre Rillen treiben den Rippenriemen an, und ein Gummiring verbindet Nabe und Kranz.',
    purpose:
      'Jede Verbrennung verdreht die Kurbelwelle ein wenig. Der schwere Kranz schwingt auf seinem Gummi dagegen und beruhigt sie.',
    note: 'Sie treibt nur Lichtmaschine und Klimakompressor an, denn die Kühlmittelpumpe hat einen Elektromotor. Gegen das übrige Zittern setzt der Hersteller zusätzlich Pendelgewichte in den Antriebsstrang.',
    wear: [
      ['Kranz eiert oder sitzt schief', 'der Gummi hat sich gelöst.'],
      ['Riemen quietscht', 'Öl auf den Rillen oder ein alter Riemen.'],
    ],
  },
  crankbolt: {
    name: 'Kurbelwellenschraube',
    material: 'Hochfester Stahl, breite Scheibe',
    what: 'Die große Schraube in der Mitte der Riemenscheibe. Sie reicht tief in das vordere Ende der Kurbelwelle.',
    purpose:
      'Sie presst Riemenscheibe und Kettenrad gegen die Kurbelwelle. Die Reibung zwischen diesen Flächen muss die Kraft beider Ketten und des Riemens übertragen.',
    note: 'An ihrem Sechskant dreht man den Motor auch von Hand durch. Immer nur in der Richtung drehen, in der der Motor läuft.',
    wear: [
      [
        'Motor läuft nach Arbeiten an der Stirnseite schlecht',
        'die Schraube war zu lose, das Kettenrad ist verrutscht.',
      ],
      ['Öl hinter der Riemenscheibe', 'der Dichtring dahinter, nicht die Schraube.'],
    ],
  },
  driveplate: {
    name: 'Mitnehmerscheibe',
    material: 'Stahlblech mit Zahnkranz',
    what: 'Eine dünne Stahlscheibe am hinteren Ende der Kurbelwelle. An ihr ist der Wandler der Neungang-Automatik verschraubt.',
    purpose:
      'Sie gibt das Drehmoment an das Getriebe weiter und biegt sich etwas, wenn die Teile nicht genau fluchten. Der Anlasser dreht ihren Zahnkranz.',
    note: 'Ein schweres Schwungrad ist unnötig, weil der Wandler genug Masse hat. Die Magnete für den Drehzahlsensor sitzen im Dichtflansch davor.',
    wear: [
      ['Rasseln am Getriebe im Leerlauf', 'ein Riss um die Schrauben.'],
      ['Anlasser kreischt', 'beschädigte Zähne am Kranz.'],
    ],
  },
  rearcover: {
    name: 'Hinterer Dichtflansch',
    material: 'Kunststoff, Gummilippe, Magnetring',
    what: 'Ein schwarzer Deckel hinten am Block. Er hält den runden Wellendichtring, und davor dreht sich ein Ring aus Magneten mit der Kurbelwelle.',
    purpose:
      'Die Dichtlippe hält das Öl im Motor. Die Magnete zeigen dem Drehzahlsensor, wie sich die Welle dreht und wo Zylinder 1 steht.',
    note: 'Der Teilekatalog zeigt Deckel, Dichtung und Ring als ein Stück. Um ihn zu erreichen, muss das Getriebe heraus.',
    wear: [
      ['Öl tropft zwischen Motor und Getriebe', 'eine verschlissene Dichtlippe.'],
      ['Motor geht aus, das Drehzahlsignal fehlt', 'ein beschädigter Magnetring.'],
    ],
  },
  jets: {
    name: 'Kolbenkühldüsen',
    material: 'Stahlrohre am Hauptölkanal',
    what: 'Vier kleine Düsen im Kurbelgehäuse, eine unter jedem Zylinder. Sie zielen von unten auf den Kolben.',
    purpose:
      'Sie spritzen Öl in den Kanal jedes Kolbens. Das Öl nimmt Wärme vom Kolbenboden mit und fällt zurück in die Wanne.',
    note: 'Ladedruck erzeugt viel Wärme auf kleiner Fläche. Ohne diese Düsen würde der Boden so heiß, dass sich das Gemisch von selbst entzündet.',
    wear: [
      ['Riefen am Kolben eines Zylinders', 'eine verbogene oder verstopfte Düse.'],
      ['Niedriger Öldruck im Leerlauf', 'eine Düse ist abgebrochen.'],
    ],
  },
  oilpan: {
    name: 'Obere Ölwanne',
    material: 'Aluminium-Druckguss mit Rippen',
    what: 'Der große Rahmen unter dem Kurbelgehäuse. Vorn, unter den Ausgleichswellen, ist er flach. Hinten ist er tief und unten offen.',
    purpose:
      'Er fasst das Öl, versteift den Motor von unten und ist auch mit dem Getriebe verschraubt. Die Rippen verhindern, dass die Wände dröhnen.',
    note: 'Beim 264.920 besteht die Wanne aus zwei Stücken. Das obere kann meist am Motor bleiben, weil sich das untere allein abnehmen lässt.',
    wear: [
      ['Ölfilm rund um das Kurbelgehäuse', 'eine undichte Dichtraupe.'],
      ['Dumpfes Dröhnen bei einer bestimmten Drehzahl', 'lose Schrauben am Getriebe.'],
    ],
    service: ['Drei Verkleidungen unter dem Auto müssen weg, bevor die Wanne zugänglich ist (StarTuned 2022).'],
  },
  lowerpan: {
    name: 'Untere Ölwanne',
    material: 'Aluminium-Druckguss',
    what: 'Eine flache Schale, die das tiefe Ende von unten schließt. Dicht über ihrem Boden hängt das Sieb der Ölpumpe.',
    purpose:
      'Hier sammelt sich das Öl, und Schmutz und Metallstaub setzen sich ab. Der Fahrtwind unter dem Auto kühlt das Öl durch den dünnen Boden.',
    note: 'Mercedes verkauft dieses Stück einzeln, als Teil 264 010 44 02 für den GLE 350 von 2020 bis 2023. Ohne die Schale sieht man von unten Sieb und Ölhobel.',
    wear: [
      ['Öl tropft von der tiefsten Stelle', 'ein verbogener Flansch oder eine undichte Ablassschraube.'],
      ['Delle und Geräusch nach einem Bordstein', 'der Boden drückt auf das Sieb.'],
    ],
  },
  baffle: {
    name: 'Ölhobel',
    material: 'Stahlblech mit Schlitzen',
    what: 'Dünne Bleche mit Schlitzen zwischen Kurbelwelle und Ölwanne. Eines liegt über dem tiefen Teil, zwei schmale neben den Ausgleichswellen.',
    purpose:
      'Sie streifen das Öl von der drehenden Kurbelwelle und lassen es ruhig ablaufen, damit die Pumpe nie Luft ansaugt.',
    note: 'Der Teilekatalog zeigt zwei solche Bleche in der Wanne. Die genaue Form ist hier geschätzt und folgt dem Platz unter der Kurbelwelle.',
    wear: [
      ['Öldruck fällt in schnellen Kurven', 'ein loses oder gebrochenes Blech.'],
      ['Klappern aus der Wanne', 'eine fehlende Schraube.'],
    ],
  },
  drainplug: {
    name: 'Ölablassschraube',
    material: 'Stahl mit Dichtring',
    what: 'Eine Sechskantschraube tief unten in der Seite der unteren Ölwanne. Ein weicher Ring unter ihrem Kopf dichtet ab.',
    purpose:
      'Sie verschließt die tiefste Stelle der Wanne. Beim Ölwechsel läuft hier das alte Öl mit dem Schmutz heraus.',
    note: 'Die Zeichnung im Teilekatalog zeigt eine Schraube mit Ring. Andere Mercedes-Motoren dieser Jahre haben einen Stopfen, der nach einmaligem Gebrauch in den Müll kommt.',
    wear: [
      ['Tropft nach dem Ölwechsel', 'der alte Ring wurde wieder benutzt.'],
      ['Schraube dreht durch', 'ein ausgerissenes Gewinde in der Wanne.'],
    ],
    service: [
      'StarTuned 2022 zeigt einen Stopfen, der jedes Mal neu sein muss und ohne Drehmoment bis zum Anschlag gedreht wird. Prüfen, was verbaut ist.',
    ],
  },
  mounts: {
    name: 'Motorträger',
    material: 'Glasfaserverstärkter Kunststoff',
    what: 'Zwei dicke schwarze Halter, einer auf jeder Seite des Blocks. Jeder sitzt mit vier Schrauben fest.',
    purpose: 'Sie tragen das Gewicht des Motors und leiten sein Drehmoment in die Gummilager darunter.',
    note: 'Der Hersteller nennt Halter aus Kunststoff als Mittel, um Gewicht zu sparen. Kunststoff gibt auch weniger Lärm weiter als Aluminium. Im GLE steht der Motor längs über der Vorderachse.',
    wear: [
      ['Schlag beim Anfahren', 'eine lose Schraube oder ein Riss im Halter.'],
      ['Motor hängt schief', 'ein gebrochener Halter nach einem Unfall.'],
    ],
  },
  rubbermounts: {
    name: 'Motorlager',
    material: 'Gummi, Öl und Aluminium',
    what: 'Zwei runde Töpfe unter den Haltern. Innen sitzt ein Gummiblock über einer Kammer voll Öl.',
    purpose:
      'Das Gummi trägt den Motor und schluckt sein Zittern. Das Öl muss sich durch einen engen Kanal zwängen und beruhigt so große Bewegungen.',
    note: 'Gummi allein ist entweder weich genug für den Leerlauf oder steif genug für die Straße. Mit Öl geht beides. Die Form dieser Töpfe ist geschätzt.',
    wear: [
      ['Zittern im Leerlauf', 'das Gummi hat sich gesetzt oder sein Öl verloren.'],
      ['Schlag beim Wechsel von D nach R', 'ein gerissenes Lager.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
