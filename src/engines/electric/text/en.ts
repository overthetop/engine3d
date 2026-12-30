import type { ElectricText } from '../catalog';
import { wiring } from './wiring/en';

const text: ElectricText = {
  name: 'Electric Car Drive Unit',
  tagline: 'Motor, power electronics and gears of an electric car in one housing.',
  specs: [
    ['Peak power', '150 kW'],
    ['Peak torque', '310 Nm'],
    ['Top speed', '16,000 rpm'],
    ['Poles / slots', '8 / 48'],
    ['Gear ratio', '10.13 : 1'],
  ],
  subsystems: { all: 'All', rotating: 'Rotor & gears', topend: 'Stator', fuel: 'Electronics', block: 'Housing' },
  noteTitle: 'Electric drive',
  primer: {
    title: 'How an electric drive turns',
    steps: [
      ['Switching.', 'The inverter turns direct current from the battery into three alternating currents.'],
      ['Field.', 'The three currents peak one after another, so the magnetic field of the stator moves in a circle.'],
      ['Pull.', 'The magnets in the rotor are drawn after the field and turn in step with it.'],
      ['Gears.', 'Two pairs of gears slow the rotor down about ten times and raise its torque by the same factor.'],
    ],
    noteTitle: 'Why there is no gear lever',
    note: 'The motor gives its full 310 Nm from standstill and still runs at 16,000 rpm. That range covers every road speed, so one fixed ratio is enough. For reverse, the field simply turns the other way.',
    hint: 'Turn on X-ray and Run to see the field: red teeth are north poles, blue teeth are south poles.',
  },
  parts: {
    housing: {
      name: 'Motor Housing',
      material: 'Die-cast aluminum',
      what: 'The main casting. Its round barrel surrounds the motor, and the flat wall at one end is also one half of the gear housing.',
      purpose:
        'It holds the stator still against the full motor torque, keeps all three shafts in line, and passes the forces through rubber mounts to the car. The barrel also closes the coolant channels from outside.',
      note: 'The diesel block has to contain burning gas at 160 bar or more. Here nothing burns, so thin aluminum is enough, and its ribs are there for stiffness and low noise.',
      wear: [
        ['Coolant level falls without a visible leak', 'a cracked housing or failed seal at the cooling jacket.'],
        ['Thump when you press or release the pedal', 'worn rubber mounts.'],
      ],
    },
    jacket: {
      name: 'Cooling Jacket',
      material: 'Aluminum sleeve, rubber seals',
      what: 'A sleeve between stator and housing. Eight channels with small pins run around its outside, and coolant flows through them.',
      purpose:
        'The stator is pressed into the sleeve, so heat from copper and iron crosses a tight metal joint into the coolant. The pins stir the flow and add surface.',
      note: 'The diesel turns more than half of its fuel into heat. This motor loses only about 5 % at its best, but its magnets and insulation tolerate far less heat than an engine block.',
      wear: [
        ['Reduced power on long climbs', 'poor coolant flow, often from trapped air or a weak pump.'],
        ['Insulation warning on the dashboard', 'coolant has passed a seal and reached the windings.'],
      ],
    },
    stator: {
      name: 'Stator Core',
      material: 'Stacked electrical steel, 0.3 mm sheets',
      what: 'The iron part that stands still around the rotor. Hundreds of thin steel sheets form a tube with 48 slots on the inside.',
      purpose:
        'It guides the magnetic field of the windings to the rotor. The teeth between the slots take the turning force, and pass it through the jacket to the housing.',
      note: 'The field goes through up to 1,067 cycles a second. In solid iron that would cause strong stray currents and heat. Thin sheets with an insulating coat keep them small.',
      wear: [
        ['High whine that changes with speed', 'often normal, but louder than before means a loose core.'],
        ['One hot spot in the motor', 'damaged insulation between the sheets.'],
      ],
    },
    windings: {
      name: 'Hairpin Windings',
      material: 'Flat enameled copper, paper slot liners',
      what: 'Stiff copper bars bent like hairpins. They are pushed through the slots from one end, then twisted and welded in pairs at the other.',
      purpose:
        'They carry the three currents that make the field. The bars form three groups, one per phase, spread evenly around the stator. Oil from the hollow shaft cools their ends.',
      note: 'Flat bars fill a slot far better than round wire, so more copper fits and less heat arises. The windings do the work of pistons, but nothing in them moves.',
      wear: [
        ['Sudden loss of drive with a fault message', 'a short circuit between two windings.'],
        ['Slowly falling insulation value', 'aged enamel after years of heat and vibration.'],
      ],
    },
    rotor: {
      name: 'Rotor Core',
      material: 'Stacked electrical steel',
      what: 'The iron drum that turns inside the stator. It is built from six short stacks, and slots under its surface hold the magnets.',
      purpose:
        'It leads the field of the magnets outward, across an air gap of only 0.8 mm. The pull on its rim, all the way round, is the torque of the motor.',
      note: 'Each stack is turned 1.25° further than the last. This evens out the pull of the stator teeth, so the motor starts smoothly. The V-twin gives two separate pushes in two turns.',
      wear: [
        ['Scraping noise', 'the rotor touches the stator, usually after a bearing failure.'],
        ['Vibration that grows with speed', 'the rotor is out of balance.'],
      ],
    },
    magnets: {
      name: 'Permanent Magnets',
      material: 'Neodymium, iron and boron, nickel-plated',
      what: 'Ninety-six flat blocks in the slots of the rotor. Two rows form a V at each of the eight poles, with north and south taking turns.',
      purpose:
        'They give the rotor a strong field of its own that needs no current. The field of the stator pulls them along, so the rotor turns exactly in step.',
      note: 'The V shape does two jobs. It gathers the field at the pole, and it leaves iron paths that the stator can pull on as well. That adds torque and saves costly magnets.',
      wear: [
        ['Less torque after severe overheating', 'the magnets have lost part of their strength for good.'],
        ['Rattle or damage inside the motor', 'a cracked magnet has come loose.'],
      ],
    },
    shaft: {
      name: 'Rotor Shaft & First Gear',
      material: 'Hardened alloy steel, aluminum end discs',
      what: 'A hollow shaft through the middle of the rotor. A gear with 23 teeth is cut into one end, and two discs hold the core together.',
      purpose:
        'It takes the torque from the rotor core and gives it to the gears. Oil flows through the hollow center, cools the rotor, and is thrown from small holes onto the windings.',
      note: 'At 16,000 rpm the smallest imbalance matters. The small holes near the rims of the discs were drilled to correct it. The diesel stops at about a third of that speed.',
      wear: [
        ['Whine under load', 'worn or pitted teeth on the first gear.'],
        ['Clicking when the pull changes direction', 'too much play in the gears.'],
      ],
    },
    bearings: {
      name: 'Rotor Bearings',
      material: 'Steel races, ceramic balls, brass cages',
      what: 'Three ball bearings, one at each end of the motor and one behind the first gear, and a copper ring with fine bristles.',
      purpose:
        'They hold the rotor exactly in the middle of its narrow air gap. The bristle ring leads stray voltage from the shaft to the housing.',
      note: 'The fast switching of the inverter can send tiny sparks through a bearing. Ceramic balls do not conduct, and the ring offers an easier path. A combustion engine does not have this problem.',
      wear: [
        ['Hum or growl that rises with speed', 'worn races, often with fine ripples burned in by stray current.'],
        ['Metal dust in the oil', 'a bearing is breaking up.'],
      ],
    },
    resolver: {
      name: 'Rotor Position Sensor',
      material: 'Electrical steel, copper coils',
      what: 'A steel disc with four gentle waves on the end of the shaft. It turns inside a fixed ring with twelve small coils.',
      purpose:
        'The waves change the signal of the coils as the disc turns. From this the inverter knows the angle of the rotor at every moment, and can place the field just ahead of it.',
      note: 'It does the job of the crankshaft sensor in the diesel, but must be far more exact. A small error in the angle already costs torque and range.',
      wear: [
        ['Jerking or no drive at all', 'a broken wire or loose plug at the sensor.'],
        ['Less power after a repair', 'the zero angle of the sensor was not set again.'],
      ],
    },
    endcover: {
      name: 'End Cover',
      material: 'Die-cast aluminum, steel bolts',
      what: 'The ribbed cover on the free end of the motor. The round black cap in its center protects the position sensor.',
      purpose:
        'It carries one of the rotor bearings and closes the motor against water and dust. The ribs keep the bearing seat stiff, so the air gap stays even.',
      note: 'The diesel has a timing drive on its free end, with belt, pulleys and pump. This motor has no camshafts to drive, so a plain cover is all it needs.',
      wear: [
        ['Oil or moisture at the rim', 'a failed sealing ring.'],
        ['Hum from this end of the motor', 'a worn bearing seat.'],
      ],
    },
    gearcase: {
      name: 'Gear Housing Cover',
      material: 'Die-cast aluminum',
      what: 'The outer half of the gear housing. It has seats for three shafts, a seal around the wheel shaft, and plugs for filling and draining.',
      purpose:
        'It holds the outer ends of the shafts against the forces that push the gears apart, and it keeps the oil in. The ribs lead these forces to the bolts at the rim.',
      note: 'Without engine noise to hide it, every whine from the gears can be heard in the car. The ribs are placed to keep the large flat face from ringing like a drum.',
      wear: [
        ['Oil around the wheel shaft', 'a worn shaft seal.'],
        ['Oil along the joint', 'failed sealant or loose bolts.'],
      ],
    },
    reduction: {
      name: 'Counter Shaft',
      material: 'Case-hardened steel, tapered roller bearings',
      what: 'A shaft with a large gear of 67 teeth, a small gear of 21 teeth, and the slotted wheel of the parking lock between them.',
      purpose:
        'The large gear takes power from the rotor and turns at about a third of its speed. The small gear passes it on, slower and with more torque, to the axle.',
      note: 'Slanted teeth roll into contact gradually, which keeps them quiet, but they also push the shaft sideways. The two gears slant the same way, so their pushes partly cancel out.',
      wear: [
        ['Whine at one particular speed', 'worn tooth faces.'],
        ['Rumble that follows road speed', 'worn roller bearings.'],
      ],
    },
    differential: {
      name: 'Final Gear & Differential',
      material: 'Hardened steel gears, cast iron cage',
      what: 'The largest gear, with 73 teeth, bolted to a cage. Four bevel gears inside the cage connect it to the two wheel shafts.',
      purpose:
        'It gives the wheels up to about 3,100 Nm. In a bend the outer wheel travels farther, and the bevel gears let it turn faster while both wheels still pull.',
      note: 'The two gear stages together give 10.13 : 1. Any car with one driven axle needs a differential, electric or not. In the diesel car it sits in the separate gearbox.',
      wear: [
        ['Clunk when starting off', 'too much play in the bevel gears.'],
        ['Howl while coasting', 'a worn final gear or loose bearings.'],
      ],
    },
    parklock: {
      name: 'Parking Lock',
      material: 'Forged steel pawl, electric actuator',
      what: 'A lever with one tooth beside the slotted wheel on the counter shaft. A small electric motor on top of the housing moves it.',
      purpose:
        'In Park the motor pushes a cone under the lever, and its tooth drops into a slot. That blocks the gears and the wheels. A spring waits if a tooth is in the way.',
      note: 'A parked car with a combustion engine can be held by a gear, because compression resists turning. A motor without current turns almost freely, so this drive needs a real lock.',
      wear: [
        ['Car rolls a little after you choose Park', 'normal up to the next slot. Use the parking brake on hills.'],
        ['Ratcheting noise', 'the lock was engaged while the car was still rolling.'],
      ],
    },
    outputs: {
      name: 'Wheel Shafts',
      material: 'Hardened steel, rubber damper',
      what: 'A short shaft on the gear side and a long one that runs past the motor. Each ends in a cup for a sliding joint.',
      purpose:
        'They carry torque from the differential to the joints of the drive shafts, which follow the wheels up and down. The bracket at the motor supports the long shaft.',
      note: 'The long shaft makes both drive shafts equally long. With unequal ones, the strong torque from standstill would pull the steering to one side.',
      wear: [
        ['Clicking in tight bends', 'a worn joint, often after a torn rubber boot.'],
        ['Hum near the bracket', 'worn support bearing.'],
      ],
    },
    oilpump: {
      name: 'Oil Pump, Filter & Cooler',
      material: 'Aluminum, steel plates, paper filter',
      what: 'A small electric pump below the motor, with a screw-in filter beside it and a cooler made of stacked steel plates.',
      purpose:
        'The pump sends oil to the gears, through the rotor shaft and onto the ends of the windings. In the cooler, the oil gives its heat to the coolant.',
      note: 'The pump runs only as fast as needed, which saves range. The pump of the diesel is tied to the crankshaft and always turns. This oil never meets soot or fuel and stays clean for years.',
      wear: [
        ['Overheating warning under hard use', 'a weak pump or clogged filter.'],
        ['Milky oil', 'a leak inside the cooler lets coolant into the oil.'],
      ],
    },
    busbars: {
      name: 'Phase Bars & Current Sensors',
      material: 'Copper bars, plastic insulation',
      what: 'Three copper bars that lead from the power modules down into the motor. Each passes through a black ring that measures its current.',
      purpose:
        'They carry up to several hundred amperes over the shortest possible way. The sensors tell the control board how much current really flows, thousands of times a second.',
      note: 'With the inverter on top of the motor, no long cables are needed between them. That saves copper and keeps radio noise inside the metal housing.',
      wear: [
        ['Fault message and reduced power', 'a failed current sensor.'],
        ['Scorched marks at a screw', 'a loose connection that heats up under load.'],
      ],
    },
    invertercase: {
      name: 'Inverter Housing',
      material: 'Die-cast aluminum',
      what: 'The tray on top of the motor that holds the power electronics. Coolant flows through its floor, below the power modules.',
      purpose:
        'It takes heat out of the electronics, keeps water away from high voltage, and shields the car radio from the fast switching inside.',
      note: 'The coolant comes here first and goes to the motor afterwards, because the electronics must stay cooler. On the diesel, the engine controller needs no liquid cooling at all.',
      wear: [
        ['Insulation warning after rain or washing', 'water has passed a seal or the vent.'],
        ['Power falls soon after setting off', 'blocked coolant channels under the modules.'],
      ],
    },
    powermodules: {
      name: 'Power Modules',
      material: 'Silicon carbide chips on ceramic and copper',
      what: 'Three flat black blocks, one for each phase. Each holds an upper and a lower switch made of small chips.',
      purpose:
        'They switch the battery voltage on and off about 10,000 times a second. By varying the length of the pulses, they shape a smooth alternating current for the motor.',
      note: 'They replace the injectors and the throttle: the pedal changes only how long the switches stay closed. When you brake, the same switches send current back to the battery.',
      wear: [
        ['Sudden stop with a fault message', 'a switch has failed and the inverter has shut down.'],
        ['Faults only when hot', 'cracked solder or a poor thermal joint under a module.'],
      ],
    },
    capacitor: {
      name: 'DC Capacitor',
      material: 'Metal-coated plastic film, copper terminals',
      what: 'The large black block behind the power modules, between them and the battery. Two dark rings on its input hold back electrical noise.',
      purpose:
        'It stores a little energy right beside the switches and delivers their sharp current pulses. The battery and its long cables then see only a steady current.',
      note: 'It does for current what a flywheel does for a piston engine: it evens out the pulses. It stays charged after switching off and has to be discharged before any work.',
      wear: [
        ['Whistling and falling power', 'an aged capacitor that has lost part of its capacity.'],
        ['Fault right after switching on', 'the voltage does not build up as expected.'],
      ],
    },
    controlboard: {
      name: 'Control Board',
      material: 'Fiberglass circuit board, copper tracks',
      what: 'The green board above the power modules. It holds the processor in the middle and six switch drivers along one edge.',
      purpose:
        'It reads the pedal, the rotor angle and the currents, works out the best field, and tells every switch when to close. Small transformers keep the high voltage away from the processor.',
      note: 'The diesel controller decides once per injection. This board corrects the current thousands of times a second, so it can stop a spinning wheel before you notice.',
      wear: [
        ['Several unrelated fault messages', 'moisture or corrosion at the plug.'],
        ['Drive cannot be switched on', 'a failed board or interrupted software update.'],
      ],
    },
    invertercover: {
      name: 'Inverter Lid',
      material: 'Cast aluminum, rubber seal',
      what: 'The ribbed lid with the yellow warning sign. A seal runs around its rim, and a small vent lets air pass but no water.',
      purpose:
        'It closes the electronics against water, dust and radio noise. The vent balances the air pressure as the inside warms up and cools down.',
      note: 'Behind this lid there are 400 V, which can kill. Only trained people may open it, after disconnecting the battery and checking that no voltage is left. The covers of the other engines hide only hot oil.',
      wear: [
        ['Condensation under the lid', 'a blocked vent or damaged seal.'],
        ['Radio interference', 'a poor contact between lid and housing.'],
      ],
    },
    connectors: {
      name: 'High-Voltage Cables & Plug',
      material: 'Copper, orange silicone insulation',
      what: 'Two thick orange cables from the battery with their plug, and a small black plug on the front for signals and 12 V.',
      purpose:
        'The orange cables bring in up to about 400 A of direct current. The black plug connects the drive to the other controllers of the car.',
      note: 'Orange always means high voltage in a car. The plug contains a safety contact: when it is pulled, the battery is cut off. These cables take the place of the fuel line.',
      wear: [
        ['Insulation warning', 'a chafed cable or water in the plug.'],
        ['Melted plastic at the plug', 'a loose contact that has overheated.'],
      ],
    },
    coolant: {
      name: 'Coolant Hoses',
      material: 'Rubber with fabric, steel clamps',
      what: 'Three hoses: one from the radiator to the inverter, one from there down to the motor, and one back to the radiator.',
      purpose:
        'They carry coolant through both circuits one after the other. Being flexible, they allow for the movement of the drive in its rubber mounts.',
      note: 'The coolant stays at about 65 °C, well below the 90 °C of the diesel. In winter a heat pump can use this warmth for the cabin.',
      wear: [
        ['Coolant puddle under the car', 'a hardened hose or loose clamp.'],
        ['Gurgling after a repair', 'air was left in the circuit.'],
      ],
    },
    harness: {
      name: 'Drive Wiring Harness',
      material: 'Copper wires, ribbed plastic conduit, sealed plugs',
      what: 'The bundle of thin wires that joins the inverter with the sensors, the oil pump, the parking lock and the car. It starts at the black plug on the front and runs along one side.',
      purpose:
        'It carries signals and 12 V, never high voltage. The thick orange cables have a way of their own, because their fast-changing current would disturb the weak signals. Conduit keeps the wires clear of edges and moving parts.',
      note: 'Nothing here has to time a spark or an injection, so the harness is shorter than that of the diesel. One sensor counts more than all others: without the rotor angle, the motor cannot turn.',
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
