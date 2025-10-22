const aEl = document.getElementById("a");
const bEl = document.getElementById("b");
const cEl = document.getElementById("c");
const g1El = document.getElementById("g1");
const g2El = document.getElementById("g2");
const tickBtn = document.getElementById("tick");
const autoBtn = document.getElementById("auto");
const stopBtn = document.getElementById("stop");
const noiseBtn = document.getElementById("noise");
const canvas = document.getElementById("net");
const ctx = canvas.getContext("2d");
const statusEl = document.getElementById("status");

let timer = null;
let step = 0;

function gate(type, x, y) {
  if (type === "AND") return x & y;
  if (type === "OR") return x | y;
  if (type === "XOR") return x ^ y;
  if (type === "NAND") return Number(!(x & y));
  if (type === "NOR") return Number(!(x | y));
  return 0;
}

function state() {
  const A = aEl.checked ? 1 : 0;
  const B = bEl.checked ? 1 : 0;
  const C = cEl.checked ? 1 : 0;
  const g1 = g1El.value;
  const g2 = g2El.value;

  const X = gate(g1, A, B);
  const OUT = gate(g2, X, C);
  return { A, B, C, g1, g2, X, OUT };
}

function draw() {
  const s = state();
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#020617";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawWire(120, 120, 320, 180, s.A);
  drawWire(120, 240, 320, 220, s.B);
  drawWire(460, 200, 640, 200, s.X);
  drawWire(120, 360, 640, 240, s.C);
  drawWire(760, 220, 900, 220, s.OUT);

  drawNode(80, 120, `A=${s.A}`, s.A);
  drawNode(80, 240, `B=${s.B}`, s.B);
  drawNode(80, 360, `C=${s.C}`, s.C);

  drawGate(390, 200, s.g1, s.X);
  drawGate(700, 220, s.g2, s.OUT);

  drawNode(530, 200, `X=${s.X}`, s.X);
  drawNode(930, 220, `OUT=${s.OUT}`, s.OUT);

  statusEl.textContent = `Step ${step} | X=${s.X}, OUT=${s.OUT} | G1=${s.g1}, G2=${s.g2}`;
}

function drawNode(x, y, label, on) {
  ctx.beginPath();
  ctx.fillStyle = on ? "#34d399" : "#334155";
  ctx.arc(x, y, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 13px monospace";
  ctx.fillText(label, x + 30, y + 4);
}

function drawGate(x, y, label, on) {
  ctx.fillStyle = on ? "#93c5fd" : "#475569";
  ctx.fillRect(x - 60, y - 30, 120, 60);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 60, y - 30, 120, 60);

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 16px monospace";
  ctx.textAlign = "center";
  ctx.fillText(label, x, y + 6);
  ctx.textAlign = "left";
}

function drawWire(x1, y1, x2, y2, on) {
  ctx.strokeStyle = on ? "#22d3ee" : "#334155";
  ctx.lineWidth = on ? 4 : 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function tick() {
  step += 1;
  draw();
}

tickBtn.addEventListener("click", tick);
autoBtn.addEventListener("click", () => {
  if (timer) return;
  timer = setInterval(() => {
    if (Math.random() < 0.25) aEl.checked = !aEl.checked;
    if (Math.random() < 0.25) bEl.checked = !bEl.checked;
    if (Math.random() < 0.25) cEl.checked = !cEl.checked;
    tick();
  }, 380);
});

stopBtn.addEventListener("click", () => {
  if (!timer) return;
  clearInterval(timer);
  timer = null;
});

noiseBtn.addEventListener("click", () => {
  aEl.checked = Math.random() < 0.5;
  bEl.checked = Math.random() < 0.5;
  cEl.checked = Math.random() < 0.5;
  tick();
});

[aEl, bEl, cEl, g1El, g2El].forEach((el) => el.addEventListener("change", draw));

draw();
