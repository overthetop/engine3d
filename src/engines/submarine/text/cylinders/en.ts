import type { SubmarineText } from '../../catalog';

export const cylinders = {
  pistons: {
    name: 'Lower Pistons',
    material: 'Cast iron',
    what: 'Ten pistons that move up into the liners from below, each with its crown facing another piston.',
    purpose:
      'They compress the air from below, take the push of the burning gas, and open the exhaust ports at the end of the stroke.',
    note: 'They run hotter than the upper ones, because all the burnt gas leaves past their crowns.',
    wear: [
      ['Loss of crankcase vacuum', 'a cracked piston. Look for it at once.'],
      ['Burn marks on the crown', 'a nozzle that sprays badly.'],
    ],
    service: [
      'Coast Guard report 1978: lower pistons can be taken out and given new rings in about 3 man-hours per cylinder.',
      'Engineman 3 (1957): oil cools the pistons from inside. From the lower ones it drains into the pan.',
    ],
  },
  lowerrings: {
    name: 'Lower Piston Rings',
    material: 'Cast iron',
    what: 'Four gas rings near each crown, and three oil rings near the open end.',
    purpose: 'The gas rings seal the combustion space. The oil rings keep the oil film thin and lead the rest back.',
    note: 'Every gas ring slides over the exhaust ports twice per turn, so these rings wear faster than the upper ones.',
    wear: [
      ['Blue smoke', 'worn or stuck oil rings.'],
      ['Hard to start', 'gas rings that no longer seal.'],
    ],
    service: [
      'Coast Guard report 1978: these rings need changing twice as often as the upper ones. Look at them through the exhaust ports.',
      'Engineman 3 & 2: of the oil rings, the two nearest the crankshaft have slots, and the one nearest the pin is a scraper.',
    ],
  },
  lowerpins: {
    name: 'Lower Piston Pins and Carriers',
    material: 'Hardened steel, cast iron',
    what: 'A hollow pin in a separate insert, which is bolted into the piston from its open end.',
    purpose: 'The pin links piston and rod. The insert takes the force, so the thin piston wall needs no holes.',
    note: 'A wall without holes cannot leak gas or oil into the ports, which every piston here has to pass.',
    wear: [
      ['Light knock at idle', 'a worn bushing in the rod.'],
      ['Bolts of the insert are loose', 'wrong fitting. Stop the engine.'],
    ],
    service: ['NUREG/CR-4590 confirms a two-piece piston with a bolted-in pin carrier.'],
  },
  upperpistons: {
    name: 'Upper Pistons',
    material: 'Cast iron',
    what: 'Ten pistons that hang upside down and move into the same liners from above.',
    purpose: 'They take the place of a cylinder head, deliver power themselves, and open the ports for fresh air.',
    note: 'Cool air flows past their crowns instead of hot exhaust gas, so they last longer than the lower ones.',
    wear: [
      ['Oil in the cylinder after standing', 'oil leaks down past this piston.'],
      ['White smoke at start', 'the same oil burns off.'],
    ],
    service: [
      'Coast Guard report 1978: a single upper piston can be taken out downward through the liner, without removing the upper crankshaft.',
      'Coast Guard report 1978: turn the engine over by hand for more than half an hour after stopping, or oil collects in the cylinders.',
    ],
  },
  upperrings: {
    name: 'Upper Piston Rings',
    material: 'Cast iron',
    what: 'Four gas rings near each crown, and three oil rings near the open end, now at the top.',
    purpose: 'They seal the combustion space from above and keep the oil of the upper crankcase out of the cylinder.',
    note: 'Gravity works against them: oil always wants to run down here. At the lower pistons it falls away by itself.',
    wear: [
      ['Oil in the exhaust at idle', 'a missing or worn oil ring.'],
      ['Air pressure falls', 'gas rings leak at the ports.'],
    ],
    service: [
      'Coast Guard report 1978: look at these rings through the air ports every 2,500 hours or more often. When they are worn out, a full overhaul is due.',
      'Coast Guard report 1978: fit a drain ring in the third oil groove, if it is empty.',
    ],
  },
  upperpins: {
    name: 'Upper Piston Pins and Carriers',
    material: 'Hardened steel, cast iron',
    what: 'The same hollow pin in a bolted insert, mounted upside down.',
    purpose: 'It links the upper piston to its rod and lets cooling oil pass from the rod into the piston.',
    note: 'The used oil leaves at the top and runs down around the cylinders, back to the pan.',
    wear: [
      ['Knock from the upper crankcase', 'a worn pin or bushing.'],
      ['Piston gets hot', 'a blocked oil passage in the pin.'],
    ],
  },
  liners: {
    name: 'Cylinder Liners',
    material: 'Cast iron',
    what: 'Ten long tubes, each shared by two pistons. A ring of ports lies near each end.',
    purpose:
      'They guide both pistons and hold the gas between them. The air ports sit at the top, the exhaust ports at the bottom.',
    note: 'The fire burns in the middle of the tube. That is why the nozzles sit in the wall and not in a head.',
    wear: [
      ['High oil use', 'a worn or glazed bore.'],
      ['Ridges beside the ports', 'carbon scratched by the rings.'],
    ],
    service: [
      'Engineman 2 (1957): because two pistons run in it, measure this liner at no fewer than twice as many places as an ordinary one.',
      'Coast Guard report 1978: feel the bore through the exhaust ports or when the lower piston is out.',
    ],
  },
  jackets: {
    name: 'Water Jackets',
    material: 'Cast iron',
    what: 'Sleeves around the hot middle of the liners, with openings for the nozzles and valves.',
    purpose: 'Cooling water flows between jacket and liner and carries the heat of combustion away.',
    note: 'The water stays inside each sleeve and never touches the frame, so the welded plates cannot rust from within.',
    wear: [
      ['White steam from the exhaust', 'a cracked liner lets water in.'],
      ['Water in the oil', 'a seal at the lower end leaks.'],
    ],
    service: [
      'Coast Guard report 1978: the seal between liner and jacket at the exhaust end leaked on nearly all engines. One engine lost 31 liners to it.',
    ],
  },
  seals: {
    name: 'Liner Seals',
    material: 'Heat-resistant rubber, copper',
    what: 'Rubber rings at the jacket and the exhaust belt, and a copper ring under the flange.',
    purpose: 'They keep water, oil, air and exhaust gas apart, where the liner passes through the decks of the frame.',
    note: 'The liner grows longer when it gets hot. Rubber rings let it slide and still seal.',
    wear: [
      ['Water runs out below the exhaust', 'a hardened ring.'],
      ['Crankcase vacuum falls', 'air leaks past the liner.'],
    ],
    service: [
      'Coast Guard report 1978: fit rings for high temperature, and a ring between exhaust belt and frame. Break the sharp edge of the bore first, or it will cut the ring.',
    ],
  },
  adapters: {
    name: 'Nozzle Adapters',
    material: 'Stainless steel, copper gasket',
    what: 'Threaded sleeves that pass through the jacket into the liner wall.',
    purpose: 'They hold the fuel nozzles and keep the cooling water away from them.',
    note: 'Four sleeves pierce every cylinder: two for nozzles, one for the starting valve and one for the relief valve.',
    wear: [
      ['Water around a nozzle', 'a leaking copper gasket.'],
      ['Rubber ring gets hard', 'cooling water that runs too hot.'],
    ],
    service: [
      'Coast Guard report 1978: anneal the copper gasket, center it, and hold it with grease. Its beveled side faces the adapter.',
    ],
  },
  belts: {
    name: 'Exhaust Belts',
    material: 'Cast iron',
    what: 'Rings around the exhaust ports of every liner, with an opening to each side.',
    purpose: 'They collect the gas from all ports of a cylinder and lead it to the manifolds left and right.',
    note: 'Gas that leaves to both sides heats the liner evenly. One-sided exhaust would bend it.',
    wear: [
      ['Oil runs down between the crankcase doors', 'a gap between belt and frame.'],
      ['Exhaust smell at the lower deck', 'a burnt gasket.'],
    ],
    service: [
      'Coast Guard report 1978: a rubber ring between belt and frame stops the oil leak. Older engines can be given one.',
    ],
  },
  reliefvalves: {
    name: 'Relief Valves',
    material: 'Steel, copper gasket',
    what: 'A small spring-loaded valve in every cylinder, opposite the starting valve, with a test cock.',
    purpose: 'It opens if the pressure gets dangerous, for example when oil or water lies in the cylinder.',
    note: 'On the test cock a mechanic connects a gauge and compares the firing pressure of all ten cylinders.',
    wear: [
      ['Valve pops at the start', 'liquid in the cylinder. Stop and bar the engine.'],
      ['Valve blows all the time', 'a weak spring or injection that comes too early.'],
    ],
  },
} satisfies Partial<SubmarineText['parts']>;
