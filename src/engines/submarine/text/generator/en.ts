import type { SubmarineText } from '../../catalog';

export const generator = {
  coupling: {
    name: 'Coupling with Turning Teeth',
    material: 'Forged steel',
    what: 'A disc that joins the crankshaft to the generator, with teeth around its rim.',
    purpose: 'It passes the whole power of the engine to the generator. The turning gear grips its teeth.',
    note: 'There is no heavy flywheel. Ten cylinders that fire in every turn run smoothly enough on their own.',
    wear: [
      ['Engine shakes', 'generator and engine are out of line.'],
      ['Rust streaks at the bolts', 'a loose joint.'],
    ],
  },
  barring: {
    name: 'Turning Gear',
    material: 'Steel worm',
    what: 'A worm on a swinging bracket beside the coupling.',
    purpose: 'Swung in and turned with a wrench, it moves the crankshafts slowly and exactly, for checks and repairs.',
    note: 'It must be swung out before each start. Otherwise the engine would tear it off.',
    wear: [
      ['Lever for starting is blocked', 'the gear is still in mesh.'],
      ['Engine is hard to turn', 'liquid in a cylinder. Open the test cocks.'],
    ],
    service: [
      'Engineman 3 & 2: a locking bolt holds the bracket, and an interlock blocks the starting lever while it is swung in.',
    ],
  },
  armature: {
    name: 'Generator Armature',
    material: 'Copper, steel laminations',
    what: 'The turning part of the generator, with copper bars and a commutator.',
    purpose:
      'Its copper cuts through the magnetic field, and a strong current flows. The commutator makes it direct current.',
    note: 'The boat needs direct current, because its batteries can store nothing else.',
    wear: [
      ['Sparks at the brushes', 'a rough commutator.'],
      ['Smell of burnt paint', 'overloaded windings.'],
    ],
  },
  generator: {
    name: 'Generator Housing',
    material: 'Steel, copper coils',
    what: 'A thick steel ring with magnets inside, open at the far end.',
    purpose: 'The coils create the magnetic field. The ring closes it and holds the brushes.',
    note: 'The engine never turns the propeller directly. It makes current for the motors or for the batteries.',
    wear: [
      ['Voltage falls', 'a broken field coil.'],
      ['Hum and vibration', 'loose pole pieces.'],
    ],
  },
  brushes: {
    name: 'Brush Holders',
    material: 'Carbon, brass',
    what: 'A ring with pairs of carbon blocks that press on the commutator.',
    purpose: 'They take the strong current off the copper, while it turns under them.',
    note: 'Carbon is soft on purpose. It wears down in place of the copper and is quickly replaced.',
    wear: [
      ['Black dust everywhere', 'normal wear, but it must be cleaned out.'],
      ['Brush sticks in its holder', 'dirt. Sparks follow.'],
    ],
  },
  cooler: {
    name: 'Generator Air Cooler',
    material: 'Copper tubes with fins',
    what: 'A flat box on top of the generator, with two water pipes.',
    purpose: 'Sea water cools the air that circulates through the generator and takes up its heat.',
    note: 'The air runs in a closed circle. So no salty or oily air from the room reaches the windings.',
    wear: [
      ['Generator gets hot', 'fins clogged with dust.'],
      ['Water in the housing', 'a leaking tube. Switch off at once.'],
    ],
  },
  leads: {
    name: 'Power Cables and Shunt',
    material: 'Copper, rubber',
    what: 'A black box on the left side of the generator, with three thick cables.',
    purpose: 'They carry the current to the switchboard. A shunt in one cable measures it.',
    note: 'At full power about 2,650 A flow here. House wiring carries 16 A at most.',
    wear: [
      ['Hot cable lug', 'a loose screw.'],
      ['Current reading jumps', 'a loose wire at the shunt.'],
    ],
  },
  harness: {
    name: 'Alarm Wiring',
    material: 'Rubber-covered cables',
    what: 'Black cables from the alarm panel along the left side to the sensors.',
    purpose: 'They report temperatures, pressures and speed to the panel. They control nothing.',
    note: 'The engine itself needs no electricity. If all the wires were cut, it would keep running.',
    wear: [
      ['Alarm comes and goes', 'a chafed cable.'],
      ['One lamp stays dark', 'a broken wire or bulb.'],
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
