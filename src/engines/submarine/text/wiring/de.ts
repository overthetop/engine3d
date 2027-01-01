import type { SubmarineText } from '../../catalog';

export const wiring: SubmarineText['wiring'] = {
  unit: {
    name: 'Alarmtafel',
    what: 'Ein Stahlkasten auf dem Frontdeckel, über der Anzeigetafel. Jede Leitung des Motors endet darin an einer Klemme.',
    signal:
      'Ein Drehknopf wählt einen Fühler, und das Messgerät hinter dem dunklen Fenster zeigt seine Temperatur. Grüne, gelbe und rote Lampen zeigen die Alarme. Die Tafel warnt nur: Abstellen muss die Mannschaft den Motor selbst.',
    fault:
      'Alle Lampen bleiben dunkel. Zuerst die Sicherung prüfen und bis zur Reparatur die Zeigerinstrumente beobachten.',
  },
  exhaust: {
    name: 'Abgas-Temperatur-Fühler',
    what: 'Zehn Fühler, einer je Zylinder, in der Wand des linken Abgassammlers, über den Handdeckeln.',
    signal:
      'Zwei verschiedene Metalle, an der Spitze verbunden, erzeugen etwa 0,055 mV je Grad, also 19 mV bei 350 °C. Das Messgerät der Tafel braucht dafür keinen weiteren Strom.',
    fault:
      'Ein heißer Zylinder bekommt zu viel Kraftstoff oder zu wenig Luft, ein kalter zündet nicht. Zwei Fühler tauschen, um einen defekten auszuschließen.',
  },
  overspeed: {
    name: 'Überdrehzahl-Kontakt',
    what: 'Ein kleiner Schalter unter dem Überdrehzahlregler, den dessen Fliehgewichte betätigen.',
    signal:
      'Er schließt bei etwa 790 U/min, ein Zehntel über der vollen Drehzahl, und löst das Horn aus. Bis dahin hat der Überdrehzahlregler den Kraftstoff schon rein mechanisch abgestellt.',
    fault:
      'Ein Alarm bei normaler Drehzahl deutet auf einen verstellten Kontakt. Auch ohne ihn schützt der Überdrehzahlregler den Motor weiter.',
  },
  oil: {
    name: 'Öldruck-Kontakt',
    what: 'Ein Druckschalter seitlich am Ölfilter, im Öl auf dem Weg zu den Lagern.',
    signal:
      'Eine Feder schließt den Kontakt, wenn der Druck unter etwa 1,5 bar fällt. Auch bei stehendem Motor ist er geschlossen, deshalb schaltet die Mannschaft das Horn vor dem Start stumm.',
    fault: 'Bei Alarm den Motor sofort abstellen. Erst danach mit dem Manometer vergleichen.',
  },
  oiltemp: {
    name: 'Öltemperatur-Fühler',
    what: 'Ein Fühler mit rundem Kopf in der Seite der Ölwanne, nahe der Vorderseite. Er sitzt im heißen Öl, das von Lagern und Kolben zurückkommt.',
    signal:
      'Ein dünner Nickeldraht hat 100 Ω bei 0 °C und etwa 142 Ω bei 70 °C, hier ein normaler Wert. Über 90 °C gibt die Tafel Alarm.',
    fault:
      'Ein langsamer Anstieg bedeutet einen schmutzigen Ölkühler oder warmes Seewasser. Ein schneller kann von einem heißlaufenden Lager kommen.',
  },
  water: {
    name: 'Kühlwasser-Kontakt',
    what: 'Ein Messingschalter am Wasseraustritt vorn, wo das Kühlwasser den Motor heiß verlässt.',
    signal:
      'Ein Metallstreifen biegt sich beim Erwärmen und schließt den Kontakt bei etwa 85 °C. Darunter fließt kein Strom.',
    fault:
      'Ein Alarm bedeutet zu wenig Wasser, eine verschlissene Pumpe oder ein geschlossenes Ventil. Ein gebrochener Draht warnt gar nicht, deshalb prüft ihn die Mannschaft oft.',
  },
  genair: {
    name: 'Generator-Luft-Fühler',
    what: 'Ein Fühler mit rundem Kopf seitlich im Luftkanal, zwischen dem Generator und seinem Kühler.',
    signal:
      'Er misst die Luft, nachdem sie die heißen Wicklungen durchströmt hat. Sein Nickeldraht hat etwa 142 Ω bei 70 °C. Bei 80 °C gibt die Tafel Alarm.',
    fault:
      'Wird die Luft bei gleicher Last wärmer, ist der Kühler verstopft. Die Mannschaft muss dann den Strom verringern.',
  },
  genbearing: {
    name: 'Generator-Lager-Fühler',
    what: 'Ein Fühler mit rundem Kopf im hinteren Deckel des Generators, direkt neben dem Lager der Welle.',
    signal:
      'Er überwacht das einzige Lager des Generators, denn das andere Ende trägt die Kurbelwelle. Etwa 135 Ω bedeuten 60 °C. Bei 85 °C gibt die Tafel Alarm.',
    fault: 'Ein schneller Anstieg ist fast immer echt: zu wenig Öl oder ein beschädigtes Lager.',
  },
  shunt: {
    name: 'Strom-Shunt',
    what: 'Zwei Messingblöcke, durch Metallstreifen verbunden, in einem der drei dicken Kabel des Generators.',
    signal:
      'Der ganze Strom fließt hindurch. Bei 3.000 A verliert er nur 60 mV, und ein empfindliches Messgerät zeigt das als Ampere an. Volle Leistung sind etwa 2.650 A.',
    fault:
      'Ein springender Wert bedeutet lose Schrauben an den dünnen Drähten. Nie daran arbeiten, solange der Generator läuft: Er führt 415 V.',
  },
  tacho: {
    name: 'Drehzahl-Generator',
    what: 'Ein kleiner Generator am vorderen Ende der unteren Kurbelwelle. Er dreht genauso schnell wie der Motor.',
    signal:
      'Ein Magnet dreht sich in einer Spule und erzeugt eine Wechselspannung, die mit der Drehzahl steigt, bis etwa 20 V bei 720 U/min. Sie bewegt den Zeiger eines Instruments im Fahrstand.',
    fault:
      'Der Zeiger fällt auf null oder zittert, obwohl der Motor gleichmäßig läuft. Nach einem losen Stecker oder verschlissenen Antrieb suchen.',
  },
  horn: {
    name: 'Alarmhorn',
    what: 'Das rote Horn auf der Platte neben der Alarmtafel.',
    signal:
      'Bei 24 V lässt ein Magnet eine Stahlscheibe hunderte Male pro Sekunde schwingen. Es muss lauter sein als der Motor. Die Lampe leuchtet, bis der Fehler behoben ist.',
    fault:
      'Bleibt das Horn stumm, warnen nur noch die Lampen, und die übersieht man leicht. Die Mannschaft prüft beides vor jedem Start.',
  },
  boat: {
    name: 'Bootsstecker',
    what: 'Der runde Metallstecker unter dem Horn. Er verbindet die Tafel mit den Batterien und dem Fahrstand des Bootes.',
    signal:
      'Er bringt 24 V über eine Sicherung mit 10 A. Drehzahl und Generatorstrom gehen an die Instrumente im Fahrstand, und eine weitere Leitung wiederholt dort jeden Alarm.',
    fault: 'Die Tafel wird dunkel und die Instrumente im Fahrstand fallen auf null, aber der Motor läuft weiter.',
  },
};
