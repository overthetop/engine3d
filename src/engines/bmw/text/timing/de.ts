import type { BmwText } from '../../catalog';

export const timing = {
  timingchain: {
    name: 'Steuerkette',
    material: 'Doppelrollenkette',
    what: 'Eine Kette mit zwei Rollenreihen vorn am Motor. Sie läuft von der Kurbelwelle hinauf zu beiden Nockenwellen.',
    purpose: 'Sie dreht die Nockenwellen halb so schnell wie die Kurbelwelle und hält Ventile und Kolben im Takt.',
    note: 'Ein Zahnriemen wäre leiser, müsste aber regelmäßig ersetzt werden. Diese Kette hält normalerweise so lange wie der Motor.',
    wear: [
      ['Kurzes Rasseln nach dem Start', 'Der Spanner verliert sein Öl.'],
      [
        'Steuerzeiten stimmen nicht',
        'verschlissene Schienen oder gelängte Kette. Ventile und Kolben können zusammenstoßen.',
      ],
    ],
    service: [
      'Vor dem Öffnen des Triebs die Kurbelwelle festsetzen, Kolben 1 oben.',
      'Bei abgenommener Kette nie die Kurbelwelle oder eine Nockenwelle allein drehen.',
    ],
  },
  crankwheel: {
    name: 'Kettenräder der Kurbelwelle',
    material: 'Gehärteter Stahl',
    what: 'Zwei Räder auf der Nase der Kurbelwelle. Das vordere hat zwei Zahnreihen für die Steuerkette, das hintere treibt die Ölpumpe an.',
    purpose:
      'Sie geben die Drehung der Kurbelwelle an beide Ketten weiter. Die Nabe des Dämpfers presst sie an die Welle.',
    note: 'Mit 14 Zähnen hier und 28 an den Nockenwellen drehen diese genau halb so schnell. Die Ölpumpe dreht so schnell wie die Kurbelwelle.',
    wear: [
      ['Heulen, das mit der Drehzahl steigt', 'verschlissene Zähne.'],
      ['Neue Kette rasselt bald', 'Ein altes Rad blieb eingebaut.'],
    ],
    service: [
      'Die Zähne immer ansehen, wenn die Kette ab ist. Bei Haken oder blanken Flanken werden Kette und Räder zusammen ersetzt.',
    ],
  },
  camwheels: {
    name: 'Nockenwellenräder',
    material: 'Stahl, Naben mit Schrägverzahnung',
    what: 'Zwei Räder vorn an den Nockenwellen. Jedes sitzt auf einer Nabe mit schrägen Zähnen im Inneren.',
    purpose:
      'Die Kette dreht sie, und die VANOS-Wellen geben die Bewegung an die Nockenwellen weiter. Verschiebt sich eine Welle, verdrehen sich Rad und Nockenwelle gegeneinander.',
    note: 'Bei normalen Motoren ist das Rad fest mit der Nockenwelle verschraubt. Hier presst es nur ein dünnes Federblech an, darum kann es sich um bis zu 60° Kurbelwinkel verdrehen.',
    wear: [
      ['Rasseln im Leerlauf', 'verschlissene Zähne oder lockere Schrauben.'],
      ['Fehlercode zur Nockenwellenstellung', 'Das Rad ist auf seiner Nabe gerutscht.'],
    ],
    service: [
      'Sechs Schrauben M6 halten jedes Rad. Erst beim Einstellen der VANOS ganz festziehen.',
      'Das Auslassrad hat zwei Löcher für die Nasen der VANOS-Pumpe. Beide zueinander ausrichten.',
    ],
  },
  guiderail: {
    name: 'Führungsschiene',
    material: 'Aluminium mit Kunststoffbelag',
    what: 'Die gerade Schiene neben der Kette auf der Einlassseite, zwischen Kurbelwelle und Einlassnockenwelle.',
    purpose: 'Auf dieser Seite zieht die Kette. Die Schiene hält sie vom Schwingen ab und führt sie gerade zum Rad.',
    note: 'Sie ist aus Aluminium, weil die Kette hier stark zieht. Die beiden Schienen auf der anderen Seite müssen dagegen nachgeben.',
    wear: [
      ['Rasseln vorn', 'Belag verschlissen oder gebrochen.'],
      ['Kunststoffteile in der Ölwanne', 'Eine Schiene zerfällt.'],
    ],
    service: [
      'Eine ihrer Schrauben geht durch den Kopf. Sie muss heraus, bevor der Kopf abgehoben wird. Ihren Kupferring erneuern.',
    ],
  },
  tensionrails: {
    name: 'Spannschienen',
    material: 'Kunststoffbelag auf Metall',
    what: 'Zwei Schienen neben der Kette auf der Auslassseite, unten eine lange und oben eine kurze.',
    purpose:
      'Der Spanner drückt auf die lange Schiene. Sie biegt das lose Trum der Kette nach innen und nimmt ihm das Spiel.',
    note: 'Durch drei Löcher in der langen Schiene tropft Öl vom Spanner auf die Kette. Eine eigene Ölversorgung bekommen nur wenige Ketten.',
    wear: [
      ['Rasseln nach dem Kaltstart', 'Der Belag ist durchgescheuert.'],
      ['Kettenspuren im Steuergehäuse', 'Eine Schiene ist gebrochen.'],
    ],
    service: [
      'Man erreicht sie nur bei abgenommenem Steuergehäuse. Alle drei Schienen zusammen mit der Kette ersetzen.',
    ],
  },
  tensioner: {
    name: 'Kettenspanner',
    material: 'Stahlkolben mit Feder',
    what: 'Eine dicke Schraube auf der Auslassseite des Steuergehäuses. Darin steckt ein Kolben mit einer Feder und Öl dahinter.',
    purpose:
      'Direkt nach dem Start spannt die Feder die Kette. Dann übernimmt der Öldruck, und das Öl beruhigt auch das Schwingen der Kette.',
    note: 'Er lässt sich von außen herausdrehen, ohne den Motor zu öffnen. Bei rasselnder Kette wird er darum zuerst ersetzt.',
    wear: [
      ['Einige Sekunden Rasseln nach dem Start', 'Der Kolben hält sein Öl nicht mehr.'],
      ['Öl um den großen Sechskant', 'alter Dichtring.'],
    ],
    service: ['Neuen Dichtring 26 × 31 mm verwenden.', 'Die Feder drückt. Beim letzten Gewindegang gegenhalten.'],
  },
  timingcase: {
    name: 'Steuergehäuse',
    material: 'Aluminium-Druckguss',
    what: 'Der Deckel vorn am Block. Er schließt den unteren Teil des Kettentriebs und trägt die Kühlmittelpumpe.',
    purpose: 'Es hält das Öl der Kette im Motor. Die Nabe des Dämpfers läuft in ihm durch einen Gummiring.',
    note: 'Es endet an der Fuge des Kopfs. Darüber ragt der Kopf nach vorn und nimmt den oberen Teil der Kette selbst auf.',
    wear: [
      ['Öl auf den Riemen', 'Der vordere Dichtring leckt.'],
      ['Öl am Rand des Gehäuses', 'verhärtete Dichtung.'],
    ],
    service: [
      'Vorderer Dichtring: 48 × 65 × 10 mm. Er lässt sich bei eingebautem Gehäuse wechseln.',
      'Zwei Papierdichtungen, dazu Dichtmasse, wo die Fugen von Kopf und Wanne zusammentreffen.',
    ],
  },
  vanos: {
    name: 'Doppel-VANOS-Einheit',
    material: 'Aluminiumgehäuse, Öl mit 100 bar',
    what: 'Die Einheit vorn am Kopf, die beide Nockenwellen im Betrieb verdreht. Vor jeder Nockenwelle liegt ein Zylinder.',
    purpose:
      'Öl drückt auf einen Kolben, und der verschiebt eine Welle mit schrägen Zähnen. Die Ventile öffnen früher oder später, für Drehmoment unten und Leistung oben.',
    note: 'Die meisten Systeme dieser Art arbeiten mit normalem Öldruck. Dieses erzeugt mit eigener Pumpe 100 bar und verstellt die Nockenwellen in Sekundenbruchteilen.',
    wear: [
      ['Schwacher Durchzug unter 4.000 U/min', 'Verhärtete Dichtungen lassen den Druck entweichen.'],
      ['Rasseln im Leerlauf', 'Spiel im Antrieb der Pumpe oder in der Verzahnung.'],
    ],
    service: [
      'Einlass: 70 bis 130°, in Ruhe 130°. Auslass: 83 bis 128°, in Ruhe 83°.',
      'Das Ventil, das die 100 bar einstellt, darf nicht verstellt werden.',
      'BMW prüft die ausgebaute Einheit mit Druckluft von 2 bis 8 bar.',
    ],
  },
  vanospistons: {
    name: 'VANOS-Kolben',
    material: 'Stahl mit Dichtringen aus Kunststoff',
    what: 'Ein runder Kolben für jede Nockenwelle, in den Zylindern der VANOS-Einheit.',
    purpose:
      'Öl mit 100 bar drückt immer auf die kleine Seite und hält den Kolben in Ruhe. Lassen die Ventile Öl auf die größere Seite, bewegt er sich.',
    note: 'Der Kolben steht, während sich die Welle darin mit der Nockenwelle dreht. Ein kleines Lager dazwischen nimmt den Schub auf.',
    wear: [
      ['Langsame oder fehlende Verstellung', 'Die Dichtringe sind verhärtet.'],
      ['Klappern im Takt der Drehzahl', 'Spiel im Lager des Kolbens.'],
    ],
    service: ['Hier muss alles makellos sauber sein. Eine einzige Faser kann ein Ventil der Einheit blockieren.'],
  },
  vanosshafts: {
    name: 'VANOS-Verzahnungswellen',
    material: 'Gehärteter Stahl',
    what: 'Zwei kurze Wellen zwischen den VANOS-Kolben und den Nockenwellen. Hinten haben sie gerade Zähne, in der Mitte schräge.',
    purpose:
      'Die geraden Zähne sitzen in der Nockenwelle, die schrägen im Kettenrad. Verschiebt sich die Welle, verdreht sie darum eins gegen das andere.',
    note: 'Das Prinzip ist das einer Schraube. Je schräger die Zähne, desto weiter dreht sich die Nockenwelle bei gleichem Weg des Kolbens.',
    wear: [
      ['Rasseln im Leerlauf', 'verschlissene Zähne.'],
      ['Nockenwellenstellung springt', 'Eine Welle wurde um einen Zahn versetzt eingebaut.'],
    ],
    service: [
      'Vor dem Auseinanderziehen die Stellung von Welle und Rad markieren. Schon ein Zahn Versatz ergibt falsche Steuerzeiten.',
    ],
  },
  vanospump: {
    name: 'VANOS-Ölpumpe',
    material: 'Stahl, Kolben um einen Rotor',
    what: 'Eine kleine Pumpe in der VANOS-Einheit, auf der Auslassseite. Ihre Kolben liegen um die Welle wie die Speichen eines Rads.',
    purpose:
      'Sie erzeugt einen Druck von 100 bar. Zwei Nasen ihrer Mitnehmerscheibe greifen in das Rad der Auslassnockenwelle.',
    note: 'Ein kleines Ventil zwischen Kopf und Einheit senkt den Öldruck des Motors auf gleichmäßige 0,5 bar, bevor das Öl in die Pumpe läuft. Ein Gummiring dichtet es ab.',
    wear: [
      ['Rasseln im Leerlauf, das mit mehr Drehzahl aufhört', 'Die Nasen haben ihre Löcher ausgeschlagen.'],
      ['Plötzlicher Ausfall der VANOS', 'Eine Nase ist abgebrochen. In der Wanne danach suchen.'],
    ],
    service: [
      'Vor dem Ansetzen der Einheit die Nasen der Scheibe zu den Löchern des Rads drehen. Nie mit den Schrauben heranziehen.',
    ],
  },
  vanossolenoids: {
    name: 'VANOS-Magnetventile',
    material: 'Vier Ventile in einem Block',
    what: 'Ein schwarzer Block an der vorderen Unterkante der VANOS-Einheit. Er enthält vier Ventile und hat einen Stecker.',
    purpose:
      'Zu jeder Nockenwelle gehören zwei Ventile: Eins lässt Öl zum Kolben, das andere lässt es wieder ab. Das Steuergerät öffnet sie in kurzen Impulsen.',
    note: 'Die vier Ventile sind ein Teil und werden zusammen ersetzt. Feine Siebe davor fangen Schmutz ab.',
    wear: [
      ['Fehlercode für eine Nockenwelle', 'klemmendes Ventil oder schlechter Kontakt.'],
      ['Nockenwellen verstellen langsam', 'verstopfte Siebe.'],
    ],
    service: ['Er lässt sich abnehmen, ohne die Einheit auszubauen.', 'Die Dichtplatte dahinter erneuern.'],
  },
  accumulator: {
    name: 'VANOS-Druckspeicher',
    material: 'Stahlflasche mit Stickstofffüllung',
    what: 'Eine Stahlflasche auf der Auslassseite des Blocks, hinter dem Klimakompressor. Ein Schlauch verbindet sie mit der VANOS-Einheit.',
    purpose:
      'Sie speichert Öl unter Druck, den das Gas hält. Bewegen sich beide Nockenwellen zugleich, hilft sie der Pumpe.',
    note: 'Die Pumpe allein könnte in so kurzer Zeit nicht so viel Öl liefern. Stehen die Nockenwellen still, füllt sich die Flasche wieder.',
    wear: [
      ['Rauer Leerlauf kurz nach dem Start', 'Das Gas ist entwichen.'],
      ['Öl am Schlauch', 'verschlissene Dichtringe an den Hohlschrauben.'],
    ],
    service: [
      'Das Öl darin kann auch bei stehendem Motor unter hohem Druck stehen. Vor dem Öffnen der Leitung BMWs Anleitung befolgen.',
      'Zum Schlauch gehören vier Dichtringe 10 × 13,5 mm.',
    ],
  },
} satisfies Partial<BmwText['parts']>;
