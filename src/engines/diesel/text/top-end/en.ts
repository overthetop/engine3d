import type { DieselText } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Head Gasket',
    material: 'Several layers of steel',
    what: 'A thin sheet between block and head, with holes for the bores, the bolts, oil and coolant.',
    purpose:
      'It seals combustion at well over 100 bar, and beside it oil and coolant. Raised beads around the bores press hardest there.',
    note: 'It comes in several thicknesses. The thickness sets the gap between piston and head, so it is chosen by how far the pistons rise.',
    wear: [
      ['Bubbles in the coolant', 'gas from a cylinder gets into it.'],
      ['White smoke and coolant loss', 'a leak between bore and coolant.'],
    ],
  },
  headbolts: {
    name: 'Head Bolts',
    material: 'High-strength steel',
    what: 'Ten long bolts that hold the head on the block. They sit below the camshafts.',
    purpose: 'They stretch like springs and press the head on its gasket, more strongly than combustion pushes it up.',
    note: 'Their threads start deep in the block. So they pull on the walls and not on the upper edge of the bores, which stay round.',
    wear: [
      ['Sweating at the gasket', 'bolts that were used twice or tightened in the wrong order.'],
      ['Bolt breaks while tightening', 'it was stretched before.'],
    ],
    service: [
      'We found no free official source for the steps of tightening. Take them from Volkswagen’s repair manual.',
    ],
  },
  head: {
    name: 'Cylinder Head',
    material: 'Cast aluminum, sixteen valves',
    what: 'The upper end of the cylinders with ports, valves, glow plugs and seats for the injectors. Air enters on one side, exhaust leaves on the other.',
    purpose:
      'It closes the combustion chambers and takes their heat to the coolant. Coolant flows through two jackets, one above the other.',
    note: 'The valves of a cylinder stand turned against the bore. So each camshaft opens one intake valve and one exhaust valve for every cylinder.',
    wear: [
      ['Coolant loss and overheating', 'a crack between the valve seats.'],
      ['Oil in the coolant', 'a crack or a failed gasket.'],
    ],
    service: ['A duct for hot exhaust runs through the head at the flywheel end.'],
  },
  intakevalves: {
    name: 'Intake Valves',
    material: 'Heat-resistant steel',
    what: 'Eight valves that let air into the cylinders, two for each.',
    purpose:
      'They open while the piston goes down. The ring where they touch their seat seals combustion and passes on heat.',
    note: 'One belongs to each camshaft. Because one shaft can be turned, the rear valve can open later than its neighbor, which gives the air more swirl.',
    wear: [
      ['Weak compression in one cylinder', 'a leaking or bent valve.'],
      ['Rough running after a belt failure', 'bent valves.'],
    ],
  },
  exhaustvalves: {
    name: 'Exhaust Valves',
    material: 'Heat-resistant steel, hardened seat',
    what: 'Eight valves that let the burned gas out, two for each cylinder.',
    purpose:
      'They open shortly before the piston reaches the bottom. Hot gas streams past them, and they give their heat to seat and guide.',
    note: 'When the second camshaft is turned back, one of them stays open longer. Some hot gas then stays inside and warms the next charge.',
    wear: [
      ['Ticking and loss of power', 'a burned seat.'],
      ['Popping in the exhaust', 'a valve no longer closes.'],
    ],
  },
  springs: {
    name: 'Valve Springs and Seals',
    material: 'Spring steel, seals of rubber',
    what: 'A spring around each valve with a plate on top, held by two small collets. A seal sits on the guide below.',
    purpose:
      'They close the valves and press them on their seats. The seals let just enough oil pass to grease the stems.',
    note: 'The collets are tiny and hold by their wedge shape. If one is not seated, the valve drops into the cylinder.',
    wear: [
      ['Blue puff after long idling', 'hardened seals.'],
      ['Misfire at high speed', 'a tired or broken spring.'],
    ],
  },
  fingers: {
    name: 'Roller Fingers and Adjusters',
    material: 'Sheet steel with a needle roller',
    what: 'Sixteen levers between the camshafts and the valves. Each one rests on a small hydraulic element.',
    purpose:
      'The cam presses on the roller, and the lever pushes the valve open. The element fills with oil and takes up any gap.',
    note: 'The roller rolls where older engines let the cam slide. That saves friction, and nobody has to adjust the valves.',
    wear: [
      ['Ticking after starting', 'an element has lost its oil; it should stop soon.'],
      ['Constant ticking', 'a worn roller or element.'],
    ],
  },
  camshaft1: {
    name: 'Driven Camshaft',
    material: 'Steel tube with fitted lobes',
    what: 'The shaft above the exhaust side. The belt turns it, and a gear at its other end turns the second one.',
    purpose: 'It opens one intake valve and one exhaust valve for each cylinder, at the right moment of the cycle.',
    note: 'A needle bearing carries its front end, where the belt pulls. The other bearings are plain and need oil pressure.',
    wear: [
      ['Ticking in step with the engine', 'a worn lobe.'],
      ['Oil behind the belt wheel', 'a leaking seal.'],
    ],
    service: ['It cannot be replaced alone, only together with the frame.'],
  },
  camshaft2: {
    name: 'Adjustable Camshaft',
    material: 'Steel tube with fitted lobes',
    what: 'The shaft above the intake side. Gears at the flywheel end turn it, through the adjuster.',
    purpose: 'It opens the other eight valves. Oil pressure can turn it back by up to 50° of the crankshaft.',
    note: 'A disc on it has one wide gap, by which a sensor knows which cylinder comes next. Turned back, it raises swirl and lowers compression.',
    wear: [
      ['Long cranking and a fault code', 'the camshaft sensor sees no signal.'],
      ['Rattle at the flywheel end', 'worn gears or a worn adjuster.'],
    ],
    service: ['It cannot be replaced alone, only together with the frame.'],
  },
  camframe: {
    name: 'Camshaft Frame',
    material: 'Cast aluminum',
    what: 'A closed frame on the head with the bearings of both camshafts. The lobes were fitted onto the shafts inside it.',
    purpose: 'It holds the camshafts against the force of the valves and stiffens the head.',
    note: 'For assembly the lobes are heated and the tubes cooled, then the tubes are pushed through the frame. So the shafts can never come out again.',
    wear: [
      ['Oil on the outside of the head', 'an old sealing bead.'],
      ['Ticking from one bearing', 'worn bearing; the whole frame is replaced.'],
    ],
    service: [
      'Audi: camshafts can be replaced only together with the frame.',
      'Tool T10493 fits the seal of the camshaft.',
    ],
  },
  camadjuster: {
    name: 'Camshaft Adjuster',
    material: 'Steel, with five vanes',
    what: 'A hydraulic motor at the flywheel end of the second camshaft, between its gear and the shaft.',
    purpose:
      'Oil pressure moves its vanes and turns the camshaft against its gear. That changes when half of the valves open.',
    note: 'Gasoline engines use this for power, this diesel for cleaner exhaust. At rest a pin locks it in the early position.',
    wear: [
      ['Fault codes P0011 or P0016', 'the adjuster or its valve sticks.'],
      ['Rattle right after starting', 'the pin does not lock.'],
    ],
    service: [
      'Volkswagen bulletin 2040171: at P0011 or P0016 the control valve can stick. Lock both camshafts with the engine at top dead center, and change valve, oil and filter.',
    ],
  },
  camvalve: {
    name: 'Camshaft Control Valve',
    material: 'Electromagnet and steel piston',
    what: 'The electromagnet in front of the adjuster. Its pin pushes a valve in the middle of the camshaft.',
    purpose: 'It sends oil to one side of the vanes or to the other. The engine computer sets it many times a second.',
    note: 'The valve itself works as the bolt of the adjuster. Dirt or old oil makes it stick, so clean oil matters here.',
    wear: [
      ['Fault codes P0011 or P0016', 'the valve sticks.'],
      ['Reduced power', 'the computer switches the adjustment off.'],
    ],
    service: ['Part numbers from bulletin 2040171: valve 03L 906 455 C, O-ring 04L 906 145, plug 06L 103 801.'],
  },
  accumulator: {
    name: 'Oil Pressure Accumulator',
    material: 'Aluminum cylinder with piston and spring',
    what: 'A cylinder with a spring-loaded piston beside the head at the flywheel end.',
    purpose:
      'It stores oil under pressure and gives it to the adjuster when the pump alone is too slow, mostly at low speed.',
    note: 'It is filled at 0.6 to 1.8 bar. A check valve keeps the oil in it, and a fine strainer protects the adjuster.',
    wear: [
      ['Cam timing reacts slowly when the engine is hot', 'the piston sticks or the check valve leaks.'],
      ['Oil at the joint', 'an old seal.'],
    ],
  },
  camcover: {
    name: 'Cylinder Head Cover',
    material: 'Aluminum with rubber seals',
    what: 'The lid over the camshafts, with a passage for each injector.',
    purpose: 'It keeps the oil in and carries the rail and the breather. Two clamps below hold two injectors each.',
    note: 'Each injector passes through a seal of its own. Before this cover comes off, the injectors have to come out.',
    wear: [
      ['Smell of burned oil', 'oil drips on the exhaust from an old seal.'],
      ['Oil around an injector', 'a hardened sleeve.'],
    ],
  },
  breather: {
    name: 'Breather with Oil Filler',
    material: 'Plastic',
    what: 'A long box on the cover with the neck for filling in oil. Inside are oil separators, a valve and a store for vacuum.',
    purpose:
      'Some gas always slips past the pistons. Here whirling chambers take the oil out of it, and the turbocharger sucks in the rest.',
    note: 'Separator, pressure valve, vacuum store and filler neck form one part. A heater in the outlet keeps water from freezing.',
    wear: [
      ['Whistling or oil at the cap', 'the pressure valve is torn.'],
      ['Oil in the intake pipe', 'the separator is blocked.'],
    ],
  },
} satisfies Partial<DieselText['parts']>;
