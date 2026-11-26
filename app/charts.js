// Grafik canvas: donat pengeluaran per kategori dan batang anggaran.
// Satu file, satu tugas: menggambar grafik dari angka.

export function drawDonut(canvas, slices) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const inner = r * 0.62;
  ctx.clearRect(0, 0, w, h);
  const total = slices.reduce((s, x) => s + x.value, 0);
  if (total <= 0) return;
  let start = -Math.PI / 2;
  for (const s of slices) {
    const frac = s.value / total;
    const end = start + frac * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    // Pisahkan irisan dengan garis putih tipis.
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    start = end;
  }
  // Lubang tengah.
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  // Label tengah: total.
  ctx.fillStyle = '#1f2a33';
  ctx.font = 'bold 20px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Total', cx, cy - 8);
  ctx.font = 'bold 15px Arial, sans-serif';
  ctx.fillStyle = '#2e7d5b';
  ctx.fillText(shortMoney(total), cx, cy + 14);
}

function shortMoney(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + n;
}

export function drawBars(canvas, rows) {
  // rows: [{label, value, max, color}]
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const rowH = h / rows.length;
  const labelW = 118;
  const barX = labelW + 8;
  const barW = w - barX - 64;
  ctx.font = '12px Arial, sans-serif';
  rows.forEach((row, i) => {
    const y = i * rowH + rowH / 2;
    ctx.fillStyle = '#1f2a33';
    ctx.textAlign = 'left';
    ctx.fillText(row.label, 4, y + 4);
    const frac = Math.min(1, row.value / row.max);
    ctx.fillStyle = '#e8edf0';
    ctx.fillRect(barX, y - 9, barW, 18);
    ctx.fillStyle = row.color;
    ctx.fillRect(barX, y - 9, Math.max(2, barW * frac), 18);
    ctx.fillStyle = '#1f2a33';
    ctx.textAlign = 'left';
    ctx.fillText(Math.round(frac * 100) + '%', barX + barW + 8, y + 4);
  });
}
