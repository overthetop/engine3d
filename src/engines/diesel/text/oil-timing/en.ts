import type { DieselText } from '../../catalog';

export const oilTiming = {
  frontcover: {
    name: 'Cover of the Oil Pump Drive',
    material: 'Aluminum with the front seal',
    what: 'A cover at the front of the block, over the small belt of the oil pump. The crankshaft passes through it.',
    purpose:
      'It keeps in the oil that lubricates the small belt. The built-in seal keeps it away from the timing belt on the other side.',
    note: 'Two belts run at this end, one in oil inside and one dry outside. Oil on the dry one destroys it, so this seal matters.',
    wear: [
      ['Oil on the lower belt cover', 'a leaking front seal; check the timing belt for oil as well.'],
      ['Oil film above the pan', 'the cover is no longer tight.'],
    ],
    service: ['The seal is part of the cover.'],
  },
  oilbelt: {
    name: 'Oil Pump Belt',
    material: 'Rubber with fibers, runs in oil',
    what: 'A narrow toothed belt with two wheels behind the front cover. It runs from the crankshaft down to the oil pump.',
    purpose: 'It drives the pump for oil and vacuum. The oil around it lubricates the teeth and carries away heat.',
    note: 'It has no tensioner. The distance of its two wheels alone sets how tight it is, and it needs no adjustment.',
    wear: [
      ['Oil pressure warning at once after starting', 'the belt is torn; switch off immediately.'],
      ['Crumbs of rubber in the strainer', 'the belt is breaking up, often after wrong oil.'],
    ],
  },
  oilpump: {
    name: 'Oil and Vacuum Pump',
    material: 'Aluminum housing, vanes of steel',
    what: 'A double pump in the oil pan, bolted to the block from below. The front part pumps oil, the rear part makes vacuum.',
    purpose:
      'Vanes push the oil through the filter to all bearings. A ring around them shifts and sets how much each turn delivers. The vacuum serves the brakes and the turbo.',
    note: 'The pump has two stages, about 1.8 to 2.0 bar and 3.8 to 4.2 bar. At low load the low stage saves fuel.',
    wear: [
      ['Oil pressure warning at idle', 'a blocked strainer or a worn pump.'],
      ['Hard brake pedal', 'the vacuum pump or its line leaks.'],
    ],
    service: ['Values from Audi’s training program: low stage 1.8 to 2.0 bar, high stage 3.8 to 4.2 bar.'],
  },
  oilvalve: {
    name: 'Oil Pressure Valve and Vacuum Line',
    material: 'Steel valve, plastic line',
    what: 'An electric valve in the side of the block above the pan, and beside it the connection of the line to the vacuum pump.',
    purpose:
      'The valve sends oil to the ring in the pump. With current it selects the low stage, and the pump needs less power.',
    note: 'Without current the high stage works. So the engine gets full oil pressure even if the valve or its cable fails.',
    wear: [
      ['Fault code for oil pressure', 'the valve sticks or has no current.'],
      ['Weak brake booster and turbo', 'the vacuum line is cracked.'],
    ],
  },
  pan: {
    name: 'Oil Pan',
    material: 'Cast aluminum',
    what: 'The lowest part of the engine. Its deep end lies at the side of the belts, where the pump draws its oil.',
    purpose:
      'It collects the oil that runs back from all bearings and cools it in the wind below the car. It also stiffens the joint between engine and gearbox.',
    note: 'The sensor for oil level and oil temperature sits in its floor. This engine holds 5.5 liters with a new filter.',
    wear: [
      ['Oil below the car after a bump', 'a cracked pan.'],
      ['Drops at the drain plug', 'an old seal or damaged thread.'],
    ],
    service: [
      'CVCA engine: 5.5 liters with filter, SAE 5W-30 to VW 507 00 for diesels.',
      'Drain plug 30 Nm, always with a new plug with its seal, N 908 132 02.',
      'Volkswagen prescribes new oil and a filter every 10,000 miles.',
    ],
  },
  dipstick: {
    name: 'Dipstick',
    material: 'Steel tube and spring steel',
    what: 'A tube from the oil pan up to a colored handle between the engine and the radiator, with a flat stick inside.',
    purpose:
      'The marks at its lower end show how deep the oil in the pan is. Measure on level ground, a few minutes after switching off.',
    note: 'Too much oil is as bad as too little. In a diesel the level can also rise, if fuel from cleaning the filter gets into the oil.',
    wear: [
      ['Level rises between services', 'fuel in the oil after many short trips.'],
      ['Level falls quickly', 'a leak or worn rings.'],
    ],
  },
  oilfilter: {
    name: 'Oil Filter Module',
    material: 'Aluminum housing',
    what: 'An upright housing at the side of the block. It holds the filter below and the cooler on top, with channels for oil and coolant.',
    purpose:
      'All oil passes through here on the way to the bearings. Valves let the oil past the filter if it is blocked, and keep the housing full at rest.',
    note: 'Cooler and filter share one housing and need no hoses in between. A drain valve empties it into the pan when the cap is unscrewed.',
    wear: [
      ['Oil at the side of the block', 'a hardened seal below the foot of the module.'],
      ['Oil and coolant mix', 'a leak inside the cooler or at its seal.'],
    ],
  },
  filterelement: {
    name: 'Oil Filter Element and Cap',
    material: 'Paper, plastic cap with a seal',
    what: 'A folded paper filter that hangs in the module, and the cap that is screwed in from below with a hexagon.',
    purpose:
      'The oil flows from outside through the paper and leaves clean through the middle. Soot and metal stay in the folds.',
    note: 'Only the paper is replaced, not the housing. That keeps waste small, but the seal of the cap must be new every time.',
    wear: [
      ['Oil drips from the cap', 'an old or twisted seal.'],
      ['Oil pressure rises slowly after a cold start', 'a blocked filter or oil that is too thick.'],
    ],
    service: ['Part number of the filter: 03N 115 562. Replace it with every oil change, every 10,000 miles.'],
  },
  oilcooler: {
    name: 'Oil Cooler',
    material: 'Aluminum plates, soldered',
    what: 'A stack of plates on top of the filter module. Oil flows through one gap, coolant through the next.',
    purpose:
      'It passes heat from the oil to the coolant at high load. After a cold start it works the other way and warms the oil.',
    note: 'It sits where the oil has to pass anyway. So it needs no pipes of its own, and heat is exchanged within a few centimeters.',
    wear: [
      ['Brown foam in the coolant', 'a crack between two plates; replace the cooler and flush the circuit.'],
      ['Oil gets too hot on long climbs', 'plates blocked by dirt.'],
    ],
  },
  timingbelt: {
    name: 'Timing Belt',
    material: 'Rubber with fibers, toothed on one side',
    what: 'The toothed belt at the front. It runs from the crankshaft to the camshaft, the high-pressure pump and the coolant pump.',
    purpose:
      'It turns the camshaft at half the speed of the crankshaft. Its teeth keep valves and pistons in step, and its back drives the coolant pump.',
    note: 'If it breaks, valves hit the pistons, because the crowns have no pockets for them. So replace it in time, and never by the look of it alone.',
    wear: [
      ['Engine stops suddenly and turns easily with the starter', 'the belt is torn; do not try again.'],
      ['Cracks or frayed edges', 'age, oil or a worn roller.'],
    ],
    service: [
      'Volkswagen’s plan for the 2015 Jetta TDI: replace it at 130,000 miles.',
      'Lock the crankshaft with T10490 and the pump wheel with T10492 first. Torques are not public.',
    ],
  },
  crankwheel: {
    name: 'Crankshaft Belt Wheel',
    material: 'Sintered steel',
    what: 'The small toothed wheel on the front end of the crankshaft, with 24 teeth.',
    purpose: 'It pulls the timing belt and with it the camshaft, the high-pressure pump and the coolant pump.',
    note: 'It is pressed onto the shaft and cannot slip. Its position, together with a locking tool, sets the timing of the whole engine.',
    wear: [
      ['Belt wanders to one side', 'a damaged rim on the wheel.'],
      ['Fault code for cam timing', 'the wheel was mounted or the belt laid one tooth off.'],
    ],
  },
  camwheel: {
    name: 'Camshaft Belt Wheel',
    material: 'Steel',
    what: 'The large toothed wheel on the exhaust camshaft, with 48 teeth, twice as many as on the crankshaft.',
    purpose:
      'It turns the camshaft once for every two turns of the crankshaft. Gears at the other end pass the movement on to the second camshaft.',
    note: 'Three bolts in long holes join the wheel and its hub. Loosened, they let the wheel turn a little, so that the belt can be tensioned evenly.',
    wear: [
      ['Engine runs roughly after a belt change', 'the camshaft stands one tooth off.'],
      ['Oil behind the wheel', 'the seal of the camshaft leaks.'],
    ],
    service: ['Tool T10172 holds the wheel while its bolts are turned.'],
  },
  pumpwheel: {
    name: 'High-Pressure Pump Wheel',
    material: 'Steel',
    what: 'The toothed wheel of the high-pressure pump, on the cone of its shaft behind the upper belt cover.',
    purpose:
      'It turns the pump exactly as fast as the crankshaft. So each stroke of the pump falls together with an injection.',
    note: 'In older common rail engines the position of the pump did not matter. Here it is set as well, which keeps the pressure in the rail even.',
    wear: [
      ['Whining from the belt drive', 'a worn bearing in the pump.'],
      ['Belt wears on one side', 'the wheel does not run true.'],
    ],
    service: ['Lock it with pin T10492. The hub comes off its cone with puller T10489.'],
  },
  belttensioner: {
    name: 'Belt Tensioner',
    material: 'Steel and plastic, with a spring',
    what: 'A roller on an arm that a spring turns against the back of the timing belt. A pointer shows its position.',
    purpose:
      'It keeps the belt equally tight when the engine gets hot and grows, and when the belt stretches with age.',
    note: 'A fixed roller would be too loose when cold or too tight when hot. The spring works alone and is only set when the belt is new.',
    wear: [
      ['Rattle behind the upper cover', 'the spring has worn out.'],
      ['Pointer outside its window', 'the belt was not set correctly.'],
    ],
    service: ['Replace it with the belt. Volkswagen lists the torque only in its paid repair manual.'],
  },
  idlers: {
    name: 'Idler Rollers',
    material: 'Steel on ball bearings',
    what: 'Two smooth rollers on the back of the timing belt. One sits above the crankshaft, one between the two upper wheels.',
    purpose:
      'They lead the belt further around its wheels. So more teeth carry the load, and the long stretches of the belt do not flutter.',
    note: 'They turn about three times as fast as the crankshaft. Their grease must last as long as the belt, so both are replaced together.',
    wear: [
      ['Whistling that changes with speed', 'a dry bearing.'],
      ['Belt torn long before its time', 'a seized roller.'],
    ],
  },
  uppercover: {
    name: 'Upper Belt Cover',
    material: 'Plastic',
    what: 'The cover over the wheels of the camshaft and the high-pressure pump.',
    purpose: 'It keeps stones, water and dirt away from the belt, and fingers away from the wheels.',
    note: 'Without it you see the upper half of the belt. That is enough for a look, but the belt itself comes off only with the lower cover removed.',
    wear: [
      ['Scraping noise', 'a broken clip lets the cover touch the belt.'],
      ['Dirt on the belt', 'the cover was not seated at its edge.'],
    ],
  },
  lowercover: {
    name: 'Lower Belt Cover',
    material: 'Plastic',
    what: 'The cover over the lower half of the belt, with a hole for the crankshaft.',
    purpose: 'It keeps spray water from the road off the belt. The ribbed belt and its pulley run in front of it.',
    note: 'It is caught behind the pulley of the crankshaft. So the ribbed belt and the pulley come off first, then this cover.',
    wear: [
      ['Oil at its lower edge', 'a leaking seal on the crankshaft.'],
      ['Scraping noise', 'a stone between cover and belt.'],
    ],
  },
  mount: {
    name: 'Engine Bracket',
    material: 'Cast aluminum',
    what: 'A strong bracket in front of the belt, bolted to the engine. The mount of the car body holds on to it.',
    purpose:
      'It carries one side of the engine and passes its shaking into a soft mount. The gearbox carries the other side.',
    note: 'The engine sits across the car, and this bracket stands in front of the belt. So the engine must be held from above or below before it comes off.',
    wear: [
      ['Clunk when the load changes', 'a worn mount or loose bolts.'],
      ['Strong shaking at idle', 'the soft part of the mount is torn.'],
    ],
    service: ['Volkswagen holds the engine with bracket T10497.'],
  },
} satisfies Partial<DieselText['parts']>;
