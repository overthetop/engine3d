import type { TsiText } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Cylinder Block',
    material: 'Cast aluminum',
    what: 'The aluminum housing with four bores, the crankshaft and a second oil gallery for the pistons.',
    purpose:
      'It holds the head and the crankshaft together against the pressure of combustion, and coolant carries heat away from the bores.',
    note: 'Aluminum saves weight compared with the iron block of the Audi. The bores are 82 mm apart, as in the whole engine family.',
    wear: [
      ['Coolant disappears without a puddle', 'leaking head gasket, or a crack in the block.'],
      ['Rising oil consumption', 'worn bores or stuck piston rings.'],
    ],
  },
  crank: {
    name: 'Crankshaft',
    material: 'Forged steel, hardened journals',
    what: 'The shaft that turns the push of the pistons into rotation. It runs in five bearings.',
    purpose:
      'Each combustion pushes on a crankpin 42.95 mm away from the axis, which makes the torque. Oil reaches the rods through drilled holes.',
    note: 'Four counterweights are enough for this small engine and save weight. The number and the 48 mm journals come from older engines of the family.',
    wear: [
      ['Deep knocking under load', 'worn main bearings.'],
      ['Oil between engine and gearbox', 'leaking seal at the rear end.'],
    ],
    service: [
      'The tolerance of the crankshaft is printed on the timing cover. It must be entered in the scan tool after certain repairs.',
    ],
  },
  mainbearings: {
    name: 'Main Bearing Shells',
    material: 'Steel with a soft bearing layer',
    what: 'Ten half shells around the five main journals, and thin washers at the middle one.',
    purpose: 'The crankshaft floats in them on a film of oil and never touches metal. The washers hold it endways.',
    note: 'A lug on each shell fits into a notch, so that it cannot turn with the shaft.',
    wear: [
      ['Low oil pressure at hot idle', 'the gap in the bearings has grown.'],
      ['Metal glitter in the oil', 'the bearing layer is wearing off.'],
    ],
  },
  caps: {
    name: 'Main Bearing Caps',
    material: 'Cast iron',
    what: 'Five bridges that hold the crankshaft in the block from below, each with two bolts.',
    purpose:
      'Combustion tries to push the crankshaft out of the block. The caps take up this force and pass it to the bolts.',
    note: 'Each cap is machined together with the block, so it fits only in its own place and in one direction.',
    wear: [
      ['Knocking after a repair', 'a cap was swapped or turned around.'],
      ['Crankshaft hard to turn', 'a shell sits askew under its cap.'],
    ],
  },
  pistons: {
    name: 'Pistons',
    material: 'Cast aluminum, coated skirts',
    what: 'Four pistons with an almost flat crown, a slight trough and pockets for the valves.',
    purpose:
      'Gas pressure pushes on the crown and goes through the pin into the rod. Oil jets cool the piston from below.',
    note: 'The flat crown suits the high compression of 12.5:1. The pistons of the diesel have a deep bowl instead.',
    wear: [
      ['Rattle when cold that fades', 'too much gap between skirt and bore.'],
      ['Weak compression in one cylinder', 'burned crown or broken ring land.'],
    ],
  },
  pins: {
    name: 'Piston Pins',
    material: 'Hardened steel, wire rings',
    what: 'Four hollow pins that join the pistons to the rods, with a wire ring at each end.',
    purpose:
      'All of the force of combustion passes through this pin. It rocks in the rod by a few degrees on each stroke.',
    note: 'The wire rings are small but vital: if one jumps out, the pin moves sideways and cuts into the bore.',
    wear: [
      ['Light double knock at idle', 'worn pin or worn eye of the rod.'],
      ['Deep scratch in the bore', 'a wire ring has come out.'],
    ],
  },
  rings: {
    name: 'Piston Rings',
    material: 'Steel, oil ring in three pieces',
    what: 'Two rings that seal the gas and one that scrapes off oil, on each piston.',
    purpose:
      'Gas pressure presses the top ring against the bore. The rings also lead heat from the piston to the block.',
    note: 'In an engine that often stops and starts, as in a hybrid, the oil film on the bore must build up again each time.',
    wear: [
      ['Blue smoke', 'the oil ring is stuck or worn.'],
      ['Weak compression', 'worn or broken ring.'],
    ],
  },
  rods: {
    name: 'Connecting Rods',
    material: 'Forged steel, big ends cracked apart',
    what: 'Four rods between pistons and crankshaft. The small end has the shape of a wedge.',
    purpose:
      'They turn the up and down motion into rotation. The small end is wide below, where the gas pushes hardest.',
    note: 'The big end is broken in two on purpose, so rod and cap fit together only in one way.',
    wear: [
      ['Knocking that follows engine speed', 'worn rod bearing. Stop the engine.'],
      ['Bent rod', 'coolant or fuel in the cylinder.'],
    ],
    service: ['The family manual shows cracked rods. Never mix up rods and caps.'],
  },
  rodbearings: {
    name: 'Rod Bearing Shells',
    material: 'Steel with a soft bearing layer',
    what: 'Eight half shells between the big ends of the rods and the crankpins.',
    purpose:
      'They carry the push of combustion on a film of oil, which comes through the crankshaft from the main bearings.',
    note: 'In a hybrid the engine starts many times on each trip. Modern shells have a layer that can run almost dry for a moment.',
    wear: [
      ['Clear knocking under load', 'worn shells.'],
      ['Copper color in the oil filter', 'the top layer is gone.'],
    ],
  },
  damper: {
    name: 'Vibration Damper',
    material: 'Iron ring on rubber',
    what: 'The heavy wheel on the front end of the crankshaft, held by one large bolt.',
    purpose:
      'Each combustion twists the crankshaft a little. The ring on its layer of rubber swings against that and calms it.',
    note: 'Other versions of this engine drive a belt from here. The hybrid has an electric compressor and a generator beside the engine, so the model shows no belt. That is a conclusion from Volkswagen’s text.',
    wear: [
      ['Wheel wobbles', 'the rubber has come loose.'],
      ['Vibration at certain speeds', 'aged rubber.'],
    ],
  },
  flywheel: {
    name: 'Flywheel',
    material: 'Steel, long springs',
    what: 'A heavy double disc between engine and hybrid module. Its shape in the hybrid is an estimate.',
    purpose:
      'It stores energy between the four pushes per two turns. Springs swallow the jolts before they reach the gears.',
    note: 'No starter gear is needed on it: the generator of the hybrid module also starts the engine.',
    wear: [
      ['Rattle when the engine stops', 'worn springs.'],
      ['Shudder when the engine joins in', 'worn damper or clutch.'],
    ],
  },
  rearflange: {
    name: 'Rear Seal Flange',
    material: 'Aluminum, seal with magnet ring',
    what: 'The lid over the rear end of the crankshaft. The seal and the wheel for the speed sensor are part of it.',
    purpose:
      'The lip keeps the oil in the engine. The ring with magnets turns with the crankshaft and shows its speed and position.',
    note: 'The sensor reads magnets instead of metal teeth, so it can also tell the direction of rotation.',
    wear: [
      ['Oil at the joint to the gearbox', 'worn seal.'],
      ['Engine cranks but does not start', 'damaged magnet ring or sensor.'],
    ],
    service: [
      'The speed sensor G28 is held by break-away security bolts. It belongs to its flange and cannot be swapped alone.',
    ],
  },
  frontflange: {
    name: 'Front Seal Flange',
    material: 'Aluminum, bolted',
    what: 'A dished lid at the belt end. The chain of the oil pump runs behind it.',
    purpose: 'It seals the crankshaft where it leaves the block, and keeps oil away from the timing belt.',
    note: 'The belt must stay dry. Oil from this seal shortens its life. The shape of this lid is an estimate.',
    wear: [
      ['Oil on the timing belt', 'leaking crankshaft seal.'],
      ['Oil drips at the front', 'hardened sealing surface.'],
    ],
  },
  jets: {
    name: 'Piston Cooling Jets',
    material: 'Steel tubes',
    what: 'Four small nozzles in the block, one below each piston.',
    purpose: 'They spray oil at the underside of the piston crown. That keeps it cooler and prevents knocking.',
    note: 'A second oil gallery in the block feeds them, so they do not take pressure away from the bearings.',
    wear: [
      ['Knocking at high load', 'a blocked or bent jet.'],
      ['Low oil pressure', 'a jet has come loose.'],
    ],
  },
  upperpan: {
    name: 'Upper Oil Pan',
    material: 'Cast aluminum',
    what: 'A stiff frame under the block. It carries the oil filter and the valve for the oil pressure.',
    purpose: 'It closes the crankcase and joins engine and hybrid module at the bottom, so that they bend less.',
    note: 'In this engine the filter sits low on the intake side, at the end toward the gearbox.',
    wear: [
      ['Oil along the joint', 'damaged sealant.'],
      ['Droning at certain speeds', 'loose bolts toward the gearbox.'],
    ],
  },
  lowerpan: {
    name: 'Lower Oil Pan',
    material: 'Sheet steel, painted',
    what: 'The shallow tray at the lowest point of the engine, with the drain plug.',
    purpose: 'It holds the oil and cools it in the wind below the car. The pump draws from its deepest place.',
    note: 'The place of the drain plug is an estimate. Look for it on the real pan before you order tools.',
    wear: [
      ['Oil spot under the car', 'damaged pan or seal of the drain plug.'],
      ['Oil light in curves', 'level too low or dented pan.'],
    ],
    service: ['The US training manual names oil 0W-20. Check the approval in the manual of your car.'],
  },
  oilpump: {
    name: 'Oil and Vacuum Pump',
    material: 'Aluminum, steel vanes',
    what: 'Two pumps in one housing inside the oil pan. The front one moves oil, the one behind makes vacuum.',
    purpose:
      'Vanes push oil through the filter to all bearings. A ring that shifts changes the amount steplessly, from 1.4 to 3.3 bar.',
    note: 'A pump that delivers only what is needed saves fuel. The Audi switches between two pressures; this one can hold any in between.',
    wear: [
      ['Low pressure at all speeds', 'worn vanes or a stuck ring.'],
      ['Air bubbles in the oil', 'crack in the pickup tube.'],
    ],
  },
  pumpchain: {
    name: 'Oil Pump Chain',
    material: 'Steel links, two wheels',
    what: 'A short chain from the crankshaft down to the oil pump.',
    purpose: 'It turns the pump whenever the crankshaft turns. A plastic rail keeps it from swinging.',
    note: 'Volkswagen calls it maintenance-free. In the engine family it has no tensioner, so no part of it can lose its tension.',
    wear: [
      ['Rattle at the front after start', 'stretched chain or broken rail.'],
      ['No oil pressure', 'broken chain. Stop the engine at once.'],
    ],
  },
  pressurevalve: {
    name: 'Oil Pressure Valve N428',
    material: 'Solenoid valve',
    what: 'A valve on the exhaust side of the upper pan, close to the belt end.',
    purpose:
      'It lets oil flow to one side of the ring in the pump. More flow moves the ring, and the pump delivers less.',
    note: 'It works as a 3/2-way valve with pulses of varying length. So the pressure follows load, speed and temperature.',
    wear: [
      ['Oil pressure always high', 'valve without power or stuck.'],
      ['Fault code for oil pressure', 'dirt in the valve, or a broken wire.'],
    ],
  },
  oilfilter: {
    name: 'Oil Filter',
    material: 'Steel can with paper element',
    what: 'A black can on the side of the upper pan, screwed on from the intake side.',
    purpose:
      'All oil passes through its folded paper before it reaches the bearings. A valve inside keeps it filled while the engine rests.',
    note: 'It is changed as a whole. You can reach it from below without taking off other parts of this model.',
    wear: [
      ['Oil at the edge of the can', 'old seal left behind, or filter not tight.'],
      ['Rattle after each start', 'the valve in the filter leaks.'],
    ],
    service: ['Wet the new seal with fresh oil, and check that the old one came off.'],
  },
  oilcooler: {
    name: 'Oil Cooler',
    material: 'Aluminum plates',
    what: 'A stack of thin plates on the intake side of the block. Oil and coolant flow between them in turn.',
    purpose: 'It takes heat out of the oil at high load. After a cold start it works the other way and warms the oil.',
    note: 'Its place on the block is an estimate from a transparent view in the training manual.',
    wear: [
      ['Oil in the coolant', 'a plate has cracked.'],
      ['Coolant drips on the block', 'aged seals.'],
    ],
  },
  separator: {
    name: 'Active Oil Separator',
    material: 'Plastic, electric motor',
    what: 'A box and a can on the intake side, below the charge air cooler. An electric motor spins 30 plates inside.',
    purpose:
      'Gas from the crankcase carries oil mist. A labyrinth catches the coarse drops, and the plates throw out the fine ones.',
    note: 'Most engines separate oil without a motor. This one spins at 2,000 rpm at idle and 12,000 rpm at full load.',
    wear: [
      ['Warning light and oil use', 'the motor has stopped. Only the coarse stage still works.'],
      ['Oil in the pressure pipe', 'the separator is blocked.'],
    ],
    service: [
      'Plug: pin 1 is supply of 9 to 16 V, pin 2 is the LIN bus, pin 3 is ground.',
      'A speed that is more than 3% off sets a fault code.',
    ],
  },
} satisfies Partial<TsiText['parts']>;
