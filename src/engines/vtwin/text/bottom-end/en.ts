import type { VTwinText } from '../../catalog';

export const bottomEnd = {
  rightcase: {
    name: 'Right Crankcase Half',
    material: 'Cast aluminum with steel bearing races',
    what: 'The half on the cam side. It carries the pinion shaft, and its open chest holds camshaft, breather and oil pump drive.',
    purpose:
      'It holds the crankshaft on the right, the tappets and half of each cylinder deck. Bolts at its feet pass the pull of the engine into the frame.',
    note: 'The engine and the gearbox of this motorcycle are two separate units. On the other engines here, one block carries the cylinders; this one is split down the middle.',
    wear: [
      ['Oil weeps along the joint', 'old sealant or a scratched face.'],
      ['Rumble that follows engine speed', 'a worn bearing race in the case.'],
    ],
    service: ['S&S seals the joint with Three Bond 1194. Keep the sealant out of the oil passages.'],
  },
  leftcase: {
    name: 'Left Crankcase Half',
    material: 'Cast aluminum with steel bearing races',
    what: 'The half on the drive side. Its round face carries the alternator, and behind it sit the two taper bearings of the crankshaft.',
    purpose:
      'It takes the pull of the primary chain. A scraper inside takes oil off the flywheels, so that they do not have to push through it.',
    note: 'The position sensor of the crankshaft sits low at its front, in a hole that older engines of this kind did not have.',
    wear: [
      ['Oil behind the alternator', 'a worn shaft seal.'],
      ['Crankshaft can be moved sideways', 'worn taper bearings or races.'],
    ],
    service: [
      'Gap between flywheel and scraper: 0.008–0.010 in (0.203–0.254 mm).',
      'Endplay of the crankshaft in the taper bearings: 0.001–0.005 in (0.025–0.127 mm).',
    ],
  },
  casebolts: {
    name: 'Crankcase Bolts',
    material: 'Plated steel',
    what: 'Eight bolts that pull the two crankcase halves together around the flywheels.',
    purpose:
      'They keep the halves tight while both pistons push and pull at the crankshaft. Even tension keeps the bearings in line.',
    note: 'They are tightened in the order given by S&S, and the small bolt between the cylinders comes last. It is different on a one-piece block.',
    wear: [
      ['Oil along the seam', 'loose bolts.'],
      ['Crankshaft turns hard after assembly', 'bolts tightened unevenly or in the wrong order.'],
    ],
    service: [
      'Studs and 5/16 inch bolts: 18 ft-lb (24 Nm). The 1/4 inch bolt in the middle: 120 in-lb (14 Nm). Source: flywheel sheet 510-0243.',
      'The owner’s manual of 2021 gives 18–20 ft-lb (24–27 Nm) for 5/16 inch and 12–15 ft-lb (16–20 Nm) for 1/4 inch.',
    ],
  },
  caseplugs: {
    name: 'Plugs & Oil Pressure Switch',
    material: 'Plated steel, brass',
    what: 'The magnetic drain plug at the bottom, the plug of the timing hole on the left, and the oil pressure switch behind the tappets.',
    purpose:
      'The magnet catches steel dust. Through the timing hole you can see the mark on the flywheel. The switch lights a lamp when the oil pressure falls.',
    note: 'Most of the oil is in a separate tank. So little comes out here, but the magnet shows early what goes on inside.',
    wear: [
      ['Steel chips on the magnet', 'wear of gears, rollers or lobes.'],
      ['Oil lamp flickers at idle', 'thin oil, or a worn pump.'],
    ],
    service: [
      'Check the magnet after the first 500 miles.',
      'Do not screw the drain plug in to its stop. S&S asks for a gap of 1/16 inch.',
      'Timing plug: 120 in-lb (14 Nm), with anti-seize.',
    ],
  },
  crank: {
    name: 'Flywheels & Crankpin',
    material: 'Forged steel, pressed together',
    what: 'Two heavy discs on one crankpin. One shaft drives the primary chain, the other the gear chest.',
    purpose:
      'They turn the push of both pistons into rotation, and store enough of it to get past the long gap between two power strokes.',
    note: 'Both rods share one pin, so the engine cannot be balanced fully. The left disc has 32 places for teeth on its rim. Two are left out for the sensor.',
    wear: [
      ['New vibration', 'the discs have shifted on the crankpin.'],
      ['Deep knock at low speed', 'worn rollers at the crankpin.'],
    ],
    service: [
      'Diameter of the flywheels: 8.25 in (209.55 mm).',
      'Runout at the bearing: 0.0005–0.001 in (0.013–0.025 mm), worn 0.006 in (0.152 mm) at most.',
    ],
  },
  rods: {
    name: 'Fork & Blade Rods',
    material: 'Forged steel',
    what: 'Two rods on one crankpin. The lower end of the rear rod is a fork, and the front one runs between its prongs.',
    purpose: 'They pass the force of the pistons to the crankpin. A bronze bushing at the top carries the piston pin.',
    note: 'Because one rod sits inside the other, both cylinders stand in one plane. In the V12 of the tank, the two rods sit side by side instead.',
    wear: [
      ['Knock when you open the throttle', 'play at the lower end.'],
      ['Light rattle at idle', 'a worn bushing at the piston pin.'],
    ],
    service: [
      'Side play at the crankpin: 0.006–0.036 in (0.152–0.914 mm), worn 0.040 in (1.016 mm) at most.',
      'Piston pin in its bushing: 0.0005–0.001 in (0.013–0.025 mm), worn 0.002 in (0.051 mm) at most.',
    ],
  },
  rodbearings: {
    name: 'Crankpin Rollers',
    material: 'Hardened steel in cages',
    what: 'Three rows of steel rollers between the crankpin and the two rods.',
    purpose: 'They roll where other engines slide. So they need only a mist of oil, which the flywheels throw around.',
    note: 'Cars here have thin shells that float on pressed oil. Rollers forgive little oil, but when they fail, the flywheels must be pressed apart.',
    wear: [
      ['Knock from the middle of the engine', 'pitted rollers or crankpin.'],
      ['Steel dust on the drain plug', 'a breaking surface.'],
    ],
    service: ['Clearance at the crankpin: 0.0010–0.0012 in (0.025–0.030 mm), worn 0.0020 in (0.051 mm) at most.'],
  },
  pins: {
    name: 'Piston Pins',
    material: 'Hardened steel, hollow',
    what: 'A hollow pin in each piston, held by a wire clip at both ends.',
    purpose: 'It joins piston and rod, and lets the rod swing. It floats, so it can turn in both and wears evenly.',
    note: 'At full load each pin carries the push of a piston wider than 10 cm. That is more area than in any car engine here.',
    wear: [
      ['Light double knock at idle', 'play in the bushing.'],
      ['Deep groove in the cylinder', 'a clip that came out.'],
    ],
  },
  pistons: {
    name: 'Pistons',
    material: 'Forged aluminum',
    what: 'Two wide pistons with low domes, and flats for the valves in their crowns.',
    purpose:
      'They take the push of the burning gas. The skirt guides them, while the rings seal and pass heat to the cylinder.',
    note: 'Air cooling lets them get hotter than in an engine with water. So they get more room in the bore, and may be heard while cold.',
    wear: [
      ['Rattle that fades as it warms up', 'worn skirts.'],
      ['Loss of power after hard riding in heat', 'a piston that seized.'],
    ],
    service: [
      'Bore: 4 1/8 inch (104.775 mm). Stroke: 4 5/8 inch (117.475 mm).',
      'Clearance in the bore: 0.0020–0.0026 in (0.051–0.066 mm), worn 0.0055 in (0.140 mm) at most.',
    ],
  },
  rings: {
    name: 'Piston Rings',
    material: 'Coated steel',
    what: 'Two thin compression rings and a three-piece oil ring in each piston.',
    purpose: 'The upper two keep the gas above the piston. The lowest one scrapes oil back into the crankcase.',
    note: 'The first miles seat the rings. S&S lets a new engine cool down between short runs, because there is no water to take the heat away.',
    wear: [
      ['Blue smoke', 'worn or stuck oil rings.'],
      ['Oil in the air cleaner', 'gas that gets past the rings.'],
    ],
    service: [
      'Gap of the compression rings: 0.017–0.026 in (0.432–0.660 mm), worn 0.030 in (0.762 mm) at most.',
      'Gap of the oil ring rails: 0.010–0.040 in (0.254–1.016 mm), worn 0.050 in (1.270 mm) at most.',
    ],
  },
  timken: {
    name: 'Taper Roller Bearings',
    material: 'Hardened steel',
    what: 'Two bearings back to back on the left shaft of the flywheels.',
    purpose:
      'They carry the left end of the crankshaft, and also keep it from moving sideways. The cones slope against each other.',
    note: 'A spacer between them sets their play. Cars usually leave the sideways hold to a thin washer.',
    wear: [
      ['Rumble on the drive side', 'pitted rollers.'],
      ['Crankshaft moves in and out', 'too much play.'],
    ],
    service: ['Endplay: 0.001–0.005 in (0.025–0.127 mm).'],
  },
  shaftseal: {
    name: 'Shaft Seal & Spacer',
    material: 'Rubber lip, hardened steel collar',
    what: 'A sealing ring on the left shaft, and the collar on which its lip runs.',
    purpose: 'It keeps the oil of the crankcase away from the alternator and the primary drive, which has its own oil.',
    note: 'If it leaks, the engine can pump oil into the primary drive, or draw oil out of it. Then one level rises while the other falls.',
    wear: [
      ['Oil level in the primary drive changes', 'a worn lip.'],
      ['Seal leaks again soon', 'a groove in the collar.'],
    ],
  },
  pinionbearing: {
    name: 'Right Main Bearing',
    material: 'Steel rollers in a bronze cage',
    what: 'A ring of rollers between the right shaft of the flywheels and a steel race in the crankcase.',
    purpose:
      'It carries the right end of the crankshaft. The shaft can move a little lengthwise in it, as heat stretches the aluminum case.',
    note: 'Races and rollers are fitted to each other by thousandths of an inch. This needs an engine shop, not a new part from the shelf.',
    wear: [
      ['Falling oil pressure when hot', 'wear at the shaft.'],
      ['Rumble on the cam side', 'worn rollers.'],
    ],
    service: ['Clearance: 0.0004–0.0010 in (0.010–0.025 mm), worn 0.0020 in (0.051 mm) at most.'],
  },
  oiljets: {
    name: 'Piston Oil Jets',
    material: 'Brass and steel',
    what: 'Two small nozzles in the crankcase, one below each piston.',
    purpose: 'They spray oil at the underside of the pistons and take heat away, where no cooling air gets to.',
    note: 'Without water, oil does a good part of the cooling. The turbocharged cars on this page have such jets for the same reason.',
    wear: [
      ['A piston seizes on one side', 'a blocked jet.'],
      ['Oil pressure too low at idle', 'a valve in the jet that stays open.'],
    ],
    service: ['Screws: 25 in-lb (2.8 Nm).'],
  },
  studs: {
    name: 'Cylinder Studs',
    material: 'High-strength steel',
    what: 'Eight long studs in the crankcase, four for each cylinder.',
    purpose: 'They reach through the cylinder into the head. So they clamp both against the crankcase at once.',
    note: 'Aluminum grows more than steel as it heats up. The studs are long so that they can stretch with it and keep their grip.',
    wear: [
      ['Oil at the foot of a cylinder', 'a loose stud.'],
      ['Stud comes out with its nut', 'threadlocker missing.'],
    ],
    service: ['Torque: 10 ft-lb (14 Nm), with threadlocker 272.'],
  },
  basegaskets: {
    name: 'Base Gaskets',
    material: 'Coated sheet',
    what: 'A thin gasket and two dowels below each cylinder.',
    purpose:
      'They seal the cylinder against the crankcase, where oil returns from the head. The dowels keep the cylinder in place.',
    note: 'This joint is under oil mist and not under combustion. Still it is a common place for an old engine of this kind to leak.',
    wear: [
      ['Oil at the fins near the bottom', 'a tired gasket.'],
      ['Leak comes back', 'a cylinder that moves because of loose studs.'],
    ],
  },
  cylinders: {
    name: 'Cylinders',
    material: 'Aluminum with an iron liner',
    what: 'Two finned barrels at 45° to each other, each with an iron liner inside.',
    purpose: 'They guide the pistons and give their heat to the wind through twelve rows of fins.',
    note: 'The feet of the liners are cut away towards each other, because the long stroke leaves no room. The cars on this page have water around the bores.',
    wear: [
      ['Overheating in traffic', 'too little wind, or dirt between the fins.'],
      ['Blue smoke and weak compression', 'worn or scored bores.'],
    ],
    service: [
      'S&S wants each bore honed with plates on both ends, tightened like the real head.',
      'The displacement is 124 cubic inches, about 2,026 cc.',
    ],
  },
  headgaskets: {
    name: 'Head Gaskets',
    material: 'Coated steel sheet',
    what: 'A thin gasket between each cylinder and its head.',
    purpose: 'It seals the hot gas in the bore, and beside it the way of the oil back to the crankcase.',
    note: 'Each cylinder has its own, and there is no coolant to seal. So a leak only whistles or smokes, it does not overheat the engine.',
    wear: [
      ['Chirping noise under load', 'gas that gets out at the edge.'],
      ['Oil between head and cylinder', 'a leak at the return hole.'],
    ],
  },
} satisfies Partial<VTwinText['parts']>;
