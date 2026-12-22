// Draws the ident with Three.js. The logo artwork is used as texture, never redrawn:
// depth comes from stacking the same silhouette behind the face.
import {
  CanvasTexture, ColorManagement, DoubleSide, Group, InstancedBufferAttribute, InstancedBufferGeometry,
  LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry,
  Scene, ShaderMaterial, TextureLoader, Vector4, WebGLRenderer,
} from 'three';
import { frame } from './timeline.js';
import k from '../assets/intro/k.png?url';
import comma from '../assets/intro/comma.png?url';
import soft from '../assets/intro/soft.png?url';
import tagline from '../assets/intro/tagline.png?url';

ColorManagement.enabled = false; // keep the brand colours exactly as they are in the file

export const LOGO = { w: 1704, h: 388 };
// Where each layer sits inside the 1704 x 388 artwork: left, top, right, bottom.
const LAYERS = {
  k: { url: k, box: [-4, -4, 213, 338] },
  comma: { url: comma, box: [241, 249, 299, 392] },
  soft: { url: soft, box: [322, -4, 1146, 338] },
  tagline: { url: tagline, box: [1190, 198, 1708, 337] },
};
const MARK_CENTRE = 150; // x of the "k," mark in artwork pixels
const SLICES = 28;
const FOV = 30;

