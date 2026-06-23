#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const assets = path.join(root, 'assets');
fs.mkdirSync(assets, { recursive: true });

const css = `
  .bg{fill:#fffefb}
  .ink{stroke:#111;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;fill:none}
  .thin{stroke:#111;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;fill:none}
  .txt{font-family:"Comic Sans MS","Bradley Hand","Marker Felt",system-ui,sans-serif;fill:#111}
  .title{font-size:44px;font-weight:800}
  .axis{font-size:23px}
  .label{font-size:24px}
  .small{font-size:18px}
  .red{stroke:#e33232;fill:none}
  .blue{stroke:#1768bd;fill:none}
  .green{stroke:#24a044;fill:none}
  .purple{stroke:#8e44ad;fill:none}
  .orange{stroke:#f28c28;fill:none}
  .brown{stroke:#8b572a;fill:none}
  .pink{stroke:#df5f9b;fill:none}
  .gray{stroke:#777;fill:none}
  .yellow{stroke:#e2c600;fill:none}
  .cyan{stroke:#16b8c8;fill:none}
`;

const colors = ['red', 'blue', 'green', 'purple', 'orange', 'brown', 'pink', 'gray', 'cyan', 'yellow'];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function text(x, y, value, cls = 'label', anchor = 'start') {
  return `<text class="txt ${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${escapeXml(value)}</text>`;
}

function rotatedText(x, y, value, cls = 'label') {
  return `<text class="txt ${cls}" x="${x}" y="${y}" text-anchor="middle" transform="rotate(-90 ${x} ${y})">${escapeXml(value)}</text>`;
}

function roughRect(x, y, w, h) {
  return `<path class="ink" d="M${x + 6} ${y + 10} C${x + 88} ${y - 2}, ${x + w - 85} ${y + 2}, ${x + w - 8} ${y + 10}"/>
<path class="ink" d="M${x + w - 8} ${y + 10} C${x + w + 5} ${y + 92}, ${x + w + 2} ${y + h - 82}, ${x + w - 10} ${y + h - 8}"/>
<path class="ink" d="M${x + w - 10} ${y + h - 8} C${x + w - 90} ${y + h + 4}, ${x + 92} ${y + h + 3}, ${x + 6} ${y + h - 8}"/>
<path class="ink" d="M${x + 6} ${y + h - 8} C${x - 3} ${y + h - 90}, ${x - 2} ${y + 90}, ${x + 6} ${y + 10}"/>`;
}

function axis(x, y, w, h, opts) {
  const yTicks = opts.yTicks.map((tick) => {
    const yy = y + h - tick.pos * h;
    return `${text(x - 18, yy + 8, tick.label, 'axis', 'end')}`;
  }).join('\n');
  const xTicks = opts.xTicks.map((tick) => {
    const xx = x + tick.pos * w;
    return `${text(xx, y + h + 44, tick.label, 'axis', 'middle')}`;
  }).join('\n');
  return `${yTicks}
${xTicks}
<path class="ink" d="M${x} ${y} L${x} ${y + h} L${x + w} ${y + h}"/>
  ${rotatedText(x - 78, y + h / 2, opts.yLabel, 'axis')}
${text(x + w / 2, y + h + 100, opts.xLabel, 'axis', 'middle')}`;
}

function plotLine(points, cls) {
  const jittered = points.map(([x, y], i) => [x, y + (i % 2 === 0 ? -4 : 3)]);
  const d = jittered.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
  return `<path class="${cls}" style="stroke-width:5" d="${d}"/>`;
}

function star(x, y, cls) {
  return `<path class="${cls}" style="stroke-width:3" d="M${x} ${y - 18} L${x + 6} ${y - 6} L${x + 20} ${y - 4} L${x + 10} ${y + 6} L${x + 13} ${y + 20} L${x} ${y + 13} L${x - 13} ${y + 20} L${x - 10} ${y + 6} L${x - 20} ${y - 4} L${x - 6} ${y - 6} Z"/>`;
}

function legend(items) {
  const x = 135;
  const y = 125;
  const row = 48;
  const h = items.length * row + 34;
  const body = items.map((item, i) => {
    const yy = y + 44 + i * row;
    return `<path class="${item.cls}" style="stroke-width:4" d="M${x + 18} ${yy - 7} L${x + 62} ${yy - 7}"/>
${text(x + 82, yy, item.label, 'axis')}`;
  }).join('\n');
  return `${roughRect(x, y, 350, h)}\n${body}`;
}

