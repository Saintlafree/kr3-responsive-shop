/* ================================================================
   REACT-ФИЧИ ДЛЯ ЭФБОСПАС
   10 фич: калькулятор доставки, конфигуратор, сравнение, чат,
   квиз, живой поиск (на каталоге), калькулятор монтажа,
   обратный звонок, таймер акции, трекер заказа

   Зависимости: React 18 + ReactDOM 18 + htm (все через CDN)

   ИЗМЕНЕНИЯ:
   - поиск перенесён из шапки в контейнер #catalog-search
   - чат и обратный звонок взаимоисключающие
   - добавлены PromoTimer и OrderTracker
   ================================================================ */
(function () {
  'use strict';

  if (typeof React === 'undefined' || typeof ReactDOM === 'undefined' || typeof htm === 'undefined') {
    console.warn('[EFBOS] React-фичи не загружены: проверьте подключение CDN.');
    return;
  }

  const { useState, useEffect, useRef, useMemo } = React;
  const html = htm.bind(React.createElement);

  function addToCartReact(item) {
    const btn = document.createElement('button');
    btn.setAttribute('data-add-to-cart', '');
    btn.setAttribute('data-id', item.id);
    btn.setAttribute('data-name', item.name);
    btn.setAttribute('data-price', String(item.price));
    btn.setAttribute('data-image', item.image || '');
    btn.style.display = 'none';
    document.body.appendChild(btn);
    btn.click();
    window.dispatchEvent(new CustomEvent('react:add-to-cart', { detail: item }));
    setTimeout(() => btn.remove(), 100);
  }

  function notifyWidgetOpen(widgetId) {
    window.dispatchEvent(new CustomEvent('efb:widget-open', { detail: widgetId }));
  }

  const fmt = (n) => Number(n).toLocaleString('ru-RU');

  /* ================================================================
     1. КАЛЬКУЛЯТОР ДОСТАВКИ
     ================================================================ */
  const DELIVERY_CITIES = {
    moscow: { name: 'Москва', base: 500, freeFrom: 20000, days: '1–2' },
    spb:    { name: 'Санкт-Петербург', base: 700, freeFrom: 25000, days: '2–3' },
    ekb:    { name: 'Екатеринбург', base: 1100, freeFrom: 30000, days: '3–4' },
    nsk:    { name: 'Новосибирск', base: 1400, freeFrom: 35000, days: '4–5' },
    krd:    { name: 'Краснодар', base: 1000, freeFrom: 25000, days: '3–4' },
    other:  { name: 'Другой город', base: 1500, freeFrom: 40000, days: '5–7' },
  };

  function DeliveryCalculator() {
    const [city, setCity] = useState('moscow');
    const [weight, setWeight] = useState(5);
    const [orderSum, setOrderSum] = useState(15000);
    const c = DELIVERY_CITIES[city];

    const basePrice = c.base + Math.max(0, Math.ceil(weight - 5)) * 50;
    const isFree = orderSum >= c.freeFrom;
    const finalPrice = isFree ? 0 : basePrice;

    return html`
      <div className="efb-widget efb-delivery">
        <h2 className="efb-widget__title">🚚 Калькулятор доставки</h2>
        <div className="efb-delivery__grid">
          <label className="efb-field">
            <span>Город доставки</span>
            <select value=${city} onChange=${e => setCity(e.target.value)}>
              ${Object.entries(DELIVERY_CITIES).map(([k, v]) =>
                html`<option key=${k} value=${k}>${v.name}</option>`
              )}
            </select>
          </label>
          <label className="efb-field">
            <span>Вес груза: <b>${weight} кг</b></span>
            <input type="range" min="1" max="50" value=${weight}
              onChange=${e => setWeight(+e.target.value)} />
          </label>
          <label className="efb-field">
            <span>Сумма заказа: <b>${fmt(orderSum)} ₽</b></span>
            <input type="range" min="1000" max="100000" step="1000" value=${orderSum}
              onChange=${e => setOrderSum(+e.target.value)} />
          </label>
        </div>
        <div className="efb-delivery__result">
          ${isFree
            ? html`<div><strong className="efb-price">Бесплатно</strong>
                <span className="efb-hint"> — заказ от ${fmt(c.freeFrom)} ₽</span></div>`
            : html`
                <div><strong className="efb-price">${fmt(finalPrice)} ₽</strong>
                  <span className="efb-hint"> — срок ${c.days} дн.</span></div>
                ${orderSum < c.freeFrom && html`
                  <p className="efb-hint">
                    До бесплатной доставки осталось: <b>${fmt(c.freeFrom - orderSum)} ₽</b>
                  </p>`}`}
        </div>
      </div>
    `;
  }

  /* ================================================================
     2. КОНФИГУРАТОР LED-БАЛКИ
     ================================================================ */
  const BAR_COLORS = {
    blue:   { name: 'Синий',     hex: '#1565ff' },
    orange: { name: 'Оранжевый', hex: '#ff8a00' },
    red:    { name: 'Красный',   hex: '#e53935' },
  };
  const BAR_MODES = {
    alternate: { name: 'Поочерёдно',     price: 0 },
    double:    { name: 'Двойная вспышка', price: 500 },
    chase:     { name: 'Бегущая волна',   price: 1000 },
  };
  const BAR_SEGMENTS = { 6: 12900, 8: 14900, 12: 18900, 16: 22900 };

  function BarConfigurator() {
    const [color, setColor] = useState('blue');
    const [mode, setMode] = useState('alternate');
    const [segments, setSegments] = useState(12);

    const c = BAR_COLORS[color];
    const total = BAR_SEGMENTS[segments] + BAR_MODES[mode].price + (color === 'orange' ? 500 : 0);

    const onAdd = () => addToCartReact({
      id: `bar-custom-${color}-${mode}-${segments}`,
      name: `LED-балка «Сигнал-Про» (${c.name}, ${segments} сегм., ${BAR_MODES[mode].name})`,
      price: total,
      image: 'images/product-2.png',
    });

    return html`
      <div className="efb-widget efb-bar-config">
        <h2 className="efb-widget__title">🔧 Конфигуратор LED-балки</h2>

        <div className="efb-bar-config__preview" style=${{ background: c.hex + '22' }}>
          <div className="efb-bar-config__bar">
            ${Array.from({ length: segments }).map((_, i) =>
              html`<div key=${i} className="efb-bar-config__segment"
                style=${{ background: c.hex }} />`
            )}
          </div>
          <p className="efb-bar-config__caption" style=${{ color: c.hex }}>
            ${c.name} • ${segments} сегментов • ${BAR_MODES[mode].name}
          </p>
        </div>

        <div className="efb-bar-config__controls">
          <div className="efb-bar-config__group">
            <h4>Цвет</h4>
            <div className="efb-btn-row">
              ${Object.entries(BAR_COLORS).map(([k, v]) =>
                html`<button key=${k} type="button"
                  className=${'efb-chip' + (color === k ? ' is-active' : '')}
                  style=${{ background: v.hex, color: '#fff' }}
                  onClick=${() => setColor(k)}>${v.name}</button>`
              )}
            </div>
          </div>
          <div className="efb-bar-config__group">
            <h4>Сегменты</h4>
            <div className="efb-btn-row">
              ${Object.keys(BAR_SEGMENTS).map(n =>
                html`<button key=${n} type="button"
                  className=${'efb-chip' + (String(segments) === n ? ' is-active' : '')}
                  onClick=${() => setSegments(+n)}>${n}</button>`
              )}
            </div>
          </div>
          <div className="efb-bar-config__group">
            <h4>Режим</h4>
            <div className="efb-btn-row">
              ${Object.entries(BAR_MODES).map(([k, v]) =>
                html`<button key=${k} type="button"
                  className=${'efb-chip' + (mode === k ? ' is-active' : '')}
                  onClick=${() => setMode(k)}>
                  ${v.name}${v.price > 0 ? ` (+${v.price} ₽)` : ''}
                </button>`
              )}
            </div>
          </div>
        </div>

        <div className="efb-bar-config__total">
          <span>Итого: <strong>${fmt(total)} ₽</strong></span>
          <button className="button button--primary" type="button" onClick=${onAdd}>
            В корзину — ${fmt(total)} ₽
          </button>
        </div>
      </div>
    `;
  }

  /* ================================================================
     3. СРАВНЕНИЕ ТОВАРОВ
     ================================================================ */
  const FALLBACK_PRODUCTS = [
    { id: 'bar-pro',    name: 'LED-балка «Сигнал-Про»',        price: '12 900 ₽', category: 'bar',   color: 'blue',   image: 'images/product-2.png' },
    { id: 'flash-m',    name: 'Проблесковый маячок «Сигнал-М»', price: '4 500 ₽',  category: 'flash', color: 'orange', image: 'images/product-1.png' },
    { id: 'kit-4',      name: 'Комплект проблесковых огней',   price: '8 700 ₽',  category: 'flash', color: 'blue',   image: 'images/product-3.png' },
    { id: 'sos',        name: 'Аварийный знак «SOS»',          price: '1 200 ₽',  category: 'sign',  color: 'red',    image: 'images/product-4.png' },
    { id: 'sound-1',    name: 'Система «Спасатель-1»',         price: '12 900 ₽', category: 'sound', color: 'red',    image: 'images/product-2.png' },
    { id: 'bar-orange', name: 'LED-балка оранжевая',           price: '15 900 ₽', category: 'bar',   color: 'orange', image: 'images/product-2.png' },
  ];

  function ProductComparison() {
    const products = useMemo(() => {
      const cards = document.querySelectorAll('[data-product-card]');
      if (cards.length > 0) {
        return Array.from(cards).map((card, i) => ({
          id: card.dataset.productId || `product-${i}`,
          name: card.querySelector('.product-card__title')?.textContent || 'Товар',
          price: card.querySelector('.product-card__price')?.textContent || '',
          category: card.dataset.category || '—',
          color: card.dataset.color || '—',
          image: card.querySelector('.product-card__image')?.src || '',
        }));
      }
      return FALLBACK_PRODUCTS;
    }, []);

    const [selected, setSelected] = useState([]);

    const toggle = (id) => {
      setSelected(prev => {
        if (prev.includes(id)) return prev.filter(x => x !== id);
        if (prev.length >= 3) return prev;
        return [...prev, id];
      });
    };

    const items = products.filter(p => selected.includes(p.id));

    return html`
      <div className="efb-widget efb-comparison">
        <h2 className="efb-widget__title">⚖️ Сравнение товаров</h2>
        <p className="efb-hint">Выберите до 3 товаров для сравнения:</p>
        <div className="efb-comparison__picker">
          ${products.map(p => html`
            <label key=${p.id} className="efb-comparison__pick">
              <input type="checkbox" checked=${selected.includes(p.id)}
                onChange=${() => toggle(p.id)} />
              <span>${p.name}</span>
            </label>
          `)}
        </div>
        ${items.length > 0 && html`
          <div className="efb-comparison__table-wrap">
            <table className="efb-comparison__table">
              <thead>
                <tr>
                  <th></th>
                  ${items.map(p => html`<th key=${p.id}>${p.name}</th>`)}
                </tr>
              </thead>
              <tbody>
                <tr><td><b>Цена</b></td>
                  ${items.map(p => html`<td key=${p.id}><strong>${p.price}</strong></td>`)}
                </tr>
                <tr><td><b>Категория</b></td>
                  ${items.map(p => html`<td key=${p.id}>${p.category}</td>`)}
                </tr>
                <tr><td><b>Цвет</b></td>
                  ${items.map(p => html`<td key=${p.id}>${p.color}</td>`)}
                </tr>
              </tbody>
            </table>
          </div>
        `}
        ${items.length === 0 && html`
          <p className="efb-hint efb-hint--muted">
            Пока ничего не выбрано. Отметьте галочками нужные товары выше.
          </p>
        `}
      </div>
    `;
  }

  /* ================================================================
     4. ОНЛАЙН-ЧАТ
     ================================================================ */
  const CHAT_REPLIES = [
    'Здравствуйте! Уточните, какое оборудование вас интересует — помогу подобрать.',
    'Могу подсказать по доставке, гарантии и установке. Что вас больше волнует?',
    'Оставьте, пожалуйста, ваш телефон — менеджер перезвонит в течение 5 минут.',
    'Все товары сертифицированы по ГОСТ Р, гарантия 24 месяца.',
    'Доставка по Москве — 500 ₽, от 20 000 ₽ — бесплатно. В регионы — транспортными компаниями.',
  ];

  function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
      { from: 'bot', text: 'Здравствуйте! 👋 Я — виртуальный помощник ЭФБОСПАС. Чем могу помочь?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const endRef = useRef(null);

    useEffect(() => {
      if (endRef.current) endRef.current.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    useEffect(() => {
      if (open) notifyWidgetOpen('chat');
    }, [open]);

    useEffect(() => {
      const handler = (e) => {
        if (e.detail !== 'chat' && open) setOpen(false);
      };
      window.addEventListener('efb:widget-open', handler);
      return () => window.removeEventListener('efb:widget-open', handler);
    }, [open]);

    const send = () => {
      const text = input.trim();
      if (!text) return;
      setMessages(prev => [...prev, { from: 'user', text }]);
      setInput('');
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const reply = CHAT_REPLIES[Math.floor(Math.random() * CHAT_REPLIES.length)];
        setMessages(prev => [...prev, { from: 'bot', text: reply }]);
      }, 900 + Math.random() * 900);
    };

    return html`
      <div className="efb-chat-root">
        <button className="efb-fab efb-fab--chat" type="button"
          aria-label="Открыть чат"
          onClick=${() => setOpen(o => !o)}>
          ${open ? '✕' : '💬'}
        </button>
        ${open && html`
          <div className="efb-chat">
            <div className="efb-chat__head">
              <div><strong>Поддержка ЭФБОСПАС</strong>
                <div className="efb-chat__status">● онлайн</div>
              </div>
              <button className="efb-chat__close" type="button"
                onClick=${() => setOpen(false)} aria-label="Закрыть">✕</button>
            </div>
            <div className="efb-chat__messages">
              ${messages.map((m, i) => html`
                <div key=${i} className=${`efb-msg efb-msg--${m.from}`}>${m.text}</div>
              `)}
              ${isTyping && html`<div className="efb-msg efb-msg--bot efb-msg--typing">печатает…</div>`}
              <div ref=${endRef} />
            </div>
            <div className="efb-chat__input">
              <input type="text" value=${input}
                placeholder="Сообщение…"
                onInput=${e => setInput(e.target.value)}
                onKeyDown=${e => e.key === 'Enter' && send()} />
              <button type="button" onClick=${send}>Отправить</button>
            </div>
          </div>
        `}
      </div>
    `;
  }

  /* ================================================================
     5. КВИЗ ПО ПОДБОРУ ОБОРУДОВАНИЯ
     ================================================================ */
  const QUIZ_QUESTIONS = [
    {
      q: 'Для какой цели нужно оборудование?',
      options: [
        { label: 'Пожарная / спасательная машина', value: 'bar' },
        { label: 'Личный автомобиль',             value: 'flash' },
        { label: 'Спецтехника',                    value: 'sound' },
        { label: 'Аварийная сигнализация',         value: 'sign' },
      ],
    },
    {
      q: 'Какой бюджет вы рассматриваете?',
      options: [
        { label: 'До 5 000 ₽',          value: 'low' },
        { label: '5 000 – 15 000 ₽',    value: 'mid' },
        { label: 'Более 15 000 ₽',      value: 'high' },
      ],
    },
    {
      q: 'Нужна ли профессиональная установка?',
      options: [
        { label: 'Да, под ключ',      value: 'yes' },
        { label: 'Нет, установлю сам', value: 'no' },
      ],
    },
  ];
  const QUIZ_RESULTS = {
    bar:   { title: 'LED-балка «Сигнал-Про»',        desc: 'Оптимально для пожарных и спасательных машин. 12 сегментов, 6 режимов.', href: 'product.html' },
    flash: { title: 'Проблесковый маячок «Сигнал-М»', desc: 'Компактное решение для личного автомобиля. Крепление на крышу в комплекте.', href: 'catalog.html' },
    sound: { title: 'Система «Спасатель-1»',          desc: 'Комплект звукового и светового оповещения для спецтехники.', href: 'catalog.html' },
    sign:  { title: 'Аварийный знак «SOS»',           desc: 'Светоотражающий знак для аварийной остановки. Всегда должен быть в багажнике.', href: 'catalog.html' },
  };

  function EquipmentQuiz() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [done, setDone] = useState(false);

    const answer = (value) => {
      const next = { ...answers, [step]: value };
      setAnswers(next);
      if (step + 1 < QUIZ_QUESTIONS.length) setStep(step + 1);
      else setDone(true);
    };

    const restart = () => { setStep(0); setAnswers({}); setDone(false); };

    if (done) {
      const result = QUIZ_RESULTS[answers[0]] || QUIZ_RESULTS.flash;
      return html`
        <div className="efb-widget efb-quiz">
          <h2 className="efb-widget__title">🎯 Ваш результат</h2>
          <div className="efb-quiz__result">
            <h3>${result.title}</h3>
            <p>${result.desc}</p>
            <div className="efb-quiz__actions">
              <a className="button button--primary" href=${result.href}>Посмотреть товар</a>
              <button className="button button--outline" type="button" onClick=${restart}>
                Пройти заново
              </button>
            </div>
          </div>
        </div>
      `;
    }

    const q = QUIZ_QUESTIONS[step];
    const progress = ((step + 1) / QUIZ_QUESTIONS.length) * 100;

    return html`
      <div className="efb-widget efb-quiz">
        <h2 className="efb-widget__title">🎯 Подбор оборудования</h2>
        <p className="efb-hint">Шаг ${step + 1} из ${QUIZ_QUESTIONS.length}</p>
        <div className="efb-quiz__bar">
          <div className="efb-quiz__bar-fill" style=${{ width: progress + '%' }} />
        </div>
        <h3 className="efb-quiz__question">${q.q}</h3>
        <div className="efb-quiz__options">
          ${q.options.map(opt => html`
            <button key=${opt.value} type="button" className="efb-quiz__option"
              onClick=${() => answer(opt.value)}>${opt.label}</button>
          `)}
        </div>
      </div>
    `;
  }

  /* ================================================================
     6. ЖИВОЙ ПОИСК (только на странице каталога)
     ================================================================ */
  function LiveSearch() {
    const [query, setQuery] = useState('');
    const [focused, setFocused] = useState(false);

    const products = useMemo(() => {
      const cards = document.querySelectorAll('[data-product-card]');
      if (cards.length > 0) {
        return Array.from(cards).map((card, i) => ({
          id: card.dataset.productId || `p-${i}`,
          name: card.querySelector('.product-card__title')?.textContent || '',
          price: card.querySelector('.product-card__price')?.textContent || '',
          href: card.querySelector('a[href*="product"]')?.getAttribute('href') || 'product.html',
          image: card.querySelector('.product-card__image')?.getAttribute('src') || '',
        }));
      }
      return FALLBACK_PRODUCTS.map(p => ({ ...p, href: 'catalog.html' }));
    }, []);

    const results = useMemo(() => {
      if (!query.trim()) return [];
      const q = query.toLowerCase();
      return products.filter(p => p.name.toLowerCase().includes(q)).slice(0, 5);
    }, [query, products]);

    const show = focused && query.trim().length > 0;

    return html`
      <div className="efb-live-search efb-live-search--page">
        <input type="search" placeholder="Поиск по каталогу…"
          value=${query}
          onInput=${e => setQuery(e.target.value)}
          onFocus=${() => setFocused(true)}
          onBlur=${() => setTimeout(() => setFocused(false), 200)} />
        ${show && html`
          <div className="efb-live-search__dropdown">
            ${results.length === 0
              ? html`<div className="efb-live-search__empty">Ничего не найдено</div>`
              : results.map(p => html`
                  <a key=${p.id} href=${p.href} className="efb-live-search__item">
                    ${p.image && html`<img src=${p.image} alt="" />`}
                    <div>
                      <div className="efb-live-search__name">${p.name}</div>
                      <div className="efb-live-search__price">${p.price}</div>
                    </div>
                  </a>
                `)}
          </div>
        `}
      </div>
    `;
  }

  /* ================================================================
     7. КАЛЬКУЛЯТОР СТОИМОСТИ МОНТАЖА
     ================================================================ */
  const INSTALL_TYPES = {
    bar:   { name: 'LED-балка на крышу',   base: 3500 },
    flash: { name: 'Проблесковый маячок',  base: 1500 },
    sound: { name: 'Система оповещения',   base: 4500 },
    sign:  { name: 'Аварийный знак',       base: 300  },
  };
  const VEHICLE_TYPES = {
    car:   { name: 'Легковой автомобиль',       mult: 1   },
    suv:   { name: 'Внедорожник / микроавтобус', mult: 1.2 },
    truck: { name: 'Грузовик / спецтехника',     mult: 1.5 },
  };

  function InstallCalculator() {
    const [type, setType] = useState('bar');
    const [vehicle, setVehicle] = useState('car');
    const [urgent, setUrgent] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const base = INSTALL_TYPES[type].base * VEHICLE_TYPES[vehicle].mult;
    const urgentFee = urgent ? base * 0.5 : 0;
    const total = Math.round((base + urgentFee) * quantity);

    return html`
      <div className="efb-widget efb-install">
        <h2 className="efb-widget__title">🛠 Калькулятор стоимости монтажа</h2>
        <div className="efb-install__grid">
          <label className="efb-field">
            <span>Тип оборудования</span>
            <select value=${type} onChange=${e => setType(e.target.value)}>
              ${Object.entries(INSTALL_TYPES).map(([k, v]) =>
                html`<option key=${k} value=${k}>${v.name} — от ${fmt(v.base)} ₽</option>`
              )}
            </select>
          </label>
          <label className="efb-field">
            <span>Тип транспорта</span>
            <select value=${vehicle} onChange=${e => setVehicle(e.target.value)}>
              ${Object.entries(VEHICLE_TYPES).map(([k, v]) =>
                html`<option key=${k} value=${k}>${v.name}</option>`
              )}
            </select>
          </label>
          <label className="efb-field">
            <span>Количество: <b>${quantity}</b></span>
            <input type="range" min="1" max="10" value=${quantity}
              onChange=${e => setQuantity(+e.target.value)} />
          </label>
          <label className="efb-install__check">
            <input type="checkbox" checked=${urgent}
              onChange=${e => setUrgent(e.target.checked)} />
            <span>Срочный монтаж (+50%)</span>
          </label>
        </div>
        <div className="efb-install__result">
          Стоимость монтажа: <strong className="efb-price">${fmt(total)} ₽</strong>
        </div>
      </div>
    `;
  }

  /* ================================================================
     8. ОБРАТНЫЙ ЗВОНОК
     ================================================================ */
  function CallbackWidget() {
    const [open, setOpen] = useState(false);
    const [phone, setPhone] = useState('');
    const [name, setName] = useState('');
    const [sent, setSent] = useState(false);
    const [countdown, setCountdown] = useState(0);

    useEffect(() => {
      if (countdown <= 0) return;
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    }, [countdown]);

    useEffect(() => {
      if (open) notifyWidgetOpen('callback');
    }, [open]);

    useEffect(() => {
      const handler = (e) => {
        if (e.detail !== 'callback' && open) setOpen(false);
      };
      window.addEventListener('efb:widget-open', handler);
      return () => window.removeEventListener('efb:widget-open', handler);
    }, [open]);

    const submit = (e) => {
      e.preventDefault();
      if (phone.replace(/\D/g, '').length < 10) return;
      setSent(true);
      setCountdown(30);
    };

    const close = () => {
      setOpen(false);
      setTimeout(() => { setSent(false); setPhone(''); setName(''); setCountdown(0); }, 300);
    };

    return html`
      <div className="efb-callback-root">
        <button className="efb-fab efb-fab--callback" type="button"
          aria-label="Заказать обратный звонок"
          onClick=${() => setOpen(o => !o)}>📞</button>
        ${open && html`
          <div className="efb-callback">
            <button className="efb-callback__close" type="button"
              onClick=${close} aria-label="Закрыть">✕</button>
            ${!sent ? html`
              <div>
                <h3 className="efb-callback__title">Заказать обратный звонок</h3>
                <p className="efb-hint">Перезвоним в течение 5 минут в рабочее время.</p>
                <form onSubmit=${submit}>
                  <input type="text" placeholder="Ваше имя"
                    value=${name} onInput=${e => setName(e.target.value)} />
                  <input type="tel" placeholder="+7 (___) ___-__-__"
                    value=${phone} onInput=${e => setPhone(e.target.value)} required />
                  <button className="button button--primary" type="submit">
                    Перезвоните мне
                  </button>
                </form>
              </div>
            ` : html`
              <div className="efb-callback__success">
                <h3>✓ Заявка принята!</h3>
                <p>Менеджер перезвонит в ближайшее время.</p>
                <p className="efb-hint">Окно закроется через ${countdown} с</p>
              </div>
            `}
          </div>
        `}
      </div>
    `;
  }

  /* ================================================================
     9. ТАЙМЕР АКЦИИ (обратный отсчёт до конца дня)
     ================================================================ */
  function PromoTimer() {
    const endOfDay = () => {
      const d = new Date();
      d.setHours(23, 59, 59, 999);
      return d.getTime();
    };

    const [left, setLeft] = useState(() => Math.max(0, endOfDay() - Date.now()));

    useEffect(() => {
      const t = setInterval(() => {
        setLeft(Math.max(0, endOfDay() - Date.now()));
      }, 1000);
      return () => clearInterval(t);
    }, []);

    const totalSec = Math.floor(left / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');

    return html`
      <div className="efb-widget efb-timer">
        <h2 className="efb-widget__title">⏰ До конца акции</h2>
        <div className="efb-timer__display">
          <div className="efb-timer__cell"><b>${pad(h)}</b><span>часов</span></div>
          <div className="efb-timer__sep">:</div>
          <div className="efb-timer__cell"><b>${pad(m)}</b><span>минут</span></div>
          <div className="efb-timer__sep">:</div>
          <div className="efb-timer__cell"><b>${pad(s)}</b><span>секунд</span></div>
        </div>
        <p className="efb-hint">Скидки до 30% на LED-балки. Успейте оформить заказ до конца дня!</p>
      </div>
    `;
  }

  /* ================================================================
     10. ТРЕКЕР ЗАКАЗА
     ================================================================ */
  const ORDER_STATUSES = {
    'EFB-1001': { status: 'В сборке',       color: '#f59e0b', desc: 'Заказ комплектуется на складе.' },
    'EFB-1002': { status: 'Отправлен',      color: '#2563eb', desc: 'Передан в транспортную компанию.' },
    'EFB-1003': { status: 'Доставлен',      color: '#16a34a', desc: 'Получен покупателем.' },
    'EFB-1004': { status: 'Ожидает оплаты', color: '#ef4444', desc: 'Счёт выставлен, ждём оплату.' },
  };

  function OrderTracker() {
    const [num, setNum] = useState('');
    const [result, setResult] = useState(null);
    const [notFound, setNotFound] = useState(false);

    const check = (e) => {
      e.preventDefault();
      const key = num.trim().toUpperCase();
      if (ORDER_STATUSES[key]) {
        setResult({ num: key, ...ORDER_STATUSES[key] });
        setNotFound(false);
      } else {
        setResult(null);
        setNotFound(true);
      }
    };

    return html`
      <div className="efb-widget efb-tracker">
        <h2 className="efb-widget__title">📦 Трекер заказа</h2>
        <p className="efb-hint">Введите номер заказа. Попробуйте: <b>EFB-1001</b>, <b>EFB-1002</b>, <b>EFB-1003</b>, <b>EFB-1004</b></p>
        <form className="efb-tracker__form" onSubmit=${check}>
          <input type="text" value=${num}
            placeholder="EFB-XXXX"
            onInput=${e => setNum(e.target.value)} />
          <button className="button button--primary" type="submit">Проверить</button>
        </form>
        ${result && html`
          <div className="efb-tracker__result" style=${{ borderColor: result.color }}>
            <div className="efb-tracker__status" style=${{ color: result.color }}>
              ● ${result.status}
            </div>
            <p>${result.desc}</p>
            <p className="efb-hint">Номер заказа: ${result.num}</p>
          </div>
        `}
        ${notFound && html`
          <div className="efb-tracker__result efb-tracker__result--error">
            Заказ не найден. Проверьте номер.
          </div>
        `}
      </div>
    `;
  }

  /* ================================================================
     АВТОМОНТАЖ
     ================================================================ */
  function mountTo(selector, Component, { autoCreate = false } = {}) {
    let el = document.querySelector(selector);
    if (!el && autoCreate) {
      el = document.createElement('div');
      el.id = selector.replace('#', '');
      document.body.appendChild(el);
    }
    if (!el) return;
    try {
      ReactDOM.createRoot(el).render(html`<${Component} />`);
    } catch (err) {
      console.error('[EFBOS] Ошибка монтажа', selector, err);
    }
  }

  function mountAll() {
    /* Плавающие виджеты — на всех страницах */
    mountTo('#chat-widget-root', ChatWidget, { autoCreate: true });
    mountTo('#callback-widget-root', CallbackWidget, { autoCreate: true });

    /* Страничные виджеты — только если контейнер есть в HTML */
    mountTo('#catalog-search', LiveSearch);          /* catalog.html */
    mountTo('#delivery-calculator', DeliveryCalculator); /* cart.html */
    mountTo('#bar-configurator', BarConfigurator);   /* product.html */
    mountTo('#product-comparison', ProductComparison); /* catalog.html */
    mountTo('#equipment-quiz', EquipmentQuiz);       /* index.html */
    mountTo('#install-calculator', InstallCalculator); /* product.html */
    mountTo('#promo-timer', PromoTimer);             /* index.html */
    mountTo('#order-tracker', OrderTracker);         /* order.html */
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else {
    mountAll();
  }
})();