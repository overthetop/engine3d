import type { AudiText } from '../../catalog';

export const timing = {
  timingchain: {
    name: 'Timing Chain',
    material: 'Steel links',
    what: 'The long chain from the crankshaft up to both camshafts.',
    purpose:
      'It keeps the valves in step with the pistons. The camshafts have twice as many teeth, so they turn at half speed.',
    note: 'It has no fixed interval, unlike the belt of the Volkswagen. The computer watches how far it has stretched.',
    wear: [
      ['Rattle for a second after a cold start', 'the tensioner loses its oil, or the chain has stretched.'],
      ['Fault code for cam and crank position', 'a stretched chain. Have it checked before it jumps.'],
    ],
    service: [
      'On the sister engine the colored links must match the marks on the wheels.',
      'After work on the chains, the scan tool must run an adaptation (920243).',
    ],
  },
  chainguides: {
    name: 'Guide Rails',
    material: 'Plastic on aluminum',
    what: 'A long rail on the tight side of the chain and a short one between the camshafts.',
    purpose:
      'They keep the chain from swinging. The short one has guards at both ends that keep the chain from jumping a tooth.',
    note: 'Audi shaped them for less friction. The chain touches them only lightly.',
    wear: [
      ['Plastic crumbs in the pickup', 'a rail is breaking up.'],
      ['Slapping noise at the front', 'worn sliding face.'],
    ],
  },
  chaintensioner: {
    name: 'Chain Tensioner & Rail',
    material: 'Steel piston, plastic rail',
    what: 'A rail on the slack side of the chain, and a piston that presses on it.',
    purpose:
      'A spring and oil pressure push the piston out. It takes up slack as the chain grows longer over the years.',
    note: 'In early versions of the family this part could let go after a cold start. The later ones are stronger and need less oil pressure.',
    wear: [
      ['Rattle at each cold start', 'the tensioner does not hold its pressure.'],
      ['Engine bent its valves', 'the tensioner failed and the chain jumped.'],
    ],
    service: ['On the sister engine it is pushed back with T40243 and locked with T40267 before the chain comes off.'],
  },
  crankwheel: {
    name: 'Crankshaft Chain Wheel',
    material: 'Hardened steel',
    what: 'A sleeve with three rings of teeth, one for each chain.',
    purpose:
      'It drives camshafts, balance shafts and oil pump. The bolt of the vibration damper presses it against the crankshaft.',
    note: 'Teeth on its end face grip those of the crankshaft, so it fits in one position only.',
    wear: [
      ['All chains rattle', 'worn teeth.'],
      ['Engine out of time after a repair', 'the wheel was not clamped while the damper was off.'],
    ],
  },
  intakeadjuster: {
    name: 'Intake Cam Adjuster',
    material: 'Steel wheel, aluminum rotor with vanes',
    what: 'The chain wheel on the intake camshaft, with chambers for oil inside.',
    purpose:
      'Oil pressure on one side of its vanes turns the camshaft against the wheel. The valves then open earlier or later.',
    note: 'The control valve sits right in the middle, inside the bolt that holds the adjuster.',
    wear: [
      ['Rough idle and a code for the cam position', 'stuck valve or dirt in the oil.'],
      ['Rattle right after starting', 'its locking pin is worn.'],
    ],
    service: ['On the sister engine the control valve in the middle has a left-hand thread.'],
  },
  exhaustadjuster: {
    name: 'Exhaust Cam Adjuster',
    material: 'Steel wheel, aluminum rotor with vanes',
    what: 'The same kind of adjuster on the exhaust camshaft.',
    purpose:
      'It decides how long the exhaust valves stay open together with the intake valves. This helps the turbo at low speed.',
    note: 'Not every engine of this family has it. The 1.8-liter engine adjusts only its intake side.',
    wear: [
      ['Weak pulling at low speed', 'adjuster stuck in one position.'],
      ['Ticking from the front', 'worn vanes or low oil pressure.'],
    ],
    service: ['On the sister engine both camshafts are held with the locks T40271 while the chain is off.'],
  },
  balancechain: {
    name: 'Balance Shaft Chain',
    material: 'Steel links, narrow',
    what: 'The second chain, behind the long one. It runs around the crankshaft and both sides of the block.',
    purpose:
      'It drives one balance shaft directly, and a gear for the other one. Both run at twice the speed of the crankshaft.',
    note: 'It must be fitted in the right position. If the weights are out of step, they add to the shaking and do not cancel it.',
    wear: [
      ['Engine shakes after a repair', 'chain fitted in the wrong position.'],
      ['Rattle at the front', 'worn chain or tensioner.'],
    ],
  },
  balanceguides: {
    name: 'Balance Chain Guides',
    material: 'Plastic rails, small tensioner',
    what: 'Three short rails around the second chain, and a small tensioner on one of them.',
    purpose: 'They lead the chain around the crankshaft. The tensioner takes up its slack with a spring and oil.',
    note: 'The turns are tight and the chain is fast, so good oil matters here.',
    wear: [
      ['Rattle that rises with speed', 'worn rail.'],
      ['Humming from 3,000 rpm', 'the chain has jumped a tooth.'],
    ],
  },
  pumpchain: {
    name: 'Oil Pump Chain',
    material: 'Steel links, leaf spring',
    what: 'The shortest chain, from the crankshaft down to the oil pump.',
    purpose: 'It turns the pump whenever the engine turns. A shoe with a leaf spring keeps it tight.',
    note: 'The pump has 24 teeth and turns 0.96 times as fast as the crankshaft. The later version for thin oil has 22 and runs faster.',
    wear: [
      ['Rattle near the oil pan', 'stretched chain or broken spring.'],
      ['No oil pressure', 'broken chain. Stop the engine at once.'],
    ],
  },
  bearingbridge: {
    name: 'Bearing Bridge',
    material: 'Die-cast aluminum',
    what: 'A bracket in front of both cam adjusters, bolted to the head.',
    purpose:
      'It holds the front ends of the camshafts and leads oil to the adjusters. Fine strainers inside keep dirt away from them.',
    note: 'Its shape is simplified here. On the real engine it has more bolts and hidden channels with non-return valves.',
    wear: [
      ['Codes for both camshafts at once', 'blocked strainers.'],
      ['Noise at the front of the head', 'worn bearing in the bridge.'],
    ],
    service: ['On the sister engine it comes off before the chain, after the control valves.'],
  },
  uppercover: {
    name: 'Upper Timing Cover',
    material: 'Plastic',
    what: 'The cover over the cam adjusters. It carries two solenoids and the filler for the oil.',
    purpose:
      'It keeps in the oil that the chain throws around. Once it is off, you can see both adjusters and the chain.',
    note: 'It is the quickest look at the timing drive, because nothing has to be drained for it.',
    wear: [
      ['Oil at the front of the head', 'leaking gasket.'],
      ['Oil in a plug of the solenoids', 'the seal of the solenoid has failed.'],
    ],
  },
  lowercover: {
    name: 'Lower Timing Cover',
    material: 'Die-cast aluminum',
    what: 'The large cover over the chains, with the front seal of the crankshaft.',
    purpose: 'It closes the front of the block and holds the seal on which the damper runs.',
    note: 'It is joined with liquid sealant. On the sister engine there are covers with 8 and with 15 bolts.',
    wear: [
      ['Oil at the front of the engine', 'crankshaft seal or sealant leaks.'],
      ['Oil on the ribbed belt', 'the seal has failed.'],
    ],
    service: [
      'Sealed with liquid sealant (920243).',
      'Sister engine: fit it within 5 minutes after applying the sealant, and wait about 30 minutes before you fill in oil.',
    ],
  },
  camsolenoids: {
    name: 'Cam Solenoids N205 & N318',
    material: 'Electromagnets',
    what: 'Two round solenoids on the upper cover, one in front of each camshaft.',
    purpose:
      'Each has a pin that pushes the valve in the middle of the adjuster. The computer varies its current all the time.',
    note: 'N205 belongs to the intake camshaft and N318 to the exhaust camshaft. They look alike, so mark the plugs.',
    wear: [
      ['Code for the camshaft position', 'weak solenoid or broken wire.'],
      ['Oil runs down the cover', 'leaking seal ring.'],
    ],
  },
  oilcap: {
    name: 'Oil Filler Cap',
    material: 'Plastic, rubber seal',
    what: 'The cap for filling in oil, at the top of the upper timing cover.',
    purpose: 'It closes the crankcase tightly. A leak here lets in air that the engine has not measured.',
    note: 'On most engines it sits on the camshaft cover. Here Audi moved it to the timing cover, and a turn of 90° opens it.',
    wear: [
      ['Whistling at idle', 'worn seal.'],
      ['Light brown foam under it', 'moisture from short trips.'],
    ],
    service: ['Fill in oil here, never at the camshaft cover (920243).'],
  },
} satisfies Partial<AudiText['parts']>;
