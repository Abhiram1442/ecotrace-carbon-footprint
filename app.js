/* EcoTrace — Carbon Footprint Platform
   JS: tracker calculations, charts, animations, actions */

'use strict';

// ── Emission factors (kg CO₂ per unit) ──
const EF = {
  drive:  0.21,   // per km (avg petrol car, India)
  flight: 1.53,   // per hour (0.255 kg/km × ~600 km/hr avg)
  meat:   3.3,    // per meat meal
  energy: 0.716,  // per kWh (India grid CEA 2024)
  shop:   0.40,   // per ₹100 spent
};

// State
let savedKg = 0;
const doneActions = new Set();

// ── TRACKER ──────────────────────────────────────────────

function updateTracker() {
  const d = +document.getElementById('s-drive').value;
  const f = +document.getElementById('s-flight').value;
  const m = +document.getElementById('s-meat').value;
  const e = +document.getElementById('s-energy').value;
  const s = +document.getElementById('s-shop').value;

  // Update labels
  document.getElementById('v-drive').textContent  = d + ' km';
  document.getElementById('v-flight').textContent = f + ' hrs';
  document.getElementById('v-meat').textContent   = m + (m === 1 ? ' meal' : ' meals');
  document.getElementById('v-energy').textContent = e + ' kWh';
  document.getElementById('v-shop').textContent   = '₹' + (s * 100);

  // Compute per-category
  const transport = d * EF.drive + f * EF.flight;
  const food      = m * EF.meat;
  const energy    = e * EF.energy;
  const shopping  = s * EF.shop;
  const total     = transport + food + energy + shopping;

  // Total display
  const totalEl = document.getElementById('total-kg');
  totalEl.textContent = total.toFixed(1);
  // colour-code: green < 10, amber 10-18, red > 18
  totalEl.style.color = total < 10 ? '#7ed4a2' : total < 18 ? '#f59e0b' : '#f87171';

  // Category bars
  const maxVal = Math.max(transport, food, energy, shopping, 1);
  setBar('transport', transport, maxVal);
  setBar('food',      food,      maxVal);
  setBar('energy',    energy,    maxVal);
  setBar('shopping',  shopping,  maxVal);

  // Projections
  const monthly = total * 30;
  const yearly  = (total * 365 / 1000);
  const projMonth = document.getElementById('proj-month');
  const projYear  = document.getElementById('proj-year');
  if (projMonth) projMonth.textContent = Math.round(monthly);
  if (projYear)  projYear.textContent  = yearly.toFixed(1);

  // Redraw gauge
  drawGauge(total);
}

function setBar(category, val, max) {
  const fill = document.getElementById('bar-' + category);
  const label = document.getElementById('val-' + category);
  if (!fill || !label) return;
  fill.style.width = Math.round((val / max) * 100) + '%';
  label.textContent = val.toFixed(1) + ' kg';
}

// ── GAUGE ─────────────────────────────────────────────────

