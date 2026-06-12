const data = window.GEOMETRY_LAB_DATA || { topics: [], formulas: [], gameModes: [], examGroups: [], figureQuestions: [] };
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const resetStatsBtn = document.getElementById('resetStatsBtn');
const topicGrid = document.getElementById('topicGrid');
const gameModeGrid = document.getElementById('gameModeGrid');
const examSourceList = document.getElementById('examSourceList');
const formulaPreview = document.getElementById('formulaPreview');
const formulaFilters = document.getElementById('formulaFilters');
const formulaSearch = document.getElementById('formulaSearch');
const formulaStats = document.getElementById('formulaStats');
const toast = document.getElementById('toast');

const topicById = Object.fromEntries(data.topics.map(topic => [topic.id, topic]));
let activeFormulaTopic = 'all';

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__geometryToastTimer);
  window.__geometryToastTimer = setTimeout(() => toast.classList.remove('show'), 1500);
}

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem('geometryLabTheme', theme);
  if (themeBtn) themeBtn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
}

setTheme(localStorage.getItem('geometryLabTheme') || 'light');
themeBtn?.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
resetStatsBtn?.addEventListener('click', () => {
  localStorage.removeItem('geometryLabFormulaStats');
  localStorage.removeItem('geometryLabPracticeStats');
  localStorage.removeItem('geometryLabFormulaMemoryStats');
  localStorage.removeItem('geometryLabFigureGameStats');
  localStorage.removeItem('geometryLabExamPracticeStats');
  showToast('Stats reset');
});

