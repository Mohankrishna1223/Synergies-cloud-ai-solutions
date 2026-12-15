import {
  AmbientLight, CatmullRomCurve3, DirectionalLight, Group, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, OrthographicCamera, Scene, SphereGeometry,
  TubeGeometry, Vector3, WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function createAssistant(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(216, 216, false);
  const scene = new Scene();
  const camera = new OrthographicCamera(-2.2, 2.2, 2.2, -2.2, 0.1, 20);
  camera.position.z = 8;
  const key = new DirectionalLight(0xfffaff, 2.5);
  key.position.set(-4, 6, 5);
  const rim = new DirectionalLight(0x89cdff, 3);
  rim.position.set(3, 1, -2);
  scene.add(key, rim, new AmbientLight(0xcddfff, 1.45));

  const shell = new MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.32 });
  const blue = new MeshStandardMaterial({ color: 0x1954c0, roughness: 0.32 });
  const visor = new MeshStandardMaterial({ color: 0x071832, roughness: 0.28 });
  const light = new MeshBasicMaterial({ color: 0x6ee7ff });
  const sphere = new SphereGeometry(1, 28, 20);
  function add(parent, geometry, material, x, y, z) {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function oval(parent, material, x, y, z, width, height, depth) {
    const mesh = add(parent, sphere, material, x, y, z);
    mesh.scale.set(width, height, depth);
    return mesh;
  }

  const body = new Group();
  const head = new Group();
  body.position.x = -0.26;
  scene.add(body);
  body.add(head);
  head.position.y = 0.55;
  add(head, new RoundedBoxGeometry(2.48, 1.93, 1.65, 5, 0.76), shell, 0, 0, 0);
  add(head, new RoundedBoxGeometry(2.12, 1.43, 0.72, 6, 0.36), visor, 0, -0.04, 0.61);
  const eyes = [-1, 1].map(side => {
    oval(head, blue, side * 1.19, -0.04, 0, 0.24, 0.42, 0.4);
    oval(head, light, side * 1.32, -0.04, 0.21, 0.07, 0.22, 0.11);
    return oval(head, light, side * 0.43, 0.02, 0.98, 0.113, 0.218, 0.06);
  });
  const smile = new CatmullRomCurve3([
    new Vector3(-0.23, -0.23, 0.98), new Vector3(0, -0.35, 0.98), new Vector3(0.23, -0.23, 0.98),
  ]);
  add(head, new TubeGeometry(smile, 20, 0.041, 8), light, 0, 0, 0);
  oval(head, blue, 0, 1.02, 0, 0.065, 0.23, 0.065);
  oval(head, blue, 0, 1.23, 0, 0.15, 0.15, 0.15);

  oval(body, blue, 0, -1.08, 0, 0.8, 0.79, 0.63);
  oval(body, shell, 0, -1.1, 0.15, 0.72, 0.68, 0.6);
  oval(body, blue, 0, -1.06, 0.73, 0.27, 0.24, 0.07);
  oval(body, light, 0, -1.06, 0.8, 0.12, 0.11, 0.03);
  oval(body, blue, -0.8, -0.95, 0, 0.25, 0.48, 0.29).rotation.z = -0.39;
  oval(body, shell, -0.95, -1.28, 0.12, 0.24, 0.29, 0.26);

  // Rotate the whole arm at the shoulder and wave independently at the wrist.
  const arm = new Group();
  const hand = new Group();
  body.add(arm);
  arm.position.set(0.68, -0.89, 0.23);
  oval(arm, blue, 0.43, 0, 0, 0.57, 0.22, 0.23);
  arm.add(hand);
  hand.position.x = 0.96;
  oval(hand, shell, 0, 0.25, 0, 0.3, 0.32, 0.17);
  for (let i = -1; i <= 1; i++) {
    oval(hand, shell, i * 0.19, 0.54, 0, 0.094, i === 0 ? 0.29 : 0.23, 0.1).rotation.z = -i * 0.22;
  }
  oval(hand, shell, -0.28, 0.31, 0.05, 0.12, 0.21, 0.12).rotation.z = 0.76;

  function draw(time, wave, looking, open) {
    body.position.y = 0.055 * Math.sin(time * 2.4);
    head.rotation.y = -0.14 + looking * 0.22;
    head.rotation.z = 0.04 + wave * 0.09 + Math.sin(time * 1.7) * 0.026;
    head.rotation.x = open ? -0.15 : 0.025;
    const blink = Math.max(0, Math.cos(time * 1.7 + 1)) ** 180;
    eyes.forEach(eye => { eye.scale.y = 0.218 - blink * 0.19; });
    arm.rotation.z = -1.06 + wave * 1.48;
    arm.scale.setScalar(0.62 + wave * 0.38);
    hand.rotation.z = -arm.rotation.z - (1 - wave) * 2.85 + wave * Math.sin(time * 12) * 0.49;
    renderer.render(scene, camera);
  }

  return {
    draw,
    dispose() {
      const geometries = new Set();
      scene.traverse(node => { if (node.isMesh) geometries.add(node.geometry); });
      geometries.forEach(geometry => geometry.dispose());
      [shell, blue, visor, light].forEach(material => material.dispose());
      renderer.dispose();
    },
  };
}