function lineChart(file, config) {
  const width = 1250;
  const height = 1250;
  const chart = { x: 120, y: 160, w: 1000, h: 820 };
  const xAt = (pos) => chart.x + pos * chart.w;
  const yAt = (val) => chart.y + chart.h - val * chart.h;
  const series = config.series.map((s, i) => {
    const cls = colors[i % colors.length];
    const points = s.values.map((v, idx) => [xAt(idx / (s.values.length - 1)), yAt(v)]);
    const last = points[points.length - 1];
    return `${plotLine(points, cls)}
${star(last[0] + 18, last[1], cls)}
${text(last[0] + 48, last[1] + 8, s.endLabel, 'label')}`;
  }).join('\n');
  const content = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>Скетчноут Metaflora Dumb Dev</title>
<style>${css}</style>
<rect class="bg" width="${width}" height="${height}"/>
${text(625, 74, config.title, 'title', 'middle')}
${legend(config.series.map((s, i) => ({ label: s.label, cls: colors[i % colors.length] })))}
${axis(chart.x, chart.y, chart.w, chart.h, {
  yLabel: config.yLabel,
  xLabel: config.xLabel,
  yTicks: config.yTicks,
  xTicks: config.xTicks,
})}
${series}
${config.footer ? text(625, 1185, config.footer, 'axis', 'middle') : ''}
</svg>
`;
  write(file, content);
}

function write(file, content) {
  fs.writeFileSync(path.join(assets, file), content, 'utf8');
}

write('logo.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img">
<title>Скетчноут Metaflora Dumb Dev</title>
<style>${css}</style>
<rect class="bg" width="512" height="512"/>
${roughRect(55, 58, 402, 370)}
<path class="green" style="stroke-width:16" d="M145 335 C190 250, 260 198, 372 132"/>
<path class="ink" d="M185 185 C148 160, 126 130, 120 98 C165 104, 198 132, 212 170 Z"/>
<path class="ink" d="M292 164 C310 116, 338 88, 382 80 C382 128, 354 160, 316 182 Z"/>
${text(256, 394, 'dumb-dev', 'label', 'middle')}
${text(256, 430, 'режет лишнее', 'axis', 'middle')}
</svg>
`);

lineChart('hero-sketchnote.svg', {
  title: 'Расход токенов на задачу',
  yLabel: 'токены',
  xLabel: 'шаги работы',
  footer: 'dumb-dev не объясняет очевидное и не строит лишние слои',
  yTicks: [{ label: '1200', pos: 0.9 }, { label: '800', pos: 0.6 }, { label: '400', pos: 0.3 }, { label: '0', pos: 0 }],
  xTicks: [{ label: 'старт', pos: 0 }, { label: 'код', pos: 0.33 }, { label: 'ревью', pos: 0.66 }, { label: 'итог', pos: 1 }],
  series: [
    { label: 'обычный агент', endLabel: '1180', values: [0.08, 0.25, 0.45, 0.72, 0.88, 0.96] },
    { label: 'dumb-dev', endLabel: '260', values: [0.07, 0.11, 0.14, 0.17, 0.2, 0.22] },
    { label: 'ручной сеньор', endLabel: '420', values: [0.08, 0.15, 0.22, 0.27, 0.32, 0.36] },
  ],
});

lineChart('foundation-comparison.svg', {
  title: 'Что добавляет dumb-dev',
  yLabel: 'эффект',
  xLabel: 'фичи',
  footer: 'не новый фреймворк, а режим против архитектурного шума',
  yTicks: [{ label: '100', pos: 0.9 }, { label: '50', pos: 0.45 }, { label: '0', pos: 0 }],
  xTicks: [{ label: 'минимум', pos: 0 }, { label: 'ревью', pos: 0.33 }, { label: 'score', pos: 0.66 }, { label: 'токены', pos: 1 }],
  series: [
    { label: 'простота', endLabel: '92', values: [0.35, 0.55, 0.74, 0.9] },
    { label: 'грубость к мусору', endLabel: '88', values: [0.15, 0.5, 0.78, 0.86] },
    { label: 'экономия', endLabel: '81', values: [0.2, 0.4, 0.62, 0.8] },
  ],
});