function chip(text) {
  return `<span class="chip">${text}</span>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function renderTopics() {
  if (!topicGrid) return;
  topicGrid.innerHTML = data.topics.map(topic => `
    <article class="topic-card" data-symbol="${escapeHtml(topic.symbol)}">
      <h3>${escapeHtml(topic.title)}</h3>
      <p>${escapeHtml(topic.description)}</p>
      <div class="topic-meta">${topic.tags.map(chip).join('')}</div>
    </article>
  `).join('');
}

function renderGameModes() {
  if (!gameModeGrid) return;
  gameModeGrid.innerHTML = data.gameModes.map(mode => `
    <article class="game-mode-card">
      <h3>${escapeHtml(mode.title)}</h3>
      <p>${escapeHtml(mode.description)}</p>
    </article>
  `).join('');
}

function renderExamSources() {
  if (!examSourceList) return;
  const practice = window.GEOMETRY_EXAM_PRACTICE;
  if (practice?.summary?.length) {
    const total = practice.items?.length || 0;
    const grouped = practice.summary.map(item => `
      <article class="source-card compact-source">
        <h3>${escapeHtml(item.group)} • ${escapeHtml(item.sectionLabel)}</h3>
        <p>${escapeHtml(item.type.toUpperCase())} • ${escapeHtml(item.majorTopic)} • <b>${item.count}</b> questions</p>
      </article>
    `).join('');
    examSourceList.innerHTML = `
      <article class="source-card total-source">
        <h3>Ընդհանուր CSV geometry bank</h3>
        <p><b>${total}</b> հարց/քարտ է բեռնված քո ուղարկած 6 CSV-ներից։ Տեքստերը պահված են այնպես, ինչպես CSV-ում են, դրա համար վնասված OCR-ը հեշտ է նկատել։</p>
      </article>
      ${grouped}
    `;
    return;
  }
  examSourceList.innerHTML = data.examGroups.map(group => `
    <article class="source-card">
      <h3>${escapeHtml(group.title)}</h3>
      <p>${escapeHtml(group.description)}</p>
    </article>
  `).join('');
}

function renderFormulaFilters() {
  if (!formulaFilters) return;
  const topicsWithFormulas = data.topics.filter(topic => data.formulas.some(formula => formula.topic === topic.id));
  formulaFilters.innerHTML = [
    { id: 'all', title: 'Բոլորը', count: data.formulas.length },
    ...topicsWithFormulas.map(topic => ({
      id: topic.id,
      title: topic.title,
      count: data.formulas.filter(formula => formula.topic === topic.id).length
    }))
  ].map(item => `
    <button class="filter-pill ${item.id === activeFormulaTopic ? 'active' : ''}" type="button" data-topic="${item.id}">
      ${escapeHtml(item.title)} <span>${item.count}</span>
    </button>
  `).join('');

  formulaFilters.querySelectorAll('button[data-topic]').forEach(button => {
    button.addEventListener('click', () => {
      activeFormulaTopic = button.dataset.topic;
      renderFormulaFilters();
      renderFormulas();
    });
  });
}

function formulaMatchesSearch(formula, query) {
  if (!query) return true;
  const haystack = [
    formula.title,
    formula.formula,
    formula.use,
    formula.comesFrom,
    formula.example,
    topicById[formula.topic]?.title,
    ...(formula.meaning || []),
    ...(formula.tags || [])
  ].join(' ').toLowerCase();
  return haystack.includes(query.toLowerCase().trim());
}

function renderFormulaCard(formula) {
  const topic = topicById[formula.topic] || { title: formula.topic, symbol: '•' };
  const meaning = (formula.meaning || []).map(item => `<li>${escapeHtml(item)}</li>`).join('');
  const tags = (formula.tags || []).map(chip).join('');
  return `
    <article class="formula-card" data-topic="${escapeHtml(formula.topic)}">
      <div class="formula-card-top">
        <span class="formula-topic"><b>${escapeHtml(topic.symbol)}</b> ${escapeHtml(topic.title)}</span>
        <button class="copy-formula" type="button" data-copy="${escapeHtml(formula.formula)}">Copy</button>
      </div>
      <h3>${escapeHtml(formula.title)}</h3>
      <div class="formula-line">${escapeHtml(formula.formula)}</div>
      <div class="formula-use">${escapeHtml(formula.use)}</div>
      <details class="formula-details" open>
        <summary>Connection / որտեղից է գալիս</summary>
        <p>${escapeHtml(formula.comesFrom)}</p>
      </details>
      <div class="formula-mini-grid">
        <div>
          <b>Նշանակումներ</b>
          <ul>${meaning}</ul>
        </div>
        <div>
          <b>Օրինակ</b>
          <p>${escapeHtml(formula.example)}</p>
        </div>
      </div>
      <div class="topic-meta">${tags}</div>
    </article>
  `;
}

function renderFormulas() {
  if (!formulaPreview || !formulaStats) return;
  const query = formulaSearch?.value || '';
  const filtered = data.formulas.filter(formula => {
    const topicOk = activeFormulaTopic === 'all' || formula.topic === activeFormulaTopic;
    return topicOk && formulaMatchesSearch(formula, query);
  });

  const topicCounts = data.topics
    .filter(topic => data.formulas.some(formula => formula.topic === topic.id))
    .map(topic => `${topic.title}: ${data.formulas.filter(formula => formula.topic === topic.id).length}`);

  formulaStats.innerHTML = `
    <div class="stat-pill"><b>${filtered.length}</b><span>ցուցադրված</span></div>
    <div class="stat-pill"><b>${data.formulas.length}</b><span>ընդհանուր բանաձև</span></div>
    <div class="stat-wide">${topicCounts.map(escapeHtml).join(' • ')}</div>
  `;

  formulaPreview.innerHTML = filtered.length
    ? filtered.map(renderFormulaCard).join('')
    : `<article class="empty-card">Չգտնվեց բանաձև։ Փորձիր ուրիշ բառ կամ սեղմիր «Բոլորը»։</article>`;

  formulaPreview.querySelectorAll('.copy-formula').forEach(button => {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        showToast('Formula copied');
      } catch {
        showToast('Copy failed');
      }
    });
  });
}

formulaSearch?.addEventListener('input', renderFormulas);

renderTopics();
renderGameModes();
renderExamSources();
renderFormulaFilters();
renderFormulas();


// Step 3: interactive visuals
const visualTabs = document.querySelectorAll('.visual-tab');
const visualStages = document.querySelectorAll('.visual-stage');
visualTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    visualTabs.forEach(item => item.classList.remove('active'));
    visualStages.forEach(stage => stage.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.visual)?.classList.add('active');
  });
});

function fmt(num, digits = 2) {
  if (!Number.isFinite(num)) return '—';
  const rounded = Math.round(num * (10 ** digits)) / (10 ** digits);
  return String(rounded).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}
function dist(p, q) { return Math.hypot(p.x - q.x, p.y - q.y); }
function midpoint(p, q) { return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; }
function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function svgPointFromEvent(svg, event) {
  const pt = svg.createSVGPoint();
  pt.x = event.clientX;
  pt.y = event.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}
function setLine(line, p1, p2) {
  line.setAttribute('x1', p1.x); line.setAttribute('y1', p1.y);
  line.setAttribute('x2', p2.x); line.setAttribute('y2', p2.y);
}
function setText(el, p, text) {
  el.setAttribute('x', p.x);
  el.setAttribute('y', p.y);
  el.textContent = text;
}

// Triangle visual
const triangleSvg = document.getElementById('triangleSvg');
const triEls = triangleSvg ? {
  path: document.getElementById('trianglePath'), altitude: document.getElementById('triAltitude'), foot: document.getElementById('altFoot'),
  sideAB: document.getElementById('sideAB'), sideBC: document.getElementById('sideBC'), sideCA: document.getElementById('sideCA'),
  sideABLabel: document.getElementById('sideABLabel'), sideBCLabel: document.getElementById('sideBCLabel'), sideCALabel: document.getElementById('sideCALabel'), heightLabel: document.getElementById('heightLabel'),
  ab: document.getElementById('triAB'), bc: document.getElementById('triBC'), ca: document.getElementById('triCA'), h: document.getElementById('triH'), area: document.getElementById('triArea'), per: document.getElementById('triPerimeter'),
  angleA: document.getElementById('triAngleA'), angleB: document.getElementById('triAngleB'), angleC: document.getElementById('triAngleC')
} : null;
let trianglePoints = { A: { x: 320, y: 74 }, B: { x: 112, y: 350 }, C: { x: 540, y: 336 } };
const triangleDefault = JSON.parse(JSON.stringify(trianglePoints));
function triangleUnit(px) { return px / 28; }
function angleDeg(opposite, side1, side2) {
  const cos = clamp((side1 * side1 + side2 * side2 - opposite * opposite) / (2 * side1 * side2), -1, 1);
  return Math.acos(cos) * 180 / Math.PI;
}
function footToLine(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy);
  return { x: a.x + t * dx, y: a.y + t * dy };
}
function renderTriangle() {
  if (!triangleSvg) return;
  const A = trianglePoints.A, B = trianglePoints.B, C = trianglePoints.C;
  triEls.path.setAttribute('d', `M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} Z`);
  setLine(triEls.sideAB, A, B); setLine(triEls.sideBC, B, C); setLine(triEls.sideCA, C, A);
  const foot = footToLine(A, B, C);
  setLine(triEls.altitude, A, foot);
  triEls.foot.setAttribute('cx', foot.x); triEls.foot.setAttribute('cy', foot.y);
  triangleSvg.querySelectorAll('[data-point]').forEach(g => {
    const p = trianglePoints[g.dataset.point];
    g.setAttribute('transform', `translate(${p.x},${p.y})`);
  });
  const ABpx = dist(A, B), BCpx = dist(B, C), CApx = dist(C, A);
  const AB = triangleUnit(ABpx), BC = triangleUnit(BCpx), CA = triangleUnit(CApx);
  const areaPx = Math.abs((B.x - A.x) * (C.y - A.y) - (C.x - A.x) * (B.y - A.y)) / 2;
  const area = areaPx / (28 * 28);
  const height = (2 * area) / BC;
  triEls.ab.textContent = fmt(AB); triEls.bc.textContent = fmt(BC); triEls.ca.textContent = fmt(CA);
  triEls.h.textContent = fmt(height); triEls.area.textContent = fmt(area); triEls.per.textContent = fmt(AB + BC + CA);
  triEls.angleA.textContent = `${fmt(angleDeg(BCpx, ABpx, CApx), 1)}°`;
  triEls.angleB.textContent = `${fmt(angleDeg(CApx, ABpx, BCpx), 1)}°`;
  triEls.angleC.textContent = `${fmt(angleDeg(ABpx, CApx, BCpx), 1)}°`;
  setText(triEls.sideABLabel, midpoint(A, B), `AB=${fmt(AB)}`);
  setText(triEls.sideBCLabel, { x: (B.x + C.x) / 2 - 20, y: (B.y + C.y) / 2 + 30 }, `a=${fmt(BC)}`);
  setText(triEls.sideCALabel, midpoint(C, A), `CA=${fmt(CA)}`);
  setText(triEls.heightLabel, midpoint(A, foot), `h=${fmt(height)}`);
}
function enableTriangleDrag() {
  if (!triangleSvg) return;
  let active = null;
  triangleSvg.querySelectorAll('[data-point]').forEach(g => {
    g.addEventListener('pointerdown', event => {
      active = g.dataset.point;
      g.setPointerCapture(event.pointerId);
    });
  });
  triangleSvg.addEventListener('pointermove', event => {
    if (!active) return;
    const p = svgPointFromEvent(triangleSvg, event);
    trianglePoints[active] = { x: clamp(p.x, 40, 600), y: clamp(p.y, 45, 390) };
    renderTriangle();
  });
  triangleSvg.addEventListener('pointerup', () => { active = null; });
  triangleSvg.addEventListener('pointercancel', () => { active = null; });
}
document.getElementById('resetTriangleBtn')?.addEventListener('click', () => { trianglePoints = JSON.parse(JSON.stringify(triangleDefault)); renderTriangle(); });
enableTriangleDrag();
renderTriangle();

// Circle visual
const circleR = document.getElementById('circleR');
const circleAngle = document.getElementById('circleAngle');
function polar(cx, cy, r, deg) {
  const rad = deg * Math.PI / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}
function sectorD(cx, cy, r, deg) {
  const p1 = polar(cx, cy, r, 0);
  const p2 = polar(cx, cy, r, deg);
  const large = deg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 0 ${p2.x} ${p2.y} Z`;
}
function arcD(cx, cy, r, deg) {
  const p1 = polar(cx, cy, r, 0);
  const p2 = polar(cx, cy, r, deg);
  const large = deg > 180 ? 1 : 0;
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 0 ${p2.x} ${p2.y}`;
}
function renderCircleVisual() {
  if (!circleR || !circleAngle) return;
  const rUnits = Number(circleR.value);
  const angle = Number(circleAngle.value);
  const pxR = rUnits * 19;
  const cx = 320, cy = 215;
  const p2 = polar(cx, cy, pxR, angle);
  document.getElementById('circleROut').textContent = rUnits;
  document.getElementById('circleAngleOut').textContent = `${angle}°`;
  document.getElementById('circleMain').setAttribute('r', pxR);
  document.getElementById('sectorPath').setAttribute('d', sectorD(cx, cy, pxR, angle));
  document.getElementById('arcPath').setAttribute('d', arcD(cx, cy, pxR, angle));
  setLine(document.getElementById('radiusLine1'), {x:cx,y:cy}, {x:cx+pxR,y:cy});
  setLine(document.getElementById('radiusLine2'), {x:cx,y:cy}, p2);
  setLine(document.getElementById('chordLine'), {x:cx+pxR,y:cy}, p2);
  document.getElementById('radiusLabel').setAttribute('x', cx + pxR/2 - 4);
  document.getElementById('radiusLabel').setAttribute('y', cy - 10);
  document.getElementById('arcText').setAttribute('x', p2.x + 8);
  document.getElementById('arcText').setAttribute('y', p2.y - 8);
  const arcCoeff = (2 * rUnits * angle / 360);
  const sectorCoeff = (rUnits * rUnits * angle / 360);
  document.getElementById('circleDVal').textContent = `${2 * rUnits}`;
  document.getElementById('circleCVal').textContent = `${2 * rUnits}π`;
  document.getElementById('circleSVal').textContent = `${rUnits * rUnits}π`;
  document.getElementById('circleArcVal').textContent = `${fmt(arcCoeff)}π`;
  document.getElementById('circleSectorVal').textContent = `${fmt(sectorCoeff)}π`;
}
circleR?.addEventListener('input', renderCircleVisual);
circleAngle?.addEventListener('input', renderCircleVisual);
renderCircleVisual();

// Coordinate plane visual
const coordSvg = document.getElementById('coordinateSvg');
const coordBounds = { xMin: -10, xMax: 10, yMin: -6, yMax: 6, left: 52, right: 600, top: 38, bottom: 376 };
let coordPoints = { A: { x: -4, y: -2 }, B: { x: 5, y: 3 } };
const coordDefault = JSON.parse(JSON.stringify(coordPoints));
function xToSvg(x) { return coordBounds.left + (x - coordBounds.xMin) / (coordBounds.xMax - coordBounds.xMin) * (coordBounds.right - coordBounds.left); }
function yToSvg(y) { return coordBounds.bottom - (y - coordBounds.yMin) / (coordBounds.yMax - coordBounds.yMin) * (coordBounds.bottom - coordBounds.top); }
function svgToCoord(p) {
  const x = coordBounds.xMin + (p.x - coordBounds.left) / (coordBounds.right - coordBounds.left) * (coordBounds.xMax - coordBounds.xMin);
  const y = coordBounds.yMin + (coordBounds.bottom - p.y) / (coordBounds.bottom - coordBounds.top) * (coordBounds.yMax - coordBounds.yMin);
  return { x: Math.round(clamp(x, coordBounds.xMin, coordBounds.xMax)), y: Math.round(clamp(y, coordBounds.yMin, coordBounds.yMax)) };
}
function coordToPoint(p) { return { x: xToSvg(p.x), y: yToSvg(p.y) }; }
function buildCoordGrid() {
  if (!coordSvg) return;
  const grid = document.getElementById('coordGrid');
  let html = '';
  for (let x = coordBounds.xMin; x <= coordBounds.xMax; x++) {
    const sx = xToSvg(x);
    html += `<line class="${x === 0 ? 'axis-line' : 'grid-line'}" x1="${sx}" y1="${coordBounds.top}" x2="${sx}" y2="${coordBounds.bottom}"></line>`;
    if (x % 2 === 0) html += `<text class="grid-label" x="${sx + 3}" y="${yToSvg(0) + 15}">${x}</text>`;
  }
  for (let y = coordBounds.yMin; y <= coordBounds.yMax; y++) {
    const sy = yToSvg(y);
    html += `<line class="${y === 0 ? 'axis-line' : 'grid-line'}" x1="${coordBounds.left}" y1="${sy}" x2="${coordBounds.right}" y2="${sy}"></line>`;
    if (y % 2 === 0 && y !== 0) html += `<text class="grid-label" x="${xToSvg(0) + 8}" y="${sy - 4}">${y}</text>`;
  }
  html += `<text class="grid-label" x="${coordBounds.right - 12}" y="${yToSvg(0) - 8}">x</text>`;
  html += `<text class="grid-label" x="${xToSvg(0) + 8}" y="${coordBounds.top + 12}">y</text>`;
  grid.innerHTML = html;
}
function renderCoordinate() {
  if (!coordSvg) return;
  const A = coordPoints.A, B = coordPoints.B;
  const As = coordToPoint(A), Bs = coordToPoint(B);
  setLine(document.getElementById('coordLine'), As, Bs);
  coordSvg.querySelectorAll('[data-coord-point]').forEach(g => {
    const p = coordToPoint(coordPoints[g.dataset.coordPoint]);
    g.setAttribute('transform', `translate(${p.x},${p.y})`);
  });
  const M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
  const Ms = coordToPoint(M);
  document.getElementById('midPoint').setAttribute('cx', Ms.x);
  document.getElementById('midPoint').setAttribute('cy', Ms.y);
  document.getElementById('midLabel').setAttribute('x', Ms.x + 10);
  document.getElementById('midLabel').setAttribute('y', Ms.y - 10);
  const dx = B.x - A.x, dy = B.y - A.y;
  const distance = Math.hypot(dx, dy);
  const slope = dx === 0 ? null : dy / dx;
  const intercept = slope === null ? null : A.y - slope * A.x;
  document.getElementById('coordA').textContent = `(${A.x}, ${A.y})`;
  document.getElementById('coordB').textContent = `(${B.x}, ${B.y})`;
  document.getElementById('coordDistance').textContent = `√${dx*dx + dy*dy} ≈ ${fmt(distance)}`;
  document.getElementById('coordMidpoint').textContent = `(${fmt(M.x, 1)}, ${fmt(M.y, 1)})`;
  document.getElementById('coordSlope').textContent = slope === null ? 'չկա' : fmt(slope, 2);
  document.getElementById('coordEquation').textContent = slope === null ? `x = ${A.x}` : `y = ${fmt(slope, 2)}x ${intercept >= 0 ? '+' : '−'} ${fmt(Math.abs(intercept), 2)}`;
}
function enableCoordinateDrag() {
  if (!coordSvg) return;
  let active = null;
  coordSvg.querySelectorAll('[data-coord-point]').forEach(g => {
    g.addEventListener('pointerdown', event => {
      active = g.dataset.coordPoint;
      g.setPointerCapture(event.pointerId);
    });
  });
  coordSvg.addEventListener('pointermove', event => {
    if (!active) return;
    coordPoints[active] = svgToCoord(svgPointFromEvent(coordSvg, event));
    renderCoordinate();
  });
  coordSvg.addEventListener('pointerup', () => { active = null; });
  coordSvg.addEventListener('pointercancel', () => { active = null; });
}
document.getElementById('resetCoordinateBtn')?.addEventListener('click', () => { coordPoints = JSON.parse(JSON.stringify(coordDefault)); renderCoordinate(); });
buildCoordGrid();
enableCoordinateDrag();
renderCoordinate();

// Step 4: quadrilaterals, solid geometry, and vectors
// Quadrilateral visual
const quadType = document.getElementById('quadType');
const quadA = document.getElementById('quadA');
const quadB = document.getElementById('quadB');
const quadH = document.getElementById('quadH');
const quadMeta = {
  rectangle: { name: 'Ուղղանկյուն', formula: 'S = ab', hint: 'Ուղղանկյունում հարևան կողմերը ուղղահայաց են, դրա համար մակերեսը ուղղակի a·b է։' },
  square: { name: 'Քառակուսի', formula: 'S = a²', hint: 'Քառակուսին ուղղանկյուն է, որտեղ բոլոր կողմերը հավասար են։ Այդ պատճառով S=a², P=4a։' },
  parallelogram: { name: 'Զուգահեռագիծ', formula: 'S = ah', hint: 'Զուգահեռագծի մակերեսը կախված է հիմքից և բարձրությունից, ոչ թե թեք կողմի տեսքից։' },
  rhombus: { name: 'Շեղանկյուն', formula: 'S = ah', hint: 'Շեղանկյունը զուգահեռագիծ է հավասար կողմերով․ կարող ես օգտագործել S=ah կամ S=d₁d₂/2։' },
  trapezoid: { name: 'Սեղան', formula: 'S = (a+b)h/2', hint: 'Սեղանի մակերեսը ստացվում է երկու հիմքերի միջինով․ m=(a+b)/2, S=mh։' }
};
function renderQuadrilateral() {
  if (!quadType) return;
  const type = quadType.value;
  const a = Number(quadA.value);
  const b = Number(quadB.value);
  const h = Number(quadH.value);
  document.getElementById('quadAOut').textContent = a;
  document.getElementById('quadBOut').textContent = b;
  document.getElementById('quadHOut').textContent = h;
  const scale = 28;
  const baseY = 330;
  const leftX = 150;
  let points = [];
  let area = 0, perimeter = 0, extra = '—';
  const meta = quadMeta[type];
  if (type === 'square') {
    const s = a * scale;
    points = [{x:leftX,y:baseY-s},{x:leftX+s,y:baseY-s},{x:leftX+s,y:baseY},{x:leftX,y:baseY}];
    area = a*a; perimeter = 4*a; extra = `d = ${fmt(a*Math.sqrt(2))}`;
  } else if (type === 'rectangle') {
    const w = a * scale, hh = b * scale;
    points = [{x:leftX,y:baseY-hh},{x:leftX+w,y:baseY-hh},{x:leftX+w,y:baseY},{x:leftX,y:baseY}];
    area = a*b; perimeter = 2*(a+b); extra = `d = ${fmt(Math.hypot(a,b))}`;
  } else if (type === 'parallelogram') {
    const w = a * scale, side = b * scale, hh = h * scale, shift = Math.min(side * .65, 115);
    points = [{x:leftX+shift,y:baseY-hh},{x:leftX+shift+w,y:baseY-hh},{x:leftX+w,y:baseY},{x:leftX,y:baseY}];
    area = a*h; perimeter = 2*(a+b); extra = `թեք կողմ ≈ ${b}`;
  } else if (type === 'rhombus') {
    const s = a * scale, hh = h * scale, shift = Math.sqrt(Math.max(s*s-hh*hh, 40));
    points = [{x:leftX+shift,y:baseY-hh},{x:leftX+shift+s,y:baseY-hh},{x:leftX+s,y:baseY},{x:leftX,y:baseY}];
    area = a*h; perimeter = 4*a; extra = `P = 4a = ${fmt(perimeter)}`;
  } else {
    const bottom = a * scale, top = b * scale, hh = h * scale, inset = (bottom - top) / 2;
    points = [{x:leftX+inset,y:baseY-hh},{x:leftX+inset+top,y:baseY-hh},{x:leftX+bottom,y:baseY},{x:leftX,y:baseY}];
    area = (a+b)*h/2;
    const leg = Math.hypot((a-b)/2, h);
    perimeter = a+b+2*leg;
    extra = `m = (a+b)/2 = ${fmt((a+b)/2)}`;
  }
  const path = `M ${points.map(p => `${p.x} ${p.y}`).join(' L ')} Z`;
  document.getElementById('quadPath')?.setAttribute('d', path);
  document.getElementById('quadOutline')?.setAttribute('points', points.map(p => `${p.x},${p.y}`).join(' ') + ` ${points[0].x},${points[0].y}`);
  setLine(document.getElementById('quadDiag1'), points[0], points[2]);
  setLine(document.getElementById('quadDiag2'), points[1], points[3]);
  const footTop = { x: points[0].x, y: points[0].y };
  const footBottom = { x: points[0].x, y: points[3].y };
  setLine(document.getElementById('quadHeightLine'), footTop, footBottom);
  setText(document.getElementById('quadALabel'), {x:(points[2].x+points[3].x)/2-12, y:points[2].y+28}, `a=${a}`);
  setText(document.getElementById('quadBLabel'), {x:(points[0].x+points[1].x)/2-12, y:points[0].y-12}, type === 'square' ? `a=${a}` : `b=${b}`);
  setText(document.getElementById('quadHLabel'), {x:footBottom.x+10, y:(footTop.y+footBottom.y)/2}, `h=${type === 'rectangle' ? b : h}`);
  document.getElementById('quadNameLabel').textContent = meta.name;
  document.getElementById('quadName').textContent = meta.name;
  document.getElementById('quadFormula').textContent = meta.formula;
  document.getElementById('quadArea').textContent = fmt(area);
  document.getElementById('quadPerimeter').textContent = fmt(perimeter);
  document.getElementById('quadExtra').textContent = extra;
  document.getElementById('quadHint').innerHTML = meta.hint;
}
[quadType, quadA, quadB, quadH].forEach(el => el?.addEventListener('input', renderQuadrilateral));
[quadType, quadA, quadB, quadH].forEach(el => el?.addEventListener('change', renderQuadrilateral));
renderQuadrilateral();

// Solid geometry visual
const solidType = document.getElementById('solidType');
const solidA = document.getElementById('solidA');
const solidB = document.getElementById('solidB');
const solidH = document.getElementById('solidH');
const solidNames = { cube:'Խորանարդ', cuboid:'Ուղղանկյունանիստ', cylinder:'Գլան', cone:'Կոն', pyramid:'Քառակուսի բուրգ', sphere:'Գունդ' };
function solidFormula(type, a, b, h) {
  if (type === 'cube') return { V: `${a*a*a}`, S: `${6*a*a}`, extra: `a=${a}`, hint: 'Խորանարդում բոլոր կողերը հավասար են․ V=a³, S=6a²։' };
  if (type === 'cuboid') return { V: `${a*b*h}`, S: `${2*(a*b+a*h+b*h)}`, extra: `a=${a}, b=${b}, h=${h}`, hint: 'Ուղղանկյունանիստում ծավալը երեք չափերի արտադրյալն է․ V=abh։' };
  if (type === 'cylinder') return { V: `${a*a*h}π`, S: `${2*a*(a+h)}π`, extra: `r=${a}, h=${h}`, hint: 'Գլանի ծավալը հիմքի մակերես × բարձրություն է․ V=πr²h։' };
  if (type === 'cone') { const l=Math.sqrt(a*a+h*h); return { V: `${fmt(a*a*h/3)}π`, S: `${fmt(a*(a+l))}π`, extra: `l=√(r²+h²)≈${fmt(l)}`, hint: 'Կոնը գլանի նման ունի հիմք πr², բայց ծավալը 3 անգամ փոքր է․ V=πr²h/3։' }; }
  if (type === 'pyramid') { const l=Math.sqrt((a/2)**2+h*h); return { V: fmt(a*a*h/3), S: fmt(a*a+2*a*l), extra: `l≈${fmt(l)}`, hint: 'Քառակուսի բուրգում V=Sհիմք·h/3=a²h/3, իսկ կողային մակերեսը կախված է ապոֆեմից l։' }; }
  return { V: `${fmt(4*a*a*a/3)}π`, S: `${4*a*a}π`, extra: `r=${a}`, hint: 'Գնդի համար պետք է հիշել երկու հիմնական բանաձև՝ V=4πr³/3 և S=4πr²։' };
}
function renderSolidDrawing(type, a, b, h) {
  const g = document.getElementById('solidDrawing');
  if (!g) return;
  const label = (x,y,t,cls='svg-note') => `<text x="${x}" y="${y}" class="${cls}">${t}</text>`;
  const edge = (x1,y1,x2,y2,cls='shape-edge') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" />`;
  if (type === 'cube' || type === 'cuboid') {
    const w = 170 + a*10, ht = 95 + h*7, d = 58 + b*4;
    const x=210, y=116;
    g.innerHTML = `
      <polygon class="shape-fill" points="${x},${y} ${x+w},${y} ${x+w+d},${y-d} ${x+d},${y-d}" />
      <polygon class="shape-fill" points="${x+w},${y} ${x+w},${y+ht} ${x+w+d},${y+ht-d} ${x+w+d},${y-d}" />
      <polygon class="shape-fill" points="${x},${y} ${x+w},${y} ${x+w},${y+ht} ${x},${y+ht}" />
      ${edge(x,y,x+w,y)}${edge(x+w,y,x+w,y+ht)}${edge(x+w,y+ht,x,y+ht)}${edge(x,y+ht,x,y)}
      ${edge(x+d,y-d,x+w+d,y-d)}${edge(x+w+d,y-d,x+w+d,y+ht-d)}${edge(x+w+d,y+ht-d,x+d,y+ht-d)}${edge(x+d,y+ht-d,x+d,y-d)}
      ${edge(x,y,x+d,y-d)}${edge(x+w,y,x+w+d,y-d)}${edge(x+w,y+ht,x+w+d,y+ht-d)}${edge(x,y+ht,x+d,y+ht-d)}
      ${label(x+w/2-10,y+ht+32,`a=${a}`)}${label(x+w+20,y+ht/2,`h=${h}`,'svg-note accent')}${label(x+w+d-18,y-d-12,type==='cube'?`a=${a}`:`b=${b}`)}
    `;
  } else if (type === 'cylinder') {
    const r=70+a*8, ht=120+h*8, cx=320, top=95;
    g.innerHTML = `
      <ellipse cx="${cx}" cy="${top}" rx="${r}" ry="28" class="circle-main" />
      <path d="M ${cx-r} ${top} L ${cx-r} ${top+ht} A ${r} 28 0 0 0 ${cx+r} ${top+ht} L ${cx+r} ${top}" class="shape-fill" />
      <ellipse cx="${cx}" cy="${top+ht}" rx="${r}" ry="28" class="arc-line thin-arc" />
      ${edge(cx,top,cx+r,top,'svg-helper-dashed')}${edge(cx+r+20,top,cx+r+20,top+ht,'shape-edge')}
      ${label(cx+r/2,top-10,`r=${a}`)}${label(cx+r+28,top+ht/2,`h=${h}`,'svg-note accent')}
    `;
  } else if (type === 'cone') {
    const r=80+a*7, ht=145+h*8, cx=320, top=74, by=top+ht;
    g.innerHTML = `
      <path class="shape-fill" d="M ${cx} ${top} L ${cx-r} ${by} A ${r} 29 0 0 0 ${cx+r} ${by} Z" />
      ${edge(cx,top,cx-r,by)}${edge(cx,top,cx+r,by)}<ellipse cx="${cx}" cy="${by}" rx="${r}" ry="29" class="arc-line thin-arc" />
      ${edge(cx,top,cx,by,'svg-helper-dashed')}${edge(cx,by,cx+r,by,'shape-edge')}
      ${label(cx+10,(top+by)/2,`h=${h}`,'svg-note accent')}${label(cx+r/2,by-12,`r=${a}`)}
    `;
  } else if (type === 'pyramid') {
    const s=150+a*10, ht=130+h*8, cx=320, by=330, top=by-ht, dx=65;
    const p1=[cx-s/2,by], p2=[cx+s/2,by], p3=[cx+s/2+dx,by-dx], p4=[cx-s/2+dx,by-dx];
    g.innerHTML = `
      <polygon class="shape-fill" points="${p1} ${p2} ${p3} ${p4}" />
      <polygon class="shape-fill" points="${cx},${top} ${p1} ${p2}" />
      ${edge(cx,top,p1[0],p1[1])}${edge(cx,top,p2[0],p2[1])}${edge(cx,top,p3[0],p3[1])}${edge(cx,top,p4[0],p4[1],'svg-helper-dashed')}
      ${edge(p1[0],p1[1],p2[0],p2[1])}${edge(p2[0],p2[1],p3[0],p3[1])}${edge(p3[0],p3[1],p4[0],p4[1])}${edge(p4[0],p4[1],p1[0],p1[1])}
      ${edge(cx,top,cx,by-25,'svg-helper-dashed')}${label(cx+10,(top+by)/2,`h=${h}`,'svg-note accent')}${label(cx-25,by+30,`a=${a}`)}
    `;
  } else {
    const r=85+a*9, cx=320, cy=215;
    g.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="${r}" class="circle-main" />
      <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="25" class="svg-helper-dashed" />
      <ellipse cx="${cx}" cy="${cy}" rx="${r/2}" ry="${r}" class="svg-helper-dashed" />
      ${edge(cx,cy,cx+r,cy,'shape-edge')}${label(cx+r/2-10,cy-12,`r=${a}`)}
    `;
  }
}
function renderSolid() {
  if (!solidType) return;
  const type = solidType.value, a = Number(solidA.value), b = Number(solidB.value), h = Number(solidH.value);
  document.getElementById('solidAOut').textContent = a;
  document.getElementById('solidBOut').textContent = b;
  document.getElementById('solidHOut').textContent = h;
  const f = solidFormula(type, a, b, h);
  document.getElementById('solidName').textContent = solidNames[type];
  document.getElementById('solidExtra').textContent = f.extra;
  document.getElementById('solidVolume').textContent = f.V;
  document.getElementById('solidSurface').textContent = f.S;
  document.getElementById('solidHint').textContent = f.hint;
  renderSolidDrawing(type, a, b, h);
}
[solidType, solidA, solidB, solidH].forEach(el => el?.addEventListener('input', renderSolid));
[solidType, solidA, solidB, solidH].forEach(el => el?.addEventListener('change', renderSolid));
renderSolid();

// Vector visual
const vectorSvg = document.getElementById('vectorSvg');
const vectorBounds = { xMin: -8, xMax: 8, yMin: -5, yMax: 5, left: 62, right: 590, top: 42, bottom: 376 };
let vectorPoints = { A: { x: 5, y: 2 }, B: { x: -3, y: 4 } };
const vectorDefault = JSON.parse(JSON.stringify(vectorPoints));
function vxToSvg(x) { return vectorBounds.left + (x - vectorBounds.xMin) / (vectorBounds.xMax - vectorBounds.xMin) * (vectorBounds.right - vectorBounds.left); }
function vyToSvg(y) { return vectorBounds.bottom - (y - vectorBounds.yMin) / (vectorBounds.yMax - vectorBounds.yMin) * (vectorBounds.bottom - vectorBounds.top); }
function vCoordToPoint(p) { return { x: vxToSvg(p.x), y: vyToSvg(p.y) }; }
function vSvgToCoord(p) {
  const x = vectorBounds.xMin + (p.x - vectorBounds.left) / (vectorBounds.right - vectorBounds.left) * (vectorBounds.xMax - vectorBounds.xMin);
  const y = vectorBounds.yMin + (vectorBounds.bottom - p.y) / (vectorBounds.bottom - vectorBounds.top) * (vectorBounds.yMax - vectorBounds.yMin);
  return { x: Math.round(clamp(x, vectorBounds.xMin, vectorBounds.xMax)), y: Math.round(clamp(y, vectorBounds.yMin, vectorBounds.yMax)) };
}
function buildVectorGrid() {
  if (!vectorSvg) return;
  const grid = document.getElementById('vectorGrid');
  let html = '';
  for (let x = vectorBounds.xMin; x <= vectorBounds.xMax; x++) {
    const sx = vxToSvg(x);
    html += `<line class="${x === 0 ? 'axis-line' : 'grid-line'}" x1="${sx}" y1="${vectorBounds.top}" x2="${sx}" y2="${vectorBounds.bottom}"></line>`;
    if (x % 2 === 0) html += `<text class="grid-label" x="${sx+3}" y="${vyToSvg(0)+15}">${x}</text>`;
  }
  for (let y = vectorBounds.yMin; y <= vectorBounds.yMax; y++) {
    const sy = vyToSvg(y);
    html += `<line class="${y === 0 ? 'axis-line' : 'grid-line'}" x1="${vectorBounds.left}" y1="${sy}" x2="${vectorBounds.right}" y2="${sy}"></line>`;
    if (y % 2 === 0 && y !== 0) html += `<text class="grid-label" x="${vxToSvg(0)+8}" y="${sy-4}">${y}</text>`;
  }
  grid.innerHTML = html;
}
function vectorArcPath(A, B) {
  const O = vCoordToPoint({x:0,y:0});
  const angA = Math.atan2(-A.y, A.x);
  const angB = Math.atan2(-B.y, B.x);
  const r = 45;
  const p1 = {x:O.x+r*Math.cos(angA), y:O.y+r*Math.sin(angA)};
  const p2 = {x:O.x+r*Math.cos(angB), y:O.y+r*Math.sin(angB)};
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 1 ${p2.x} ${p2.y}`;
}
function renderVector() {
  if (!vectorSvg) return;
  const O = vCoordToPoint({x:0,y:0});
  const A = vectorPoints.A, B = vectorPoints.B;
  const As = vCoordToPoint(A), Bs = vCoordToPoint(B);
  setLine(document.getElementById('vectorAline'), O, As);
  setLine(document.getElementById('vectorBline'), O, Bs);
  document.getElementById('vectorOriginDot').setAttribute('cx', O.x);
  document.getElementById('vectorOriginDot').setAttribute('cy', O.y);
  vectorSvg.querySelectorAll('[data-vector-point]').forEach(g => {
    const p = vCoordToPoint(vectorPoints[g.dataset.vectorPoint]);
    g.setAttribute('transform', `translate(${p.x},${p.y})`);
  });
  setText(document.getElementById('vectorALabel'), {x:As.x+8,y:As.y-8}, 'a');
  setText(document.getElementById('vectorBLabel'), {x:Bs.x+8,y:Bs.y-8}, 'b');
  document.getElementById('vectorAngleArc').setAttribute('d', vectorArcPath(A, B));
  const lenA = Math.hypot(A.x,A.y), lenB = Math.hypot(B.x,B.y);
  const dot = A.x*B.x + A.y*B.y;
  const cos = lenA && lenB ? clamp(dot/(lenA*lenB), -1, 1) : 0;
  const angle = Math.acos(cos) * 180 / Math.PI;
  document.getElementById('vectorAVal').textContent = `(${A.x}, ${A.y})`;
  document.getElementById('vectorBVal').textContent = `(${B.x}, ${B.y})`;
  document.getElementById('vectorLenA').textContent = `√${A.x*A.x+A.y*A.y} ≈ ${fmt(lenA)}`;
  document.getElementById('vectorLenB').textContent = `√${B.x*B.x+B.y*B.y} ≈ ${fmt(lenB)}`;
  document.getElementById('vectorDot').textContent = `${A.x}·${B.x} + ${A.y}·${B.y} = ${dot}`;
  document.getElementById('vectorAngle').textContent = `${fmt(angle,1)}°`;
}
function enableVectorDrag() {
  if (!vectorSvg) return;
  let active = null;
  vectorSvg.querySelectorAll('[data-vector-point]').forEach(g => {
    g.addEventListener('pointerdown', event => { active = g.dataset.vectorPoint; g.setPointerCapture(event.pointerId); });
  });
  vectorSvg.addEventListener('pointermove', event => {
    if (!active) return;
    const coord = vSvgToCoord(svgPointFromEvent(vectorSvg, event));
    if (coord.x === 0 && coord.y === 0) coord.x = 1;
    vectorPoints[active] = coord;
    renderVector();
  });
  vectorSvg.addEventListener('pointerup', () => { active = null; });
  vectorSvg.addEventListener('pointercancel', () => { active = null; });
}
document.getElementById('resetVectorBtn')?.addEventListener('click', () => { vectorPoints = JSON.parse(JSON.stringify(vectorDefault)); renderVector(); });
buildVectorGrid();
enableVectorDrag();
renderVector();


// Step 5: formula-memory game
const formulaGameTopic = document.getElementById('formulaGameTopic');
const newFormulaGameBtn = document.getElementById('newFormulaGameBtn');
const formulaGameStats = document.getElementById('formulaGameStats');
const formulaGameTopicBadge = document.getElementById('formulaGameTopicBadge');
const formulaGameProgress = document.getElementById('formulaGameProgress');
const formulaGameTitle = document.getElementById('formulaGameTitle');
const formulaGamePromptLabel = document.getElementById('formulaGamePromptLabel');
const formulaGamePrompt = document.getElementById('formulaGamePrompt');
const formulaGameMissingNote = document.getElementById('formulaGameMissingNote');
const formulaGameAnswer = document.getElementById('formulaGameAnswer');
const checkFormulaGameBtn = document.getElementById('checkFormulaGameBtn');
const showFormulaGameAnswerBtn = document.getElementById('showFormulaGameAnswerBtn');
const nextFormulaCardBtn = document.getElementById('nextFormulaCardBtn');
const formulaGameFeedback = document.getElementById('formulaGameFeedback');
const formulaGameConnection = document.getElementById('formulaGameConnection');
const formulaGameExample = document.getElementById('formulaGameExample');
const weakFormulaList = document.getElementById('weakFormulaList');

const FORMULA_GAME_STORAGE = 'geometryLabFormulaMemoryStats';
let formulaDeck = [];
let formulaCardIndex = 0;
let currentFormulaCard = null;
let formulaGameAnswered = false;
let formulaGameSession = { correct: 0, wrong: 0, streak: 0, bestStreak: 0 };

function loadFormulaMemoryStats() {
  try {
    return JSON.parse(localStorage.getItem(FORMULA_GAME_STORAGE)) || { total: 0, correct: 0, wrong: 0, bestStreak: 0, weak: {} };
  } catch {
    return { total: 0, correct: 0, wrong: 0, bestStreak: 0, weak: {} };
  }
}
function saveFormulaMemoryStats(stats) {
  localStorage.setItem(FORMULA_GAME_STORAGE, JSON.stringify(stats));
}
function splitFormulaSides(formula) {
  const index = String(formula).indexOf('=');
  if (index === -1) return { left: String(formula), right: '' };
  return {
    left: String(formula).slice(0, index).trim(),
    right: String(formula).slice(index + 1).trim()
  };
}
function formulaCardFromData(formula) {
  const sides = splitFormulaSides(formula.formula);
  const showLeft = Math.random() >= 0.5;
  return {
    ...formula,
    shownSide: showLeft ? 'left' : 'right',
    prompt: showLeft ? sides.left : sides.right,
    expected: showLeft ? sides.right : sides.left,
    fullFormula: formula.formula
  };
}
function shuffleItems(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function normalizeFormulaAnswer(value) {
  return String(value || '')
    .toLowerCase()
    .replaceAll('−', '-')
    .replaceAll('–', '-')
    .replaceAll('—', '-')
    .replaceAll('×', '·')
    .replaceAll('*', '·')
    .replaceAll('∙', '·')
    .replaceAll('π', 'pi')
    .replaceAll('√', 'sqrt')
    .replaceAll('²', '^2')
    .replaceAll('³', '^3')
    .replaceAll('₁', '1')
    .replaceAll('₂', '2')
    .replaceAll('ₐ', 'a')
    .replaceAll('ₒ', 'o')
    .replaceAll('⃗', '')
    .replace(/\s+/g, '')
    .replace(/[()]/g, '')
    .replace(/\./g, '·');
}
function isFormulaAnswerCorrect(userAnswer, expected) {
  const user = normalizeFormulaAnswer(userAnswer);
  const answer = normalizeFormulaAnswer(expected);
  return user.length > 0 && user === answer;
}
function buildFormulaGameTopicOptions() {
  if (!formulaGameTopic) return;
  const topics = data.topics.filter(topic => data.formulas.some(formula => formula.topic === topic.id));
  formulaGameTopic.innerHTML = [
    `<option value="all">Բոլոր բանաձևերը (${data.formulas.length})</option>`,
    ...topics.map(topic => {
      const count = data.formulas.filter(formula => formula.topic === topic.id).length;
      return `<option value="${escapeHtml(topic.id)}">${escapeHtml(topic.title)} (${count})</option>`;
    })
  ].join('');
}
function getFormulaGamePool() {
  const topic = formulaGameTopic?.value || 'all';
  return data.formulas.filter(formula => topic === 'all' || formula.topic === topic);
}
function startFormulaGame() {
  if (!formulaGameTopic) return;
  const pool = getFormulaGamePool();
  formulaDeck = shuffleItems(pool.map(formulaCardFromData));
  formulaCardIndex = 0;
  formulaGameSession = { correct: 0, wrong: 0, streak: 0, bestStreak: 0 };
  formulaGameAnswered = false;
  renderFormulaGameCard();
  renderFormulaGameStats();
  renderWeakFormulas();
}
function renderFormulaGameStats() {
  if (!formulaGameStats) return;
  const saved = loadFormulaMemoryStats();
  const accuracy = saved.total ? Math.round(saved.correct / saved.total * 100) : 0;
  formulaGameStats.innerHTML = `
    <div class="stat-pill"><b>${formulaGameSession.correct}</b><span>այս խաղում ճիշտ</span></div>
    <div class="stat-pill"><b>${formulaGameSession.wrong}</b><span>այս խաղում սխալ</span></div>
    <div class="stat-pill"><b>${formulaGameSession.streak}</b><span>streak</span></div>
    <div class="stat-pill"><b>${saved.total}</b><span>ընդհանուր փորձ</span></div>
    <div class="stat-pill"><b>${accuracy}%</b><span>ընդհանուր ճշտություն</span></div>
    <div class="stat-wide">Լավագույն streak: ${Math.max(saved.bestStreak || 0, formulaGameSession.bestStreak || 0)}</div>
  `;
}
function renderFormulaGameCard() {
  if (!formulaDeck.length) return;
  currentFormulaCard = formulaDeck[formulaCardIndex % formulaDeck.length];
  formulaGameAnswered = false;
  const topic = topicById[currentFormulaCard.topic] || { title: currentFormulaCard.topic, symbol: '•' };
  formulaGameTopicBadge.textContent = `${topic.symbol} ${topic.title}`;
  formulaGameProgress.textContent = `${formulaCardIndex + 1} / ${formulaDeck.length}`;
  formulaGameTitle.textContent = currentFormulaCard.title;
  formulaGamePromptLabel.textContent = currentFormulaCard.shownSide === 'left' ? 'Տրված է ձախ մասը' : 'Տրված է աջ մասը';
  formulaGamePrompt.textContent = currentFormulaCard.prompt;
  formulaGameMissingNote.textContent = currentFormulaCard.shownSide === 'left'
    ? 'Գրիր բանաձևի աջ մասը՝ = նշանից հետո։'
    : 'Գրիր բանաձևի ձախ մասը՝ = նշանից առաջ։';
  formulaGameAnswer.value = '';
  formulaGameAnswer.disabled = false;
  formulaGameFeedback.className = 'formula-feedback';
  formulaGameFeedback.innerHTML = '';
  formulaGameConnection.innerHTML = `<b>Connection</b><p>${escapeHtml(currentFormulaCard.comesFrom)}</p>`;
  formulaGameExample.innerHTML = `<b>Օրինակ</b><p>${escapeHtml(currentFormulaCard.example)}</p><p><b>Լրիվ բանաձևը՝</b> <span class="math-text">${escapeHtml(currentFormulaCard.fullFormula)}</span></p>`;
  setTimeout(() => formulaGameAnswer.focus(), 0);
}
function markFormulaGame(correct) {
  if (!currentFormulaCard || formulaGameAnswered) return;
  formulaGameAnswered = true;
  const saved = loadFormulaMemoryStats();
  saved.total += 1;
  if (correct) {
    saved.correct += 1;
    formulaGameSession.correct += 1;
    formulaGameSession.streak += 1;
    formulaGameSession.bestStreak = Math.max(formulaGameSession.bestStreak, formulaGameSession.streak);
    saved.bestStreak = Math.max(saved.bestStreak || 0, formulaGameSession.streak);
    if (saved.weak[currentFormulaCard.id]) saved.weak[currentFormulaCard.id].correct = (saved.weak[currentFormulaCard.id].correct || 0) + 1;
  } else {
    saved.wrong += 1;
    formulaGameSession.wrong += 1;
    formulaGameSession.streak = 0;
    saved.weak[currentFormulaCard.id] = saved.weak[currentFormulaCard.id] || { wrong: 0, correct: 0, title: currentFormulaCard.title, formula: currentFormulaCard.fullFormula, topic: currentFormulaCard.topic };
    saved.weak[currentFormulaCard.id].wrong += 1;
  }
  saveFormulaMemoryStats(saved);
  renderFormulaGameStats();
  renderWeakFormulas();
}
function checkFormulaGameAnswer() {
  if (!currentFormulaCard || formulaGameAnswered) return;
  const user = formulaGameAnswer.value;
  const correct = isFormulaAnswerCorrect(user, currentFormulaCard.expected);
  markFormulaGame(correct);
  formulaGameFeedback.className = `formula-feedback ${correct ? 'correct' : 'wrong'}`;
  formulaGameFeedback.innerHTML = correct
    ? `<b>Ճիշտ է ✅</b><p>${escapeHtml(currentFormulaCard.fullFormula)}</p>`
    : `<b>Սխալ է ❌</b><p>Ճիշտ բացակայող մասը՝ <span class="math-text">${escapeHtml(currentFormulaCard.expected)}</span></p><p>Լրիվ բանաձևը՝ <span class="math-text">${escapeHtml(currentFormulaCard.fullFormula)}</span></p>`;
}
function showFormulaGameAnswer() {
  if (!currentFormulaCard) return;
  if (!formulaGameAnswered) markFormulaGame(false);
  formulaGameFeedback.className = 'formula-feedback show-answer';
  formulaGameFeedback.innerHTML = `<b>Պատասխան</b><p>Բացակայող մասը՝ <span class="math-text">${escapeHtml(currentFormulaCard.expected)}</span></p><p>Լրիվ բանաձևը՝ <span class="math-text">${escapeHtml(currentFormulaCard.fullFormula)}</span></p>`;
}
function nextFormulaGameCard() {
  if (!formulaDeck.length) return;
  formulaCardIndex = (formulaCardIndex + 1) % formulaDeck.length;
  renderFormulaGameCard();
}
function renderWeakFormulas() {
  if (!weakFormulaList) return;
  const saved = loadFormulaMemoryStats();
  const weak = Object.entries(saved.weak || {})
    .map(([id, item]) => ({ id, ...item, score: (item.wrong || 0) - (item.correct || 0) }))
    .filter(item => item.wrong > 0)
    .sort((a, b) => b.score - a.score || b.wrong - a.wrong)
    .slice(0, 8);
  weakFormulaList.innerHTML = weak.length
    ? weak.map(item => `<div class="weak-formula-item"><b>${escapeHtml(item.title)}</b><span>${escapeHtml(item.formula)}</span><small>wrong: ${item.wrong || 0}, correct after: ${item.correct || 0}</small></div>`).join('')
    : `<div class="weak-formula-item empty">Դեռ թույլ բանաձևեր չկան։ Սխալ պատասխանները կհայտնվեն այստեղ։</div>`;
}

if (formulaGameTopic) buildFormulaGameTopicOptions();
newFormulaGameBtn?.addEventListener('click', startFormulaGame);
formulaGameTopic?.addEventListener('change', startFormulaGame);
checkFormulaGameBtn?.addEventListener('click', checkFormulaGameAnswer);
showFormulaGameAnswerBtn?.addEventListener('click', showFormulaGameAnswer);
nextFormulaCardBtn?.addEventListener('click', nextFormulaGameCard);
formulaGameAnswer?.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    if (!formulaGameAnswered) checkFormulaGameAnswer();
    else nextFormulaGameCard();
  }
});
if (formulaGameTopic) startFormulaGame();

