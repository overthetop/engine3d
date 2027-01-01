import type { JetText } from '../../catalog';

export const fan = {
  fancase: {
    name: 'Fan Case',
    material: 'Aluminum',
    what: 'The large ring around the fan, stiffened by ribs, with flanges at both ends.',
    purpose:
      'It guides the air into the fan and carries the inlet. If a blade breaks, the case must stop it before it reaches the wing or the cabin.',
    note: 'In a test, one blade is blown off at full speed, and nothing may come through. No piston engine housing has such a duty.',
    wear: [
      ['Dents or cracks in the ring', 'something hard has passed the fan.'],
      ['Loose boxes and brackets', 'vibration. Look for the cause, too.'],
    ],
    service: ['NTSB report AAR-19/03: the case is aluminum. The inlet is bolted to its front flange A1 with 24 bolts.'],
  },
  fanlining: {
    name: 'Fan Case Lining',
    material: 'Composite panels, rubbing strip',
    what: 'Panels full of tiny holes, and a soft strip around the tips of the blades.',
    purpose:
      'The holes swallow noise. The strip may be rubbed away by the blades, so that the gap at their tips stays small and no metal touches metal.',
    note: 'A tight gap saves fuel. The cylinder wall of a piston engine needs oil and rings for the same job.',
    wear: [
      ['Grooves in the strip', 'the blade tips have rubbed, often after a hard landing.'],
      ['Louder engine', 'panels that are damaged or full of water.'],
    ],
  },
  spinnerfront: {
    name: 'Front Spinner Cone',
    material: 'Aluminum, painted',
    what: 'The black cone at the very front. It is bolted to the cone behind it and turns with the fan.',
    purpose: 'It leads the air smoothly to the blade roots, and throws rain and hail outward, away from the core.',
    note: 'The white mark is a warning. It shows people on the ground that the engine is turning, because noise alone is hard to place.',
    wear: [
      ['Chipped paint at the tip', 'hail, sand or small stones.'],
      ['Vibration after it was off', 'it was not refitted in its old position.'],
    ],
  },
  spinnerrear: {
    name: 'Rear Spinner Cone',
    material: 'Aluminum',
    what: 'The wider cone between the front cone and the fan disk, with a circle of screws.',
    purpose:
      'It continues the smooth shape up to the platforms and keeps them and the spacers from sliding forward. Screws in its rim balance the fan.',
    note: 'To take out a blade, a mechanic starts here. Both cones come off on the wing, with the engine in its place.',
    wear: [
      ['Vibration after maintenance', 'balance screws are missing or in the wrong hole.'],
      ['Worn screw holes', 'loose screws, or too many removals.'],
    ],
    service: ['Mark the position of both cones and of each balance screw before you remove them.'],
  },
  platforms: {
    name: 'Fan Blade Platforms',
    material: 'Aluminum',
    what: 'Twenty-four curved plates between the roots of the fan blades. Together they form a smooth floor for the air.',
    purpose:
      'They close the gaps between the blades, so that no air leaks down to the disk, and lead the flow into the core and the bypass duct.',
    note: 'Blade and platform are separate here. The blade then needs no shelf of its own and weighs less.',
    wear: [
      ['Scratches at the edges', 'the seals at the sides have worn.'],
      ['Rattling when turned by hand', 'normal at rest. The parts settle at speed.'],
    ],
    service: ['NTSB report AAR-19/03: aluminum platforms stand on both sides of each blade.'],
  },
  fanblades: {
    name: 'Fan Blades',
    material: 'Titanium alloy Ti-6-4, coated roots',
    what: 'Twenty-four wide, twisted blades. The root of each, called the dovetail, slides into a slot of the disk.',
    purpose:
      'They throw a large mass of air backward and make most of the thrust. At take-off the disk has to hold each blade against a pull of many tonnes.',
    note: 'This dovetail is the most watched spot of the engine. Cracks there broke blades in flight in 2016 and 2018.',
    wear: [
      ['Nicks in the front edge', 'stones or birds. The manual says which ones may be filed smooth.'],
      ['Crack in the dovetail', 'fatigue. It cannot be seen with the blade in place.'],
      ['Worn coating on the root', 'too little lubricant.'],
    ],
    service: [
      'FAA AD 2026-22-14: check both sides of the dovetail with ultrasound or eddy current before 17,000 cycles since new, then at least every 1,600 cycles. Replace a blade with a finding before the next flight.',
      'FAA proposal FR 2026-21852: look over the blades within 400 cycles or 90 days. Check whether it has become a rule.',
      'NTSB report AAR-19/03: a blade weighs 10.83 lb (4.91 kg). Blades are numbered 1 to 24 counterclockwise, seen from the front.',
    ],
  },
  shims: {
    name: 'Fan Blade Shims',
    material: 'Nickel alloy 718',
    what: 'A thin metal sheet, bent over the dovetail of each blade.',
    purpose:
      'It lies between blade and disk, where both press on each other and move a tiny bit in every flight. So the sheet wears, not the blade.',
    note: 'A cheap sheet protects two expensive parts. Bearing shells in a piston engine follow the same idea.',
    wear: [
      ['Torn or cracked sheet', 'wear. Replace it and check the blade root.'],
      ['Shiny spots', 'the lubricant is used up.'],
    ],
    service: [
      'NTSB report AAR-19/03: the shim is made of alloy 718. The coated root also gets a dry film of molybdenum disulfide.',
    ],
  },
  spacers: {
    name: 'Fan Blade Spacers',
    material: 'Titanium alloy Ti-6-4',
    what: 'A long, thin bar under the root of each blade, in the same slot of the disk.',
    purpose:
      'It lifts the blade outward until it sits tight in its slot. Pull it out to the front, and the blade drops and comes free.',
    note: 'That makes one single blade replaceable in the open air, without special machines. No other rotor part of this engine allows that.',
    wear: [
      ['Blade with too much play', 'a worn spacer.'],
      ['Scratches along the bar', 'dirt in the slot during assembly.'],
    ],
    service: ['NTSB report AAR-19/03: the spacer is made of titanium Ti-6-4.'],
  },
  fandisk: {
    name: 'Fan Disk',
    material: 'Forged titanium alloy Ti-6-4',
    what: 'A heavy ring with 24 slots, bolted to the front of the fan shaft.',
    purpose: 'It holds the blades against the pull of their rotation and passes the power of the shaft on to them.',
    note: 'A broken blade can be caught by the case, a broken disk cannot. So it may serve only a fixed number of flights and is then scrapped.',
    wear: [
      ['Marks on the faces of a slot', 'a missing shim or no lubricant.'],
      ['Crack in a slot or the bore', 'fatigue. The disk must not fly again.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with penetrant dye, and check the bore and the slots with eddy current (shop manual 72-21-03).',
    ],
  },
  boosterspool: {
    name: 'Booster Spool',
    material: 'Forged titanium alloy',
    what: 'A hollow drum right behind the fan disk, with three grooves for blades around it.',
    purpose: 'It carries the three blade rows of the booster and turns them together with the fan.',
    note: 'One drum replaces three separate disks. It saves weight, and there are fewer bolts that could loosen.',
    wear: [
      ['Vibration that follows the fan speed', 'lost balance weights or dirt inside the drum.'],
      ['Rubbed rings between the rows', 'contact with the seals of the vanes.'],
    ],
  },
  boosterblades: {
    name: 'Booster Blades',
    material: 'Titanium alloy',
    what: 'Three rows of small blades on the drum behind the fan.',
    purpose:
      'They take the air from the inner part of the fan and press it together a first time, before the main compressor gets it.',
    note: 'They must turn as slowly as the fan, so each row adds only a little pressure. Turbochargers reach more with one wheel, but at far higher speed.',
    wear: [
      ['Dull, rough surfaces', 'sand and dust. Washing the engine helps.'],
      ['Bent edges', 'ice or a small object that came through the fan.'],
    ],
  },
  boostervanes: {
    name: 'Booster Vanes',
    material: 'Titanium and aluminum',
    what: 'Rings of fixed vanes before, between and behind the booster blades.',
    purpose: 'They straighten the swirling air after every row of blades and turn its speed into pressure.',
    note: 'Blades and vanes always work in pairs. One gives the air speed, the other turns it into pressure.',
    wear: [
      ['Loose vanes', 'worn glue or rivets in the ring.'],
      ['Scratched inner seals', 'the drum has rubbed, for example in a surge.'],
    ],
  },
  boostercase: {
    name: 'Booster Case & Splitter',
    material: 'Titanium, aluminum',
    what: 'The ring around the booster. Its front edge is sharp and divides the air of the fan.',
    purpose: 'Air inside the edge goes into the core. Air outside flows around it through the bypass duct.',
    note: 'This edge sets the bypass ratio. Around five parts of air pass outside for each part that goes through the flame.',
    wear: [
      ['Ice on the edge', 'flight in cold clouds. It may fall into the booster.'],
      ['Higher fuel use', 'a dented edge, or worn strips at the blade tips.'],
    ],
  },
  fanshaft: {
    name: 'Fan Shaft',
    material: 'Forged steel',
    what: 'A short, hollow cone that carries the fan disk and the booster at its front. At the rear, splines join it to the long shaft of the turbine.',
    purpose: 'It passes the power of the rear turbine on to the fan, and the pull of the fan to the front bearing.',
    note: 'The long shaft ends here. So the fan comes off without opening the hot end of the engine.',
    wear: [
      ['Vibration that follows the fan speed', 'a worn front bearing, or imbalance.'],
      ['Wear on the splines', 'missing oil during assembly.'],
    ],
    service: [
      'FAA AD 2002-13-03: whenever it is fully taken apart, check it with magnetic particles (shop manual 72-22-01).',
    ],
  },
  frontbearings: {
    name: 'Bearings No. 1 & 2',
    material: 'Hardened steel',
    what: 'A ball bearing and, behind it, a roller bearing around the fan shaft.',
    purpose:
      'The ball bearing holds the shaft in place along its length and takes the thrust of the fan. The roller bearing only carries weight and lets the shaft grow with heat.',
    note: 'Nearly every shaft in this engine uses such a pair. Crankshafts run in plain shells instead, on a film of oil.',
    wear: [
      ['Steel flakes on the chip detector', 'a bearing is breaking up.'],
      ['Rising vibration and oil temperature', 'a damaged race.'],
    ],
  },
  bearingsupport: {
    name: 'Front Bearing Support',
    material: 'Titanium',
    what: 'A cone inside the booster, bolted to the front of the frame.',
    purpose:
      'It carries the two front bearings and leads the load of the fan into the frame. Oil lines and a seal sit inside.',
    note: 'The cone reaches far forward, so that the heavy fan hangs close to its bearing. That keeps the shaft from bending.',
    wear: [
      ['Oil smell in the cabin', 'a leaking seal ahead of the compressor.'],
      ['Oil streaks behind the fan', 'the same seal, or a cracked oil line.'],
    ],
  },
  frame: {
    name: 'Fan Frame',
    material: 'Forged and cast aluminum, steel',
    what: 'The backbone of the engine. Hollow struts join the hub to the outer ring.',
    purpose:
      'It holds the bearings at the front of both shafts, and the front mount hangs on it. Most of the thrust goes to the wing this way.',
    note: 'Oil pipes, cables and the shaft to the gearbox run inside the struts. In the model, this part stays in place and all others leave it.',
    wear: [
      ['Cracks where a strut ends', 'fatigue.'],
      ['Oil streaks in the bypass duct', 'a leaking line inside a strut.'],
    ],
    service: ['NTSB report AAR-19/03: the fan frame, the fan case and the outlet guide vanes form one assembly.'],
  },
  ogv: {
    name: 'Outlet Guide Vanes',
    material: 'Aluminum or composite',
    what: 'A ring of fixed vanes in the bypass duct, in front of the struts.',
    purpose:
      'The fan leaves a swirl in the air. The vanes take it out, so that the air leaves straight to the rear and gives its full thrust.',
    note: 'Most of the thrust passes through this ring. Without it, part of the power of the fan would only spin the air.',
    wear: [
      ['Dented front edges', 'pieces that came through the fan.'],
      ['Loose vane', 'a worn bolt or a cracked foot.'],
    ],
  },
  vbv: {
    name: 'Variable Bleed Valves',
    material: 'Aluminum, steel links',
    what: 'A ring of small doors between booster and core, all joined by links.',
    purpose:
      'At low thrust the booster delivers more air than the core can take. The doors then let the rest out into the bypass duct.',
    note: 'They also throw rain and sand out before these reach the flame. At high thrust they are closed.',
    wear: [
      ['Bang or shudder when thrust is reduced', 'doors that open late or not fully.'],
      ['Message from the engine computer', 'a stiff link, or a worn drive.'],
    ],
  },
  bearing3: {
    name: 'Bearing No. 3',
    material: 'Hardened steel',
    what: 'A ball and a roller bearing at the front of the core rotor, in the hub of the frame.',
    purpose:
      'They hold the front of the core rotor. The ball bearing keeps its place along the engine, so that blades and vanes never touch.',
    note: 'Right behind it sits the gear that drives the gearbox. Shaft, bearing and gear are built in together.',
    wear: [
      ['Steel flakes on the chip detector', 'wear of balls or races.'],
      ['Vibration that follows the core speed', 'a damaged bearing, or imbalance.'],
    ],
    service: [
      'FAA AD 2023-05-05: if the honeycomb of the turbine inner seal has come loose, this ball bearing must be replaced, too.',
    ],
  },
} satisfies Partial<JetText['parts']>;
