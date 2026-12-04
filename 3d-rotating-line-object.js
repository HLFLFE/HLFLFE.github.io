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

// Abstract, asymmetric polygon with an irregular extruded profile
const vertices = [
  { x: -0.9, y: -1.2, z: -0.5 },
  { x:  0.2, y: -1.3, z: -0.8 },
  { x:  1.2, y: -0.4, z: -0.6 },
  { x:  1.0, y:  0.8, z: -0.9 },
  { x:  0.1, y:  1.3, z: -0.4 },
  { x: -1.1, y:  0.7, z: -0.7 },
  { x: -0.7, y: -0.8, z:  0.8 },
  { x:  0.4, y: -1.0, z:  1.1 },
  { x:  1.1, y:  0.1, z:  0.7 },
  { x:  0.7, y:  1.1, z:  0.9 },
  { x: -0.3, y:  1.0, z:  1.2 },
  { x: -1.2, y:  0.3, z:  0.6 }
];

// Back and front irregular faces, plus crossed structural connections
const edges = [
  { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 },
  { a: 4, b: 5 }, { a: 5, b: 0 },
  { a: 6, b: 7 }, { a: 7, b: 8 }, { a: 8, b: 9 }, { a: 9, b: 10 },
  { a: 10, b: 11 }, { a: 11, b: 6 },
  { a: 0, b: 6 }, { a: 1, b: 7 }, { a: 2, b: 8 },
  { a: 3, b: 9 }, { a: 4, b: 10 }, { a: 5, b: 11 }
];

let angle = 0;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.shadowBlur = 0;

  // Slow rotation speed
  angle += 0.00015;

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
      y: ry * scale + centerY,
      z: finalZ
    };
  });

ctx.lineWidth = 2;

edges.forEach((edge) => {

    const start = projected[edge.a];
    const end = projected[edge.b];

    const avgZ =
        (start.z + end.z) / 2;

const depth =
    Math.max(-1.5,
    Math.min(1.5, avgZ));

const t =
    Math.pow(
        (depth + 1.5) / 3.0,
        2
    );


ctx.lineWidth =
    1 + (t * 2);

const red =
    Math.floor(37 * (1 - t));

const green =
    Math.floor(255 * t);

const blue =
    Math.floor(
        53 * (1 - t) +
        255 * t
    );

ctx.strokeStyle =
    `rgb(${red}, ${green}, ${blue})`;

ctx.shadowBlur =
    8 + (t * 25);

ctx.shadowColor =
    `rgba(0, 255, 255, ${
        t * 0.3
    })`;


    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();

});

  requestAnimationFrame(draw);
}

draw();
