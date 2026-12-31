import {
  DepthTexture,
  LinearFilter,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  NearestFilter,
  OrthographicCamera,
  type PerspectiveCamera,
  PlaneGeometry,
  type RenderTargetOptions,
  type Scene,
  ShaderMaterial,
  UnsignedIntType,
  Vector2,
  type WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import { CONFIG } from '../config';
import { RAD } from '../math';
import { sharedUniforms } from '../modeling/materials';
import { SHADING_LAYER } from '../modeling/part';

const { aoRadius, aoStrength } = CONFIG.quality;
const SAMPLES = 12;

const VERTEX = `
  varying vec2 v;
  void main() {
    v = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }`;

const POSITION = `
  varying vec2 v;
  uniform sampler2D tD;
  uniform vec2 uPx;
  uniform mat4 uInv;
  vec3 pos(vec2 q) {
    vec4 p = uInv * vec4(vec3(q, texture2D(tD, q).x) * 2.0 - 1.0, 1.0);
    return p.xyz / p.w;
  }`;

const SAMPLE = `${POSITION}
  uniform float uScale;
  void main() {
    float d = texture2D(tD, v).x;
    if (d > 0.99999) { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); return; }
    vec3 p = pos(v), l = pos(v - vec2(uPx.x, 0.0)), r = pos(v + vec2(uPx.x, 0.0));
    vec3 b = pos(v - vec2(0.0, uPx.y)), t = pos(v + vec2(0.0, uPx.y));
    vec3 dx = abs(r.z - p.z) < abs(p.z - l.z) ? r - p : p - l;
    vec3 dy = abs(t.z - p.z) < abs(p.z - b.z) ? t - p : p - b;
    vec3 n = normalize(cross(dx, dy));
    float R = ${aoRadius.toFixed(3)};
    float rot = 6.2832 * fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))));
    float sum = 0.0, edge = 0.0, px = min(uScale * R / -p.z, 90.0);
    for (int i = 0; i < ${SAMPLES}; i++) {
      float f = (float(i) + 0.5) / ${SAMPLES}.0, a = rot + float(i) * 2.39996;
      vec2 o = vec2(cos(a), sin(a)) * max(1.5, px * f);
      vec3 q = pos(v + o * uPx) - p;
      float dd = dot(q, q), fall = max(0.0, 1.0 - dd / (R * R));
      float rise = dot(q, n), l = sqrt(dd + 1e-4);
      sum += fall * max(0.0, rise - 0.012) / l;
      edge += fall * fall * fall * max(0.0, -rise / l - 0.2);
    }
    gl_FragColor = vec4(clamp(1.0 - sum * ${((aoStrength * 2) / SAMPLES).toFixed(4)}, 0.0, 1.0), clamp(edge * ${(6 / SAMPLES).toFixed(4)}, 0.0, 1.0), 0.0, 1.0);
  }`;

const BLUR = `${POSITION}
  uniform sampler2D tA;
  void main() {
    float z = pos(v).z, w = 0.0;
    vec2 s = vec2(0.0);
    for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) {
      vec2 q = v + (vec2(x, y) + 0.5) * uPx;
      float k = max(1e-3, 1.0 - abs(pos(q).z - z) * 6.0);
      s += texture2D(tA, q).rg * k;
      w += k;
    }
    gl_FragColor = vec4(s / w, 0.0, 1.0);
  }`;

/**
 * Half-resolution ambient occlusion: a depth-only pass, one sampling pass and one blur.
 * Red holds the light that reaches a point, and green how much it sticks out, which is where edges wear.
 * Materials apply the result to ambient light, so antialiasing and highlights stay intact.
 */
export class ContactShading {
  on = true;
  private readonly depth = target({
    depthBuffer: true,
    depthTexture: new DepthTexture(2, 2, UnsignedIntType),
    minFilter: NearestFilter,
    magFilter: NearestFilter,
  });
  private readonly sampled = target();
  private readonly blurred = target();
  private readonly flat = new MeshBasicMaterial({ colorWrite: false });
  private readonly camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly uniforms = {
    tD: { value: this.depth.depthTexture },
    tA: { value: this.sampled.texture },
    uPx: { value: new Vector2() },
    uInv: { value: new Matrix4() },
    uScale: { value: 1 },
  };
  private readonly sample = this.pass(SAMPLE);
  private readonly blur = this.pass(BLUR);
  private readonly quad = new Mesh(new PlaneGeometry(2, 2), this.sample);

  constructor(private readonly renderer: WebGLRenderer) {
    this.quad.frustumCulled = false;
  }

  resize(width: number, height: number, pixelRatio: number): void {
    const w = Math.max(2, Math.ceil((width * pixelRatio) / 2));
    const h = Math.max(2, Math.ceil((height * pixelRatio) / 2));
    for (const each of [this.depth, this.sampled, this.blurred]) each.setSize(w, h);
    this.uniforms.uPx.value.set(1 / w, 1 / h);
    this.uniforms.uScale.value = h / 2 / Math.tan((CONFIG.camera.fov * RAD) / 2);
    sharedUniforms().uAOInv.value.set(1 / Math.floor(width * pixelRatio), 1 / Math.floor(height * pixelRatio));
  }

  /** Update the shading for this frame. Call before drawing the scene. */
  render(scene: Scene, camera: PerspectiveCamera): void {
    const shared = sharedUniforms();
    shared.uAOOn.value = this.on ? 1 : 0;
    if (!this.on) return;
    const { renderer, quad } = this;
    const { background } = scene;
    const shadowsDue = renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate = false; // left for the visible pass
    this.uniforms.uInv.value.copy(camera.projectionMatrixInverse);

    scene.background = null;
    scene.overrideMaterial = this.flat;
    camera.layers.set(SHADING_LAYER);
    renderer.setRenderTarget(this.depth);
    renderer.render(scene, camera);
    camera.layers.set(0);
    scene.overrideMaterial = null;
    scene.background = background;

    quad.material = this.sample;
    renderer.setRenderTarget(this.sampled);
    renderer.render(quad, this.camera);
    quad.material = this.blur;
    renderer.setRenderTarget(this.blurred);
    renderer.render(quad, this.camera);
    renderer.setRenderTarget(null);
    renderer.shadowMap.needsUpdate = shadowsDue;
    shared.uAO.value = this.blurred.texture;
  }

  private pass(fragmentShader: string): ShaderMaterial {
    const { uniforms } = this;
    return new ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader, depthTest: false, depthWrite: false });
  }
}

const target = (options: RenderTargetOptions = {}) =>
  new WebGLRenderTarget(2, 2, { minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, ...options });