// Step 6: figure-recognition game
const figureGameTopic = document.getElementById('figureGameTopic');
const newFigureGameBtn = document.getElementById('newFigureGameBtn');
const figureGameStats = document.getElementById('figureGameStats');
const figureGameTopicBadge = document.getElementById('figureGameTopicBadge');
const figureGameProgress = document.getElementById('figureGameProgress');
const figureGameTitle = document.getElementById('figureGameTitle');
const figureGameSvgWrap = document.getElementById('figureGameSvgWrap');
const figureGameQuestion = document.getElementById('figureGameQuestion');
const figureChoiceGrid = document.getElementById('figureChoiceGrid');
const showFigureAnswerBtn = document.getElementById('showFigureAnswerBtn');
const nextFigureCardBtn = document.getElementById('nextFigureCardBtn');
const figureGameFeedback = document.getElementById('figureGameFeedback');

const FIGURE_GAME_STORAGE = 'geometryLabFigureGameStats';
let figureDeck = [];
let figureCardIndex = 0;
let currentFigureCard = null;
let figureGameAnswered = false;
let figureGameSession = { correct: 0, wrong: 0, streak: 0, bestStreak: 0 };

function loadFigureGameStats() {
  try {
    return JSON.parse(localStorage.getItem(FIGURE_GAME_STORAGE)) || { total: 0, correct: 0, wrong: 0, bestStreak: 0, weak: {} };
  } catch {
    return { total: 0, correct: 0, wrong: 0, bestStreak: 0, weak: {} };
  }
}
function saveFigureGameStats(stats) {
  localStorage.setItem(FIGURE_GAME_STORAGE, JSON.stringify(stats));
}
function buildFigureGameTopicOptions() {
  if (!figureGameTopic) return;
  const items = data.figureItems || [];
  const topics = data.topics.filter(topic => items.some(item => item.topic === topic.id));
  figureGameTopic.innerHTML = [
    `<option value="all">Բոլոր պատկերները (${items.length})</option>`,
    ...topics.map(topic => {
      const count = items.filter(item => item.topic === topic.id).length;
      return `<option value="${escapeHtml(topic.id)}">${escapeHtml(topic.title)} (${count})</option>`;
    })
  ].join('');
}
function getFigureGamePool() {
  const topic = figureGameTopic?.value || 'all';
  return (data.figureItems || []).filter(item => topic === 'all' || item.topic === topic);
}
function startFigureGame() {
  if (!figureGameTopic || !figureGameSvgWrap) return;
  const pool = getFigureGamePool();
  figureDeck = shuffleItems(pool);
  figureCardIndex = 0;
  figureGameSession = { correct: 0, wrong: 0, streak: 0, bestStreak: 0 };
  renderFigureGameCard();
  renderFigureGameStats();
}
function renderFigureGameStats() {
  if (!figureGameStats) return;
  const saved = loadFigureGameStats();
  const accuracy = saved.total ? Math.round(saved.correct / saved.total * 100) : 0;
  figureGameStats.innerHTML = `
    <div class="stat-pill"><b>${figureGameSession.correct}</b><span>այս խաղում ճիշտ</span></div>
    <div class="stat-pill"><b>${figureGameSession.wrong}</b><span>այս խաղում սխալ</span></div>
    <div class="stat-pill"><b>${figureGameSession.streak}</b><span>streak</span></div>
    <div class="stat-pill"><b>${saved.total}</b><span>ընդհանուր փորձ</span></div>
    <div class="stat-pill"><b>${accuracy}%</b><span>ընդհանուր ճշտություն</span></div>
    <div class="stat-wide">Լավագույն streak: ${Math.max(saved.bestStreak || 0, figureGameSession.bestStreak || 0)}</div>
  `;
}
function markFigureGame(correct, selectedText = '') {
  if (!currentFigureCard || figureGameAnswered) return;
  figureGameAnswered = true;
  const saved = loadFigureGameStats();
  saved.total += 1;
  if (correct) {
    saved.correct += 1;
    figureGameSession.correct += 1;
    figureGameSession.streak += 1;
    figureGameSession.bestStreak = Math.max(figureGameSession.bestStreak, figureGameSession.streak);
    saved.bestStreak = Math.max(saved.bestStreak || 0, figureGameSession.streak);
    if (saved.weak[currentFigureCard.id]) saved.weak[currentFigureCard.id].correct = (saved.weak[currentFigureCard.id].correct || 0) + 1;
  } else {
    saved.wrong += 1;
    figureGameSession.wrong += 1;
    figureGameSession.streak = 0;
    saved.weak[currentFigureCard.id] = saved.weak[currentFigureCard.id] || { wrong: 0, correct: 0, title: currentFigureCard.title, correctAnswer: currentFigureCard.correct, topic: currentFigureCard.topic };
    saved.weak[currentFigureCard.id].wrong += 1;
  }
  saveFigureGameStats(saved);
  renderFigureGameStats();
  renderFigureChoiceState(selectedText);
}
function renderFigureChoiceState(selectedText = '') {
  if (!currentFigureCard || !figureChoiceGrid) return;
  figureChoiceGrid.querySelectorAll('button').forEach(button => {
    button.disabled = figureGameAnswered;
    const answer = button.dataset.answer;
    button.classList.toggle('correct-choice', figureGameAnswered && answer === currentFigureCard.correct);
    button.classList.toggle('wrong-choice', figureGameAnswered && selectedText === answer && answer !== currentFigureCard.correct);
  });
}
function chooseFigureAnswer(answer) {
  if (!currentFigureCard || figureGameAnswered) return;
  const correct = answer === currentFigureCard.correct;
  markFigureGame(correct, answer);
  figureGameFeedback.className = `formula-feedback ${correct ? 'correct' : 'wrong'}`;
  figureGameFeedback.innerHTML = correct
    ? `<b>Ճիշտ է ✅</b><p>${escapeHtml(currentFigureCard.hint)}</p>`
    : `<b>Սխալ է ❌</b><p>Ճիշտ պատասխանը՝ <span class="math-text">${escapeHtml(currentFigureCard.correct)}</span></p><p>${escapeHtml(currentFigureCard.hint)}</p>`;
}
function showFigureAnswer() {
  if (!currentFigureCard) return;
  if (!figureGameAnswered) markFigureGame(false, '');
  figureGameFeedback.className = 'formula-feedback show-answer';
  figureGameFeedback.innerHTML = `<b>Պատասխան</b><p>Ճիշտ պատասխանը՝ <span class="math-text">${escapeHtml(currentFigureCard.correct)}</span></p><p>${escapeHtml(currentFigureCard.hint)}</p>`;
}
function nextFigureGameCard() {
  if (!figureDeck.length) return;
  figureCardIndex = (figureCardIndex + 1) % figureDeck.length;
  renderFigureGameCard();
}
function renderFigureGameCard() {
  if (!figureDeck.length || !figureGameSvgWrap) return;
  currentFigureCard = figureDeck[figureCardIndex % figureDeck.length];
  figureGameAnswered = false;
  const topic = topicById[currentFigureCard.topic] || { title: currentFigureCard.topic, symbol: '•' };
  figureGameTopicBadge.textContent = `${topic.symbol} ${topic.title}`;
  figureGameProgress.textContent = `${figureCardIndex + 1} / ${figureDeck.length}`;
  figureGameTitle.textContent = currentFigureCard.title;
  figureGameQuestion.textContent = currentFigureCard.question;
  figureGameSvgWrap.innerHTML = renderFigureVisual(currentFigureCard.visual);
  figureChoiceGrid.innerHTML = shuffleItems(currentFigureCard.options).map(option => `
    <button type="button" class="figure-choice" data-answer="${escapeHtml(option)}">${escapeHtml(option)}</button>
  `).join('');
  figureChoiceGrid.querySelectorAll('button[data-answer]').forEach(button => {
    button.addEventListener('click', () => chooseFigureAnswer(button.dataset.answer));
  });
  figureGameFeedback.className = 'formula-feedback';
  figureGameFeedback.innerHTML = '';
}

