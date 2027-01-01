/* Bevel gears on any axis, turned so that their teeth mesh. */
import { type Group, Quaternion, Vector3 } from 'three';
import * as Kit from '../../modeling/kit';
import type { Part } from '../../modeling/part';
import type { Vec3 } from '../../types';

interface Wheel {
  r: number;
  teeth: number;
}

const toAxis = (axis: Vec3) => new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), new Vector3(...axis).normalize()); // prettier-ignore

/** A group at a place whose z axis points along a direction. Turn a group inside it, and that one alone. */
export function onAxis(p: Part, at: Vec3, axis: Vec3, parent?: Group): Group {
  const holder = p.addGroup(...at, parent);
  holder.quaternion.copy(toAxis(axis));
  return holder;
}

/**
 * A bevel gear around z, as seen from where its axis meets that of its partner. Both axes point from there to the gears.
 * The first of a pair has a tooth where they touch, the second a gap.
 */
export function bevel(own: Wheel, partner: Wheel, axis: Vec3, partnerAxis: Vec3, bore: number, second = false) {
  const contact = new Vector3(...partnerAxis).applyQuaternion(toAxis(axis).invert());
  const turn = Math.atan2(contact.y, contact.x) + (second ? Math.PI / own.teeth : 0);
  return Kit.bevelGear(own, partner.r, bore, turn);
}