lineChart('modes-sketchnote.svg', {
  title: 'Режимы строгости',
  yLabel: 'уровень',
  xLabel: 'режим',
  footer: 'vibe молчит, chill объясняет, IDGAF режет без церемоний',
  yTicks: [{ label: '100', pos: 0.9 }, { label: '50', pos: 0.5 }, { label: '0', pos: 0.1 }],
  xTicks: [{ label: 'vibe', pos: 0 }, { label: 'chill', pos: 0.5 }, { label: 'IDGAF', pos: 1 }],
  series: [
    { label: 'строгость', endLabel: '95', values: [0.2, 0.55, 0.92] },
    { label: 'терпение', endLabel: '10', values: [0.82, 0.45, 0.1] },
    { label: 'простота', endLabel: '82', values: [0.62, 0.74, 0.82] },
  ],
});

lineChart('dumb-score-sketchnote.svg', {
  title: 'Оценка dumb-score',
  yLabel: 'баллы',
  xLabel: 'тип решения',
  footer: 'чем больше лишних слоёв, тем ниже оценка',
  yTicks: [{ label: '100', pos: 0.9 }, { label: '70', pos: 0.62 }, { label: '40', pos: 0.34 }, { label: '0', pos: 0 }],
  xTicks: [{ label: 'стандарт', pos: 0 }, { label: 'хелпер', pos: 0.25 }, { label: 'слой', pos: 0.5 }, { label: 'фабрика', pos: 0.75 }, { label: 'пакет', pos: 1 }],
  series: [
    { label: 'хорошо', endLabel: '91', values: [0.88, 0.84, 0.72, 0.64, 0.58] },
    { label: 'плохо', endLabel: '28', values: [0.72, 0.58, 0.45, 0.34, 0.24] },
  ],
});

lineChart('brutal-review-sketchnote.svg', {
  title: 'Что удаляет жёсткое ревью',
  yLabel: 'мусор',
  xLabel: 'находки',
  footer: 'ревью не добавляет задачи, а показывает что выкинуть',
  yTicks: [{ label: '900', pos: 0.9 }, { label: '500', pos: 0.5 }, { label: '0', pos: 0 }],
  xTicks: [{ label: 'файлы', pos: 0 }, { label: 'зависимости', pos: 0.33 }, { label: 'слои', pos: 0.66 }, { label: 'токены', pos: 1 }],
  series: [
    { label: 'до ревью', endLabel: '920', values: [0.78, 0.82, 0.88, 0.92] },
    { label: 'после ревью', endLabel: '180', values: [0.42, 0.3, 0.22, 0.16] },
  ],
});

lineChart('shortest-path-sketchnote.svg', {
  title: 'Самый короткий путь',
  yLabel: 'стоимость',
  xLabel: 'выбор',
  footer: 'сначала ищем готовое, только потом пишем новое',
  yTicks: [{ label: '100', pos: 0.9 }, { label: '50', pos: 0.5 }, { label: '0', pos: 0.1 }],
  xTicks: [{ label: 'ничего', pos: 0 }, { label: 'проект', pos: 0.25 }, { label: 'стандарт', pos: 0.5 }, { label: 'функция', pos: 0.75 }, { label: 'новое', pos: 1 }],
  series: [
    { label: 'сразу новое', endLabel: '95', values: [0.22, 0.35, 0.52, 0.72, 0.92] },
    { label: 'через лестницу', endLabel: '24', values: [0.18, 0.2, 0.22, 0.23, 0.24] },
  ],
});

lineChart('token-burn-sketchnote.svg', {
  title: 'Съедаем токены',
  yLabel: 'вывод',
  xLabel: 'ответ агента',
  footer: 'съедаем прелюдии, пересказ задачи и очевидные объяснения',
  yTicks: [{ label: '900', pos: 0.9 }, { label: '500', pos: 0.5 }, { label: '100', pos: 0.1 }],
  xTicks: [{ label: 'план', pos: 0 }, { label: 'эссе', pos: 0.33 }, { label: 'код', pos: 0.66 }, { label: 'итог', pos: 1 }],
  series: [
    { label: 'без режима', endLabel: '860', values: [0.35, 0.62, 0.78, 0.86] },
    { label: 'dumb-dev', endLabel: '120', values: [0.16, 0.14, 0.13, 0.12] },
  ],
});

console.log(`wrote star-history style assets to ${assets}`);
