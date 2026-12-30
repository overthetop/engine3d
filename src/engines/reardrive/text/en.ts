import type { RearDriveText } from '../catalog';
import { wiring } from './wiring/en';

const text: RearDriveText = {
  name: 'Tesla Rear Drive Unit',
  tagline:
    'Modelled on the rear axle drive of the Model 3 and Model Y: an oil-cooled motor, gears and inverter in one row.',
  specs: [
    ['Peak power', '200 kW'],
    ['Peak torque', '400 Nm'],
    ['Top speed', '18,000 rpm'],
    ['Poles / slots', '6 / 54'],
    ['Gear ratio', '9.04 : 1'],
  ],
  subsystems: { all: 'All', rotating: 'Rotor & gears', topend: 'Stator', fuel: 'Electronics', block: 'Housing & oil' },
  noteTitle: 'In this drive unit',
  primer: {
    title: 'From battery to wheels',
    steps: [
      [
        'Switching.',
        '24 silicon carbide modules turn the direct current of the battery into three alternating currents.',
      ],
      ['Field.', 'The currents flow through 54 slots of the stator and make a magnetic field that turns.'],
      ['Pull.', 'The field pulls the magnets of the rotor along, and the iron between them as well.'],
      ['Gears.', 'Two pairs of gears slow the rotor down nine times and raise its torque by the same factor.'],
    ],
    noteTitle: 'Why oil flows through this motor',
    note: 'Most motors carry their heat outward to a water jacket. Here oil runs through the steel of the stator itself, sprays onto the copper and flows through the rotor. That lets a small motor give 200 kW.',
    hint: 'Turn on X-ray and Run to see the field in red and blue, the oil in gold, and the currents in the three bars.',
  },
  parts: {
    gearcase: {
      name: 'Gear Housing',
      material: 'Die-cast aluminum, rubber bushings',
      what: 'The central casting. The motor is bolted to one side of it, and gears turn inside. Two arms with rubber bushings hold it in the car.',
      purpose:
        'It keeps the three shafts in line and leads the forces of motor and gears into the car. Oil pump, filter and heat exchanger are bolted to its lower edge.',
      note: 'Everything else hangs on this one part: motor on one side, inverter on the other. The other electric drive on this page carries its inverter on top of the motor instead.',
      wear: [
        ['Thump when you press or release the pedal', 'worn rubber bushings.'],
        ['Oil along the joint', 'failed sealant or loose bolts.'],
      ],
    },
    motorcase: {
      name: 'Motor Housing',
      material: 'Die-cast aluminum',
      what: 'A plain barrel around the stator. Thin ribs cross on its outside like a net, and a ring of bolts ties it to the gear housing.',
      purpose:
        'It holds the stator still against the full 400 Nm and closes the oil channels from outside. The crossed ribs stiffen it in every direction, which also keeps it quiet.',
      note: 'There are no coolant channels in this wall, because oil inside the stator does the cooling. That makes the housing thinner and simpler than one with a water jacket.',
      wear: [
        ['Oil film below the motor', 'a failed seal at one end of the barrel.'],
        ['Loud whine at one speed', 'loose bolts let the housing vibrate.'],
      ],
    },
    endcover: {
      name: 'Motor End Cover',
      material: 'Die-cast aluminum, steel bolts',
      what: 'The domed cover at the free end of the motor. Its ribs fork on their way to the rim, and an arm carries the third mount.',
      purpose:
        'It holds the rear bearing of the rotor and part of the weight of the unit. The round lid in the middle covers the position sensor.',
      note: 'With three mounts far apart, the unit resists twisting well. That matters here, because the full torque arrives within a fraction of a second after you press the pedal.',
      wear: [
        ['Hum from this end of the motor', 'a worn bearing seat.'],
        ['Oil at the round lid', 'a failed sealing ring.'],
      ],
    },
    stator: {
      name: 'Stator Core',
      material: 'Stacked electrical steel sheets',
      what: 'The iron part that stands still around the rotor. It has 54 slots for copper inside, and 54 small channels for oil near its outside.',
      purpose:
        'It leads the magnetic field to the rotor, and its teeth take the turning force. Oil enters at the groove in the middle and flows through the channels to both ends.',
      note: 'The oil touches the steel right where heat arises. The stator is only 225 mm across and 134 mm long, about the size of a cooking pot.',
      wear: [
        ['Reduced power on long climbs', 'oil channels blocked by dirt or old oil.'],
        ['High whine that changes with speed', 'often normal, but louder than before means a loose core.'],
      ],
    },
    windings: {
      name: 'Windings',
      material: 'Round enameled copper wire, cord, paper',
      what: 'Bundles of thin round copper wire that run through the slots and bend over at both ends. Cord ties them together, and resin makes them hard.',
      purpose:
        'They carry the three currents that make the turning field. Three thick ends in orange sleeves lead to the inverter. Oil sprays onto the bends, the hottest place in the motor.',
      note: 'Many thin wires suffer less from the fast currents at high speed than a few thick bars. The other electric drive on this page uses flat hairpins, as newer versions of this motor do too.',
      wear: [
        ['Sudden loss of drive with a fault message', 'a short circuit between two wires.'],
        ['Slowly falling insulation value', 'enamel aged by heat and vibration.'],
      ],
    },
    oilrings: {
      name: 'Oil Spray Rings',
      material: 'Heat-resistant plastic',
      what: 'Two light plastic rings, one at each end of the stator. Small nozzles all around point inward at the copper.',
      purpose:
        'They catch the oil that leaves the channels of the stator and spray it evenly onto the ends of the windings. From there it drips down and returns to the pump.',
      note: 'Plastic does not conduct, so it can sit close to copper under high voltage. Without these rings the oil would run down one side and leave the upper windings dry.',
      wear: [
        ['Overheating warning in spite of enough oil', 'clogged nozzles.'],
        ['Pieces of plastic in the filter', 'a cracked ring.'],
      ],
    },
    rotor: {
      name: 'Rotor Core',
      material: 'Stacked electrical steel sheets',
      what: 'The iron drum that turns inside the stator. It is built from four short stacks, and wide slots under its surface hold the magnets.',
      purpose:
        'It leads the field of the magnets across an air gap of only 0.7 mm. The pull on its rim is the torque of the motor.',
      note: 'About half the work is done by plain iron: the slots leave paths that line up with the field by themselves. Each stack is turned 1.67° further than the last, for a smooth start.',
      wear: [
        ['Scraping noise', 'the rotor touches the stator, usually after a bearing failure.'],
        ['Vibration that grows with speed', 'the rotor is out of balance.'],
      ],
    },
    magnets: {
      name: 'Permanent Magnets',
      material: 'Neodymium, iron and boron',
      what: 'Forty-eight flat magnets, two in a wide V at each of the six poles, in four stacks. Each one is glued together from thin slices.',
      purpose:
        'They give the rotor a strong field that needs no current, so the motor wastes little energy in steady driving. The field of the stator pulls them along.',
      note: 'Thin slices with glue between them stop stray currents, which would heat a solid magnet. Too much heat weakens a magnet for good, so oil cools the rotor from inside.',
      wear: [
        ['Less torque after severe overheating', 'the magnets have lost part of their strength for good.'],
        ['Rattle or damage inside the motor', 'a cracked magnet has come loose.'],
      ],
    },
    shaft: {
      name: 'Rotor Shaft & First Gear',
      material: 'Hardened alloy steel, aluminum end discs',
      what: 'A wide hollow shaft, 70 mm thick inside the rotor. A gear with 31 slanted teeth is cut into one end.',
      purpose:
        'It passes the torque of the rotor to the gears. Oil flows through its center, takes heat from the magnets, and is thrown from small holes onto the windings.',
      note: 'At 18,000 rpm the rim of the rotor moves at about 500 km/h. The small holes in the end discs were drilled to balance it. The diesel on this page stops at a quarter of that speed.',
      wear: [
        ['Whine under load', 'worn or pitted teeth on the first gear.'],
        ['Clicking when the pull changes direction', 'too much play in the gears.'],
      ],
    },
    bearings: {
      name: 'Rotor Bearings',
      material: 'Steel races, ceramic balls, brass cages',
      what: 'Three ball bearings: one at each end of the motor and one behind the first gear. A copper ring with fine bristles sits beside the rear one.',
      purpose:
        'They keep the rotor in the middle of its air gap, which is thinner than a credit card. The bristles lead stray voltage from the shaft to the housing.',
      note: 'Early drive units of this kind often needed new bearings, because the inverter sent small sparks through them. Ceramic balls do not conduct, which solves the problem.',
      wear: [
        ['Hum or growl that rises with speed', 'worn races, often with fine ripples burned in by stray current.'],
        ['Metal dust in the oil', 'a bearing is breaking up.'],
      ],
    },
    resolver: {
      name: 'Rotor Position Sensor',
      material: 'Electrical steel, copper coils',
      what: 'A steel disc with three waves on the end of the shaft. It turns inside a fixed ring with twelve small coils.',
      purpose:
        'The waves change the signal of the coils. From this the inverter knows the angle of the rotor at every moment and can place the field just ahead of it.',
      note: 'There is one wave for each pair of poles, so the signal repeats exactly as often as the current. The sensor has no contacts and nothing in it wears out.',
      wear: [
        ['Jerking or no drive at all', 'a broken wire or loose plug at the sensor.'],
        ['Less power after a repair', 'the zero angle of the sensor was not set again.'],
      ],
    },
    gearcover: {
      name: 'Gear Housing Cover',
      material: 'Die-cast aluminum',
      what: 'The second half of the gear housing. Its outer face has a flat machined frame for the inverter, and an open seat for one wheel shaft.',
      purpose:
        'It holds the outer ends of the shafts and keeps the oil in. The frame also closes the coolant channel of the inverter from below.',
      note: 'An oval tunnel leads through both halves. The copper bars for the motor pass here, close to the gears but sealed off from the oil.',
      wear: [
        ['Oil around the wheel shaft', 'a worn shaft seal.'],
        ['Coolant below the inverter', 'a damaged gasket at the frame.'],
      ],
    },
    countershaft: {
      name: 'Counter Shaft',
      material: 'Case-hardened steel, tapered roller bearings',
      what: 'A hollow shaft with a large gear of 81 teeth and a small one of 24 teeth. It sits between the rotor and the axle.',
      purpose:
        'The large gear is driven by the rotor and turns 2.6 times slower. The small gear passes the power on to the final gear, slower and with more torque.',
      note: 'Slanted teeth run quietly but push sideways. Both gears slant the same way, so their pushes partly cancel out. Without engine noise, the driver would hear even a small fault.',
      wear: [
        ['Whine at one particular speed', 'worn tooth faces.'],
        ['Rumble that follows road speed', 'worn roller bearings.'],
      ],
    },
    differential: {
      name: 'Final Gear & Differential',
      material: 'Hardened steel gears, cast iron cage',
      what: 'The largest gear, with 83 teeth, bolted to a cage. Six bevel gears inside connect it to the two wheel shafts.',
      purpose:
        'It gives the wheels up to about 3,600 Nm. In a bend the outer wheel travels farther, and the bevel gears let it turn faster while both wheels still pull.',
      note: 'Four small bevel gears share the load here, instead of the two in the other electric drive on this page. There is no parking lock on the gears: in Park, electric brakes hold the rear wheels.',
      wear: [
        ['Clunk when starting off', 'too much play in the bevel gears.'],
        ['Howl while coasting', 'a worn final gear or loose bearings.'],
      ],
    },
    baffle: {
      name: 'Oil Shroud',
      material: 'Heat-resistant plastic',
      what: 'A light plastic shell that wraps around the final gear and leaves a gap only where the small gear meets it.',
      purpose:
        'It keeps the big gear from churning through the oil, which would cost range. The oil that the teeth throw off runs along the shell to the bearings above.',
      note: 'A gear that wades through oil works like a stirrer and turns energy into heat. This simple part saves energy on every trip and weighs next to nothing.',
      wear: [
        ['Rattle or scraping near the wheels', 'a loose or broken shroud.'],
        ['Slightly higher consumption', 'too much oil after a service has the same effect as no shroud.'],
      ],
    },
    outputs: {
      name: 'Half Shafts & Joints',
      material: 'Hardened steel, rubber boots',
      what: 'Two shafts that lead to the rear wheels, cut short here. Each starts with a joint under a folded rubber boot.',
      purpose:
        'They carry the torque to the wheels. The joints let the shafts swing and change their length as the wheels move up and down over bumps.',
      note: 'The motor lies beside the axle, not on it, so one shaft runs close past the motor housing. This keeps the whole unit low and leaves room for a trunk above.',
      wear: [
        ['Clicking or shudder at full power', 'a worn joint.'],
        ['Grease on the inside of the wheel', 'a torn rubber boot.'],
      ],
    },
    oilpump: {
      name: 'Electric Oil Pump',
      material: 'Aluminum, steel, plastic plug',
      what: 'A small pump with its own electric motor and electronics, screwed to the gear housing below the motor.',
      purpose:
        'It sends the same few liters of oil round and round: through the filter and heat exchanger, then through stator and rotor, and over the gears.',
      note: 'It runs only as fast as needed, and even while the car stands still. The pump of the diesel hangs on the crankshaft and turns whether oil is needed or not.',
      wear: [
        ['Overheating warning under hard use', 'a weak pump.'],
        ['Buzzing with the car standing', 'normal while the oil is still hot.'],
      ],
    },
    heatexchanger: {
      name: 'Heat Exchanger & Oil Filter',
      material: 'Brazed aluminum plates, steel can, paper',
      what: 'A stack of thin plates on the side, and the black can of the oil filter beside it.',
      purpose:
        'Oil flows between every second pair of plates, coolant between the others. The heat passes through the thin metal without the two ever mixing. The filter holds back metal dust from the gears.',
      note: 'In winter it works the other way round as well: the motor can make heat on purpose, and the coolant carries it to the battery or the cabin.',
      wear: [
        ['Milky oil', 'a leak between the plates lets coolant into the oil.'],
        ['Oil pressure warning', 'a clogged filter.'],
      ],
    },
    phasebars: {
      name: 'Phase Bars & Current Sensors',
      material: 'Copper, orange insulation, iron rings',
      what: 'Three flat copper bars that lead from the inverter past the gears to the motor. Black iron rings enclose two of them.',
      purpose:
        'They carry the three alternating currents, at full power many hundreds of amperes. The rings measure the current without touching the bar.',
      note: 'Two sensors are enough for three bars: the currents always add up to zero, so the control board works out the third one. In X-ray you can see them pulse.',
      wear: [
        ['Fault message and reduced power', 'a failed current sensor.'],
        ['Scorched marks at a screw', 'a loose connection that heats up under load.'],
      ],
    },
    invertercase: {
      name: 'Inverter Housing',
      material: 'Die-cast aluminum',
      what: 'The flat tray on the end of the gear housing. Its floor has 240 oval pins underneath, washed by coolant.',
      purpose:
        'It carries the electronics and takes away their heat. The pins sit exactly below the power modules and give the coolant more surface to touch.',
      note: 'Twelve bolts hold it, and a gasket that may be used only once. The whole inverter can be changed without opening the motor or the gears.',
      wear: [
        ['Insulation warning after rain or washing', 'water has passed a seal or the vent.'],
        ['Power falls soon after setting off', 'too little coolant, or air trapped at the pins.'],
      ],
    },
    sicmodules: {
      name: 'Silicon Carbide Modules',
      material: 'Silicon carbide chips, copper, black resin',
      what: 'Twenty-four small black modules in two rows. For each phase, four side by side connect to plus and four to minus.',
      purpose:
        'They switch the battery voltage on and off thousands of times a second. The length of the pulses shapes the three smooth currents for the motor. When you brake, they send current back.',
      note: 'Silicon carbide loses far less energy in switching than ordinary silicon. This type of car was the first to use it in large numbers, and many small modules spread the heat better than three big ones.',
      wear: [
        ['Sudden stop with a fault message', 'a module has failed and the inverter has shut down.'],
        ['Faults only when hot', 'a poor thermal joint below a module.'],
      ],
    },
    busbars: {
      name: 'Inverter Busbars',
      material: 'Copper sheet, insulating film',
      what: 'Two thin copper sheets, one above the other with orange film between them, and three wide bars that lead to the phase bars.',
      purpose:
        'The sheets bring plus and minus from the capacitor to all 24 modules. The wide bars collect the current of each phase and pass it on to the motor.',
      note: 'The current in the two sheets flows in opposite directions, so their magnetic fields cancel out. That prevents voltage spikes, which could destroy the modules.',
      wear: [
        ['Reduced power and a smell of burning', 'an overheated welded joint.'],
        ['Insulation warning', 'damaged film between the sheets.'],
      ],
    },
    capacitor: {
      name: 'DC Capacitor',
      material: 'Metal-coated plastic film, copper terminals',
      what: 'The long black block beside the modules, with a row of copper terminals. It stores 550 µF at up to 430 V.',
      purpose:
        'It delivers the sharp pulses of current that the modules need, so that the battery and its long cables see only a steady flow.',
      note: 'It smooths electric current as a flywheel smooths the strokes of an engine. After switching off it stays charged, so it must be discharged before anyone works here.',
      wear: [
        ['Whistling and falling power', 'an aged capacitor that has lost part of its capacity.'],
        ['Fault right after switching on', 'the voltage does not build up as expected.'],
      ],
    },
    controlboard: {
      name: 'Control Board',
      material: 'Fiberglass circuit board, copper tracks',
      what: 'The green board above the modules. The processor sits on the plain side, and six drivers with small transformers sit right above the modules they switch.',
      purpose:
        'It reads the pedal, the rotor angle and the currents, and works out the best field thousands of times a second. Each driver switches four modules at the same instant.',
      note: 'Its odd outline leaves room for the capacitor and the bolts. Nearly everything is on this single board, which saves plugs and cables that could fail.',
      wear: [
        ['Several unrelated fault messages', 'moisture or corrosion at the plug.'],
        ['Drive cannot be switched on', 'a failed board or interrupted software update.'],
      ],
    },
    invertercover: {
      name: 'Inverter Lid',
      material: 'Cast aluminum, rubber seal',
      what: 'The dark lid with the yellow warning sign. Its ribs spread like a fan from the corner with the vent.',
      purpose:
        'It closes the electronics against water, dust and radio noise. The vent balances the air pressure as the inside warms up and cools down.',
      note: 'Behind this lid there are 350 V, which can kill. Only trained people may open it, after disconnecting the battery and checking that no voltage is left.',
      wear: [
        ['Condensation under the lid', 'a blocked vent or damaged seal.'],
        ['Radio interference', 'a poor contact between lid and housing.'],
      ],
    },
    connectors: {
      name: 'High-Voltage Cables & Plug',
      material: 'Copper, orange silicone insulation',
      what: 'Two thick orange cables from the battery with their plug, and a small black plug for signals and 12 V.',
      purpose:
        'The orange cables bring in up to about 600 A of direct current, and take it back when the car brakes. The black plug connects the inverter to the rest of the car.',
      note: 'Orange always means high voltage in a car. A small explosive charge can cut the battery off within thousandths of a second after a crash.',
      wear: [
        ['Insulation warning', 'a chafed cable or water in the plug.'],
        ['Melted plastic at the plug', 'a loose contact that has overheated.'],
      ],
    },
    coolant: {
      name: 'Coolant Hoses',
      material: 'Rubber with fabric, steel clamps',
      what: 'Three hoses: one to the inverter, one from there down to the heat exchanger, and one back to the radiator.',
      purpose:
        'They carry coolant past the electronics first and then past the oil. Being flexible, they allow for the movement of the unit in its rubber mounts.',
      note: 'Coolant never enters the motor or the gears: only oil does. That is why this drive needs just three hoses, and a leak cannot reach the windings.',
      wear: [
        ['Coolant puddle under the car', 'a hardened hose or loose clamp.'],
        ['Gurgling after a repair', 'air was left in the circuit.'],
      ],
    },
    harness: {
      name: 'Drive Wiring Harness',
      material: 'Copper wires, ribbed plastic conduit, sealed plugs',
      what: 'The bundle of thin wires that joins the inverter with the sensors, the oil pump and the car. It starts at the black plug on top of the inverter, runs along the motor to its end cover, and passes under it to the pump.',
      purpose:
        'It carries signals and 12 V, never high voltage. The thick orange cables have a way of their own, because their fast-changing current would disturb the weak signals. Conduit keeps the wires clear of edges and hot metal.',
      note: 'There are only a few outside wires, because the current, voltage and module sensors sit right beside the control board. The diesel on this page needs a much larger harness for its injectors and exhaust.',
      wear: [
        ['Drive drops out over bumps', 'a chafed wire or a loose pin, often at the position sensor.'],
        ['Several sensors failing at once', 'a broken shared ground wire, or water in the black plug.'],
        ['Green crust on the pins', 'water has passed a damaged plug seal.'],
      ],
    },
  },
  wiring,
};

export default text;
