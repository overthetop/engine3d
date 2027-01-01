import type { ShipText } from '../../catalog';

export const injection = {
  pumps: {
    name: 'Einspritzpumpen',
    material: 'Stahl und Gusseisen',
    what: 'Eine hohe Pumpe je Zylinder auf der Nockenwellenseite, direkt über ihrem Nocken.',
    purpose: 'Sie pressen am oberen Totpunkt Schweröl in den Zylinder, so viel, wie die Regulierwelle zulässt.',
    note: 'Jeder Zylinder hat eine eigene Pumpe. Auf See kann man also eine abstellen, und die anderen fünf laufen weiter.',
    wear: [
      ['Das Abgas eines Zylinders wird kälter', 'eine verschlissene oder klemmende Pumpe.'],
      ['Kraftstoff im Ablauf', 'verschlissene Dichtringe.'],
    ],
    service: ['Service-Letter SL09-509: Überholung alle 16.000 Stunden, Saug- und Stoppventil alle 8.000.'],
  },
  plungers: {
    name: 'Pumpenkolben & Zylinder',
    material: 'Gehärteter Stahl, paarweise geläppt',
    what: 'Stahlkolben mit schräger Steuerkante, die auf wenige tausendstel Millimeter in ihre Zylinder passen.',
    purpose: 'Sie pressen den Kraftstoff. Erreicht die schräge Kante eine Bohrung im Zylinder, endet die Einspritzung.',
    note: 'Dreht man den Kolben, ändert sich die Menge. Das ist die ganze Drehzahlregelung dieses Motors.',
    wear: [
      ['Startet schwer, wenig Druck', 'ein verschlissenes Paar.'],
      ['Der Kolben klemmt', 'kalter oder schmutziger Kraftstoff.'],
    ],
    service: [
      'Service-Letter SL09-509: Richtwert für die Lebensdauer 40.000 Stunden. Kolben und Zylinder immer zusammen wechseln.',
    ],
  },
  puncture: {
    name: 'Stoppventile der Pumpen',
    material: 'Stahl, luftbetätigt',
    what: 'Ein kleines Ventil oben auf jeder Einspritzpumpe, mit einem dünnen Luftrohr entlang aller sechs.',
    purpose: 'Druckluft öffnet es, und der Kraftstoff fließt zurück statt in den Zylinder: Der Motor stoppt.',
    note: 'Das geht bei jeder Drehzahl und ohne Bewegung der Regulierwelle. Darum dient es als Notstopp.',
    wear: [
      ['Der Motor stoppt ohne Grund', 'aus dem Steuerventil entweicht Luft.'],
      ['Ein Zylinder zündet nicht', 'sein Ventil klemmt offen.'],
    ],
    service: ['Service-Letter SL09-509: Überholung alle 8.000 Stunden.'],
  },
  fuelrollers: {
    name: 'Rollenführungen der Pumpen',
    material: 'Einsatzgehärteter Stahl',
    what: 'Rollen an einem beweglichen Gelenk, die unter den Pumpen den Kraftstoffnocken folgen.',
    purpose: 'Sie heben die Pumpenkolben. Schwenkt das Gelenk um, trifft die Rolle den Nocken früher oder später.',
    note: 'So läuft der Motor rückwärts: Derselbe Nocken dient beiden Richtungen.',
    wear: [
      ['Der Motor zündet nur in einer Richtung', 'eine Rolle in falscher Stellung.'],
      ['Flache Stelle', 'die Rolle hat sich nicht gedreht.'],
    ],
    service: ['Service-Letter SL09-509: Oberflächen und freien Lauf alle 1.500 Stunden im eingebauten Zustand prüfen.'],
  },
  reversing: {
    name: 'Umsteuerzylinder',
    material: 'Aluminium, luftbetätigt',
    what: 'Kleine Luftzylinder neben den Einspritzpumpen, mit zwei Luftrohren entlang des Motors.',
    purpose: 'Sie schieben die Rollen der Pumpen auf die andere Seite, bevor der Motor rückwärts startet.',
    note: 'Das Schiff hat keinen Rückwärtsgang. Der ganze Motor stoppt und startet andersherum neu.',
    wear: [
      ['Ein Zylinder bleibt nach dem Umsteuern kalt', 'sein Gelenk ist nicht umgeschwenkt.'],
      ['Luft zischt', 'eine verschlissene Dichtung.'],
    ],
    service: ['Service-Letter SL09-509: Bewegte Teile alle 3.000–4.000 Stunden prüfen.'],
  },
  regshaft: {
    name: 'Regulierwelle & Regler',
    material: 'Stahl, elektrischer Stellmotor',
    what: 'Eine lange Welle entlang der Einspritzpumpen, die der Regler am vorderen Ende dreht.',
    purpose: 'Sie bestimmt, wie viel Kraftstoff alle sechs Pumpen fördern, indem sie ihre Kolben gemeinsam verdreht.',
    note: 'Der Regler hält die Drehzahl auch bei schwerer See, wenn der Propeller aus dem Wasser kommt.',
    wear: [
      ['Die Drehzahl schwankt', 'Spiel in den Gelenken.'],
      ['Die Welle ist schwergängig', 'eine klemmende Pumpe. Vor dem nächsten Start suchen.'],
    ],
    service: ['Service-Letter SL09-509: Bewegte Teile alle 3.000–4.000 Stunden prüfen.'],
  },
  fuelpipes: {
    name: 'Hochdruck-Kraftstoffrohre',
    material: 'Stahl, doppelwandig',
    what: 'Dicke Stahlrohre von jeder Pumpe zu einem Block und von dort zu beiden Einspritzventilen.',
    purpose:
      'Sie führen den Kraftstoff zu den Ventilen. Ein zweites Rohr außen fängt jedes Leck auf und leitet es zu einem Alarm.',
    note: 'Kraftstoff, der auf ein heißes Abgasrohr spritzt, ist die größte Gefahr im Maschinenraum. Das äußere Rohr verhindert das.',
    wear: [
      ['Leckalarm', 'ein gerissenes Innenrohr oder ein schlechter Sitz.'],
      ['Tropfen an einer Mutter', 'ein beschädigter Kegelsitz.'],
    ],
    service: [
      'Service-Letter SL2020-707: Eine undichte Mutter nie nachziehen. Rohr ausbauen, Kegelsitze reinigen und prüfen.',
    ],
  },
  injectors: {
    name: 'Einspritzventile',
    material: 'Stahl, harte Düsen',
    what: 'Zwei Ventile in jedem Deckel, links und rechts vom Auslassventil.',
    purpose:
      'Sie öffnen von selbst durch den Druck des Kraftstoffs und spritzen ihn in feinen Strahlen den Deckel entlang.',
    note: 'In der Mitte ist kein Platz, denn dort sitzt das Auslassventil. Deshalb kommen zwei Strahlen von den Seiten.',
    wear: [
      ['Schwarzer Rauch, heißer Zylinder', 'verschlissene Düsenlöcher.'],
      ['Brandflecken am Kolben', 'ein tropfendes Ventil.'],
    ],
    service: ['Service-Letter SL09-509: Überholung alle 8.000 Stunden. Düse und Nadelführung alle 16.000 erneuern.'],
  },
  fuelmain: {
    name: 'Kraftstoffvorlauf & -rücklauf',
    material: 'Stahl, isoliert und beheizt',
    what: 'Zwei isolierte Rohre entlang der Pumpen, mit Absperrventilen und einem Überströmventil am hinteren Ende.',
    purpose:
      'Sie halten mehr heißen Kraftstoff in Bewegung, als der Motor verbrennt, damit er nie abkühlt und dick wird.',
    note: 'Heißer Kraftstoff fließt sogar bei stehendem Motor. So kann er sofort starten, ohne auf Diesel umzustellen.',
    wear: [
      ['Die Pumpen klemmen nach einem Halt', 'die Heizung ist ausgefallen.'],
      ['Der Druck fällt', 'ein schmutziger Filter oder Gas im Kraftstoff.'],
    ],
    service: [
      'Projekthandbuch S50MC-C8: 5,7 m³ Kraftstoff laufen pro Stunde um. Das Überströmventil ist auf 12 bar eingestellt.',
    ],
  },
} satisfies Partial<ShipText['parts']>;