function drawGauge(value) {
  const canvas = document.getElementById('gaugeCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const cx = W / 2, cy = H - 20;
  const r = 100;
  const startAngle = Math.PI;
  const endAngle   = 0;

  // Track
  ctx.beginPath();
  ctx.arc(cx, cy, r, startAngle, endAngle);
  ctx.strokeStyle = 'rgba(255,255,255,0.10)';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Fill — clamp to 0–26 kg range
  const pct  = Math.min(value / 26, 1);
  const sweep = Math.PI * pct;
  const color = pct < 0.4 ? '#52c285' : pct < 0.7 ? '#f59e0b' : '#ef4444';

  ctx.beginPath();
  ctx.arc(cx, cy, r, startAngle, startAngle + sweep);
  ctx.strokeStyle = color;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Needle
  const angle = Math.PI + sweep;
  const nx = cx + (r - 2) * Math.cos(angle);
  const ny = cy + (r - 2) * Math.sin(angle);
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(nx, ny);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Centre dot
  ctx.beginPath();
  ctx.arc(cx, cy, 5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fill();
}

// ── HERO CANVAS ───────────────────────────────────────────

function drawHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  // Concentric arcs suggesting a footprint / ripple
  const cx = W / 2, cy = H / 2;
  const rings = [
    { r: 160, alpha: 0.04, color: '#52c285' },
    { r: 120, alpha: 0.07, color: '#52c285' },
    { r: 80,  alpha: 0.12, color: '#52c285' },
    { r: 45,  alpha: 0.20, color: '#52c285' },
  ];
  rings.forEach(ring => {
    ctx.beginPath();
    ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
    ctx.strokeStyle = ring.color;
    ctx.globalAlpha = ring.alpha;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  // Data points scattered around
  const points = [
    { angle: -0.4, dist: 135, label: '🚗', sub: '~6 kg/day' },
    { angle:  0.5, dist: 145, label: '✈️', sub: '~90 kg/hr' },
    { angle:  1.2, dist: 130, label: '⚡', sub: '~13 kWh' },
    { angle:  2.0, dist: 140, label: '🍖', sub: '~3.3 kg/meal' },
    { angle:  2.8, dist: 132, label: '🛍️', sub: '~0.4 kg/₹100' },
    { angle: -1.1, dist: 142, label: '🌱', sub: 'offset 20 kg/yr' },
  ];

  points.forEach(pt => {
    const x = cx + pt.dist * Math.cos(pt.angle);
    const y = cy + pt.dist * Math.sin(pt.angle);

    // Dot
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(82,194,133,0.6)';
    ctx.fill();

    // Line from centre
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.strokeStyle = 'rgba(82,194,133,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Emoji
    ctx.font = '18px serif';
    ctx.textAlign = 'center';
    ctx.fillText(pt.label, x, y - 10);

    // Sub-label
    ctx.font = '500 11px "Space Mono", monospace';
    ctx.fillStyle = 'rgba(255,255,255,0.38)';
    ctx.fillText(pt.sub, x, y + 18);
  });

  // Centre kg number
  ctx.textAlign = 'center';
  ctx.font = '700 38px "Space Mono", monospace';
  ctx.fillStyle = '#7ed4a2';
  ctx.fillText('12.4', cx, cy + 8);
  ctx.font = '400 13px "Space Mono", monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillText('kg CO₂ / day', cx, cy + 28);
}

// ── WEEK CHART ────────────────────────────────────────────

function drawWeekChart() {
  const canvas = document.getElementById('weekChart');
  if (!canvas) return;

  // Load Chart.js dynamically
  if (typeof Chart === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js';
    script.onload = renderWeekChart;
    document.head.appendChild(script);
  } else {
    renderWeekChart();
  }
}

function renderWeekChart() {
  const canvas = document.getElementById('weekChart');
  if (!canvas) return;
  const data = [10, 8, 14, 9, 11, 16, 12];
  const target = 9;

  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'kg CO₂',
        data: data,
        backgroundColor: data.map(v => v <= target ? '#3a9e68' : '#d97706'),
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ctx.parsed.y.toFixed(1) + ' kg CO₂',
          },
        },
        annotation: {
          annotations: {
            targetLine: {
              type: 'line',
              y: target,
              borderColor: 'rgba(82,194,133,0.5)',
              borderWidth: 1.5,
              borderDash: [4, 4],
              label: { content: 'Target', display: true, position: 'end', font: { size: 10 } },
            },
          },
        },
      },
      scales: {
        x: {
          grid: { color: 'rgba(0,0,0,0.04)' },
          ticks: { font: { size: 12, family: 'Space Mono' }, color: '#64748b' },
        },
        y: {
          grid: { color: 'rgba(0,0,0,0.04)' },
          ticks: { font: { size: 11, family: 'Space Mono' }, color: '#64748b', callback: v => v + ' kg' },
          beginAtZero: true,
        },
      },
    },
  });
}

// ── ACTIONS ───────────────────────────────────────────────

function toggleAction(card) {
  const saving = parseFloat(card.dataset.saving);
  const pressed = card.getAttribute('aria-pressed') === 'true';

  if (pressed) {
    card.setAttribute('aria-pressed', 'false');
    doneActions.delete(card);
    savedKg = Math.max(0, savedKg - saving);
  } else {
    card.setAttribute('aria-pressed', 'true');
    doneActions.add(card);
    savedKg += saving;
  }

  document.getElementById('saved-display').textContent = savedKg.toFixed(1) + ' kg CO₂';

  const equivEl = document.getElementById('saved-equiv');
  if (savedKg >= 5)       equivEl.textContent = '≈ driving 24 km avoided 🌿';
  else if (savedKg >= 3)  equivEl.textContent = '≈ charging 4 phones for a year 🔋';
  else if (savedKg >= 1)  equivEl.textContent = '≈ one less meat meal 🥗';
  else                    equivEl.textContent = 'Keep going →';
}

// ── ANIMATED STATS ────────────────────────────────────────

function animateStats() {
  document.querySelectorAll('[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const duration = 1800;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(1);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

// ── INTERSECTION OBSERVER ─────────────────────────────────

function observeSections() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.section-eyebrow, .insight-card, .action-card, .method-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
    io.observe(el);
  });
}

// ── INIT ─────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  drawHeroCanvas();
  animateStats();
  updateTracker();
  drawWeekChart();
  observeSections();
});
