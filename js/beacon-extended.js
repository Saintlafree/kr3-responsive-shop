/* ================================================================
   РАСШИРЕННЫЙ КОНТРОЛЛЕР 3D-БАЛКИ (LED-МИГАЛКА)
   Работает на index.html и product.html.
   Функции:
   - 12 режимов мигания (6 базовых + 6 новых)
   - 5 цветов, отдельно для левой и правой стороны
   - Частота мигания (1–12 Гц)
   - Клонирует контролы, чтобы снять старые обработчики из features.js
   - Отменяет CSS-анимации и классы, которые могла оставить старая логика
   ================================================================ */
(function () {
  'use strict';

  const COLORS = {
    blue:   '#1565ff',
    red:    '#e53935',
    orange: '#ff8a00',
    green:  '#00e676',
    white:  '#ffffff',
  };

  /* Новые режимы, которых нет в исходной разметке.
     Если их уже добавили в HTML — не дублируются. */
  const NEW_MODES = [
    ['strobe',         'Хаотичный строб'],
    ['triple',         'Тройная вспышка'],
    ['wave-reverse',   'Обратная волна'],
    ['pulse',          'Плавная пульсация'],
    ['random',         'Случайный порядок'],
    ['alternate-fast', 'Быстрое поочерёдное'],
  ];

  const STALE_CLASSES = [
    'is-flashing', 'is-active', 'flashing', 'active',
    'blink', 'blinking', 'segment--active', 'segment--on',
  ];

  function initBeacon(section) {
    if (!section || section.dataset.beaconInit === '1') return;
    section.dataset.beaconInit = '1';

    const leftSegs  = Array.from(section.querySelectorAll('.segment-group[data-side="left"]  .segment'));
    const rightSegs = Array.from(section.querySelectorAll('.segment-group[data-side="right"] .segment'));
    const allSegs   = leftSegs.concat(rightSegs);
    if (!allSegs.length) return;

    /* ---------- Клонируем контролы — снимаем старые слушатели ---------- */
    const cloneEl = (el) => {
      if (!el) return null;
      const c = el.cloneNode(true);
      el.parentNode.replaceChild(c, el);
      return c;
    };

    const modeSelect = cloneEl(
      section.querySelector('[data-beacon-mode]') || section.querySelector('#mode')
    );
    const freqSlider = cloneEl(
      section.querySelector('[data-beacon-freq]') || section.querySelector('#s1')
    );
    const startBtn = cloneEl(
      section.querySelector('[data-beacon-start]') || section.querySelector('#startBtn')
    );
    const stopBtn = cloneEl(
      section.querySelector('[data-beacon-stop]') || section.querySelector('#stopBtn')
    );
    const statusEl  = section.querySelector('[data-beacon-status]')    || section.querySelector('#status');
    const freqLabel = section.querySelector('[data-beacon-freq-label]') || section.querySelector('#v1');

    /* ---------- Добавляем новые режимы в <select> ---------- */
    if (modeSelect) {
      NEW_MODES.forEach(([value, label]) => {
        if (!modeSelect.querySelector(`option[value="${value}"]`)) {
          const opt = document.createElement('option');
          opt.value = value;
          opt.textContent = label;
          modeSelect.appendChild(opt);
        }
      });
    }

    /* ---------- Цвета: левая и правая сторона ---------- */
    let leftColor  = COLORS.blue;
    let rightColor = COLORS.red;

    const leftPicker  = section.querySelector('.color-swatches[data-color-target="left"]');
    const rightPicker = section.querySelector('.color-swatches[data-color-target="right"]');

    if (leftPicker) {
      const a = leftPicker.querySelector('.color-swatch.is-active');
      if (a && a.dataset.color) leftColor = a.dataset.color;
    }
    if (rightPicker) {
      const a = rightPicker.querySelector('.color-swatch.is-active');
      if (a && a.dataset.color) rightColor = a.dataset.color;
    }

    function applyColors() {
      leftSegs.forEach(seg => {
        seg.style.background = leftColor;
        seg.style.boxShadow  = `0 0 14px ${leftColor}, 0 0 24px ${leftColor}`;
        seg.style.color      = leftColor;
      });
      rightSegs.forEach(seg => {
        seg.style.background = rightColor;
        seg.style.boxShadow  = `0 0 14px ${rightColor}, 0 0 24px ${rightColor}`;
        seg.style.color      = rightColor;
      });
    }

    function bindPicker(picker, setColor) {
      if (!picker) return;
      picker.querySelectorAll('.color-swatch').forEach(sw => {
        sw.addEventListener('click', (e) => {
          e.stopPropagation();
          const color = sw.dataset.color;
          if (!color) return;
          setColor(color);
          picker.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('is-active'));
          sw.classList.add('is-active');
          applyColors();
        });
      });
    }
    bindPicker(leftPicker,  (c) => { leftColor  = c; });
    bindPicker(rightPicker, (c) => { rightColor = c; });
    applyColors();

    /* ---------- Состояние анимации ---------- */
    let rafId = null;
    let startTime = 0;
    let currentMode = modeSelect ? modeSelect.value : 'alternate';
    let currentFreq = freqSlider ? parseFloat(freqSlider.value) || 4 : 4;

    if (modeSelect) {
      modeSelect.addEventListener('change', (e) => {
        e.stopPropagation();
        currentMode = modeSelect.value;
      });
    }
    if (freqSlider) {
      freqSlider.addEventListener('input', (e) => {
        e.stopPropagation();
        currentFreq = parseFloat(freqSlider.value) || 4;
        if (freqLabel) freqLabel.textContent = String(freqSlider.value);
      });
    }

    /* ---------- Расчёт состояний сегментов для каждого режима ---------- */
    function computeState(mode, elapsed, freq) {
      const period = 1000 / freq;
      const tick   = Math.floor(elapsed / period);
      const total  = allSegs.length;
      const leftN  = leftSegs.length;
      const rightN = rightSegs.length;
      const out    = [];

      switch (mode) {
        case 'alternate': {
          const phase = tick % 2;
          for (let i = 0; i < leftN;  i++) out.push(phase === 0 ? 1 : 0);
          for (let i = 0; i < rightN; i++) out.push(phase === 1 ? 1 : 0);
          return out;
        }
        case 'pairs': {
          const phase = tick % 3;
          for (let i = 0; i < leftN;  i++) out.push(Math.floor(i / 2) === phase ? 1 : 0);
          for (let i = 0; i < rightN; i++) out.push(Math.floor(i / 2) === phase ? 1 : 0);
          return out;
        }
        case 'both': {
          const on = tick % 2 === 0 ? 1 : 0;
          return Array(total).fill(on);
        }
        case 'double': {
          const phase = tick % 4;
          const on = (phase === 0 || phase === 2) ? 1 : 0;
          return Array(total).fill(on);
        }
        case 'pause': {
          const on = tick % 4 === 0 ? 1 : 0;
          return Array(total).fill(on);
        }
        case 'triple': {
          /* 3 быстрые вспышки + пауза (цикл 8 тиков) */
          const t = tick % 8;
          const on = (t < 6 && t % 2 === 0) ? 1 : 0;
          return Array(total).fill(on);
        }
        case 'chase': {
          const idx = tick % total;
          return Array(total).fill(0).map((_, i) => i === idx ? 1 : 0);
        }
        case 'wave-reverse': {
          const idx = (total - 1) - (tick % total);
          return Array(total).fill(0).map((_, i) => i === idx ? 1 : 0);
        }
        case 'strobe':
        case 'random': {
          const seed = tick * 9301 + 49297;
          return Array(total).fill(0).map((_, i) => {
            const h = ((seed + i * 2654435761) >>> 0) % 100;
            return h < 50 ? 1 : 0;
          });
        }
        case 'pulse': {
          const cycleMs = period * 4;
          const phase   = (elapsed % cycleMs) / cycleMs;
          const opacity = Math.max(0, Math.sin(phase * Math.PI));
          return Array(total).fill(opacity);
        }
        case 'alternate-fast': {
          const phase = tick % 2;
          for (let i = 0; i < leftN;  i++) out.push(phase === 0 ? 1 : 0);
          for (let i = 0; i < rightN; i++) out.push(phase === 1 ? 1 : 0);
          return out;
        }
        default: {
          const on = tick % 2 === 0 ? 1 : 0;
          return Array(total).fill(on);
        }
      }
    }

    function render(opacities) {
      allSegs.forEach((seg, i) => {
        const v = opacities[i];
        /* 0.25 — «погашено», но цвет всё ещё виден */
        seg.style.opacity = String(v === 0 ? 0.25 : Math.max(0.25, v));
      });
    }

    function frame(now) {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      render(computeState(currentMode, elapsed, currentFreq));
      rafId = requestAnimationFrame(frame);
    }

    /* Снимаем возможные CSS-анимации от старой логики */
    function clearStaleAnimations() {
      allSegs.forEach(seg => {
        seg.style.animation = 'none';
        seg.classList.remove.apply(seg.classList, STALE_CLASSES);
      });
    }

    function start() {
      stop();
      startTime = 0;
      applyColors();
      clearStaleAnimations();
      rafId = requestAnimationFrame(frame);
      if (statusEl) statusEl.textContent = '● Работает';
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      render(Array(allSegs.length).fill(0));
      if (statusEl) statusEl.textContent = '● Ожидание запуска';
    }

    if (startBtn) startBtn.addEventListener('click', (e) => { e.stopPropagation(); start(); });
    if (stopBtn)  stopBtn.addEventListener('click',  (e) => { e.stopPropagation(); stop();  });

    /* ---------- Начальное состояние: цвета видны, но без анимации ---------- */
    allSegs.forEach(seg => { seg.style.opacity = '0.5'; });
    if (statusEl) statusEl.textContent = '● Ожидание запуска';
  }

  function initAll() {
    document.querySelectorAll('[data-beacon-section]').forEach(initBeacon);
  }

  /* Запуск через setTimeout(0), чтобы гарантированно выполниться
     ПОСЛЕ features.js и его DOMContentLoaded-обработчиков */
  function scheduleInit() {
    setTimeout(initAll, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleInit);
  } else {
    scheduleInit();
  }
})();