const vertexShader = /* glsl */ `
  attribute float slice;
  uniform float depth;
  varying vec2 vUv;
  varying float vSlice;
  void main() {
    vUv = uv;
    vSlice = slice;
    vec3 p = position;
    p.z -= slice * depth;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;

const fragmentShader = /* glsl */ `
  uniform sampler2D map;
  uniform float opacity, wipe, up, turn, depth;
  uniform vec2 span;      // this layer's left edge and width across the whole logo, 0 to 1
  uniform vec4 sweep;     // x, strength, x, strength
  varying vec2 vUv;
  varying float vSlice;
  void main() {
    vec4 tex = texture2D(map, vUv);
    float along = up > 0.5 ? vUv.y : vUv.x;
    float shown = 1.0 - smoothstep(wipe - 0.16, wipe, along);
    float alpha = tex.a * opacity * shown;
    if (alpha < 0.004) discard;
    vec3 colour = tex.rgb;
    float x = span.x + vUv.x * span.y + (vUv.y - 0.5) * 0.05; // slightly slanted light
    float light = exp(-pow((x - sweep.x) / 0.045, 2.0)) * sweep.y
                + exp(-pow((x - sweep.z) / 0.06, 2.0)) * sweep.w;
    if (vSlice > 0.0) {
      if (depth < 0.5) discard;
      // Sides: darker towards the back, with a thin silver edge just behind the face.
      float back = vSlice;
      colour *= mix(0.72, 0.4, back);
      colour = mix(colour, vec3(0.86, 0.88, 0.92), 0.55 * (1.0 - smoothstep(0.02, 0.14, back)));
      colour += light * 0.18;
    } else {
      // Face: exact artwork at rest; light only appears while turning or during a sweep.
      float spec = abs(turn) * exp(-pow((vUv.x - 0.5 - turn * 1.1) / 0.22, 2.0));
      float edge = (1.0 - smoothstep(wipe - 0.34, wipe - 0.1, along)) ;
      colour = mix(colour, vec3(1.0), clamp(light + spec * 0.45 + (1.0 - edge) * 0.35, 0.0, 0.85));
    }
    gl_FragColor = vec4(colour, alpha);
  }`;

function softShadow() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, 'rgba(22,28,45,0.24)');
  gradient.addColorStop(0.45, 'rgba(22,28,45,0.12)');
  gradient.addColorStop(1, 'rgba(22,28,45,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  return new CanvasTexture(canvas);
}

export async function createScene(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 10, 20000);
  const rig = new Group();
  scene.add(rig);

  const loader = new TextureLoader();
  const textures = await Promise.all(Object.values(LAYERS).map((layer) => loader.loadAsync(layer.url)));

  const layers = Object.entries(LAYERS).map(([name, { box }], i) => {
    const [left, top, right, bottom] = box;
    const texture = textures[i];
    texture.generateMipmaps = true;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.magFilter = LinearFilter;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const plane = new PlaneGeometry(right - left, bottom - top);
    const geometry = new InstancedBufferGeometry();
    geometry.index = plane.index;
    geometry.attributes.position = plane.attributes.position;
    geometry.attributes.uv = plane.attributes.uv;
    // Back slices first so the face is painted last.
    const slices = Float32Array.from({ length: SLICES }, (_, n) => (SLICES - 1 - n) / (SLICES - 1));
    geometry.setAttribute('slice', new InstancedBufferAttribute(slices, 1));
    geometry.instanceCount = SLICES;

    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      uniforms: {
        map: { value: texture },
        opacity: { value: 0 },
        wipe: { value: 1.2 },
        up: { value: 0 },
        turn: { value: 0 },
        depth: { value: 0 },
        span: { value: [left / LOGO.w, (right - left) / LOGO.w] },
        sweep: { value: new Vector4() },
      },
    });
    const mesh = new Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = i + 1;
    const home = { x: (left + right) / 2 - LOGO.w / 2, y: LOGO.h / 2 - (top + bottom) / 2 };
    mesh.position.set(home.x, home.y, 0);
    rig.add(mesh);
    return { name, mesh, material, home, plane };
  });

  const shadowTexture = softShadow();
  const shadow = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false }));
  shadow.position.set(0, -LOGO.h * 0.6, -40);
  rig.add(shadow);

  let narrow = false;
  let fit = 1; // artwork pixel -> CSS pixel

  return {
    // logoWidth is the on-screen width the finished logo must have.
    resize(width, height, logoWidth) {
      narrow = width < 640;
      fit = logoWidth / LOGO.w;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow ? 1.75 : 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // At this distance one world unit on the z = 0 plane is one CSS pixel.
      camera.position.z = height / 2 / Math.tan((FOV * Math.PI) / 360);
      camera.updateProjectionMatrix();
    },
    render(time) {
      const f = frame(time, narrow);
      const scale = fit * f.zoom;
      rig.scale.setScalar(scale);
      rig.position.x = (1 - f.pan) * (LOGO.w / 2 - MARK_CENTRE) * scale;
      rig.rotation.set(f.pitch * 0.6, f.yaw, 0);
      for (const layer of layers) {
        const state = f.layers[layer.name];
        const u = layer.material.uniforms;
        u.opacity.value = state.opacity;
        u.wipe.value = state.wipe;
        u.up.value = state.up ? 1 : 0;
        u.turn.value = state.turn;
        u.depth.value = state.depth / Math.max(fit, 0.001) * (narrow ? 0.45 : 0.75);
        u.sweep.value.set(f.sweeps[0].x, f.sweeps[0].strength, f.sweeps[1].x, f.sweeps[1].strength);
        layer.mesh.visible = state.opacity > 0;
        layer.mesh.position.set(layer.home.x, layer.home.y + state.y / Math.max(fit, 0.001), state.z / Math.max(fit, 0.001));
        layer.mesh.rotation.set(0, state.turn, state.roll);
      }
      const width = 420 + (LOGO.w * 1.05 - 420) * f.pan;
      shadow.position.x = -(LOGO.w / 2 - MARK_CENTRE) * (1 - f.pan);
      shadow.scale.set(width * 1.12, LOGO.h * 0.24, 1);
      shadow.material.opacity = f.shadow * (1 - 0.55 * Math.max(0, (time - 5) / 1));
      renderer.render(scene, camera);
    },
    dispose() {
      for (const layer of layers) {
        layer.mesh.geometry.dispose();
        layer.plane.dispose();
        layer.material.dispose();
      }
      textures.forEach((texture) => texture.dispose());
      shadow.geometry.dispose();
      shadow.material.dispose();
      shadowTexture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