function renderFigureVisual(type) {
  const commonDefs = `
    <defs>
      <marker id="arrowHead" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth"><path d="M0,0 L0,6 L9,3 z" fill="currentColor"></path></marker>
      <linearGradient id="softFill" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="rgba(122,72,215,.16)"></stop><stop offset="1" stop-color="rgba(24,186,207,.16)"></stop></linearGradient>
    </defs>`;
  const axisGrid = `
    <g class="figure-grid">
      ${[-4,-3,-2,-1,0,1,2,3,4].map(i => `<line x1="${260 + i*44}" y1="36" x2="${260 + i*44}" y2="344"></line><line x1="80" y1="${190 + i*34}" x2="440" y2="${190 + i*34}"></line>`).join('')}
      <line class="figure-axis" x1="80" y1="190" x2="440" y2="190"></line><line class="figure-axis" x1="260" y1="36" x2="260" y2="344"></line>
    </g>`;
  const wrap = inner => `<svg class="figure-game-svg" viewBox="0 0 520 380" role="img" aria-label="geometry visual">${commonDefs}${inner}</svg>`;
  const label = (x, y, text, cls='') => `<text class="figure-label ${cls}" x="${x}" y="${y}">${text}</text>`;
  const point = (x, y, text) => `<circle class="figure-point" cx="${x}" cy="${y}" r="7"></circle>${label(x+10,y-8,text)}`;

  const triangleBase = `<polygon class="figure-shape" points="95,305 425,305 235,70"></polygon>${point(95,305,'B')}${point(425,305,'C')}${point(235,70,'A')}`;
  if (type === 'triangle-height') return wrap(`${triangleBase}<line class="highlight-line" x1="235" y1="70" x2="235" y2="305"></line><path class="right-mark" d="M235 305 L255 305 L255 285"></path>${label(248,190,'h','accent-label')}`);
  if (type === 'triangle-median') return wrap(`${triangleBase}<circle class="mini-point" cx="260" cy="305" r="5"></circle><line class="highlight-line" x1="235" y1="70" x2="260" y2="305"></line><line class="equal-mark" x1="168" y1="294" x2="173" y2="316"></line><line class="equal-mark" x1="349" y1="294" x2="354" y2="316"></line>${label(264,325,'M','accent-label')}`);
  if (type === 'triangle-bisector') return wrap(`${triangleBase}<line class="highlight-line" x1="235" y1="70" x2="286" y2="305"></line><path class="angle-arc" d="M215 98 Q232 113 236 135"></path><path class="angle-arc" d="M236 135 Q251 112 263 95"></path>${label(244,129,'∠ = ∠','accent-label')}`);
  if (type === 'right-angle') return wrap(`<polygon class="figure-shape" points="120,310 410,310 120,95"></polygon>${point(120,310,'A')}${point(410,310,'B')}${point(120,95,'C')}<path class="right-mark highlight-stroke" d="M120 310 L148 310 L148 282 L120 282"></path>${label(154,300,'90°','accent-label')}`);
  if (type === 'square-diagonal') return wrap(`<rect class="figure-shape" x="135" y="75" width="250" height="250" rx="10"></rect><line class="highlight-line" x1="135" y1="325" x2="385" y2="75"></line>${point(135,325,'A')}${point(385,75,'C')}${label(248,178,'d','accent-label')}${label(245,348,'a')}`);
  if (type === 'trapezoid-midline') return wrap(`<polygon class="figure-shape" points="110,305 410,305 345,105 175,105"></polygon><line class="highlight-line" x1="143" y1="205" x2="378" y2="205"></line><line class="equal-mark" x1="134" y1="193" x2="154" y2="200"></line><line class="equal-mark" x1="365" y1="196" x2="385" y2="190"></line>${label(245,196,'m = (a+b)/2','accent-label')}${label(242,330,'a')}${label(247,95,'b')}`);
  if (type === 'circle-radius') return wrap(`<circle class="figure-shape circle" cx="260" cy="190" r="120"></circle><circle class="mini-point" cx="260" cy="190" r="5"></circle><line class="highlight-line" x1="260" y1="190" x2="360" y2="125"></line>${label(302,148,'r','accent-label')}${label(250,185,'O')}`);
  if (type === 'circle-diameter') return wrap(`<circle class="figure-shape circle" cx="260" cy="190" r="120"></circle><circle class="mini-point" cx="260" cy="190" r="5"></circle><line class="highlight-line" x1="140" y1="190" x2="380" y2="190"></line>${label(250,177,'O')}${label(250,218,'d = 2r','accent-label')}`);
  if (type === 'circle-chord') return wrap(`<circle class="figure-shape circle" cx="260" cy="190" r="120"></circle><line class="highlight-line" x1="171" y1="111" x2="360" y2="263"></line>${point(171,111,'A')}${point(360,263,'B')}${label(254,180,'լար','accent-label')}`);
  if (type === 'circle-sector') return wrap(`<circle class="figure-shape circle" cx="260" cy="190" r="120"></circle><path class="sector-fill" d="M260 190 L380 190 A120 120 0 0 0 320 86 Z"></path><line class="highlight-line" x1="260" y1="190" x2="380" y2="190"></line><line class="highlight-line" x1="260" y1="190" x2="320" y2="86"></line>${label(312,151,'սեկտոր','accent-label')}`);
  if (type === 'central-angle') return wrap(`<circle class="figure-shape circle" cx="260" cy="190" r="120"></circle><circle class="mini-point" cx="260" cy="190" r="5"></circle><line class="highlight-line" x1="260" y1="190" x2="380" y2="190"></line><line class="highlight-line" x1="260" y1="190" x2="320" y2="86"></line><path class="angle-arc big" d="M307 190 A47 47 0 0 0 284 150"></path>${label(300,180,'α','accent-label')}${label(250,185,'O')}`);
  if (type === 'inscribed-angle') return wrap(`<circle class="figure-shape circle" cx="260" cy="190" r="120"></circle><line class="highlight-line" x1="170" y1="110" x2="390" y2="190"></line><line class="highlight-line" x1="170" y1="110" x2="315" y2="296"></line><path class="angle-arc big" d="M194 119 Q218 139 209 160"></path>${point(170,110,'A')}${point(390,190,'B')}${point(315,296,'C')}${label(203,138,'∠A','accent-label')}`);
  if (type === 'solid-height') return wrap(`<polygon class="figure-shape" points="150,305 360,305 410,250 198,250"></polygon><polygon class="figure-shape muted-shape" points="150,125 360,125 410,70 198,70"></polygon><line class="figure-edge" x1="150" y1="125" x2="150" y2="305"></line><line class="figure-edge" x1="360" y1="125" x2="360" y2="305"></line><line class="figure-edge" x1="410" y1="70" x2="410" y2="250"></line><line class="figure-edge" x1="198" y1="70" x2="198" y2="250"></line><line class="highlight-line" x1="430" y1="70" x2="430" y2="250"></line><path class="right-mark" d="M410 250 L430 250 L430 230"></path>${label(438,165,'h','accent-label')}`);
  if (type === 'coordinate-midpoint') return wrap(`${axisGrid}<line class="highlight-line" x1="150" y1="275" x2="370" y2="105"></line>${point(150,275,'A')}${point(370,105,'B')}<circle class="figure-point accent-point" cx="260" cy="190" r="8"></circle>${label(270,184,'M','accent-label')}`);
  if (type === 'coordinate-distance') return wrap(`${axisGrid}<line class="highlight-line" x1="145" y1="285" x2="385" y2="110"></line><line class="helper-dash" x1="145" y1="285" x2="385" y2="285"></line><line class="helper-dash" x1="385" y1="285" x2="385" y2="110"></line>${point(145,285,'A')}${point(385,110,'B')}${label(238,184,'AB','accent-label')}`);
  if (type === 'vector-angle') return wrap(`<line class="figure-axis" x1="90" y1="300" x2="430" y2="300"></line><line class="figure-axis" x1="120" y1="335" x2="120" y2="55"></line><line class="vector-highlight-a" x1="160" y1="285" x2="370" y2="140" marker-end="url(#arrowHead)"></line><line class="vector-highlight-b" x1="160" y1="285" x2="410" y2="285" marker-end="url(#arrowHead)"></line><path class="angle-arc big" d="M235 285 A75 75 0 0 0 222 242"></path><circle class="mini-point" cx="160" cy="285" r="5"></circle>${label(374,143,'a⃗','accent-label')}${label(414,288,'b⃗','accent-label')}${label(235,265,'φ','accent-label')}`);
  return wrap(`<rect class="figure-shape" x="120" y="90" width="280" height="200" rx="18"></rect><text class="figure-label accent-label" x="190" y="200">Պատկեր</text>`);
}

