#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const assets = path.join(root, 'assets');
fs.mkdirSync(assets, { recursive: true });

const css = `
  .bg{fill:#fffdf8}
  .ink{stroke:#111;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;fill:none}
  .thin{stroke:#111;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;fill:none}
  .dash{stroke-dasharray:8 8}
  .txt{font-family:"Comic Sans MS","Bradley Hand","Marker Felt",system-ui,sans-serif;fill:#111}
  .h1{font-size:48px;font-weight:800}
  .h2{font-size:30px;font-weight:800}
  .body{font-size:22px}
  .small{font-size:17px}
  .tiny{font-size:14px}
  .red{stroke:#e23b3b;fill:none}
  .blue{stroke:#2676d8;fill:none}
  .green{stroke:#2aa84a;fill:none}
  .orange{stroke:#f28c28;fill:none}
  .purple{stroke:#8e44ad;fill:none}
  .pink{stroke:#e56aa0;fill:none}
  .gray{stroke:#747474;fill:none}
  .fill-red{fill:#ffe0e0}
  .fill-blue{fill:#e5f0ff}
  .fill-green{fill:#e6f7df}
  .fill-orange{fill:#fff0d9}
  .fill-yellow{fill:#fff6bf}
  .fill-gray{fill:#f1f1f1}
`;

