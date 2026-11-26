// Grafik kanvas sederhana: donat pengeluaran per kategori dan
// batang anggaran (terpakai vs batas) per kategori.

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 460;
  const h = canvas.clientHeight || 260;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return { ctx, w, h };
}

export function drawDonut(canvas, categories) {
  const { ctx, w, h } = setupCanvas(canvas);
  const total = categories.reduce((s, c) => s + c.spent, 0) || 1;
  const cx = w / 2;
  const cy = h / 2;
  const outer = Math.min(w, h) / 2 - 8;
  const inner = outer * 0.58;
  let angle = -Math.PI / 2;
  for (const c of categories) {
    const slice = (c.spent / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + slice);
    ctx.closePath();
    ctx.fillStyle = c.color;
    ctx.fill();
    angle += slice;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.fillStyle = "#22302a";
  ctx.font = "800 15px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Total", cx, cy - 4);
  ctx.font = "700 13px system-ui, sans-serif";
  ctx.fillStyle = "#5d6f66";
  ctx.fillText("Rp 6,69 jt", cx, cy + 16);
}

export function drawBars(canvas, categories) {
  const { ctx, w, h } = setupCanvas(canvas);
  const labelW = 92;
  const rowH = 30;
  const top = 8;
  const maxLimit = Math.max(...categories.map((c) => c.limit), 1);
  ctx.font = "12px system-ui, sans-serif";
  categories.forEach((c, i) => {
    const y = top + i * rowH;
    const barW = w - labelW - 56;
    const spentW = Math.max(2, (c.spent / maxLimit) * barW);
    const limitW = Math.max(2, (c.limit / maxLimit) * barW);
    ctx.fillStyle = "#22302a";
    ctx.textAlign = "left";
    ctx.fillText(c.name, 0, y + 13);
    // Batas anggaran: batang latar abu-abu.
    ctx.fillStyle = "#e6ede9";
    roundRect(ctx, labelW, y + 4, limitW, 12, 6);
    ctx.fill();
    // Terpakai: batang berwarna.
    const usage = c.limit ? c.spent / c.limit : 0;
    ctx.fillStyle = usage >= 0.9 ? "#b3261e" : usage >= 0.75 ? "#d4a017" : "#2e7d5b";
    roundRect(ctx, labelW, y + 4, spentW, 12, 6);
    ctx.fill();
    // Persen pemakaian.
    ctx.fillStyle = "#5d6f66";
    ctx.textAlign = "left";
    ctx.fillText(Math.round(usage * 100) + "%", labelW + barW + 8, y + 13);
  });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
