const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');

// 1. Attach the CSS overlay ID and size to full screen
canvas.id = 'bg-3d-overlay';
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
document.body.appendChild(canvas);

// 2. Keep full screen when window resizes
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const vertices = [
  { x: -1, y: -1, z: -1 },
  { x:  1, y: -1, z: -1 },
  { x:  1, y:  1, z: -1 },
  { x: -1, y:  1, z: -1 },
  { x: -1, y: -1, z:  1 },
  { x:  1, y: -1, z:  1 },
  { x:  1, y:  1, z:  1 },
  { x: -1, y:  1, z:  1 }
];

// Using objects so all 12 edges render reliably
const edges = [
  { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 0 }, // Back face
  { a: 4, b: 5 }, { a: 5, b: 6 }, { a: 6, b: 7 }, { a: 7, b: 4 }, // Front face
  { a: 0, b: 4 }, { a: 1, b: 5 }, { a: 2, b: 6 }, { a: 3, b: 7 }  // Connecting sides
];

let angle = 0;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Slow rotation speed
  angle += 0.0005;

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  // Giant responsive size (70% of screen's smaller side)
  const size = Math.min(canvas.width, canvas.height) * 2.7;

  const projected = vertices.map((v) => {
    // Rotate around Y-axis
    const rx = v.x * Math.cos(angle) - v.z * Math.sin(angle);
    const rz = v.x * Math.sin(angle) + v.z * Math.cos(angle);
    
    // Slight tilt on X-axis so top and bottom faces show
    const tilt = 0.35;
    const ry = v.y * Math.cos(tilt) - rz * Math.sin(tilt);
    const finalZ = v.y * Math.sin(tilt) + rz * Math.cos(tilt);

    const scale = size / (finalZ + 4);
    return {
      x: rx * scale + centerX,
      y: ry * scale + centerY
    };
  });

  ctx.strokeStyle = '#007bff';
  ctx.lineWidth = 2;
  edges.forEach((edge) => {
    const start = projected[edge.a];
    const end = projected[edge.b];
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  });

  requestAnimationFrame(draw);
}

draw();