if (figureGameTopic) buildFigureGameTopicOptions();
newFigureGameBtn?.addEventListener('click', startFigureGame);
figureGameTopic?.addEventListener('change', startFigureGame);
showFigureAnswerBtn?.addEventListener('click', showFigureAnswer);
nextFigureCardBtn?.addEventListener('click', nextFigureGameCard);
if (figureGameTopic) startFigureGame();

// Step 7: exam-practice game from the user's geometry CSVs
const examGroupFilter = document.getElementById('examGroupFilter');
const examTopicFilter = document.getElementById('examTopicFilter');
const examTypeFilter = document.getElementById('examTypeFilter');
const examSearch = document.getElementById('examSearch');
const newExamRoundBtn = document.getElementById('newExamRoundBtn');
const examPracticeStats = document.getElementById('examPracticeStats');
const examTopicBadge = document.getElementById('examTopicBadge');
const examTypeBadge = document.getElementById('examTypeBadge');
const examProgress = document.getElementById('examProgress');
const examSourceLine = document.getElementById('examSourceLine');
const examQuestion = document.getElementById('examQuestion');
const examImageNote = document.getElementById('examImageNote');
const examAnswerArea = document.getElementById('examAnswerArea');
const checkExamAnswerBtn = document.getElementById('checkExamAnswerBtn');
const showExamAnswerBtn = document.getElementById('showExamAnswerBtn');
const showExamSolutionBtn = document.getElementById('showExamSolutionBtn');
const nextExamQuestionBtn = document.getElementById('nextExamQuestionBtn');
const examFeedback = document.getElementById('examFeedback');

