import type { M47Text } from '../../catalog';

export const fuelAir = {
  injectors: {
    name: 'Injektoren',
    material: 'Stahl, Magnetventil oben',
    what: 'Vier Injektoren senkrecht in der Mitte der Zylinder, durch die Zylinderkopfhaube gesteckt.',
    purpose:
      'Sie spritzen Kraftstoff mit bis zu 1.600 bar in die Mulde des Kolbens, bis zu fünfmal je Verbrennung. Kleine Mengen vorweg lassen sie sanft beginnen.',
    note: 'Jeder wird im Werk vermessen. Sein Korrekturcode muss ins Motorsteuergerät eingetragen werden, sonst läuft der Motor auch mit einem perfekten Injektor unrund.',
    wear: [
      ['Unruhiger Leerlauf, schwarzer oder weißer Rauch', 'ein tropfender oder verschlissener Injektor.'],
      ['Zischen und schwarze Kruste ringsum', 'der Kupferring darunter dichtet nicht mehr.'],
    ],
    service: [
      'Miss die Rücklaufmenge aller vier und vergleiche sie, bevor du einen ersetzt.',
      'Immer einen neuen Kupferring und einen neuen Gummiring von 22 × 2 mm einbauen. Die Spannpratze hat eine Mutter M6.',
      'Nie eine Leitung bei laufendem Motor lösen. Der Strahl durchdringt die Haut.',
    ],
  },
  rail: {
    name: 'Kraftstoffverteiler (Rail)',
    material: 'Rohr aus geschmiedetem Stahl',
    what: 'Ein dickes Rohr auf der Einlassseite, das Kraftstoff unter Hochdruck für alle vier Injektoren speichert.',
    purpose:
      'Es gleicht die Stöße der Pumpe aus. Vorn meldet ein Sensor den Druck, hinten lässt ein Ventil Kraftstoff ab, wenn es zu viel wird.',
    note: 'Das ist die Idee von Common Rail: Der Druck hängt nicht von der Drehzahl ab. BMW hat ihn für diesen Motor von 1.350 auf 1.600 bar erhöht.',
    wear: [
      ['Anlasser dreht, Motor startet nicht', 'zu wenig Druck: Pumpe, Ventil oder ein Injektor mit zu viel Rücklauf.'],
      ['Motor geht während der Fahrt aus', 'ein Drucksensor mit falschen Werten.'],
    ],
    service: [
      'Schrauben M8 × 25 halten es. Erst festziehen, wenn alle Leitungen von Hand angesetzt sind.',
      'Vor dem Öffnen muss der Druck abgebaut sein. BMWs Diagnosesystem kann ihn ablassen.',
    ],
  },
  injectorlines: {
    name: 'Hochdruckleitungen',
    material: 'Stahlrohr mit dicker Wand',
    what: 'Vier kurze Leitungen vom Verteiler zu den Injektoren und eine längere von der Pumpe zum Verteiler.',
    purpose: 'Sie führen den Kraftstoff mit bis zu 1.600 bar. Ihre Enden sind Kegel, die Metall auf Metall abdichten.',
    note: 'Die vier Leitungen sind gleich lang, damit jeder Injektor den gleichen Stoß bekommt. Schmutz aus einem offenen Ende reicht, um einen Injektor zu zerstören.',
    wear: [
      ['Geruch nach Kraftstoff und nasser Motor', 'eine unter Spannung angezogene Leitung.'],
      ['Klopfen an einem Zylinder', 'eine verbogene oder verengte Leitung.'],
    ],
    service: ['Jede Öffnung sofort mit einer sauberen Kappe verschließen. Eine Leitung nie passend biegen.'],
  },
  fuelhoses: {
    name: 'Kraftstoffschläuche und Rücklauf',
    material: 'Gummi mit Gewebe, Kunststoff',
    what: 'Schläuche, die Kraftstoff zur Hochdruckpumpe bringen und den Rest zurückführen. Eine dünne Leitung sammelt das Lecköl der Injektoren.',
    purpose:
      'Die Pumpe braucht stetigen Zulauf, auch zum Schmieren und Kühlen. Der Rücklauf bringt den Rest wieder in den Tank.',
    note: 'Die dünne Leitung an den Injektoren ist nach Jahren in der Hitze spröde. Oft bricht sie, wenn man einen Injektor zieht.',
    wear: [
      ['Diesel in der Senke zwischen den Injektoren', 'eine undichte Rücklaufleitung.'],
      ['Langes Orgeln nach einer Nacht', 'an einem Schlauch kommt Luft hinein.'],
    ],
    service: [
      'Der Sensor für die Kraftstofftemperatur sitzt in der Leitung vor der Pumpe. Der Verlauf der Schläuche ist nur teilweise bekannt.',
    ],
  },
  hpump: {
    name: 'Hochdruckpumpe',
    material: 'Geschmiedeter Stahl, drei Kolben',
    what: 'Eine Pumpe auf der Einlassseite hinter dem Steuergehäuse. Die untere Kette dreht sie.',
    purpose:
      'Drei Kolben drücken den Kraftstoff mit bis zu 1.600 bar in den Verteiler. Ein Ventil am Eingang lässt nur so viel hinein, wie gebraucht wird.',
    note: 'Ältere Pumpen förderten zu viel und verschwendeten den Rest als Wärme. Diese dosiert vorher, deshalb konnte BMW den Kraftstoffkühler weglassen.',
    wear: [
      ['Motor verliert Leistung, Druck zu niedrig', 'verschlissene Kolben oder klemmendes Zulaufventil.'],
      ['Metallspäne im Kraftstofffilter', 'die Pumpe zerlegt sich. Alle Teile des Systems müssen neu.'],
    ],
    service: [
      'Drei Muttern M8 halten sie. Mit dem richtigen Haltewerkzeug bleibt das Kettenrad im Motor auf seinen Ketten.',
      'Nie trocken laufen lassen: das System vor dem ersten Start füllen und entlüften.',
    ],
  },
  glow: {
    name: 'Glühkerzen',
    material: 'Stahl, Heizwendel in der Spitze, 6 Volt',
    what: 'Vier Stäbe unter dem Saugrohr, deren Spitzen in die Zylinder ragen.',
    purpose:
      'Sie heizen die Luft im Zylinder vor und kurz nach dem Kaltstart. Dann entzündet sich die erste Einspritzung auch bei Frost, und der Motor raucht weniger.',
    note: 'Nur die Spitze glüht, mit bis zu 1.050 °C, und der Motor ist in 2 Sekunden startbereit. Sie arbeiten mit 6 Volt, also nie direkt an der Batterie testen.',
    wear: [
      ['Schlechter Start und weißer Rauch bei Kälte', 'eine oder mehrere Kerzen sind defekt.'],
      ['Vorglühlampe bleibt an', 'Kerze, Kabel oder Steuergerät.'],
    ],
    service: [
      'Eine defekte Kerze zeigt unendlichen Widerstand zwischen Spitze und Gehäuse.',
      'Sie fressen im Kopf fest. Rostlöser und warmer Motor helfen; hör auf, wenn das Drehmoment der Kerze erreicht ist. Die Kerze nie erhitzen.',
    ],
  },
  glowunit: {
    name: 'Glühsteuergerät',
    material: 'Kunststoffkasten, elektronische Schalter',
    what: 'Ein kleiner Kasten unter dem Saugrohr mit dicken Kabeln zu allen vier Glühkerzen.',
    purpose:
      'Es versorgt jede Kerze mit kurzen Impulsen, sodass die 12 Volt der Batterie wie 6 Volt wirken. Es meldet auch eine defekte Kerze ans Motorsteuergerät.',
    note: 'Ältere Diesel hatten ein Relais für alle Kerzen. Hier hat jede Kerze ihren eigenen Schalter und wird einzeln überwacht.',
    wear: [
      ['Alle vier Kerzen gleichzeitig gemeldet', 'kein Strom am Gerät oder das Gerät selbst.'],
      ['Eine Kerze gemeldet, aber sie ist in Ordnung', 'ihr Kabel.'],
    ],
    service: ['Miss zuerst die Kerze. Sie ist billiger und fällt öfter aus.'],
  },
  intake: {
    name: 'Saugrohr',
    material: 'Kunststoff, Gummidichtungen',
    what: 'Ein langer Kasten auf der linken Seite mit zwei Rohren je Zylinder: eines führt seitlich in den Kopf, das andere hinauf in die Haube.',
    purpose: 'Es verteilt die Luft vom Turbolader. Druck und Temperatur der Luft werden unterwegs gemessen.',
    note: 'Ein Rohr füllt, das andere macht Drall. Ruß aus dem Abgas und Öl aus dem Kurbelgehäuse treffen hier zusammen und bilden eine schwarze Paste.',
    wear: [
      ['Immer weniger Leistung, schwarzer Rauch', 'vom Ruß verengte Kanäle.'],
      ['Zischen unter Last', 'eine Dichtung lässt Ladedruck entweichen.'],
    ],
    service: [
      'Die Schrauben sind M6 × 42, die Muttern M7. Immer neue Dichtungen nehmen.',
      'BMW beschreibt die Reinigung der Kanäle nur für den größeren M57. Das Prinzip ist gleich, das Werkzeug nicht.',
    ],
  },
  swirlflaps: {
    name: 'Drallklappen',
    material: 'Metallklappen auf einer Welle, Unterdruckdose',
    what: 'Vier Klappen in den unteren Saugrohren auf einer gemeinsamen Welle. Vorn dreht sie eine Dose.',
    purpose:
      'Bei wenig Last schließen sie, und alle Luft muss durch den Drallkanal. Sie dreht sich schneller und verbrennt mit weniger Ruß. Bei Volllast öffnen sie.',
    note: 'Die Dose arbeitet mit Unterdruck: Fehlt er, hält eine Feder die Klappen offen, und bei hoher Drehzahl läuft der Motor trotzdem gut.',
    wear: [
      ['Fehler zu den Drallklappen, mehr Rauch bei niedriger Drehzahl', 'klemmende Welle oder undichter Schlauch.'],
      ['Metallgeräusch, dann fällt ein Zylinder aus', 'eine Klappe hat sich gelöst und wurde angesaugt.'],
    ],
    service: [
      'Prüfe das Spiel der Welle, wenn das Saugrohr ab ist. Wie die Klappen befestigt sind, ist in diesem Modell geschätzt.',
    ],
  },
  egrvalve: {
    name: 'AGR-Ventil',
    material: 'Aluminiumguss mit Unterdruckdose',
    what: 'Ein Gehäuse vorn am Saugrohr, wo sich Frischluft und gekühltes Abgas treffen. Eine Dose hebt das Ventil an.',
    purpose:
      'Es lässt etwas Abgas zurück in den Motor. Dann ist weniger Sauerstoff da, die Verbrennung bleibt kühler und erzeugt weniger Stickoxide.',
    note: 'Ausführungen mit Partikelfilter haben hier eine Drosselklappe. Dieser X3 erfüllt EU3 ohne Filter und hat keine.',
    wear: [
      ['Schwarzer Rauch und wenig Kraft', 'das Ventil klemmt offen.'],
      ['Unruhiger Leerlauf, Fehler zur Luftmasse', 'Ruß hindert es am Schließen.'],
    ],
    service: ['Schrauben M6 × 25 halten es. Prüfe Schlauch und Unterdruckventil, bevor du es wechselst.'],
  },
  egrcooler: {
    name: 'AGR-Kühler',
    material: 'Edelstahlrohre, Aluminiumgehäuse',
    what: 'Ein gerippter Kühler quer vor dem Kopf. Ein Rohr mit Faltenbalg bringt das Abgas vom Krümmer.',
    purpose:
      'Kühlmittel umströmt das heiße Gas und kühlt es, bevor es in die Luft gemischt wird. Ein eigener Thermostat regelt, wie viel.',
    note: 'Kühles Gas braucht weniger Platz, also passt mehr davon in den Zylinder. Es hält auch die Verbrennung kühler, als heißes Gas es täte.',
    wear: [
      ['Kühlmittelverlust ohne sichtbares Leck', 'ein Riss im Inneren, das Kühlmittel verbrennt.'],
      ['Motor bleibt lange kühl', 'der Thermostat des Kühlers klemmt offen.'],
    ],
    service: [
      'Der Thermostat hat eine Entlüftungsschraube. Öffne sie bei jedem Befüllen des Kühlsystems. Die Schrauben sind M8.',
    ],
  },
  exhaust: {
    name: 'Abgaskrümmer',
    material: 'Hitzefestes Gusseisen',
    what: 'Ein dickes Rohr auf der rechten Seite, das das Gas aller vier Zylinder sammelt und den Turbolader trägt.',
    purpose: 'Er führt das Abgas auf kürzestem Weg zur Turbine. Vorn zweigt ein Rohr einen Teil zum AGR-Kühler ab.',
    note: 'Das Abgas eines Diesels ist kühler als das eines Benziners, einfaches Gusseisen genügt also. Es reißt trotzdem, wenn es verspannt angeschraubt wird.',
    wear: [
      ['Ticken bei Kälte, das verschwindet', 'ein Riss oder eine undichte Dichtung.'],
      ['Ruß um einen Kanal', 'ein gebrochener Stehbolzen.'],
    ],
    service: ['Zwei Stahldichtungen dichten ihn ab, Muttern M8 halten ihn. Muttern und Dichtungen jedes Mal ersetzen.'],
  },
  heatshield: {
    name: 'Hitzeschild',
    material: 'Dünnes Aluminiumblech',
    what: 'Ein gebogenes Blech über Krümmer und Turbolader.',
    purpose: 'Es hält die Hitze von der Kunststoffhaube, dem Luftrohr und den Kabeln darüber fern.',
    note: 'Der Luftfilter sitzt genau über der Auslassseite. Ohne dieses Blech würde der Motor heiße Luft ansaugen und Leistung verlieren.',
    wear: [
      ['Klappern bei einer bestimmten Drehzahl', 'ein ausgerissenes Schraubenloch.'],
      ['Geschmolzenes Kabel oder geschmolzener Schlauch', 'das Schild wurde nach einer Reparatur weggelassen.'],
    ],
    service: ['Seine Form ist hier zum Teil geschätzt. Sprühe die Schrauben am Vortag mit Rostlöser ein.'],
  },
  turbohousing: {
    name: 'Turbinengehäuse',
    material: 'Hitzefestes Gusseisen',
    what: 'Die heiße Hälfte des Turboladers, unter dem Abgaskrümmer. Das Abgas strömt in einer Spirale um das Turbinenrad.',
    purpose:
      'Das Gas treibt das Rad an und verlässt es durch die Mitte zum Katalysator. Bei Volllast glüht das Gehäuse rot.',
    note: 'Ein Ventil, das Gas vorbeilässt wie beim Audi 2.0 TFSI, gibt es nicht. Stattdessen stellen Schaufeln um das Rad den Ladedruck ein.',
    wear: [
      ['Pfeifen und Leistungsverlust', 'ein Riss oder ein undichter Flansch.'],
      ['Blauer Rauch, Öl im Auspuff', 'erst das Druckventil auf der Haube prüfen, dann den Turbolader.'],
    ],
    service: [
      'Der Turbolader hängt an Schrauben M10 × 25. Nach einem Schaden auch Ansaugrohre und Ladeluftkühler reinigen.',
    ],
  },
  compressorhousing: {
    name: 'Verdichtergehäuse',
    material: 'Aluminiumguss',
    what: 'Die kalte Hälfte des Turboladers. Saubere Luft tritt vorn ein, verdichtete Luft oben aus.',
    purpose:
      'Die Spirale macht aus der Geschwindigkeit der Luft Druck. Mehr Luft im Zylinder heißt, dass mehr Kraftstoff verbrennen kann.',
    note: 'Es bleibt kühl genug für Gummischläuche, obwohl rot glühendes Eisen nur eine Handbreit entfernt ist.',
    wear: [
      ['Lautes Pfeifen unter Last', 'ein loser Schlauch oder ein Rad, das an der Wand streift.'],
      ['Viel Öl am Ausgang', 'oft aus der Kurbelgehäuseentlüftung. Ein dünner Film ist normal.'],
    ],
    service: [
      'Bevor du einen Turbolader bestellst, prüfe das Spiel am Rad und folge BMWs Mitteilung zur Kurbelgehäuseentlüftung.',
    ],
  },
  rotor: {
    name: 'Turbo-Läufer',
    material: 'Nickellegierung und Aluminium',
    what: 'Eine Welle mit dem Turbinenrad an einem und dem Verdichterrad am anderen Ende. Dazwischen sitzt das Lagergehäuse.',
    purpose:
      'Das Abgas dreht das eine Rad, das andere drückt Luft in den Motor. Die Welle schwimmt auf einem Film aus Motoröl.',
    note: 'Sie dreht sich mehr als dreißigmal so schnell wie die Kurbelwelle. Eine Sekunde ohne Öl kann genügen, um sie zu ruinieren.',
    wear: [
      ['Heulen, das lauter wird', 'verschlissene Lager.'],
      ['Blauer Rauch unter Last', 'Öl dringt an der Welle vorbei, oder ein verstopfter Rücklauf drückt es heraus.'],
    ],
    service: ['Das Lagergehäuse vor dem ersten Start mit Öl füllen. Welle und Räder sind in diesem Modell geschätzt.'],
  },
  vanes: {
    name: 'Leitschaufeln und Unterdruckdose',
    material: 'Nickelstahl, Unterdruckdose',
    what: 'Ein Ring kleiner Schaufeln um das Turbinenrad. Eine Stange dreht alle gemeinsam, bewegt von einer Dose darunter.',
    purpose:
      'Bei niedriger Drehzahl schließen sie, und das Gas trifft schneller auf das Rad. Bei hoher öffnen sie, damit der Druck nicht zu weit steigt.',
    note: 'So zieht der Motor schon ab 2.000/min kräftig. BMW veröffentlicht nicht, wie viele Schaufeln es sind; elf ist eine Schätzung.',
    wear: [
      ['Schwach bei niedriger Drehzahl, dann plötzlicher Schub', 'mit Ruß verklebte Schaufeln.'],
      ['Leistung fehlt bis zum nächsten Start', 'die Schaufeln hängen geschlossen und der Druck steigt zu weit.'],
    ],
    service: ['Prüfe die Dose mit einer Handpumpe: Die Stange muss sich gleichmäßig bewegen und ihre Stellung halten.'],
  },
  turbolines: {
    name: 'Ölleitungen des Turboladers',
    material: 'Stahlrohr, Gummischlauch',
    what: 'Eine dünne Leitung, die Öl vom Filtergehäuse oben zum Turbolader bringt, und eine weite, die es zum Block zurückführt.',
    purpose:
      'Öl trägt die Welle und nimmt Wärme mit. Der Rückweg ist weit, weil das Öl schaumig und ohne Druck austritt.',
    note: 'Fällt ein Turbolader kurz nach der Reparatur wieder aus, war oft eine Leitung verstopft. Die Leitung kostet wenig, der Turbolader nicht.',
    wear: [
      ['Neuer Turbolader nach kurzer Zeit defekt', 'die alte Leitung war mit verkohltem Öl zugesetzt.'],
      ['Öl am Block unter dem Turbolader', 'ein harter Rücklaufschlauch.'],
    ],
    service: [
      'Die Hohlschrauben sind M10 × 1. Neue Dichtringe nehmen und die Leitung zusammen mit dem Turbolader wechseln.',
    ],
  },
  boostcontrol: {
    name: 'Ladedruck-Steuerventil',
    material: 'Kunststoff, elektrisches Unterdruckventil',
    what: 'Ein kleines Ventil neben dem Turbolader mit einem gerippten Behälter, der etwas Unterdruck speichert.',
    purpose:
      'Das Motorsteuergerät versorgt es mit Impulsen. Es gibt gerade so viel Unterdruck an die Dose der Schaufeln weiter, dass der Druck stimmt.',
    note: 'Die Ventile für Drall und Abgas arbeiten genauso. Ein undichter Schlauch kann alle drei stören.',
    wear: [
      ['Schwankender Ladedruck, zeitweise wenig Leistung', 'ein rissiger Unterdruckschlauch.'],
      ['Gar kein Ladedruck', 'kein Unterdruck oder kein Strom am Ventil.'],
    ],
    service: [
      'Beginne mit den Schläuchen: Sie sind billig und reißen an den Enden. Ihr Verlauf ist in diesem Modell vereinfacht.',
    ],
  },
  catalyst: {
    name: 'Vorkatalysator',
    material: 'Stahlgehäuse, keramische Waben',
    what: 'Ein Katalysator gleich hinter dem Turbolader, der aufrecht neben dem Block steht.',
    purpose: 'Er verbrennt Kohlenmonoxid und Kraftstoffreste. So nah am Motor wird er nach dem Kaltstart schnell heiß.',
    note: 'Dieser X3 erfüllt EU3 ohne Partikelfilter. Der Ruß verlässt daher den Auspuff, sichtbar als grauer Rauch.',
    wear: [
      ['Rasseln im Auspuff nahe am Motor', 'die Waben sind lose gebrochen.'],
      ['Schwach bei hoher Drehzahl', 'verstopfte Waben.'],
    ],
    service: ['Muttern M10 halten ihn am Turbolader. Neue Muttern und eine neue Dichtung verwenden.'],
  },
  airfilter: {
    name: 'Deckel des Luftfilters',
    material: 'Kunststoff',
    what: 'Der lange Deckel oben auf dem Motor, über der Auslassseite. Die untere Hälfte des Gehäuses gehört zur Zylinderkopfhaube.',
    purpose: 'Er führt Frischluft um den Filter. Ein Schnorchel hinten nimmt sie auf.',
    note: 'Ein Filter auf dem Motor spart Platz, wird aber geschüttelt und erhitzt. Jede Schraube muss fest sein, sonst kommt ungefilterte Luft hinein.',
    wear: [
      ['Lauteres Zischen beim Beschleunigen', 'der Deckel ist nicht zu.'],
      ['Staub hinter dem Filter', 'ein gebrochener Schraubdom.'],
    ],
    service: ['Er löst sich mit wenigen Schrauben und ist der erste Schritt bei jeder Arbeit an Injektoren und Haube.'],
  },
  airelement: {
    name: 'Luftfiltereinsatz',
    material: 'Gefaltetes Papier, Schaumringe',
    what: 'Eine lange runde Patrone aus gefaltetem Papier. Die Luft strömt von außen nach innen.',
    purpose:
      'Er hält Staub zurück, der Bohrungen und Turboräder abschleifen würde. Ein Diesel saugt bei jeder Last volle Luft an, sein Filter hat also viel zu tun.',
    note: 'Die meisten Motoren von heute haben einen flachen Filter neben dem Motor. Der runde liegt auf dem Motor, versteckt unter dem Deckel.',
    wear: [
      ['Wenig Kraft und schwarzer Rauch', 'ein verstopfter Filter.'],
      ['Höherer Verbrauch', 'ein überfälliger Filterwechsel.'],
    ],
    service: [
      'Reinige das Gehäuse, bevor du ihn herausnimmst. In die Öffnung des Luftmassenmessers darf kein Schmutz fallen.',
    ],
  },
  airmeter: {
    name: 'Luftmassenmesser',
    material: 'Kunststoff, beheizter Film',
    what: 'Ein kurzes Rohr vorn am Filtergehäuse mit einem Sensor im Luftstrom.',
    purpose:
      'Er sagt dem Motorsteuergerät, wie viel Luft wirklich hineinkommt. Daraus errechnet es die Menge an Abgas und die größte Menge an Kraftstoff.',
    note: 'Ein Benziner braucht den Wert für sein Gemisch, ein Diesel vor allem für sauberes Abgas. Der Motor läuft auch ohne, aber schwach.',
    wear: [
      ['Zu wenig Leistung ohne Warnlampe', 'ein verschmutzter Film misst zu wenig.'],
      ['Schwarzer Rauch', 'falscher Wert oder ein Leck hinter dem Messer.'],
    ],
    service: [
      'Den Film nie berühren oder mit Druckluft ausblasen. Test: Stecker abziehen; zieht der Motor besser, ist er verschlissen.',
    ],
  },
  airpipe: {
    name: 'Ansaugrohr zum Turbolader',
    material: 'Kunststoff mit Faltenbalg',
    what: 'Ein weites Rohr vom Luftmassenmesser vorn um den Kopf herum und hinunter zum Verdichter.',
    purpose:
      'Es bringt gefilterte Luft zum Turbolader. Unterwegs kommt durch einen Schlauch mit kleiner Heizung das Gas aus dem Kurbelgehäuse dazu.',
    note: 'Die Heizung verhindert, dass das Wasser in diesem Gas gefriert. Eis würde die Entlüftung verschließen und das Öl aus dem Motor drücken.',
    wear: [
      ['Ölfilm im Rohr', 'dünn ist er normal. Pfützen deuten auf das Druckventil.'],
      ['Pfeifen und Staub im Verdichter', 'ein Riss im Faltenbalg.'],
    ],
    service: ['Suche vor dem Einbau nach Fremdkörpern. Eine einzige Mutter zerstört den Turbolader.'],
  },
  hotpipe: {
    name: 'Druckrohr zum Ladeluftkühler',
    material: 'Kunststoff und Gummi',
    what: 'Das Rohr, das die heiße Luft vom Turbolader hinunter zum Kühler vorn im Auto leitet.',
    purpose: 'Beim Verdichten wird Luft heiß. Wieder gekühlt ist sie dichter, und mehr davon passt in den Zylinder.',
    note: 'Der Ladeluftkühler gehört zum Auto und ist nicht gezeigt. Beide Rohre enden dort, wo seine Schläuche beginnen.',
    wear: [
      ['Zischen und Leistungsverlust, schwarzer Rauch', 'ein Schlauch ist abgerutscht oder gerissen.'],
      ['Öl an einer Verbindung', 'der Dichtring ist undicht; der dünne Film innen ist normal.'],
    ],
    service: [
      'Entferne Öl von den Verbindungen, bevor du einen Schlauch aufsteckst, sonst drückt ihn der Druck wieder ab.',
    ],
  },
  coldpipe: {
    name: 'Druckrohr zum Saugrohr',
    material: 'Kunststoff und Gummi',
    what: 'Das Rohr, das die gekühlte Luft vom Ladeluftkühler hinauf zum Ventilgehäuse am Saugrohr bringt.',
    purpose: 'Es versorgt den Motor mit kühler, dichter Luft unter Druck. Der Sensor im Rohr misst ihre Temperatur.',
    note: 'Ein Leck hier ist schlimmer als eines vor dem Turbolader: Die Luft ist schon gemessen, also bekommt der Motor zu viel Kraftstoff.',
    wear: [
      ['Schwarzer Rauch und wenig Kraft', 'eine lose Schelle oder ein gerissener Schlauch.'],
      ['Fehler zur Ladelufttemperatur', 'der Sensor oder sein Stecker.'],
    ],
    service: [
      'Setze das geschlossene System unter Druck und horche nach dem Leck. Lage und Verlauf sind in diesem Modell geschätzt.',
    ],
  },
} satisfies Partial<M47Text['parts']>;
