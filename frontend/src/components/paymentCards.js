import {
  CanvasTexture, Mesh, MeshBasicMaterial, PerspectiveCamera,
  PlaneGeometry, Scene, SRGBColorSpace, WebGLRenderer,
} from 'three';

function cardFace(front) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 750;
  const ctx = canvas.getContext('2d');
  ctx.beginPath();
  ctx.roundRect(4, 4, 1192, 742, 62);
  ctx.clip();
  const base = ctx.createLinearGradient(0, 0, 900, 850);
  const tones = front
    ? ['#40adff', '#0647aa', '#032357', '#0874dc', '#91e3ff']
    : ['#062661', '#06449c', '#39adff', '#0957bf', '#012353'];
  tones.forEach((color, i) => base.addColorStop(i / 4, color));
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 1200, 750);
  ctx.strokeStyle = '#c5ecff';
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.strokeStyle = '#1255a6';
  ctx.lineWidth = 4;
  ctx.stroke();

  for (let i = 0; i < 86; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 560 + i * 3);
    ctx.bezierCurveTo(480, 190 + i * 10, 700, 980 - i * 11, 1200, 200 + i * 6);
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(204,240,255,0.56)';
    ctx.stroke();
  }

  ctx.strokeStyle = 'white';
  ctx.lineWidth = 8;
  ctx.stroke(new Path2D('M100 146 H180 A27 27 0 0 0 180 92 A42 42 0 0 0 100 102 A22 22 0 0 0 100 146 Z'));
  ctx.fillStyle = 'white';
  ctx.font = 'bold 56px Arial';
  ctx.fillText('Synergy Cloud', 234, 136);
  ctx.lineCap = 'round';
  for (let radius = 30; radius <= 110; radius += 26) {
    ctx.beginPath();
    ctx.arc(990, 120, radius, -0.64, 0.64);
    ctx.stroke();
  }
  ctx.translate(85, 242);
  ctx.beginPath();
  ctx.roundRect(0, 0, 185, 145, 23);
  const silver = ctx.createLinearGradient(0, 0, 185, 145);
  ['#949eaf', '#ffffff', '#c5ccd8', '#f3f6fb', '#9099aa'].forEach((tone, i) => silver.addColorStop(i / 4, tone));
  ctx.fillStyle = silver;
  ctx.fill();
  ctx.strokeStyle = '#657184';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.stroke(new Path2D('M14 5 L60 40 V105 L14 140 M171 5 L125 40 V105 L171 140 M60 40 H125 M60 105 H125 M0 50 H60 M0 95 H60 M125 50 H185 M125 95 H185 M92 0 V40 M92 105 V145'));
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  return map;
}

export function createCards(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(960, 768, false);
  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1.25, 0.1, 30);
  camera.position.z = 10;
  const geometry = new PlaneGeometry(4.45, 2.78);
  const cards = [false, true].map((front) => {
    const mesh = new Mesh(geometry, new MeshBasicMaterial({ map: cardFace(front), transparent: true }));
    scene.add(mesh);
    return mesh;
  });
  const [back, front] = cards;

  function draw(seconds, x = 0, y = 0) {
    const phase = seconds * Math.PI / 3;
    const lift = Math.sin(phase);
    const swing = Math.cos(phase);
    front.position.set(-0.86 + swing * 0.28, 0.85 + lift * 0.33, 0.68);
    back.position.set(0.84 - swing * 0.26, -0.97 - lift * 0.28, -0.55);
    front.rotation.set(-0.29 + y * 0.28, 0.15 + swing * 0.24 + x * 0.32, 0.22 + lift * 0.1);
    back.rotation.set(-0.48 - y * 0.25, -0.24 - swing * 0.24 - x * 0.3, -0.19 - lift * 0.1);
    renderer.render(scene, camera);
  }
  return {
    draw,
    dispose() {
      cards.forEach(({ material }) => {
        material.map.dispose();
        material.dispose();
      });
      geometry.dispose();
      renderer.dispose();
    },
  };
}