const EXAM_PRACTICE_STORAGE = 'geometryLabExamPracticeStats';
const examBank = window.GEOMETRY_EXAM_PRACTICE?.items || [];
let examDeck = [];
let examCardIndex = 0;
let currentExamQuestion = null;
let selectedExamChoice = null;
let examAnswered = false;
let examSession = { correct: 0, wrong: 0, streak: 0, bestStreak: 0 };

const examTopicNames = {
  plane: 'Plane geometry',
  solid: 'Solid geometry',
  coordinate: 'Coordinate geometry / vectors',
  vectors: 'Վեկտորներ',
  triangles: 'Եռանկյուններ',
  quadrilaterals: 'Քառանկյուններ',
  circle: 'Շրջան'
};
const examTypeNames = { mcq: 'MCQ', short: 'Կարճ պատասխան', bundle: 'Պնդումների փունջ' };

function loadExamStats() {
  try {
    return JSON.parse(localStorage.getItem(EXAM_PRACTICE_STORAGE)) || { total: 0, correct: 0, wrong: 0, bestStreak: 0, weak: {} };
  } catch {
    return { total: 0, correct: 0, wrong: 0, bestStreak: 0, weak: {} };
  }
}
function saveExamStats(stats) {
  localStorage.setItem(EXAM_PRACTICE_STORAGE, JSON.stringify(stats));
}
function cleanExamHtml(value) {
  const safe = escapeHtml(value || '');
  return safe
    .replaceAll('&lt;br&gt;', '<br>')
    .replaceAll('&lt;br/&gt;', '<br>')
    .replaceAll('&lt;br /&gt;', '<br>')
    .replace(/\n/g, '<br>');
}
function normalizeExamAnswer(value) {
  return String(value || '')
    .toLowerCase()
    .replaceAll('−', '-')
    .replaceAll('–', '-')
    .replaceAll('×', '*')
    .replaceAll('·', '*')
    .replaceAll(',', '.')
    .replaceAll('√', 'sqrt')
    .replaceAll('π', 'pi')
    .replaceAll('²', '^2')
    .replaceAll('³', '^3')
    .replace(/\s+/g, '')
    .trim();
}
function examMatchesFilter(item) {
  const group = examGroupFilter?.value || 'all';
  const topic = examTopicFilter?.value || 'all';
  const type = examTypeFilter?.value || 'all';
  const query = (examSearch?.value || '').trim().toLowerCase();
  if (group !== 'all' && item.group !== group) return false;
  if (type !== 'all' && item.type !== type) return false;
  if (topic !== 'all' && item.majorTopic !== topic && item.subTopic !== topic) return false;
  if (query) {
    const haystack = [
      item.id, item.sourceFile, item.sectionLabel, item.topicLabel, item.question, item.correctText,
      ...(item.answers || []).map(answer => answer.text),
      ...(item.statements || [])
    ].join(' ').toLowerCase();
    if (!haystack.includes(query)) return false;
  }
  return true;
}
function getExamPool() {
  return examBank.filter(examMatchesFilter);
}
function startExamPractice() {
  if (!examAnswerArea || !examBank.length) return;
  const pool = getExamPool();
  examDeck = shuffleItems(pool);
  examCardIndex = 0;
  examSession = { correct: 0, wrong: 0, streak: 0, bestStreak: 0 };
  renderExamQuestion();
  renderExamStats();
}
function renderExamStats() {
  if (!examPracticeStats) return;
  const saved = loadExamStats();
  const poolCount = getExamPool().length;
  const accuracy = saved.total ? Math.round(saved.correct / saved.total * 100) : 0;
  examPracticeStats.innerHTML = `
    <div class="stat-pill"><b>${poolCount}</b><span>ընտրված bank</span></div>
    <div class="stat-pill"><b>${examSession.correct}</b><span>այս խաղում ճիշտ</span></div>
    <div class="stat-pill"><b>${examSession.wrong}</b><span>այս խաղում սխալ</span></div>
    <div class="stat-pill"><b>${examSession.streak}</b><span>streak</span></div>
    <div class="stat-pill"><b>${saved.total}</b><span>ընդհանուր փորձ</span></div>
    <div class="stat-pill"><b>${accuracy}%</b><span>ընդհանուր ճշտություն</span></div>
  `;
}
function currentExamCorrectText() {
  if (!currentExamQuestion) return '—';
  if (currentExamQuestion.type === 'mcq') return `${currentExamQuestion.correctIndex}) ${currentExamQuestion.correctText}`;
  if (currentExamQuestion.type === 'short') return currentExamQuestion.correctText || '—';
  if (currentExamQuestion.type === 'bundle') {
    return (currentExamQuestion.correctStatements || []).map((answer, index) => `${index + 1}) ${answer}`).join(' • ');
  }
  return '—';
}
function markExamPractice(correct) {
  if (!currentExamQuestion || examAnswered) return;
  examAnswered = true;
  const saved = loadExamStats();
  saved.total += 1;
  if (correct) {
    saved.correct += 1;
    examSession.correct += 1;
    examSession.streak += 1;
    examSession.bestStreak = Math.max(examSession.bestStreak, examSession.streak);
    saved.bestStreak = Math.max(saved.bestStreak || 0, examSession.streak);
    if (saved.weak[currentExamQuestion.uid]) saved.weak[currentExamQuestion.uid].correct = (saved.weak[currentExamQuestion.uid].correct || 0) + 1;
  } else {
    saved.wrong += 1;
    examSession.wrong += 1;
    examSession.streak = 0;
    saved.weak[currentExamQuestion.uid] = saved.weak[currentExamQuestion.uid] || {
      wrong: 0,
      correct: 0,
      id: currentExamQuestion.id,
      sourceFile: currentExamQuestion.sourceFile,
      type: currentExamQuestion.type,
      topic: currentExamQuestion.topicLabel
    };
    saved.weak[currentExamQuestion.uid].wrong += 1;
  }
  saveExamStats(saved);
  renderExamStats();
}
function renderExamQuestion() {
  if (!examAnswerArea || !examQuestion) return;
  if (!examDeck.length) {
    currentExamQuestion = null;
    examTopicBadge.textContent = '—';
    examTypeBadge.textContent = '—';
    examProgress.textContent = '0 / 0';
    examSourceLine.textContent = 'Այս ֆիլտրերով հարց չկա։ Փոխիր թեման, տիպը կամ որոնման բառը։';
    examQuestion.innerHTML = 'Չգտնվեց հարց։';
    examImageNote.innerHTML = '';
    examAnswerArea.innerHTML = '';
    examFeedback.className = 'formula-feedback';
    examFeedback.innerHTML = '';
    if (examSolutionPanel) examSolutionPanel.innerHTML = '';
    return;
  }
  currentExamQuestion = examDeck[examCardIndex % examDeck.length];
  selectedExamChoice = null;
  examAnswered = false;
  const topicLabel = examTopicNames[currentExamQuestion.subTopic] || examTopicNames[currentExamQuestion.majorTopic] || currentExamQuestion.topicLabel;
  examTopicBadge.textContent = topicLabel;
  examTypeBadge.textContent = examTypeNames[currentExamQuestion.type] || currentExamQuestion.type;
  examProgress.textContent = `${examCardIndex + 1} / ${examDeck.length}`;
  examSourceLine.textContent = `${currentExamQuestion.group} • ${currentExamQuestion.sourceFile} • ${currentExamQuestion.sectionLabel} • ID: ${currentExamQuestion.id}`;
  examQuestion.innerHTML = cleanExamHtml(currentExamQuestion.question || '—');
  examImageNote.innerHTML = currentExamQuestion.image
    ? `<span>CSV image path: <b>${escapeHtml(currentExamQuestion.image)}</b> — այս standalone էջում նկարը չի բեռնվում, եթե asset-ը չկա։</span>`
    : '';
  examFeedback.className = 'formula-feedback';
  examFeedback.innerHTML = '';
  if (examSolutionPanel) examSolutionPanel.innerHTML = '';
  if (currentExamQuestion.type === 'mcq') renderExamMcqAnswer();
  else if (currentExamQuestion.type === 'short') renderExamShortAnswer();
  else if (currentExamQuestion.type === 'bundle') renderExamBundleAnswer();
}
function renderExamMcqAnswer() {
  examAnswerArea.innerHTML = `
    <div class="exam-choice-grid">
      ${(currentExamQuestion.answers || []).map(answer => `
        <button type="button" class="exam-choice" data-index="${answer.index}">
          <b>${answer.index}</b><span>${cleanExamHtml(answer.text)}</span>
        </button>
      `).join('')}
    </div>
  `;
  examAnswerArea.querySelectorAll('.exam-choice').forEach(button => {
    button.addEventListener('click', () => {
      if (examAnswered) return;
      selectedExamChoice = Number(button.dataset.index);
      examAnswerArea.querySelectorAll('.exam-choice').forEach(item => item.classList.remove('selected'));
      button.classList.add('selected');
    });
  });
}
function renderExamShortAnswer() {
  examAnswerArea.innerHTML = `
    <label class="answer-box-label" for="examShortAnswer">Քո պատասխանը</label>
    <input id="examShortAnswer" class="answer-box" type="text" autocomplete="off" placeholder="Գրիր պատասխանը այստեղ" />
    <div class="checker-note">Կարճ պատասխանների ստուգումը basic է․ ընդունում է comma/dot, √/sqrt, π/pi տարբերակները, բայց վնասված CSV պատասխանները պետք է հետո ձեռքով ստուգել։</div>
  `;
  document.getElementById('examShortAnswer')?.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      if (!examAnswered) checkExamAnswer();
      else nextExamQuestion();
    }
  });
}
function renderExamBundleAnswer() {
  examAnswerArea.innerHTML = `
    <div class="bundle-answer-grid">
      ${(currentExamQuestion.statements || []).map((statement, index) => `
        <div class="bundle-statement-row" data-statement-index="${index}">
          <p><b>${index + 1})</b> ${cleanExamHtml(statement)}</p>
          <div class="bundle-radio-row">
            <label><input type="radio" name="examStmt${index}" value="ճիշտ է"> Ճիշտ է</label>
            <label><input type="radio" name="examStmt${index}" value="սխալ է"> Սխալ է</label>
            <label><input type="radio" name="examStmt${index}" value="չգիտեմ"> Չգիտեմ</label>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
