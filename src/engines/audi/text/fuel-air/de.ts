import type { AudiText } from '../../catalog';

export const fuelAir = {
  injectors: {
    name: 'Einspritzventile',
    material: 'Stahl, Magnetspule',
    what: 'Vier Ventile auf der Einlassseite, die direkt in die Brennräume reichen.',
    purpose:
      'Sie spritzen Kraftstoff mit bis zu 200 bar ein. Bis zu drei kurze Stöße je Zyklus heizen den Katalysator oder verhindern Klopfen.',
    note: 'Manche Motoren dieser Familie haben vier weitere Einspritzventile im Saugrohr. Die USA-Version CYMC hat nur diese.',
    wear: [
      ['Unrunder Leerlauf und Benzingeruch', 'ein undichtes Einspritzventil.'],
      ['Ein Zylinder setzt aus', 'verstopftes oder klemmendes Einspritzventil.'],
    ],
    service: ['Federscheiben aus Stahl halten ihr Ticken vom Zylinderkopf fern (920243).'],
  },
  rail: {
    name: 'Kraftstoffverteiler',
    material: 'Dickes Stahlrohr',
    what: 'Ein Rohr an der Einlassseite, das alle vier Einspritzventile versorgt.',
    purpose:
      'Es speichert Kraftstoff unter hohem Druck, damit jeder Stoß gleich viel bekommt. Ein Geber an der Unterseite misst den Druck.',
    note: 'Es ist am Zylinderkopf verschraubt und berührt das Saugrohr nicht. So läuft der Motor leiser.',
    wear: [
      ['Benzingeruch', 'undichte Verschraubung oder Dichtung.'],
      ['Fehlercode für den Kraftstoffdruck', 'Geber G247 oder die Pumpe.'],
    ],
    service: [
      'Hochdruck: Den Motor abkühlen lassen und den Druck nach Reparaturleitfaden abbauen, bevor du etwas öffnest.',
    ],
  },
  hppump: {
    name: 'Hochdruckpumpe',
    material: 'Stahl, ein Kolben',
    what: 'Eine runde Pumpe hinten am Motor, auf dem Gehäuse der Vakuumpumpe.',
    purpose:
      'Ein Vierfachnocken auf der Auslassnockenwelle bewegt ihren Kolben. Sie bringt den Kraftstoff auf bis zu 200 bar.',
    note: 'Ein Ventil bestimmt, wie viel von jedem Hub in den Verteiler geht. Ohne seinen Stecker baut die Pumpe keinen Hochdruck auf.',
    wear: [
      ['Langes Anlassen bei heißem Motor', 'die Pumpe hält den Druck nicht.'],
      ['Benzingeruch im Öl', 'verschlissene Kolbendichtung.'],
    ],
    service: [
      'Schwestermotor: Nur bei kaltem Motor ausbauen und O-Ring und Rollenstößel prüfen.',
      'Einbauen, wenn der Stößel an seinem tiefsten Punkt steht.',
    ],
  },
  hpline: {
    name: 'Hochdruckleitung',
    material: 'Stahl, Überwurfmuttern',
    what: 'Ein dickes Stahlrohr von der Pumpe hinten zum Kraftstoffverteiler.',
    purpose:
      'Es führt Kraftstoff mit bis zu 200 bar. Seine runden Enden pressen Metall auf Metall, ganz ohne Gummidichtung.',
    note: 'Ein solches Rohr muss spannungsfrei sitzen. Sein Verlauf ist in diesem Modell geschätzt.',
    wear: [
      ['Kraftstoffnebel an einer Verschraubung', 'beschädigtes Ende oder lose Mutter.'],
      ['Benzingeruch nach einer Reparatur', 'das Rohr wurde unter Spannung eingebaut.'],
    ],
    service: [
      'Schwestermotor: Die Enden leicht ölen, beide Muttern von Hand ansetzen und am Sechskant der Pumpe gegenhalten.',
    ],
  },
  vacuumpump: {
    name: 'Vakuumpumpe',
    material: 'Aluminium, ein Flügel',
    what: 'Eine Pumpe am hinteren Ende der Auslassnockenwelle. Auf ihr sitzt die Hochdruckpumpe.',
    purpose: 'Sie erzeugt den Unterdruck, der dem Fuß des Fahrers beim Bremsen hilft.',
    note: 'Ein Benzinmotor mit Turbo hat im Saugrohr oft keinen eigenen Unterdruck und braucht deshalb eine Pumpe.',
    wear: [
      ['Hartes Bremspedal', 'verschlissene Pumpe oder undichter Schlauch. Nicht weiterfahren.'],
      ['Öl hinten am Zylinderkopf', 'ihre Dichtung ist undicht.'],
    ],
    service: [
      'Beim Schwestermotor verbietet Volkswagen, sie zu zerlegen. Dichtung und Schrauben ersetzen und die Kupplung so drehen, dass sie in die Nut der Nockenwelle greift.',
    ],
  },
  manifold: {
    name: 'Saugrohr',
    material: 'Kunststoff',
    what: 'Ein Kunststoffkasten mit vier kurzen, gebogenen Rohren, am Zylinderkopf verschraubt.',
    purpose:
      'Verdichtete, gekühlte Luft kommt durch die Drosselklappe herein und verteilt sich gleichmäßig auf die vier Zylinder.',
    note: 'In Europa hat dasselbe Saugrohr Platz für vier weitere Einspritzventile. Bei dieser Version sind die Stellen dafür nicht gebohrt.',
    wear: [
      ['Zischen beim Beschleunigen', 'undichte Dichtung am Zylinderkopf.'],
      ['Mageres Gemisch im Leerlauf', 'ein Riss im Kunststoff.'],
    ],
  },
  flaps: {
    name: 'Saugrohrklappen und Kanaltrennbleche',
    material: 'Kunststoffklappen, Edelstahlwelle',
    what: 'Vier Klappen auf einer Welle vor den Einlasskanälen, eine Unterdruckdose und dünne Bleche in den Kanälen.',
    purpose:
      'Geschlossen zwingen sie die Luft durch die obere Hälfte des Kanals. Dann rollt sie in den Zylinder und mischt sich besser.',
    note: 'Die Welle ist ein Stück Edelstahl. Ein Ventil namens N316 bewegt die Klappen, und der Geber G336 meldet ihre Stellung.',
    wear: [
      ['Fehlercode für die Klappen', 'verschlissene Welle oder klemmende Unterdruckdose.'],
      ['Unrunder kalter Leerlauf', 'die Klappen schließen nicht.'],
    ],
  },
  throttle: {
    name: 'Drosselklappengehäuse',
    material: 'Aluminium, Elektromotor',
    what: 'Eine runde Klappe in einem Gehäuse am Saugrohr, bewegt von einem Elektromotor.',
    purpose:
      'Sie bestimmt, wie viel Luft bei geringer Last hineinkommt. Bei Volllast steht sie ganz offen, und der Turbo entscheidet.',
    note: 'Bei dieser Version lässt sie geschlossen weniger Luft durch, der Leerlauf ist also ruhiger. Einen Seilzug vom Pedal gibt es nicht.',
    wear: [
      ['Warnlampe und erhöhter Leerlauf', 'verschmutzte Klappe oder verschlissene Zahnräder.'],
      ['Zischen beim Beschleunigen', 'der Schlauch ist abgerutscht.'],
    ],
    service: ['Nach dem Ersetzen mit dem Diagnosegerät die Endanschläge anlernen.'],
  },
  turbohousing: {
    name: 'Turbinen- und Lagergehäuse',
    material: 'Hitzefester Stahlguss, Gusseisen',
    what: 'Die heiße Hälfte des Turbos, direkt am Zylinderkopf verschraubt.',
    purpose:
      'Zwei Einlässe führen das Abgas der Zylinder 1 und 4 sowie 2 und 3 zu einer Turbine. Durch die Mitte fließen Öl und Kühlmittel.',
    note: 'Dazwischen gibt es keinen Abgaskrümmer, denn er ist Teil des Zylinderkopfs. In dieser Version hält das Gehäuse 950 °C aus.',
    wear: [
      ['Ticken bei kaltem Motor, das verschwindet', 'undichter Flansch.'],
      ['Rasseln beim Gaswegnehmen', 'verschlissene Wastegate-Klappe.'],
    ],
    service: [
      'Schwestermotor: Dichtungen und selbstsichernde Muttern ersetzen und das Gehäuse vor dem ersten Start mit Öl füllen.',
    ],
  },
  compressorhousing: {
    name: 'Verdichtergehäuse',
    material: 'Aluminiumguss',
    what: 'Die kühle Hälfte des Turbos. Sie hat die Form einer Schnecke.',
    purpose: 'Das Rad im Inneren schleudert die Luft nach außen, und das Gehäuse macht aus ihrem Tempo Druck.',
    note: 'Im Auslass steckt ein Schalldämpfer. Er schluckt das Pfeifen, das ein Verdichter bei pulsierender Strömung macht.',
    wear: [
      ['Heulen wie eine Sirene', 'das Rad streift am Gehäuse.'],
      ['Öl im Auslass', 'verschlissene Dichtungen im Turbo oder verstopfte Entlüftung.'],
    ],
  },
  rotor: {
    name: 'Turbo-Läufer',
    material: 'Nickellegierung, gefrästes Aluminium',
    what: 'Eine Welle mit einem Turbinenrad und einem Verdichterrad.',
    purpose: 'Heißes Abgas treibt ihn auf weit über 100.000/min. Das Verdichterrad packt mehr Luft in die Zylinder.',
    note: 'Das Turbinenrad ist aus Inconel, einer Legierung, die auch in der Hitze fest bleibt. Das Verdichterrad ist aus dem Vollen gefräst.',
    wear: [
      ['Heulen und blauer Rauch', 'verschlissene Lager.'],
      ['Schwacher Zug', 'beschädigte Schaufeln.'],
    ],
    service: [
      'Audi nennt für das Rad bis zu 980 °C (920243). Der Läufer ist als Ganzes gewuchtet, also nie einzelne Räder tauschen.',
    ],
  },
  wastegate: {
    name: 'Ladedrucksteller V465',
    material: 'Elektromotor, Zahnräder, Stange',
    what: 'Ein Elektromotor über dem Turbo. Eine Stange verbindet ihn mit der Klappe an der Turbine.',
    purpose: 'Er öffnet die Klappe, damit Abgas an der Turbine vorbeiströmt und der Ladedruck stimmt.',
    note: 'Ältere Versionen arbeiteten mit Unterdruck. Der Motor ist schneller, wirkt auch ohne Ladedruck und kann die Klappe zum Heizen des Katalysators öffnen.',
    wear: [
      ['Zu viel oder zu wenig Ladedruck', 'verschlissene Stange oder defekter Motor.'],
      ['Rasseln im Leerlauf', 'Spiel im Hebel der Klappe.'],
    ],
    service: [
      'Wurde seine Kontermutter gelöst, muss der Steller ersetzt und danach mit dem Diagnosegerät angelernt werden (920243).',
    ],
  },
  recirculation: {
    name: 'Umluftventil N249',
    material: 'Kunststoff, Magnetspule',
    what: 'Ein kleines rundes Ventil am Verdichtergehäuse, zwischen dessen Auslass und Einlass.',
    purpose:
      'Geht der Fuß vom Gas, schließt die Drosselklappe, und die Luft kann nirgendwohin. Das Ventil öffnet einen Weg zurück zum Einlass.',
    note: 'So dreht der Turbo weiter und spricht schneller an, wenn du wieder Gas gibst.',
    wear: [
      ['Schwacher Ladedruck', 'gerissene Membran oder Dichtung.'],
      ['Flattern beim Gaswegnehmen', 'das Ventil öffnet nicht.'],
    ],
  },
  turbolines: {
    name: 'Öl- und Kühlmittelleitungen des Turbos',
    material: 'Stahlrohre',
    what: 'Vier Rohre zur Mitte des Turbos: Öl hinein, Öl hinaus, Kühlmittel hinein, Kühlmittel hinaus.',
    purpose:
      'Öl trägt die Welle und kühlt sie. Kühlmittel hält die Hitze von den Lagern fern, auch nach dem Abstellen.',
    note: 'Das Öl läuft ohne Druck zurück, nur durch sein Gewicht. Deshalb ist dieses Rohr dick und darf nie verbogen werden.',
    wear: [
      ['Blauer Rauch nach langem Leerlauf', 'der Rücklauf ist verstopft.'],
      ['Geruch nach verbranntem Öl', 'undichte Verschraubung.'],
    ],
    service: [
      'Schwestermotor: Nach einem neuen Turbo den Motor etwa 1 Minute im Leerlauf drehen lassen, bevor du fährst.',
    ],
  },
  intakepipe: {
    name: 'Ansaugrohr',
    material: 'Kunststoff',
    what: 'Der Bogen, der die gefilterte Luft zum Turbo bringt.',
    purpose: 'Er führt die Luft vom Filter zum Verdichterrad. Hier mündet auch das Entlüftungsrohr.',
    note: 'Seine Form ist in diesem Modell geschätzt. Im Auto geht es weiter zum Luftfilter.',
    wear: [
      ['Pfeifen beim Beschleunigen', 'ein Riss oder eine lose Schelle.'],
      ['Mageres Gemisch', 'hinter dem Filter dringt Luft ein.'],
    ],
    service: [
      'Den Luftfilter alle 60.000 Meilen (96.000 km) ersetzen (Audi USA, 2017). Ist das Rohr ab, den Turbo mit einem sauberen Tuch verschließen.',
    ],
  },
  pressurepipe: {
    name: 'Ladeluftschlauch',
    material: 'Gummi mit Gewebe',
    what: 'Der dicke Schlauch am Auslass des Turbos.',
    purpose: 'Er führt die heiße, verdichtete Luft zum Ladeluftkühler vorn im Auto.',
    note: 'Der Kühler gehört nicht zum Motor, deshalb endet der Schlauch hier. Sein Verlauf ist geschätzt.',
    wear: [
      ['Plötzlicher Leistungsverlust mit Zischen', 'der Schlauch ist abgerutscht.'],
      ['Ölfilm an der Schelle', 'in kleinen Mengen normal. Mehr deutet auf den Turbo.'],
    ],
  },
  catalyst: {
    name: 'Katalysator & Abgasrohr',
    material: 'Keramikkern in Edelstahl',
    what: 'Ein Stahltopf, der direkt hinter dem Turbolader steht. Innen sitzt ein Keramikkern mit Tausenden feinen Kanälen. Ein Rohr führt von dort nach hinten.',
    purpose:
      'Der Kern ist mit Edelmetallen beschichtet. An dieser Oberfläche werden Kohlenmonoxid, unverbrannter Kraftstoff und Stickoxide zu Kohlendioxid, Wasser und Stickstoff. Eine Lambdasonde sitzt vor dem Kern und eine dahinter.',
    note: 'Ein Katalysator arbeitet nur, wenn er heiß ist, ab ungefähr 300 °C. Direkt hinter dem Turbolader ist es bald nach dem Start so weit. Der BMW hat zwei davon, je einen für drei Zylinder.',
    wear: [
      ['Klappern bei bestimmten Drehzahlen', 'der Keramikkern ist gebrochen.'],
      ['Leistungsverlust bei hoher Drehzahl', 'geschmolzene Kanäle stauen das Gas, oft nach Aussetzern.'],
    ],
    service: ['Schwestermotor: Eine V-förmige Schelle hält ihn am Turbo. Vor der Arbeit abkühlen lassen.'],
  },
} satisfies Partial<AudiText['parts']>;