function svg(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>Скетчноут Metaflora Dumb Dev</title>
<style>${css}</style>
<rect class="bg" x="0" y="0" width="${width}" height="${height}"/>
${body}
</svg>
`;
}

function text(x, y, value, cls = 'body') {
  return `<text class="txt ${cls}" x="${x}" y="${y}">${escapeXml(value)}</text>`;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function box(x, y, w, h, fill = 'fill-gray') {
  return `<rect class="${fill}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>
<path class="ink" d="M${x + 3} ${y + 8} C${x + 55} ${y - 4}, ${x + w - 65} ${y + 2}, ${x + w - 5} ${y + 7}"/>
<path class="ink" d="M${x + w - 4} ${y + 7} C${x + w + 5} ${y + 75}, ${x + w + 2} ${y + h - 54}, ${x + w - 8} ${y + h - 6}"/>
<path class="ink" d="M${x + w - 8} ${y + h - 6} C${x + w - 75} ${y + h + 6}, ${x + 80} ${y + h + 4}, ${x + 6} ${y + h - 4}"/>
<path class="ink" d="M${x + 6} ${y + h - 4} C${x - 4} ${y + h - 64}, ${x - 2} ${y + 75}, ${x + 3} ${y + 8}"/>`;
}

function arrow(x1, y1, x2, y2, cls = 'ink') {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const angle = Math.atan2(dy, dx);
  const a1 = angle + Math.PI * 0.82;
  const a2 = angle - Math.PI * 0.82;
  const len = 18;
  const p1 = `${x2 + Math.cos(a1) * len} ${y2 + Math.sin(a1) * len}`;
  const p2 = `${x2 + Math.cos(a2) * len} ${y2 + Math.sin(a2) * len}`;
  return `<path class="${cls}" d="M${x1} ${y1} C${x1 + dx * 0.35} ${y1 - 25}, ${x1 + dx * 0.65} ${y2 + 25}, ${x2} ${y2}"/>
<path class="${cls}" d="M${x2} ${y2} L${p1}"/>
<path class="${cls}" d="M${x2} ${y2} L${p2}"/>`;
}

function write(name, content) {
  fs.writeFileSync(path.join(assets, name), content, 'utf8');
}

write('logo.svg', svg(512, 512, `
${box(56, 64, 400, 360, 'fill-yellow')}
<path class="ink" d="M135 335 C180 230, 260 190, 350 142"/>
<path class="green" style="stroke-width:18;stroke-linecap:round" d="M170 306 C195 250, 235 225, 275 205"/>
<path class="green" style="stroke-width:18;stroke-linecap:round" d="M250 220 C280 178, 316 158, 365 132"/>
<path class="ink" d="M185 190 C145 160, 125 132, 120 98 C165 104, 196 130, 210 170 Z"/>
<path class="ink" d="M292 162 C305 112, 335 85, 382 78 C384 126, 357 158, 315 181 Z"/>
${text(116, 398, 'dumb-dev', 'h2')}
${text(128, 430, 'режем лишнее', 'body')}
`));

write('hero-sketchnote.svg', svg(1400, 820, `
${text(395, 78, 'Metaflora Dumb Dev', 'h1')}
${text(292, 122, 'минимализм + грубый стоп-кран для лишнего кода и токенов', 'body')}
${box(80, 185, 330, 210, 'fill-blue')}
${text(125, 240, 'минимализм', 'h2')}
${text(112, 282, 'ленивый senior mode', 'body')}
${text(112, 322, 'yagni / stdlib / native', 'body')}
${text(112, 360, 'короткий рабочий путь', 'body')}
${arrow(425, 290, 585, 290, 'ink')}
${box(585, 165, 350, 250, 'fill-yellow')}
${text(620, 225, 'metaflora-dumb-dev', 'h2')}
${text(628, 267, 'тот же нерв', 'body')}
${text(628, 306, 'но грубее к лишнему', 'body')}
${text(628, 346, 'и ест пустые токены', 'body')}
${arrow(950, 290, 1110, 290, 'ink')}
${box(1110, 185, 230, 210, 'fill-green')}
${text(1144, 240, 'итог', 'h2')}
${text(1140, 282, '- меньше файлов', 'body')}
${text(1140, 322, '- меньше deps', 'body')}
${text(1140, 362, '- меньше токенов', 'body')}
<path class="red" style="stroke-width:6" d="M170 565 C285 520, 420 535, 540 505 S780 470, 920 510 S1145 580, 1270 520"/>
<path class="blue" style="stroke-width:6" d="M170 645 C310 630, 450 635, 590 610 S840 585, 1030 592 S1190 604, 1270 590"/>
${text(155, 545, 'обычный AI: 9 файлов, 2 deps, 1400 токенов', 'body')}
${text(155, 700, 'dumb-dev: 1 файл, 0 deps, 180 токенов', 'body')}
${text(1115, 515, 'до', 'small')}
${text(1115, 632, 'после', 'small')}
<path class="ink" d="M118 725 L1295 725"/>
<path class="ink" d="M118 725 L118 495"/>
`));

write('modes-sketchnote.svg', svg(1400, 740, `
${text(430, 70, 'три режима, одна проблема', 'h1')}
${text(370, 112, 'проблема: агенты слишком стараются выглядеть занятыми', 'body')}
${box(95, 190, 340, 360, 'fill-green')}
${text(185, 245, 'vibe', 'h1')}
${text(135, 305, 'тихий режим', 'body')}
${text(135, 350, 'пишет проще', 'body')}
${text(135, 390, 'без лекции', 'body')}
${text(135, 455, '"сделано в 8 строк"', 'body')}
${arrow(440, 360, 525, 360, 'gray')}
${box(530, 160, 340, 420, 'fill-yellow')}
${text(625, 225, 'chill', 'h1')}
${text(570, 285, 'senior-комменты', 'body')}
${text(570, 330, 'показывает херню', 'body')}
${text(570, 372, 'но всё равно ship', 'body')}
${text(570, 442, '"мне кажется, мы', 'body')}
${text(570, 480, 'страдаем херней."', 'body')}
${arrow(875, 360, 960, 360, 'gray')}
${box(965, 120, 340, 500, 'fill-red')}
${text(1045, 190, 'IDGAF', 'h1')}
${text(1005, 250, 'без церемоний', 'body')}
${text(1005, 295, 'докажи сложность', 'body')}
${text(1005, 340, 'или она умрёт', 'body')}
${text(1005, 430, '"я не буду делать', 'body')}
${text(1005, 468, 'plugin system', 'body')}
${text(1005, 506, 'для кнопки."', 'body')}
`));

write('token-burn-sketchnote.svg', svg(1400, 820, `
${text(450, 70, 'eat these tokens', 'h1')}
${text(345, 115, 'пустой вывод становится фастфудом. полезное выживает.', 'body')}
<path class="ink" d="M145 690 L1260 690"/>
<path class="ink" d="M145 690 L145 170"/>
${text(82, 190, 'токены', 'body')}
${text(1120, 735, 'вывод агента', 'body')}
<path class="red" style="stroke-width:7" d="M170 220 C310 250, 410 300, 530 355 S760 470, 930 575 S1110 645, 1240 665"/>
<path class="green" style="stroke-width:7" d="M170 585 C330 585, 500 580, 670 575 S990 570, 1240 568"/>
${text(865, 388, 'до: буфет из эссе', 'h2')}
${text(890, 430, 'прелюдии, пересказ промпта,', 'body')}
${text(890, 468, 'объяснение очевидного', 'body')}
${text(860, 618, 'после: полезный остаток', 'h2')}
${text(890, 658, 'сделано / пропущено / почему / check', 'body')}
${box(220, 255, 400, 220, 'fill-orange')}
${text(260, 315, 'burger: 420 токенов', 'h2')}
${text(260, 360, 'съедено - очевидное объяснение', 'body')}
${text(260, 410, 'fries: 180 токенов', 'h2')}
${text(260, 455, 'съедено - "several ways..."', 'body')}
<circle cx="250" cy="610" r="32" class="fill-yellow"/>
<path class="ink" d="M226 610 C238 590, 264 590, 276 610 C264 632, 238 632, 226 610"/>
${text(300, 620, 'скорми мне токены. я верну diff.', 'h2')}
`));

write('dumb-score-sketchnote.svg', svg(1400, 820, `
${text(500, 70, 'dumb-score', 'h1')}
${text(360, 115, 'оценка того, как сильно код пытался выглядеть умным', 'body')}
${box(95, 170, 540, 520, 'fill-green')}
${text(145, 230, 'плюсы за полезную тупость', 'h2')}
${text(145, 295, '+20 удалил лишние файлы', 'body')}
${text(145, 345, '+15 переиспользовал helper', 'body')}
${text(145, 395, '+10 stdlib/native feature', 'body')}
${text(145, 445, '+10 убрал зависимость', 'body')}
${text(145, 495, '+8 сократил output tokens', 'body')}
${text(145, 545, '+5 один tiny runnable check', 'body')}
${box(765, 170, 540, 520, 'fill-red')}
${text(815, 230, 'штрафы за clown architecture', 'h2')}
${text(815, 295, '-25 dep ради одной функции', 'body')}
${text(815, 345, '-20 абстракция с одной impl', 'body')}
${text(815, 395, '-18 пять файлов ради if', 'body')}
${text(815, 445, '-15 config никто не меняет', 'body')}
${text(815, 495, '-12 future TODO без триггера', 'body')}
${text(815, 545, '-8 снова перечитал весь repo', 'body')}
<path class="ink" d="M642 452 C690 415, 720 415, 758 452"/>
${text(545, 747, 'вердикт: 38/100 - код надел костюм, чтобы сходить за молоком', 'h2')}
`));

write('brutal-review-sketchnote.svg', svg(1400, 820, `
${text(430, 70, 'brutal review', 'h1')}
${text(270, 116, 'не "consider simplifying", а "какого хера это здесь делает?"', 'body')}
${box(95, 170, 1210, 500, 'fill-gray')}
${text(145, 230, 'что за херня:', 'h2')}
${text(145, 300, '- datePicker.tsx: кастомный календарь. input type="date".', 'body')}
${text(145, 360, '- UserFactory.ts: factory для одного класса. удалить.', 'body')}
${text(145, 420, '- config.ts: настройка никому не нужна. захардкодить.', 'body')}
${text(145, 480, '- package.json: lib ради formatDate. использовать Intl.', 'body')}
${text(145, 565, 'итог: -4 файла, -1 dep, -312 loc, -900 повторных токенов', 'h2')}
<path class="red" style="stroke-width:5" d="M1070 230 C1130 250, 1180 300, 1200 365 C1220 455, 1170 535, 1080 565"/>
${text(1000, 625, 'грубый к мусору, полезный людям', 'body')}
`));

write('shortest-path-sketchnote.svg', svg(1400, 860, `
${text(405, 70, 'короткий путь или тупые вопросы', 'h1')}
${text(300, 115, 'если сложность не может объясниться, она не проходит', 'body')}
${box(95, 170, 1210, 560, 'fill-blue')}
${text(145, 235, '1. не делать вообще', 'h2')}
${text(145, 295, '2. переиспользовать код проекта', 'h2')}
${text(145, 355, '3. stdlib', 'h2')}
${text(145, 415, '4. browser / node / platform', 'h2')}
${text(145, 475, '5. уже установленная зависимость', 'h2')}
${text(145, 535, '6. одна функция', 'h2')}
${text(145, 595, '7. новый код, если он выжил', 'h2')}
<path class="ink" d="M710 230 C850 220, 1000 255, 1115 330 S1260 490, 1160 600 S895 675, 760 610"/>
${text(775, 310, 'тупой вопрос:', 'h2')}
${text(775, 370, '"объясни как тупому:', 'body')}
${text(775, 410, 'зачем нам event bus,', 'body')}
${text(775, 450, 'если событие одно?"', 'body')}
${text(310, 785, 'это экономит code tokens, review tokens, debugging tokens и будущую поддержку', 'body')}
`));

write('foundation-comparison.svg', svg(1400, 760, `
${text(315, 70, 'отправная точка: минимализм. характер: Metaflora.', 'h1')}
${box(105, 160, 540, 455, 'fill-green')}
${text(150, 225, 'минимализм', 'h1')}
${text(150, 295, 'ленивый senior dev mode', 'body')}
${text(150, 345, 'YAGNI', 'body')}
${text(150, 395, 'stdlib first', 'body')}
${text(150, 445, 'native features', 'body')}
${text(150, 495, 'минимальная реализация', 'body')}
${box(755, 160, 540, 455, 'fill-yellow')}
${text(800, 225, 'Metaflora Dumb Dev', 'h1')}
${text(800, 295, 'тот же нерв', 'body')}
${text(800, 345, 'brutal review', 'body')}
${text(800, 395, 'dumb-score', 'body')}
${text(800, 445, 'eat these tokens', 'body')}
${text(800, 495, 'no future bullshit', 'body')}
${arrow(650, 388, 750, 388, 'ink')}
${text(455, 690, 'не fork claim. просто продуктовая идея вокруг того же минимализма.', 'body')}
`));

console.log(`wrote sketchnote assets to ${assets}`);