function getBundleSelections() {
  return (currentExamQuestion.statements || []).map((_, index) => {
    const checked = examAnswerArea.querySelector(`input[name="examStmt${index}"]:checked`);
    return checked ? checked.value : '';
  });
}

function currentExamUserAnswerText() {
  if (!currentExamQuestion) return '—';
  if (currentExamQuestion.type === 'mcq') {
    if (!selectedExamChoice) return 'ընտրված չէ';
    const chosen = (currentExamQuestion.answers || []).find(answer => answer.index === selectedExamChoice);
    return `${selectedExamChoice}) ${chosen?.text || ''}`.trim();
  }
  if (currentExamQuestion.type === 'short') {
    return document.getElementById('examShortAnswer')?.value?.trim() || 'գրված չէ';
  }
  if (currentExamQuestion.type === 'bundle') {
    return getBundleSelections().map((answer, index) => `${index + 1}) ${answer || 'ընտրված չէ'}`).join(' • ');
  }
  return '—';
}

function getExamFormulaCandidates(item) {
  if (!item || !data?.formulas?.length) return [];
  const text = [
    item.question, item.topicLabel, item.sectionLabel, item.majorTopic, item.subTopic,
    item.correctText, ...(item.answers || []).map(answer => answer.text), ...(item.statements || [])
  ].join(' ').toLowerCase();

  const topicMap = {
    plane: ['triangles', 'quadrilaterals', 'circle', 'area-perimeter'],
    triangles: ['triangles', 'area-perimeter'],
    quadrilaterals: ['quadrilaterals', 'area-perimeter'],
    circle: ['circle', 'area-perimeter'],
    solid: ['solid'],
    coordinate: ['coordinate', 'vectors'],
    vectors: ['vectors', 'coordinate']
  };
  const preferredTopics = new Set([...(topicMap[item.subTopic] || []), ...(topicMap[item.majorTopic] || [])]);
  let pool = data.formulas.filter(formula => preferredTopics.size ? preferredTopics.has(formula.topic) : true);
  if (!pool.length) pool = data.formulas;

  const rules = [
    { rx: /եռանկ|triangle|բարձր|միջնագ|կիսորդ|պյութագոր|անկյուն/i, words: ['triangle', 'height', 'angle', 'pythagoras', 'median', 'bisector', 'similarity'] },
    { rx: /քառակ|ուղղանկ|զուգահեռ|շեղանկ|սեղան|quadr/i, words: ['square', 'rectangle', 'parallelogram', 'rhombus', 'trapezoid', 'diagonal'] },
    { rx: /շրջան|շառավ|տրամագ|լար|աղեղ|սեկտոր|circle/i, words: ['circle', 'radius', 'diameter', 'arc', 'sector', 'chord'] },
    { rx: /ծավալ|մակերև|խորանարդ|գլան|կոն|բուրգ|գունդ|պրիզմ|solid/i, words: ['volume', 'surface', 'cube', 'cylinder', 'cone', 'pyramid', 'sphere', 'prism'] },
    { rx: /կոորդ|միջնակետ|հեռավոր|ուղղի|հավասար|coordinate|slope/i, words: ['coordinates', 'distance', 'midpoint', 'line', 'slope'] },
    { rx: /վեկտոր|սկալյար|vector/i, words: ['vector', 'dot product', 'angle'] },
    { rx: /մակերես|պարագիծ|area|perimeter/i, words: ['area', 'perimeter', 'S', 'P'] }
  ];

  const scored = pool.map(formula => {
    const formulaText = [formula.title, formula.formula, formula.use, formula.comesFrom, formula.example, ...(formula.tags || [])].join(' ').toLowerCase();
    let score = preferredTopics.has(formula.topic) ? 2 : 0;
    for (const rule of rules) {
      if (rule.rx.test(text)) {
        score += rule.words.some(word => formulaText.includes(word.toLowerCase())) ? 4 : 0;
      }
    }
    for (const tag of formula.tags || []) {
      if (text.includes(String(tag).toLowerCase())) score += 2;
    }
    if (text.includes('s=') && formula.formula.toLowerCase().includes('s')) score += 1;
    if (text.includes('v=') && formula.formula.toLowerCase().includes('v')) score += 1;
    return { formula, score };
  }).sort((a, b) => b.score - a.score);

  const picked = scored.filter(item => item.score > 1).slice(0, 4).map(item => item.formula);
  if (picked.length) return picked;
  return pool.slice(0, 3);
}

function buildExamSolutionHtml() {
  const item = currentExamQuestion;
  if (!item) return '';
  const topicLabel = examTopicNames[item.subTopic] || examTopicNames[item.majorTopic] || item.topicLabel || 'Geometry';
  const formulas = getExamFormulaCandidates(item);
  const formulasHtml = formulas.length ? formulas.map(formula => `
    <article class="solution-formula-card">
      <div class="solution-formula-top"><span>${escapeHtml(topicById[formula.topic]?.title || formula.topic)}</span></div>
      <b>${escapeHtml(formula.title)}</b>
      <div class="solution-formula-line">${escapeHtml(formula.formula)}</div>
      <p>${escapeHtml(formula.use)}</p>
      <details>
        <summary>Connection</summary>
        <p>${escapeHtml(formula.comesFrom)}</p>
      </details>
    </article>
  `).join('') : '<p class="muted-text">Այս հարցի համար ավտոմատ բանաձև չի գտնվել։ Օգտագործիր source-ը և ճիշտ պատասխանը՝ ձեռքով ստուգելու համար։</p>';

  let answerBlock = '';
  if (item.type === 'mcq') {
    answerBlock = `<div class="solution-answer-box"><b>Ճիշտ տարբերակ</b><span>${escapeHtml(item.correctIndex)}) ${escapeHtml(item.correctText || '')}</span></div>`;
  } else if (item.type === 'short') {
    answerBlock = `<div class="solution-answer-box"><b>Ճիշտ պատասխան</b><span>${escapeHtml(item.correctText || '—')}</span></div>`;
  } else if (item.type === 'bundle') {
    answerBlock = `<div class="solution-answer-box"><b>Պնդումների ճիշտ պատասխաններ</b><span>${escapeHtml(currentExamCorrectText())}</span></div>`;
  }

  const typeAdvice = {
    mcq: 'MCQ-ում նախ գտիր պահանջվող մեծությունը, հետո համեմատիր ստացվածը 4 տարբերակների հետ։ Եթե պատասխանը չի համընկնում, ստուգիր չափման միավորը և նշանը։',
    short: 'Կարճ պատասխանում պետք է գրել միայն վերջնական արժեքը։ Մինչև գրելը պարզեցրու արմատները, կոտորակները և միավորները։',
    bundle: 'Պնդումների փնջում ամեն պնդում ստուգիր առանձին։ Մեկ ճիշտ պնդումը չի նշանակում, որ մյուսներն էլ նույն տրամաբանությամբ ճիշտ են։'
  };

  return `
    <article class="solution-card">
      <div class="solution-head">
        <div>
          <p class="eyebrow">Լուծման օգնական</p>
          <h3>${escapeHtml(item.id)} • ${escapeHtml(topicLabel)}</h3>
        </div>
        <span class="solution-type-badge">${escapeHtml(examTypeNames[item.type] || item.type)}</span>
      </div>

      <div class="solution-question-copy">
        <b>Հարցը</b>
        <p>${cleanExamHtml(item.question || '—')}</p>
      </div>

      <div class="solution-steps">${renderTemplateSteps(getSolutionTemplate(item))}</div>

      ${answerBlock}

      <div class="solution-user-row">
        <div><b>Քո պատասխանը</b><span>${escapeHtml(currentExamUserAnswerText())}</span></div>
        <div><b>Source</b><span>${escapeHtml(item.group)} • ${escapeHtml(item.sourceFile)} • ${escapeHtml(item.sectionLabel)} • ${escapeHtml(item.id)}</span></div>
      </div>

      <h4 class="solution-subtitle">Կապված բանաձևեր</h4>
      <div class="solution-formula-grid">${formulasHtml}</div>

      <div class="solution-warning">
        <b>Նշում</b>
        Այս բաժինը ավտոմատ լուծման օգնական է ամբողջ 1480 հարցի համար։ Քանի որ CSV-ներում կան OCR վնասված տեղեր, եթե հարցը տարօրինակ է երևում, source տողից գտիր նույն ID-ն քո app-ում և հետո ձեռքով շտկիր/ավելացրու ավելի կոնկրետ լուծում։
      </div>
    </article>
  `;
}

function showExamSolution() {
  if (!currentExamQuestion || !examSolutionPanel) return;
  examSolutionPanel.innerHTML = buildExamSolutionHtml();
  examSolutionPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function checkExamAnswer() {
  if (!currentExamQuestion || examAnswered) return;
  let correct = false;
  if (currentExamQuestion.type === 'mcq') {
    correct = selectedExamChoice === currentExamQuestion.correctIndex;
    examAnswerArea.querySelectorAll('.exam-choice').forEach(button => {
      const index = Number(button.dataset.index);
      button.classList.toggle('correct-choice', index === currentExamQuestion.correctIndex);
      button.classList.toggle('wrong-choice', selectedExamChoice === index && index !== currentExamQuestion.correctIndex);
      button.disabled = true;
    });
  } else if (currentExamQuestion.type === 'short') {
    const user = document.getElementById('examShortAnswer')?.value || '';
    correct = normalizeExamAnswer(user) === normalizeExamAnswer(currentExamQuestion.correctText);
  } else if (currentExamQuestion.type === 'bundle') {
    const selections = getBundleSelections();
    correct = selections.every((value, index) => normalizeExamAnswer(value) === normalizeExamAnswer(currentExamQuestion.correctStatements[index]));
    examAnswerArea.querySelectorAll('.bundle-statement-row').forEach(row => {
      const index = Number(row.dataset.statementIndex);
      const chosen = selections[index];
      const expected = currentExamQuestion.correctStatements[index];
      row.classList.toggle('correct-row', normalizeExamAnswer(chosen) === normalizeExamAnswer(expected));
      row.classList.toggle('wrong-row', normalizeExamAnswer(chosen) !== normalizeExamAnswer(expected));
    });
    examAnswerArea.querySelectorAll('input').forEach(input => input.disabled = true);
  }
  markExamPractice(correct);
  examFeedback.className = `formula-feedback ${correct ? 'correct' : 'wrong'}`;
  examFeedback.innerHTML = correct
    ? `<b>Ճիշտ է ✅</b><p>Source: ${escapeHtml(currentExamQuestion.sourceFile)} • ${escapeHtml(currentExamQuestion.id)}</p>`
    : `<b>Սխալ է ❌</b><p>Ճիշտ պատասխանը՝ <span class="math-text">${escapeHtml(currentExamCorrectText())}</span></p><p class="muted-text">Սեղմիր «Լուծում», որ տեսնես քայլերի պլանը, ճիշտ պատասխանը և համապատասխան բանաձևերը։</p>`;
}
function showExamAnswer() {
  if (!currentExamQuestion) return;
  if (!examAnswered) markExamPractice(false);
  if (currentExamQuestion.type === 'mcq') {
    examAnswerArea.querySelectorAll('.exam-choice').forEach(button => {
      const index = Number(button.dataset.index);
      button.classList.toggle('correct-choice', index === currentExamQuestion.correctIndex);
      button.disabled = true;
    });
  } else if (currentExamQuestion.type === 'bundle') {
    examAnswerArea.querySelectorAll('.bundle-statement-row').forEach(row => {
      const index = Number(row.dataset.statementIndex);
      row.classList.add('show-row-answer');
      row.dataset.correct = currentExamQuestion.correctStatements[index] || '';
    });
    examAnswerArea.querySelectorAll('input').forEach(input => input.disabled = true);
  }
  examFeedback.className = 'formula-feedback show-answer';
  examFeedback.innerHTML = `<b>Պատասխան</b><p><span class="math-text">${escapeHtml(currentExamCorrectText())}</span></p>`;
}
function nextExamQuestion() {
  if (!examDeck.length) return;
  examCardIndex = (examCardIndex + 1) % examDeck.length;
  renderExamQuestion();
}

newExamRoundBtn?.addEventListener('click', startExamPractice);
examGroupFilter?.addEventListener('change', startExamPractice);
examTopicFilter?.addEventListener('change', startExamPractice);
examTypeFilter?.addEventListener('change', startExamPractice);
examSearch?.addEventListener('input', () => {
  clearTimeout(window.__examSearchTimer);
  window.__examSearchTimer = setTimeout(startExamPractice, 180);
});
checkExamAnswerBtn?.addEventListener('click', checkExamAnswer);
showExamAnswerBtn?.addEventListener('click', showExamAnswer);
showExamSolutionBtn?.addEventListener('click', showExamSolution);
nextExamQuestionBtn?.addEventListener('click', nextExamQuestion);
if (examAnswerArea) startExamPractice();


// Phase 10: progress dashboard, cheat sheets, advanced visuals, and better solution templates
function safeJsonStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
  catch { return fallback; }
}
function percent(correct, total) { return total ? `${Math.round(correct / total * 100)}%` : '0%'; }

