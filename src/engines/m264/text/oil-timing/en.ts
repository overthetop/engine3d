import type { M264Text } from '../../catalog';

export const oilTiming = {
  oilpump: {
    name: 'Oil Pump',
    material: 'Aluminum housing, sliding vanes',
    what: 'A pump with vanes, bolted below the front of the engine. A chain from the crankshaft drives it.',
    purpose:
      'It pushes oil through the filter to all bearings. A slide inside makes its chambers larger or smaller, so it delivers only what the engine needs.',
    note: 'According to the M274 manual there are two pressure stages, 1.7 and 3.9 bar. The low one saves fuel at moderate speed.',
    wear: [
      ['Oil pressure warning', 'too little oil, a blocked intake or a worn pump.'],
      ['Pressure stays high all the time', 'the valve of the pump sticks.'],
    ],
  },
  pickup: {
    name: 'Oil Intake Pipe',
    material: 'Plastic with a strainer',
    what: 'A pipe from the oil pump to the deep end of the pan at the rear. At its end sits a bell with a strainer.',
    purpose:
      'Through it the pump draws the oil from the lowest point. The strainer holds back pieces that could block the pump.',
    note: 'The pump is at the front and the oil at the rear, so the pipe is long. A tiny leak in it lets the pump draw in air.',
    wear: [
      ['Oil pressure drops when braking hard', 'low oil level.'],
      ['Ticking valve gear after a start', 'air in the intake pipe.'],
    ],
  },
  pumpvalve: {
    name: 'Oil Pressure Valve',
    material: 'Solenoid valve',
    what: 'A small magnet valve low on the intake side, near the front of the block. It reaches into the oil duct to the pump.',
    purpose:
      'With current it leads oil to one side of the slide in the pump. The pump then changes between the low and the high pressure.',
    note: 'Without current the pressure stays high. This protects the engine when a wire breaks, and costs only a little fuel.',
    wear: [
      ['Fault code for oil pressure', 'the valve sticks or has no current.'],
      ['Oil at the plug', 'the seal inside the valve has failed.'],
    ],
  },
  filterelement: {
    name: 'Oil Filter Element',
    material: 'Folded paper on a plastic core',
    what: 'A cartridge of paper that stands upright at the front of the engine, in a tower cast onto the timing cover.',
    purpose: 'All oil passes through the paper on its way to the bearings. Dirt and metal dust stay in the folds.',
    note: 'It is changed from above, without lying under the car. First some of the air pipes must come off, and the oil in the tower should drain.',
    wear: [
      ['Oil light flickers after a service', 'the element is missing or wrong.'],
      ['Metal dust in the folds', 'a bearing or the chain wears.'],
    ],
    service: ['Remove the air ducting first and let the housing drain before you lift the cartridge (StarTuned 2022).'],
  },
  filtercap: {
    name: 'Oil Filter Cap',
    material: 'Plastic with a rubber seal',
    what: 'A black screw cap with a hexagon on top of the filter tower. It closes the housing and holds the element.',
    purpose: 'It keeps oil under full pressure inside. When it is unscrewed, it pulls the element out with it.',
    note: 'It is the only cap that a workshop opens at every service. Too much force cracks the plastic, and then oil sprays out.',
    wear: [
      ['Oil runs down the front', 'an old or twisted seal.'],
      ['Cap does not open', 'it was tightened too much.'],
    ],
  },
  oilcooler: {
    name: 'Oil Cooler',
    material: 'Aluminum plates',
    what: 'A flat stack of thin plates on the intake side of the block. Oil and coolant flow between them in turns.',
    purpose:
      'Coolant takes heat from the oil at full load. After a cold start it works the other way around and warms the oil.',
    note: 'It needs no wind and no long hoses, because it is bolted straight onto the block. The M274 manual shows the same idea.',
    wear: [
      ['Oil in the coolant', 'a crack between two plates.'],
      ['Oil gets too hot', 'the cooler is clogged.'],
    ],
  },
  timingchain: {
    name: 'Timing Chain',
    material: 'Steel, toothed plates',
    what: 'A chain of thin toothed plates at the front of the engine. It runs from the crankshaft to both camshafts.',
    purpose:
      'It turns the camshafts at half the speed of the crankshaft, so that every valve opens at the right moment.',
    note: 'Toothed plates roll onto the wheels more quietly than rollers do. The chain is made to last as long as the engine, but old oil wears it.',
    wear: [
      ['Rattle for a second after a start', 'a stretched chain or a weak tensioner.'],
      ['Fault code for the camshaft position', 'the chain has become longer.'],
    ],
    service: [
      'To check the timing, take out the camshaft sensors and turn the engine until the marks on the shafts show (StarTuned 2022).',
    ],
  },
  guiderail: {
    name: 'Chain Guide Rail',
    material: 'Plastic',
    what: 'A long straight rail on the intake side, where the chain runs under load between the crankshaft and the camshaft.',
    purpose: 'It keeps the tight side of the chain from swinging and guides it past the cover with little friction.',
    note: 'It is the side that pulls, so the chain lies almost straight here. The loose side is pressed by the other rail.',
    wear: [
      ['Rattle from the front', 'a groove worn into the plastic or a broken rail.'],
      ['Plastic pieces in the oil intake', 'a rail has broken.'],
    ],
  },
  toprail: {
    name: 'Upper Chain Rail',
    material: 'Plastic',
    what: 'A short rail between the two camshaft wheels, right under the front cover.',
    purpose:
      'It holds the chain down where it runs free from one camshaft to the other. Without it the chain could jump over a tooth.',
    note: 'The M274 manual counts two guide rails and one tensioning rail. This is the small one of the three.',
    wear: [
      ['Clicking under the front cover', 'the chain hits a worn rail.'],
      ['Timing off by one tooth', 'the chain has jumped.'],
    ],
  },
  tensionrail: {
    name: 'Tensioning Rail',
    material: 'Plastic on an aluminum back',
    what: 'A curved rail on the exhaust side. It hangs on one bolt, and the chain tensioner presses against its back.',
    purpose:
      'It pushes the loose side of the chain inward and keeps it tight, also when the crankshaft suddenly slows down.',
    note: 'The chain lies on its whole length, so that the pressure is spread. Only the bolt and the tensioner hold the rail.',
    wear: [
      ['Rattle during a cold start', 'the rail is worn or the tensioner is empty.'],
      ['Fine plastic dust in the oil', 'the chain grinds on the rail.'],
    ],
  },
  chaintensioner: {
    name: 'Chain Tensioner',
    material: 'Steel, filled with oil',
    what: 'A small piston in a housing on the exhaust side of the block. A spring and oil pressure push it against the rail.',
    purpose:
      'It keeps the chain tight while the chain grows longer over the years. Small teeth on the piston stop it from sliding back.',
    note: 'Right after a start there is no oil pressure yet. Then only the spring and the teeth hold the chain.',
    wear: [
      ['Rattle for a second after a start', 'the tensioner has lost its oil.'],
      ['Constant rattle', 'the piston is at its end because the chain is too long.'],
    ],
    service: [
      'It may be used again if it moves out completely and no part of the chain drive is renewed (bulletin LI01.30-P-072328).',
    ],
  },
  crankwheel: {
    name: 'Crankshaft Sprocket',
    material: 'Hardened steel, two rows',
    what: 'The wheel with two rows of teeth at the front of the crankshaft. One row drives the camshafts, the other the oil pump.',
    purpose:
      'It starts the movement of both chains. The camshaft wheels have twice as many teeth, so they turn at half the speed.',
    note: 'It has 20 teeth for the timing chain in this model. The maker does not publish the number, so it is an estimate.',
    wear: [
      ['Whirring from the front', 'worn teeth.'],
      ['Wheel has slipped', 'the bolt of the pulley was not tight.'],
    ],
  },
  intakeadjuster: {
    name: 'Intake Cam Adjuster',
    material: 'Steel, oil chambers inside',
    what: 'The wheel on the front of the intake camshaft. Vanes inside divide it into chambers that can be filled with oil.',
    purpose:
      'Oil pressure turns the camshaft against the chain wheel, so the intake valves open earlier or later while the engine runs.',
    note: 'On the M274 it moves the camshaft by up to 30 degrees of crankshaft. A spring and a pin hold it in its rest position for the start.',
    wear: [
      ['Rattle for a moment at the start', 'the locking pin is worn.'],
      ['Weak pulling at low speed', 'the adjuster sticks.'],
    ],
    service: [
      'To set the timing, remove the cover, fit the tools that hold the camshafts down, then take off the adjusters (StarTuned 2022).',
    ],
  },
  exhaustadjuster: {
    name: 'Exhaust Cam Adjuster',
    material: 'Steel, oil chambers inside',
    what: 'The wheel on the front of the exhaust camshaft. From the outside it looks like the one on the intake side.',
    purpose:
      'It lets the exhaust valves close later, so that they are open together with the intake valves for a moment.',
    note: 'The M274 manual gives 40 degrees for this one. In the M264 it moves a moment after the intake side, because both need the same oil.',
    wear: [
      ['Rough idle when warm', 'the adjuster does not return to its rest position.'],
      ['Fault code for the exhaust camshaft', 'too little oil pressure at the adjuster.'],
    ],
  },
  pumpchain: {
    name: 'Oil Pump Chain',
    material: 'Steel, toothed plates',
    what: 'A short, narrow chain behind the timing chain. It runs from the crankshaft down to the oil pump.',
    purpose:
      'It turns the oil pump as soon as the crankshaft moves. If it breaks, all bearings lose their oil within seconds.',
    note: 'Its wheel at the pump has two teeth more than the one on the crankshaft, so the pump turns a little slower than the engine.',
    wear: [
      ['Oil pressure suddenly gone', 'the chain has broken.'],
      ['Light rattle from below', 'the guide has worn.'],
    ],
  },
  pumpguide: {
    name: 'Oil Pump Chain Guide',
    material: 'Plastic with a leaf spring',
    what: 'A narrow strip beside the oil pump chain. A leaf spring presses it lightly against the plates.',
    purpose: 'It keeps the short chain tight without oil pressure and stops it from swinging when the speed changes.',
    note: 'A short chain grows only a little in its life, so a simple spring is enough. The long timing chain needs a tensioner with oil.',
    wear: [
      ['Light clatter at idle', 'the spring has broken.'],
      ['Plastic pieces in the pan', 'the strip has worn through.'],
    ],
  },
  timingcover: {
    name: 'Timing Cover',
    material: 'Die-cast aluminum',
    what: 'The lower front cover. It closes the space of both chains and carries the oil filter, the coolant pump and two belt pulleys.',
    purpose: 'It keeps oil in and dirt out. The crankshaft passes through it in a round seal made of rubber.',
    note: 'The M274 manual shows the oil filter in the same place, at the top of this cover. One casting thus replaces several brackets.',
    wear: [
      ['Oil at the front of the engine', 'a worn shaft seal or an old sealant bead.'],
      ['Coolant at the front', 'the seal of the coolant pump.'],
    ],
  },
  frontcover: {
    name: 'Upper Front Cover',
    material: 'Die-cast aluminum',
    what: 'A cover in front of the two camshaft wheels, above the timing cover. It carries the two solenoids.',
    purpose: 'It closes the front of the cylinder head and keeps the oil inside that the chain throws off the wheels.',
    note: 'It can be taken off alone, so the chain and the adjusters can be reached while the lower cover stays on.',
    wear: [
      ['Oil runs down the front', 'an old sealant bead.'],
      ['Oil at the solenoids', 'a hard rubber ring.'],
    ],
  },
  camsolenoids: {
    name: 'Cam Adjuster Solenoids',
    material: 'Steel and plastic',
    what: 'Two round magnets in the front cover, one in front of each camshaft. Each has a short pin in its middle.',
    purpose:
      'The pin pushes the oil valve in the middle of the adjuster. This decides to which chambers the oil flows.',
    note: 'The engine computer switches the current 150 times per second on the M274. The share of time with current sets the position.',
    wear: [
      ['Fault code for the camshaft', 'a magnet without current or a stuck pin.'],
      ['Oil in the plug', 'oil creeps through the magnet along the wire.'],
    ],
  },
  oilcap: {
    name: 'Oil Filler Cap',
    material: 'Plastic with a rubber seal',
    what: 'The black cap on the cover above the intake camshaft. A quarter of a turn opens it.',
    purpose: 'Fresh oil goes in here. The cap must seal well, because the engine is under a slight vacuum inside.',
    note: 'A leaking cap lets in air that no sensor has measured. The mixture then gets too lean and the idle too rough.',
    wear: [
      ['Rough idle and a whistling sound', 'the seal leaks.'],
      ['White paste under the cap', 'water from many short trips.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
