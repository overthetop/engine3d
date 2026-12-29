import {
  BufferAttribute,
  BufferGeometry,
  Color,
  LineDashedMaterial,
  LineSegments,
  Points,
  PointsMaterial,
  Vector3,
} from 'three';
import type { Assembly } from '../modeling/assembly';
import type { Part } from '../modeling/part';
import type { Vec3 } from '../types';

interface Anchor {
  part: Part;
  seat: Vec3;
  side: number;
}

/** Dashed lines from every part's seat to where it is now, in one draw call. */
export class Guides {
  on = false;
  readonly lines = new LineSegments(
    new BufferGeometry(),
    new LineDashedMaterial({ dashSize: 0.09, gapSize: 0.07, transparent: true, opacity: 0.85 }),
  );
  private readonly dots = new Points(
    new BufferGeometry(),
    new PointsMaterial({ size: 3.5, sizeAttenuation: false, transparent: true, opacity: 0.9 }),
  );
  private readonly offset = new Vector3();
  private anchors: readonly Anchor[] = [];
  private includes: (part: Part) => boolean = () => true;

  constructor() {
    this.lines.frustumCulled = this.dots.frustumCulled = false;
    this.lines.visible = false;
    this.lines.renderOrder = 5;
    this.lines.add(this.dots);
  }

  use(assembly: Assembly): void {
    this.anchors = assembly.parts.flatMap((part) =>
      part.anchors.map((seat) => ({ part, seat, side: part.side(seat[0]) })),
    );
    this.includes = () => true;
    const count = this.anchors.length * 2;
    const position = new BufferAttribute(new Float32Array(count * 3), 3);
    this.lines.geometry.dispose();
    this.lines.geometry = new BufferGeometry()
      .setAttribute('position', position)
      .setAttribute('lineDistance', new BufferAttribute(new Float32Array(count), 1));
    this.dots.geometry.dispose();
    this.dots.geometry = new BufferGeometry().setAttribute('position', position);
    const color = new Color(assembly.engine.accent).lerp(new Color(0xffffff), 0.4);
    this.lines.material.color = this.dots.material.color = color;
  }

  /** Limit the lines to some of the parts. */
  limit(includes: (part: Part) => boolean): void {
    this.includes = includes;
  }

  update(explode: number): void {
    this.lines.visible = this.on && explode > 0.01;
    if (!this.lines.visible) return;
    const { position, lineDistance } = this.lines.geometry.attributes;
    this.anchors.forEach(({ part, seat: [x, y, z], side }, i) => {
      const { offset } = this;
      const length = part.offset(explode, offset, side).length();
      if (this.includes(part) && length > 1e-3) {
        position.setXYZ(i * 2, x, y, z);
        position.setXYZ(i * 2 + 1, x + offset.x, y + offset.y, z + offset.z);
      } else {
        position.setXYZ(i * 2, 0, -99, 0); // out of sight
        position.setXYZ(i * 2 + 1, 0, -99, 0);
      }
      lineDistance.setX(i * 2 + 1, length);
    });
    position.needsUpdate = lineDistance.needsUpdate = true;
  }
}