function renderProgressDashboard() {
  const dashboard = document.getElementById('progressDashboard');
  const weakBox = document.getElementById('progressWeakList');
  if (!dashboard && !weakBox) return;
  const formula = safeJsonStorage('geometryLabFormulaMemoryStats', { total:0, correct:0, wrong:0, bestStreak:0, weak:{} });
  const figure = safeJsonStorage('geometryLabFigureGameStats', { total:0, correct:0, wrong:0, bestStreak:0 });
  const exam = safeJsonStorage('geometryLabExamPracticeStats', { total:0, correct:0, wrong:0, bestStreak:0 });
  const cards = [
    ['Formula memory', formula.correct || 0, formula.total || 0, formula.bestStreak || 0, 'games.html#formulaGame'],
    ['Figure recognition', figure.correct || 0, figure.total || 0, figure.bestStreak || 0, 'games.html#figureGame'],
    ['Practice', exam.correct || 0, exam.total || 0, exam.bestStreak || 0, 'practice.html#exam']
  ];
  if (dashboard) dashboard.innerHTML = cards.map(([name, correct, total, streak, href]) => `
    <a class="progress-card" href="${href}">
      <span>${name}</span>
      <b>${percent(correct, total)}</b>
      <p>${correct}/${total} correct • best streak ${streak}</p>
    </a>`).join('');
  if (weakBox) {
    const weak = Object.values(formula.weak || {}).sort((a,b)=>(b.wrong||0)-(a.wrong||0)).slice(0,10);
    weakBox.innerHTML = weak.length ? weak.map(item => `
      <article class="weak-formula-item"><b>${escapeHtml(item.title || 'Formula')}</b><span>${escapeHtml(item.formula || '')}</span><small>wrong: ${item.wrong || 0}</small></article>`).join('') : '<article class="weak-formula-item empty">Դեռ թույլ բանաձևեր չկան։ Խաղա formula-memory game-ը, և սխալները կհայտնվեն այստեղ։</article>';
  }
}

function renderCheatsheets() {
  const tabs = document.getElementById('cheatsheetTabs');
  const content = document.getElementById('cheatsheetContent');
  if (!tabs || !content) return;
  const topicIds = [...new Set(data.formulas.map(f => f.topic))];
  let active = 'all';
  function draw() {
    tabs.innerHTML = [{id:'all', title:'Բոլորը'}, ...topicIds.map(id => ({id, title: topicById[id]?.title || id}))].map(t => `<button type="button" class="filter-pill ${t.id===active?'active':''}" data-sheet="${t.id}">${escapeHtml(t.title)}</button>`).join('');
    tabs.querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => { active = btn.dataset.sheet; draw(); }));
    const list = data.formulas.filter(f => active === 'all' || f.topic === active);
    const grouped = list.reduce((acc, f) => { (acc[f.topic] ||= []).push(f); return acc; }, {});
    content.innerHTML = Object.entries(grouped).map(([topic, items]) => `
      <section class="cheat-topic"><h2>${escapeHtml(topicById[topic]?.title || topic)}</h2><div class="cheat-grid">
        ${items.map(f => `<div class="cheat-row"><b>${escapeHtml(f.title)}</b><span>${escapeHtml(f.formula)}</span></div>`).join('')}
      </div></section>`).join('');
  }
  draw();
}

function initAdvancedVisuals() {
  const pythA = document.getElementById('pythA');
  const pythB = document.getElementById('pythB');
  const pythOut = document.getElementById('pythOut');
  function updatePyth() { if (!pythA || !pythB || !pythOut) return; const a=+pythA.value,b=+pythB.value,c=Math.hypot(a,b); pythOut.textContent = `c = √(${a}² + ${b}²) = ${fmt(c,2)}`; }
  pythA?.addEventListener('input', updatePyth); pythB?.addEventListener('input', updatePyth); updatePyth();

  const similarK = document.getElementById('similarK'); const similarOut = document.getElementById('similarOut'); const similarBig = document.getElementById('similarBig');
  function updateSimilar() { if (!similarK || !similarOut) return; const k=+similarK.value; similarOut.textContent = `կողմեր ×${fmt(k,1)}, մակերես ×${fmt(k*k,2)}`; if (similarBig) { const w=60*k, h=45*k; similarBig.setAttribute('points', `150,145 ${150+w},145 150,${145-h}`); } }
  similarK?.addEventListener('input', updateSimilar); updateSimilar();

  const rel = document.getElementById('circleAngleRel'); const relOut = document.getElementById('angleRelOut');
  function updateRel() { if (!rel || !relOut) return; relOut.textContent = `կենտրոնական = ${rel.value}°, ներգծյալ = ${fmt(+rel.value/2,1)}°`; }
  rel?.addEventListener('input', updateRel); updateRel();

  const trapA = document.getElementById('trapA'), trapB = document.getElementById('trapB'), trapOut = document.getElementById('trapOut'), trapShape = document.getElementById('trapShape'), trapMid = document.getElementById('trapMid');
  function updateTrap(){ if(!trapA||!trapB||!trapOut) return; const a=+trapA.value,b=+trapB.value,m=(a+b)/2; trapOut.textContent = `m = (${a}+${b})/2 = ${fmt(m,1)}`; const cx=140; if(trapShape) trapShape.setAttribute('points', `${cx-a/2},145 ${cx+a/2},145 ${cx+b/2},55 ${cx-b/2},55`); if(trapMid) { trapMid.setAttribute('x1', cx-m/2); trapMid.setAttribute('x2', cx+m/2); } }
  trapA?.addEventListener('input', updateTrap); trapB?.addEventListener('input', updateTrap); updateTrap();

  const projAngle = document.getElementById('projAngle'), projOut = document.getElementById('projOut'), projVec = document.getElementById('projVec'), projDrop = document.getElementById('projDrop'), projBase = document.getElementById('projBase');
  function updateProj(){ if(!projAngle||!projOut) return; const len=100, deg=+projAngle.value, rad=deg*Math.PI/180, x=35+len*Math.cos(rad), y=140-len*Math.sin(rad); projOut.textContent = `|a|=10, φ=${deg}°, projection = 10cosφ ≈ ${fmt(10*Math.cos(rad),2)}`; if(projVec){projVec.setAttribute('x2',x); projVec.setAttribute('y2',y);} if(projDrop){projDrop.setAttribute('x1',x); projDrop.setAttribute('y1',y); projDrop.setAttribute('x2',x); projDrop.setAttribute('y2',140);} if(projBase){projBase.setAttribute('x2',x);} }
  projAngle?.addEventListener('input', updateProj); updateProj();
}

function getSolutionTemplate(item) {
  if (!item) return [];
  const text = `${item.question || ''} ${item.subTopic || ''} ${item.majorTopic || ''}`.toLowerCase();
  const topic = item.subTopic || item.majorTopic || '';
  if (topic.includes('coordinate') || /կոորդինատ|միջնակետ|հեռավոր|ուղղի|շրջանագծի հավասարում/.test(text)) {
    return [
      ['Որոշիր տրված կետերը', 'Գրիր A(x₁,y₁), B(x₂,y₂) կամ կենտրոնի կոորդինատները։'],
      ['Ընտրիր բանաձևը', 'Distance՝ AB=√((x₂−x₁)²+(y₂−y₁)²), midpoint՝ M=((x₁+x₂)/2;(y₁+y₂)/2), slope՝ k=(y₂−y₁)/(x₂−x₁)։'],
      ['Տեղադրիր թվերը', 'Առանձին հաշվիր Δx և Δy, հետո միայն քառակուսի/արմատ/բաժանում։'],
      ['Ստուգիր նշանը', 'Slope-ի և ուղղի հավասարման մեջ նշանը կարևոր է, distance-ում՝ ոչ այնքան, որովհետև քառակուսի է։']
    ];
  }
  if (topic.includes('vector') || /վեկտոր|սկալյար|dot|անկյուն երկու/.test(text)) {
    return [
      ['Գրիր վեկտորների կոորդինատները', 'Եթե տրված են կետեր, նախ գտիր վեկտորը՝ (x₂−x₁; y₂−y₁)։'],
      ['Ընտրիր գործողությունը', 'Երկարություն՝ |a|=√(x²+y²), սկալյար արտադրյալ՝ a·b=x₁x₂+y₁y₂։'],
      ['Անկյունի դեպքում', 'cosφ=(a·b)/(|a||b|), իսկ ուղղահայացության համար a·b=0։'],
      ['Համեմատիր պատասխանի տեսքը', 'Պատասխանը կարող է լինել թիվ, արմատ, cos արժեք կամ անկյուն։']
    ];
  }
  if (topic.includes('solid') || /ծավալ|մակերևույթ|գլան|կոն|բուրգ|խորանարդ|գունդ|պրիզմա/.test(text)) {
    return [
      ['Ճանաչիր մարմինը', 'Խորանարդ, ուղղանկյունանիստ, գլան, կոն, բուրգ կամ գունդ։'],
      ['Որոշիր՝ V, Sկողմն․ թե Sլրիվ', 'Ծավալը, կողային մակերևույթը և լրիվ մակերևույթը տարբեր բանաձևեր ունեն։'],
      ['Հիշիր հատուկ գործակիցը', 'Կոն/բուրգ ծավալում կա 1/3, գնդի ծավալում՝ 4/3։'],
      ['Միավորները ստուգիր', 'Մակերեսը քառակուսի միավոր է, ծավալը՝ խորանարդ միավոր։']
    ];
  }
  if (topic.includes('circle') || /շրջան|շառավիղ|տրամագիծ|լար|աղեղ|սեկտոր|շոշափող/.test(text)) {
    return [
      ['Գտիր r-ը', 'Եթե տրված է տրամագիծ d, ապա նախ r=d/2։'],
      ['Ընտրիր օբյեկտը', 'Շրջանի մակերես՝ πr², շրջանագծի երկարություն՝ 2πr, աղեղ՝ 2πr·α/360°, սեկտոր՝ πr²·α/360°։'],
      ['Անկյունային կապեր', 'Նույն աղեղի վրա ներգծյալ անկյունը կենտրոնական անկյան կեսն է։'],
      ['Շոշափող', 'Շոշափման կետում շառավիղը ուղղահայաց է շոշափողին։']
    ];
  }
  if (topic.includes('quadrilateral') || /քառակուսի|ուղղանկյուն|սեղան|շեղանկյուն|զուգահեռագիծ/.test(text)) {
    return [
      ['Ճանաչիր քառանկյան տեսակը', 'Քառակուսի, ուղղանկյուն, զուգահեռագիծ, շեղանկյուն կամ սեղան։'],
      ['Մակերեսի հիմքը', 'Ուղղանկյուն՝ ab, զուգահեռագիծ՝ ah, սեղան՝ (a+b)h/2, շեղանկյուն՝ d₁d₂/2։'],
      ['Անկյունագծերի դեպքում', 'Ուղղանկյան/քառակուսու անկյունագիծը հաճախ գալիս է Պյութագորասից։'],
      ['Ստուգիր /2-ը', 'Սեղան և շեղանկյուն/որոշ մակերեսների բանաձևերում հաճախ կա /2։']
    ];
  }
  if (topic.includes('triangle') || /եռանկյուն|բարձրություն|միջնագիծ|կիսորդ|ներքնաձիգ|էջ/.test(text)) {
    return [
      ['Գծիր եռանկյունը', 'Նշիր տրված կողմերը, անկյունները, բարձրությունը կամ միջնագիծը։'],
      ['Ընտրիր բանաձևը', 'Մակերես՝ S=ah/2, ուղղանկյուն՝ c²=a²+b², նմանություն՝ կողմերի հարաբերություն։'],
      ['Տեղադրիր ճիշտ կողմը', 'Բարձրությունը պետք է իջեցված լինի հենց ընտրված հիմքին։'],
      ['Ստուգիր վերջնականը', 'Մակերեսների հարաբերությունը նմանության դեպքում k² է, ոչ թե k։']
    ];
  }
  return [
    ['Ճանաչիր թեման', 'Որոշիր՝ գործ ունես երկարության, անկյան, մակերեսի, ծավալի, կոորդինատի, թե վեկտորի հետ։'],
    ['Ընտրիր բանաձևը', 'Օգտագործիր ստորև բերված կապված formula cards-ը։'],
    ['Տեղադրիր տվյալները', 'Առանձնացրու տրված թվերը և գրիր հաշվարկը քայլ առ քայլ։'],
    ['Ստուգիր պատասխանը', 'Համեմատիր ճիշտ պատասխանի հետ և ստուգիր միավորը։']
  ];
}

function renderTemplateSteps(steps) {
  return steps.map((step, index) => `<div class="solution-step"><span>${index + 1}</span><p><b>${escapeHtml(step[0])}։</b> ${escapeHtml(step[1])}</p></div>`).join('');
}

renderProgressDashboard();
renderCheatsheets();
initAdvancedVisuals();
