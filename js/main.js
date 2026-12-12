(function () {
  'use strict';

  const root = document.documentElement;

  /* ============================================================
     1. i18n — СЛОВАРЬ RU/EN
     ============================================================ */
  const I18N = {
    ru: {
      'nav.home': 'Главная', 'nav.catalog': 'Каталог', 'nav.about': 'О магазине', 'nav.contacts': 'Контакты',
      'nav.product': 'Товар', 'nav.cart': 'Корзина', 'nav.account': 'Кабинет', 'nav.orders': 'Заказы',
      'nav.settings': 'Настройки', 'nav.logout': 'Выйти', 'nav.profile': 'Профиль',
      'btn.cart': 'В корзину', 'btn.more': 'Подробнее', 'btn.order': 'Заказать', 'btn.buy': 'Купить',
      'btn.login': 'Войти', 'btn.register': 'Зарегистрироваться', 'btn.back': 'На главную',
      'btn.continue': 'Продолжить покупки', 'btn.checkout': 'Оформить заказ', 'btn.reset': 'Сбросить',
      'btn.save': 'Сохранить', 'btn.cancel': 'Отмена', 'btn.send': 'Отправить',
      'footer.tagline': 'Предотвращение. Спасение. Помощь.',
      'footer.about': 'Спасательное оборудование и спецсигналы для профессионалов и частных покупателей.',
      'footer.copyright': 'Все права защищены.', 'footer.nav': 'Навигация', 'footer.contacts': 'Контакты',
      'footer.address': 'Адрес', 'footer.phone': 'Телефон', 'footer.hours': 'Часы работы', 'footer.email': 'E-mail',
      'footer.faq': 'Вопросы и ответы',
      'hero.eyebrow': 'Сертифицированное оборудование',
      'hero.title': 'Спасательное оборудование и спецсигналы для тех, кто спасает',
      'hero.text': 'ЭФБОСПАС — специализированный магазин спасательного оборудования, систем оповещения и проблесковых маячков для автомобилей и спецтехники. Работаем с подразделениями МЧС, аварийно-спасательными службами и частными покупателями по всей России.',
      'hero.cta1': 'Перейти в каталог', 'hero.cta2': 'О магазине',
      'hero.feature1': 'Сертификация РФ', 'hero.feature2': 'Гарантия 24 месяца', 'hero.feature3': 'Установка под ключ',
      'popular.title': 'Самые популярные товары', 'popular.all': 'Все товары',
      'flashers.exclusive': '🔥 Супер эксклюзив', 'flashers.title': 'Новинка в разработке',
      'flashers.desc': 'Совсем скоро эта модель появится в каталоге, но вы можете опробовать её работу уже сейчас! Покрутите балку — она объёмная.',
      'flashers.hint': '← Покрутите мышкой или пальцем →', 'flashers.mode': 'Режим работы',
      'flashers.freq': 'Частота мигания', 'flashers.start': '▶ Запустить', 'flashers.stop': '■ Стоп',
      'flashers.idle': '● Ожидание запуска', 'flashers.active': '● СИСТЕМА АКТИВНА', 'flashers.stopped': '● СИСТЕМА ОСТАНОВЛЕНА',
      'reviews.title': 'Отзывы покупателей',
      'account.title': 'Личный кабинет', 'account.profile': 'Профиль', 'account.orders': 'Мои заказы',
      'account.settings': 'Настройки', 'account.login': 'Вход', 'account.register': 'Регистрация',
      'account.no_orders': 'У вас пока нет заказов.', 'account.order_status_done': 'Выполнен', 'account.order_status_pending': 'В обработке',
      'account.settings_name': 'Имя', 'account.settings_email': 'E-mail', 'account.settings_phone': 'Телефон',
      'account.settings_lang': 'Язык интерфейса', 'account.settings_theme': 'Тёмная тема', 'account.settings_font': 'Размер шрифта',
      'account.settings_saved': 'Изменения сохранены', 'account.settings_personal': 'Личные данные', 'account.settings_appearance': 'Оформление',
      'account.my_cart': 'Моя корзина', 'account.my_orders': 'Мои заказы', 'account.my_settings': 'Настройки профиля',
      'cart.empty': 'Корзина пуста', 'cart.empty_text': 'Добавьте товары в корзину, чтобы оформить заказ.',
      'cart.title': 'Корзина', 'cart.subtotal': 'Товары', 'cart.delivery': 'Доставка', 'cart.total': 'Итого',
      'cart.remove': 'Удалить', 'cart.added': 'добавлен в корзину',
      'order.title': 'Оформление заказа', 'order.desc': 'Заполните форму — менеджер свяжется с вами для подтверждения заказа.',
      'order.contacts': 'Контактные данные', 'order.delivery_title': 'Способ доставки', 'order.payment_title': 'Способ оплаты',
      'order.comment_title': 'Комментарий к заказу', 'order.your_order': 'Ваш заказ', 'order.confirm': 'Подтвердить заказ',
      'order.success_title': '✓ Заказ оформлен', 'order.success_num': 'Номер вашего заказа:',
      'order.success_info': 'Менеджер свяжется с вами в ближайшее время для подтверждения.',
      'order.name': 'Имя и фамилия', 'order.phone': 'Телефон', 'order.email': 'E-mail', 'order.address': 'Адрес доставки',
      'order.agreement': 'Я согласен с условиями обработки персональных данных',
      'order.pickup': 'Самовывоз из магазина (бесплатно)', 'order.moscow': 'Курьер по Москве — 500 ₽',
      'order.russia': 'Транспортная компания (расчёт после оформления)',
      'order.pay_card': 'Картой онлайн', 'order.pay_cash': 'Наличными при получении', 'order.pay_invoice': 'По счёту (для юридических лиц)',
      'order.comment_ph': 'Пожелания по монтажу, доставке, упаковке',
    },
    en: {
      'nav.home': 'Home', 'nav.catalog': 'Catalog', 'nav.about': 'About', 'nav.contacts': 'Contacts',
      'nav.product': 'Product', 'nav.cart': 'Cart', 'nav.account': 'Account', 'nav.orders': 'Orders',
      'nav.settings': 'Settings', 'nav.logout': 'Log out', 'nav.profile': 'Profile',
      'btn.cart': 'Add to cart', 'btn.more': 'Details', 'btn.order': 'Order', 'btn.buy': 'Buy',
      'btn.login': 'Log in', 'btn.register': 'Sign up', 'btn.back': 'Home', 'btn.continue': 'Continue shopping',
      'btn.checkout': 'Checkout', 'btn.reset': 'Reset', 'btn.save': 'Save', 'btn.cancel': 'Cancel', 'btn.send': 'Send',
      'footer.tagline': 'Prevention. Rescue. Help.',
      'footer.about': 'Rescue equipment and emergency lights for professionals and private buyers.',
      'footer.copyright': 'All rights reserved.', 'footer.nav': 'Navigation', 'footer.contacts': 'Contacts',
      'footer.address': 'Address', 'footer.phone': 'Phone', 'footer.hours': 'Working hours', 'footer.email': 'E-mail',
      'footer.faq': 'FAQ',
      'hero.eyebrow': 'Certified equipment',
      'hero.title': 'Rescue equipment and emergency lights for those who save lives',
      'hero.text': 'EFBOSPAS is a specialized store of rescue equipment, warning systems and flashing beacons for cars and special vehicles.',
      'hero.cta1': 'Go to catalog', 'hero.cta2': 'About us',
      'hero.feature1': 'Russian certification', 'hero.feature2': '24 months warranty', 'hero.feature3': 'Turnkey installation',
      'popular.title': 'Most popular products', 'popular.all': 'All products',
      'flashers.exclusive': '🔥 Super exclusive', 'flashers.title': 'New product in development',
      'flashers.desc': 'This model will appear in the catalog soon, but you can test it right now! Rotate the bar — it is 3D.',
      'flashers.hint': '← Drag with mouse or finger →', 'flashers.mode': 'Working mode',
      'flashers.freq': 'Flash frequency', 'flashers.start': '▶ Start', 'flashers.stop': '■ Stop',
      'flashers.idle': '● Awaiting start', 'flashers.active': '● SYSTEM ACTIVE', 'flashers.stopped': '● SYSTEM STOPPED',
      'reviews.title': 'Customer reviews',
      'account.title': 'My account', 'account.profile': 'Profile', 'account.orders': 'My orders',
      'account.settings': 'Settings', 'account.login': 'Log in', 'account.register': 'Sign up',
      'account.no_orders': 'You have no orders yet.', 'account.order_status_done': 'Done', 'account.order_status_pending': 'Processing',
      'account.settings_name': 'Name', 'account.settings_email': 'E-mail', 'account.settings_phone': 'Phone',
      'account.settings_lang': 'Interface language', 'account.settings_theme': 'Dark theme', 'account.settings_font': 'Font size',
      'account.settings_saved': 'Changes saved', 'account.settings_personal': 'Personal data', 'account.settings_appearance': 'Appearance',
      'account.my_cart': 'My cart', 'account.my_orders': 'My orders', 'account.my_settings': 'Profile settings',
      'cart.empty': 'Cart is empty', 'cart.empty_text': 'Add products to cart to checkout.',
      'cart.title': 'Cart', 'cart.subtotal': 'Products', 'cart.delivery': 'Delivery', 'cart.total': 'Total',
      'cart.remove': 'Remove', 'cart.added': 'added to cart',
      'order.title': 'Checkout', 'order.desc': 'Fill the form — our manager will contact you to confirm the order.',
      'order.contacts': 'Contact information', 'order.delivery_title': 'Delivery method', 'order.payment_title': 'Payment method',
      'order.comment_title': 'Order comment', 'order.your_order': 'Your order', 'order.confirm': 'Confirm order',
      'order.success_title': '✓ Order placed', 'order.success_num': 'Your order number:',
      'order.success_info': 'Our manager will contact you shortly to confirm.',
      'order.name': 'Full name', 'order.phone': 'Phone', 'order.email': 'E-mail', 'order.address': 'Delivery address',
      'order.agreement': 'I agree to the personal data processing terms',
      'order.pickup': 'Pickup from store (free)', 'order.moscow': 'Courier in Moscow — 500 ₽',
      'order.russia': 'Transport company (calculated after placing)',
      'order.pay_card': 'Online card', 'order.pay_cash': 'Cash on delivery', 'order.pay_invoice': 'By invoice (for companies)',
      'order.comment_ph': 'Installation, delivery, packaging wishes',
    },
  };

  let currentLang = localStorage.getItem('lang') || 'ru';

  const applyLang = () => {
    const dict = I18N[currentLang] || I18N.ru;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.dataset.i18nTitle;
      if (dict[key] !== undefined) el.title = dict[key];
    });
    root.setAttribute('lang', currentLang);
    document.querySelectorAll('.lang-toggle__btn[data-lang]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === currentLang);
    });
  };

  const setLang = (lang) => {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    applyLang();
  };

  document.querySelectorAll('.lang-toggle__btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  applyLang();

  /* ============================================================
     2. РАЗМЕР ШРИФТА
     ============================================================ */
  const FONT_SIZES = { small: 0.875, normal: 1, large: 1.15 };
  let currentFont = localStorage.getItem('font-size') || 'normal';

  const applyFont = (size) => {
    currentFont = size;
    localStorage.setItem('font-size', size);
    root.style.setProperty('--font-scale', FONT_SIZES[size] || 1);
    document.querySelectorAll('[data-font-size]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.fontSize === size);
    });
  };

  applyFont(currentFont);

  document.querySelectorAll('[data-font-size]').forEach((btn) => {
    btn.addEventListener('click', () => applyFont(btn.dataset.fontSize));
  });

  /* ============================================================
     3. ЭМБЛЕМА
     ============================================================ */
  (function initLogos() {
    const logos = document.querySelectorAll('.site-header__logo-img, .site-footer__logo-img');
    logos.forEach((img) => {
      const formats = (img.dataset.fallbackFormats || 'png,svg,webp,jpg,jpeg').split(',').map((f) => f.trim().toLowerCase());
      let attempt = 0;
      const tryNext = () => {
        attempt += 1;
        if (attempt < formats.length) img.src = 'images/logo.' + formats[attempt];
        else img.style.display = 'none';
      };
      img.addEventListener('error', tryNext);
      if (img.complete && img.naturalWidth === 0) tryNext();
    });
  })();

  /* ============================================================
     4. ТЕМА
     ============================================================ */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      syncSettingsSwitches();
    });
  }

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ============================================================
     5. ПРОГРЕСС-БАР
     ============================================================ */
  const progressBar = document.getElementById('scroll-progress-bar');
  if (progressBar) {
    const updateProgress = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0;
      progressBar.style.width = p + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  /* ============================================================
     6. КНОПКА НАВЕРХ
     ============================================================ */
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    const checkScroll = () => scrollTopBtn.classList.toggle('scroll-top--visible', window.scrollY > 400);
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ============================================================
     7. TOAST
     ============================================================ */
  const showToast = (msg) => {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    requestAnimationFrame(() => toast.classList.add('toast--visible'));
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('toast--visible'), 2500);
  };

  /* ============================================================
     8. КОРЗИНА
     ============================================================ */
  const CART_KEY = 'efbospas_cart';
  const ORDERS_KEY = 'efbospas_orders';
  const USER_KEY = 'efbospas_user';
  const COUPON_KEY = 'efbospas_coupon';

  const getCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } };

  const saveCart = (cart) => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
    document.dispatchEvent(new CustomEvent('cart:updated'));
  };

  const updateCartBadge = () => {
    const total = getCart().reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll('#cart-count').forEach((b) => { b.textContent = total; });
  };

  const addToCart = (product) => {
    const cart = getCart();
    const existing = cart.find((i) => i.id === product.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty: 1 });
    saveCart(cart);
    showToast(`«${product.name}» ✓ ${I18N[currentLang]['cart.added']}`);
  };

  const removeFromCart = (id) => saveCart(getCart().filter((i) => i.id !== id));

  const updateQuantity = (id, qty) => {
    if (qty < 1) qty = 1;
    const cart = getCart();
    const item = cart.find((i) => i.id === id);
    if (item) { item.qty = qty; saveCart(cart); }
  };

  const getAppliedCoupon = () => {
    if (typeof window.getAppliedCoupon === 'function') {
      return window.getAppliedCoupon();
    }
    try { return JSON.parse(localStorage.getItem(COUPON_KEY)); }
    catch { return null; }
  };

  updateCartBadge();

  document.querySelectorAll('[data-add-to-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToCart({
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: Number(btn.dataset.price),
        image: btn.dataset.image,
      });
    });
  });

  /* ============================================================
     9. RIPPLE
     ============================================================ */
  document.querySelectorAll('.button').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'button__ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* ============================================================
     10. АНИМАЦИИ ПОЯВЛЕНИЯ
     ============================================================ */
  const scrollAnimated = document.querySelectorAll('[data-animate]');
  if (scrollAnimated.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    scrollAnimated.forEach((el) => observer.observe(el));
  }

  const animatedGrid = document.querySelector('[data-animate-cards]');
  if (animatedGrid) {
    const cards = animatedGrid.querySelectorAll('.product-card');
    cards.forEach((c) => c.classList.add('is-hidden'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const card = entry.target;
          card.style.transitionDelay = (Array.from(cards).indexOf(card) * 0.12) + 's';
          card.classList.remove('is-hidden');
          card.classList.add('is-visible');
          observer.unobserve(card);
        }
      });
    }, { threshold: 0.15 });
    cards.forEach((c) => observer.observe(c));
  }

  /* ============================================================
     11. СЧЁТЧИКИ
     ============================================================ */
  const counters = document.querySelectorAll('[data-count-to]');
  if (counters.length && 'IntersectionObserver' in window) {
    const animateCount = (el) => {
      const target = Number(el.dataset.countTo);
      const suffix = el.dataset.countSuffix || '';
      const prefix = el.dataset.countPrefix || '';
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / 1800);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(target * eased);
        el.textContent = prefix + value.toLocaleString('ru-RU') + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateCount(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => obs.observe(c));
  }

  /* ============================================================
     12. 3D-МИГАЛКА
     ============================================================ */
  const allSegments = Array.from(document.querySelectorAll('#mainBeacon .segment'));
  if (allSegments.length) {
    const leftSegments = allSegments.filter((s) => s.closest('.segment-group')?.dataset.side === 'left');
    const rightSegments = allSegments.filter((s) => s.closest('.segment-group')?.dataset.side === 'right');
    const s1 = document.getElementById('s1');
    const mode = document.getElementById('mode');
    const statusEl = document.getElementById('status');
    let timer, step = 0, active = false;

    const clearAll = () => allSegments.forEach((s) => { s.classList.remove('on'); s.style.opacity = ''; });

    const updateLights = (count, m) => {
      clearAll();
      if (m === 'alternate') {
        (count % 2 === 0 ? leftSegments : rightSegments).forEach((s) => s.classList.add('on'));
      } else if (m === 'pairs') {
        const pi = Math.floor(count / 2) % 3;
        const g = count % 2 === 0 ? leftSegments : rightSegments;
        if (g[pi * 2]) g[pi * 2].classList.add('on');
        if (g[pi * 2 + 1]) g[pi * 2 + 1].classList.add('on');
      } else if (m === 'both') {
        allSegments.forEach((s) => s.classList.add('on'));
      } else if (m === 'double') {
        if (Math.floor(count / 2) % 2 === 0) allSegments.forEach((s) => s.classList.add('on'));
      } else if (m === 'pause') {
        const ph = count % 4;
        if (ph === 0) leftSegments.forEach((s) => s.classList.add('on'));
        if (ph === 2) rightSegments.forEach((s) => s.classList.add('on'));
      } else if (m === 'chase') {
        const idx = count % allSegments.length;
        allSegments[idx].classList.add('on');
        const p = (idx - 1 + allSegments.length) % allSegments.length;
        if (allSegments[p]) { allSegments[p].classList.add('on'); allSegments[p].style.opacity = '0.5'; }
      }
    };

    const tick = () => { clearAll(); updateLights(step, mode.value); step++; };

    const start = () => {
      stop();
      active = true;
      step = 0;
      timer = setInterval(tick, 1000 / (Number(s1.value) * 2));
      tick();
      if (statusEl) { statusEl.textContent = I18N[currentLang]['flashers.active']; statusEl.classList.add('is-running'); }
    };

    const stop = () => {
      clearInterval(timer);
      active = false;
      clearAll();
      if (statusEl) { statusEl.textContent = I18N[currentLang]['flashers.stopped']; statusEl.classList.remove('is-running'); }
    };

    if (s1) s1.addEventListener('input', () => {
      const v = document.getElementById('v1');
      if (v) v.textContent = s1.value;
      if (active) start();
    });
    if (mode) mode.addEventListener('change', () => { if (active) start(); });
    const sBtn = document.getElementById('startBtn');
    const pBtn = document.getElementById('stopBtn');
    if (sBtn) sBtn.addEventListener('click', start);
    if (pBtn) pBtn.addEventListener('click', stop);

    const flashersSection = document.getElementById('flashers');
    if (flashersSection) {
      new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting && !active) start(); });
      }, { threshold: 0.3 }).observe(flashersSection);
    }

    const b3d = document.getElementById('beacon3d');
    const b3dBody = document.getElementById('beaconBody');
    if (b3d && b3dBody) {
      let isDragging = false, sx = 0, sy = 0, ry = -15, rx = -8;
      let autoRotate = true, autoDir = 1, autoFrame = null, lastT = 0;
      const autoLoop = (time) => {
        if (!autoRotate) return;
        if (!lastT) lastT = time;
        const dt = (time - lastT) / 1000;
        lastT = time;
        ry += 12 * autoDir * dt;
        if (ry > 22) autoDir = -1;
        if (ry < -28) autoDir = 1;
        b3dBody.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
        autoFrame = requestAnimationFrame(autoLoop);
      };
      autoFrame = requestAnimationFrame(autoLoop);
      const stopAuto = () => { autoRotate = false; cancelAnimationFrame(autoFrame); lastT = 0; };
      b3d.addEventListener('pointerdown', (e) => {
        isDragging = true; stopAuto(); sx = e.clientX; sy = e.clientY;
        try { b3d.setPointerCapture(e.pointerId); } catch (err) {}
      });
      b3d.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        sx = e.clientX; sy = e.clientY;
        ry += dx * 0.6; rx -= dy * 0.4;
        rx = Math.max(-55, Math.min(45, rx));
        b3dBody.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      const endDrag = (e) => {
        if (!isDragging) return;
        isDragging = false;
        try { b3d.releasePointerCapture(e.pointerId); } catch (err) {}
      };
      b3d.addEventListener('pointerup', endDrag);
      b3d.addEventListener('pointercancel', endDrag);
    }
  }

  /* ============================================================
     13. КАРУСЕЛЬ ОТЗЫВОВ
     ============================================================ */
  const carousel = document.getElementById('reviews-carousel');
  if (carousel) {
    const track = document.getElementById('reviews-track');
    const dotsContainer = document.getElementById('reviews-dots');
    const slides = track.querySelectorAll('.review-card');
    const total = slides.length;
    let current = 0, autoTimer = null;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'reviews-carousel__dot';
      dot.type = 'button';
      dot.addEventListener('click', () => { goTo(i); resetAuto(); });
      dotsContainer.appendChild(dot);
    });
    const dots = dotsContainer.querySelectorAll('.reviews-carousel__dot');
    const update = () => {
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('reviews-carousel__dot--active', i === current));
    };
    const goTo = (i) => { current = (i + total) % total; update(); };
    const next = () => goTo(current + 1);
    const prev = () => goTo(current - 1);
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    if (prevBtn) prevBtn.addEventListener('click', () => { prev(); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { next(); resetAuto(); });
    const startAuto = () => { autoTimer = setInterval(next, 6000); };
    const resetAuto = () => { clearInterval(autoTimer); startAuto(); };
    carousel.addEventListener('mouseenter', () => clearInterval(autoTimer));
    carousel.addEventListener('mouseleave', () => startAuto());
    update();
    startAuto();
  }

  /* ============================================================
     14. МОДАЛКА
     ============================================================ */
  const dialog = document.getElementById('order-dialog');
  if (dialog) {
    const closeBtn = document.getElementById('close-order-dialog');
    const cancelBtn = document.getElementById('cancel-order-dialog');
    const orderForm = document.getElementById('order-form');
    const successMsg = document.getElementById('order-success');
    const selectedProduct = document.getElementById('selected-product');
    const closeModal = () => dialog.open && dialog.close();

    document.querySelectorAll('[data-open-order]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (selectedProduct) selectedProduct.value = btn.getAttribute('data-product') || '';
        if (successMsg) successMsg.hidden = true;
        if (orderForm) orderForm.hidden = false;
        dialog.showModal();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeModal(); });

    if (orderForm) orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!orderForm.checkValidity()) { orderForm.reportValidity(); return; }
      orderForm.hidden = true;
      if (successMsg) successMsg.hidden = false;
      orderForm.reset();
      setTimeout(() => {
        closeModal();
        orderForm.hidden = false;
        if (successMsg) successMsg.hidden = true;
      }, 2500);
    });
  }

  /* ============================================================
     15. КАТАЛОГ — ФИЛЬТРЫ
     ============================================================ */
  const productsGrid = document.querySelector('[data-products-grid]');
  if (productsGrid) {
    const cards = Array.from(productsGrid.querySelectorAll('[data-product-card]'));
    const countEl = document.querySelector('[data-products-count]');
    const sortEl = document.querySelector('[data-sort]');
    const resetBtn = document.querySelector('[data-filters-reset]');
    const priceMax = document.querySelector('[data-price-max]');
    const priceLabel = document.querySelector('[data-price-label]');
    const catChecks = document.querySelectorAll('input[name="category"]');
    const colChecks = document.querySelectorAll('input[name="color"]');

    const apply = () => {
      const cats = Array.from(catChecks).filter((c) => c.checked).map((c) => c.value);
      const cols = Array.from(colChecks).filter((c) => c.checked).map((c) => c.value);
      const max = priceMax ? Number(priceMax.value) : Infinity;
      const visible = cards.filter((card) => {
        const cat = card.dataset.category, col = card.dataset.color, pr = Number(card.dataset.price);
        if (cats.length && !cats.includes(cat)) return false;
        if (cols.length && !cols.includes(col)) return false;
        if (pr > max) return false;
        return true;
      });
      cards.forEach((c) => { c.style.display = 'none'; });
      visible.forEach((c) => { c.style.display = ''; });
      if (countEl) countEl.textContent = visible.length;
      if (visible.length === 0) {
        if (!productsGrid.querySelector('.no-results')) {
          const nr = document.createElement('div');
          nr.className = 'no-results';
          nr.textContent = currentLang === 'ru' ? 'Ничего не найдено.' : 'Nothing found.';
          productsGrid.appendChild(nr);
        }
      } else {
        const nr = productsGrid.querySelector('.no-results');
        if (nr) nr.remove();
      }
    };

    const sortCards = () => {
      if (!sortEl) return;
      const v = sortEl.value;
      const visible = cards.filter((c) => c.style.display !== 'none');
      visible.sort((a, b) => {
        if (v === 'price-asc') return Number(a.dataset.price) - Number(b.dataset.price);
        if (v === 'price-desc') return Number(b.dataset.price) - Number(a.dataset.price);
        if (v === 'name') {
          const na = a.querySelector('.product-card__title').textContent;
          const nb = b.querySelector('.product-card__title').textContent;
          return na.localeCompare(nb, 'ru');
        }
        return 0;
      });
      visible.forEach((c) => productsGrid.appendChild(c));
    };

    catChecks.forEach((c) => c.addEventListener('change', apply));
    colChecks.forEach((c) => c.addEventListener('change', apply));
    if (priceMax) priceMax.addEventListener('input', () => {
      if (priceLabel) priceLabel.textContent = Number(priceMax.value).toLocaleString('ru-RU');
      apply();
    });
    if (sortEl) sortEl.addEventListener('change', () => { sortCards(); apply(); });
    if (resetBtn) resetBtn.addEventListener('click', () => {
      catChecks.forEach((c) => { c.checked = false; });
      colChecks.forEach((c) => { c.checked = false; });
      if (priceMax) { priceMax.value = priceMax.max; if (priceLabel) priceLabel.textContent = Number(priceMax.max).toLocaleString('ru-RU'); }
      if (sortEl) sortEl.value = 'default';
      apply();
    });
    if (priceMax && priceLabel) priceLabel.textContent = Number(priceMax.value).toLocaleString('ru-RU');
    apply();
  }

  /* ============================================================
     16. ФОРМА ВОПРОСА
     ============================================================ */
  const askForm = document.getElementById('ask-form');
  if (askForm) {
    askForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!askForm.checkValidity()) { askForm.reportValidity(); return; }
      const status = document.getElementById('ask-status');
      if (status) {
        status.hidden = false;
        status.textContent = currentLang === 'ru'
          ? 'Спасибо! Вопрос отправлен. Мы свяжемся с вами в ближайшее время.'
          : 'Thank you! Your question has been sent. We will contact you soon.';
      }
      askForm.reset();
      setTimeout(() => { if (status) status.hidden = true; }, 5000);
    });
  }

  /* ============================================================
     17. ЛИЧНЫЙ КАБИНЕТ
     ============================================================ */
  const accountRoot = document.querySelector('.account-page');
  if (accountRoot) {
    const getUser = () => { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; } };
    const getOrders = () => { try { return JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; } catch { return []; } };

    const showPanel = (name) => {
      accountRoot.querySelectorAll('.account-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.tab === name));
      accountRoot.querySelectorAll('.account-panel, .account-profile, .account-section').forEach((p) => p.classList.toggle('is-active', p.dataset.panel === name));
      if (name === 'orders') renderOrders();
      if (name === 'settings') { fillSettings(); syncSettingsSwitches(); }
      if (name === 'profile') renderProfile();
    };

    const renderProfile = () => {
      const user = getUser();
      const profile = accountRoot.querySelector('[data-panel="profile"]');
      if (!profile) return;
      if (!user) { profile.innerHTML = '<p class="order-empty">' + (currentLang === 'ru' ? 'Войдите, чтобы увидеть профиль.' : 'Please log in.') + '</p>'; return; }
      const nameEl = profile.querySelector('[data-user-name]');
      const emailEl = profile.querySelector('[data-user-email]');
      const avatarEl = profile.querySelector('[data-user-avatar]');
      if (nameEl) nameEl.textContent = user.name || '—';
      if (emailEl) emailEl.textContent = user.email || '—';
      if (avatarEl) avatarEl.textContent = (user.name || '?').charAt(0).toUpperCase();
    };

    const renderOrders = () => {
      const ordersEl = document.getElementById('orders-list');
      if (!ordersEl) return;
      const orders = getOrders();
      if (orders.length === 0) {
        ordersEl.innerHTML = `<p class="order-empty">${I18N[currentLang]['account.no_orders']}</p>`;
        return;
      }
      ordersEl.innerHTML = orders.map((o) => `
        <div class="order-item-card">
          <div class="order-item-card__head">
            <span class="order-item-card__num">№ ${o.number}</span>
            <span class="order-item-card__status order-item-card__status--${o.status === 'done' ? 'done' : 'pending'}">${o.status === 'done' ? I18N[currentLang]['account.order_status_done'] : I18N[currentLang]['account.order_status_pending']}</span>
          </div>
          <p class="order-item-card__date">${o.date}</p>
          <p class="order-item-card__sum">${o.total.toLocaleString('ru-RU')} ₽</p>
        </div>
      `).join('');
    };

    const fillSettings = () => {
      const user = getUser();
      if (!user) return;
      const n = accountRoot.querySelector('input[name="set-name"]');
      const e = accountRoot.querySelector('input[name="set-email"]');
      const p = accountRoot.querySelector('input[name="set-phone"]');
      if (n) n.value = user.name || '';
      if (e) e.value = user.email || '';
      if (p) p.value = user.phone || '';
    };

    const syncSettingsSwitches = () => {
      const darkSwitch = accountRoot.querySelector('[data-switch-theme]');
      if (darkSwitch) darkSwitch.checked = root.getAttribute('data-theme') === 'dark';
    };

    accountRoot.querySelectorAll('.account-tab').forEach((tab) => tab.addEventListener('click', () => showPanel(tab.dataset.tab)));

    const regForm = document.getElementById('register-form');
    if (regForm) regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!regForm.checkValidity()) { regForm.reportValidity(); return; }
      const name = regForm.querySelector('[name="reg-name"]').value;
      const email = regForm.querySelector('[name="reg-email"]').value;
      const phone = regForm.querySelector('[name="reg-phone"]')?.value || '';
      localStorage.setItem(USER_KEY, JSON.stringify({ name, email, phone }));
      showPanel('profile');
    });

    const loginForm = document.getElementById('login-form');
    if (loginForm) loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!loginForm.checkValidity()) { loginForm.reportValidity(); return; }
      const email = loginForm.querySelector('[name="login-email"]').value;
      const name = email.split('@')[0];
      localStorage.setItem(USER_KEY, JSON.stringify({ name: name.charAt(0).toUpperCase() + name.slice(1), email, phone: '' }));
      showPanel('profile');
    });

    const setForm = document.getElementById('settings-form');
    if (setForm) setForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = getUser() || {};
      user.name = setForm.querySelector('[name="set-name"]').value;
      user.email = setForm.querySelector('[name="set-email"]').value;
      user.phone = setForm.querySelector('[name="set-phone"]').value;
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      showToast(I18N[currentLang]['account.settings_saved']);
    });

    const darkSwitch = accountRoot.querySelector('[data-switch-theme]');
    if (darkSwitch) darkSwitch.addEventListener('change', () => {
      const next = darkSwitch.checked ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });

    accountRoot.querySelectorAll('[data-lang-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLang(btn.dataset.langSet);
        accountRoot.querySelectorAll('[data-lang-set]').forEach((b) => b.classList.toggle('is-active', b.dataset.langSet === currentLang));
      });
    });

    const logoutBtn = document.querySelector('[data-logout]');
    if (logoutBtn) logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem(USER_KEY);
      showPanel('login');
      showToast(currentLang === 'ru' ? 'Вы вышли' : 'Logged out');
    });

    showPanel(getUser() ? 'profile' : 'login');
    syncSettingsSwitches();
  }

  /* ============================================================
     18. КОРЗИНА (cart.html)
     ============================================================ */
  const cartList = document.getElementById('cart-list');
  if (cartList) {
    const summaryEl = document.getElementById('cart-summary');
    const emptyEl = document.getElementById('cart-empty');

    const renderCart = () => {
      const cart = getCart();
      if (cart.length === 0) {
        cartList.innerHTML = '';
        if (summaryEl) summaryEl.style.display = 'none';
        if (emptyEl) emptyEl.style.display = '';
        return;
      }
      if (emptyEl) emptyEl.style.display = 'none';
      if (summaryEl) summaryEl.style.display = '';
      cartList.innerHTML = cart.map((item) => `
        <div class="cart-item" data-id="${item.id}">
          <div class="cart-item__media"><img class="cart-item__image" src="${item.image || 'images/product-1.png'}" alt="${item.name}"></div>
          <div class="cart-item__info">
            <h3 class="cart-item__title">${item.name}</h3>
            <p class="cart-item__price">${I18N[currentLang]['cart.subtotal']}: <strong>${item.price.toLocaleString('ru-RU')} ₽</strong></p>
          </div>
          <div class="cart-item__controls">
            <div class="quantity">
              <button class="quantity__btn" type="button" data-qty-minus>−</button>
              <input class="quantity__input" type="number" min="1" value="${item.qty}" data-qty-input>
              <button class="quantity__btn" type="button" data-qty-plus>+</button>
            </div>
            <button class="cart-item__remove" type="button" data-remove aria-label="${I18N[currentLang]['cart.remove']}">×</button>
          </div>
        </div>
      `).join('');

      cartList.querySelectorAll('.cart-item').forEach((row) => {
        const id = row.dataset.id;
        const input = row.querySelector('[data-qty-input]');
        row.querySelector('[data-qty-plus]').addEventListener('click', () => updateQuantity(id, Number(input.value) + 1));
        row.querySelector('[data-qty-minus]').addEventListener('click', () => {
          const v = Number(input.value) - 1;
          if (v < 1) return;
          updateQuantity(id, v);
        });
        input.addEventListener('change', () => updateQuantity(id, Math.max(1, Number(input.value) || 1)));
        row.querySelector('[data-remove]').addEventListener('click', () => removeFromCart(id));
      });
      updateSummary(cart);
    };

    const updateSummary = (cart) => {
      const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
      const delivery = subtotal > 0 ? 500 : 0;
      const coupon = getAppliedCoupon();
      const discount = coupon && coupon.valid ? coupon.discount : 0;
      const total = Math.max(0, subtotal + delivery - discount);
      const el = (id) => document.getElementById(id);

      if (el('cart-subtotal')) el('cart-subtotal').textContent = subtotal.toLocaleString('ru-RU') + ' ₽';
      if (el('cart-delivery')) el('cart-delivery').textContent = delivery.toLocaleString('ru-RU') + ' ₽';

      let discountRow = document.getElementById('cart-discount-row');
      if (discount > 0 && !discountRow && el('cart-subtotal')) {
        discountRow = document.createElement('div');
        discountRow.id = 'cart-discount-row';
        discountRow.className = 'cart-summary__row coupon-discount';
        el('cart-subtotal').parentElement.after(discountRow);
      }
      if (discountRow) {
        if (discount > 0) discountRow.innerHTML = `<span>Скидка по промокоду</span><span>−${discount.toLocaleString('ru-RU')} ₽</span>`;
        else discountRow.remove();
      }

      if (el('cart-total')) el('cart-total').textContent = total.toLocaleString('ru-RU') + ' ₽';
    };

    document.addEventListener('cart:updated', renderCart);
    renderCart();
  }

  /* ============================================================
     19. ОФОРМЛЕНИЕ ЗАКАЗА (order.html)
     ============================================================ */
  const orderFormPage = document.getElementById('order-page-form');
  if (orderFormPage) {
    const itemsEl = document.getElementById('order-items');
    const subtotalEl = document.getElementById('order-subtotal');
    const deliveryEl = document.getElementById('order-delivery');
    const totalEl = document.getElementById('order-total');
    const summaryBlock = document.getElementById('order-summary');
    const formSection = document.getElementById('order-form-section');
    const successBlock = document.getElementById('order-success');
    const submitBtn = orderFormPage.querySelector('button[type="submit"]');

    const DELIVERY_PRICES = { pickup: 0, moscow: 500, russia: null };
    let currentDelivery = 'pickup';

    const renderOrder = () => {
      const cart = getCart();
      if (cart.length === 0) {
        itemsEl.innerHTML = `<li class="order-summary__empty">${I18N[currentLang]['cart.empty']}</li>`;
        subtotalEl.textContent = '0 ₽';
        deliveryEl.textContent = '0 ₽';
        totalEl.textContent = '0 ₽';
        if (submitBtn) submitBtn.disabled = true;
        return;
      }

      itemsEl.innerHTML = cart.map((item) => `
        <li class="order-summary__item">
          <div>
            <div class="order-summary__item-name">${item.name}</div>
            <div class="order-summary__item-qty">${item.qty} × ${item.price.toLocaleString('ru-RU')} ₽</div>
          </div>
          <strong>${(item.price * item.qty).toLocaleString('ru-RU')} ₽</strong>
        </li>
      `).join('');

      const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
      const delivery = DELIVERY_PRICES[currentDelivery];
      const coupon = getAppliedCoupon();
      const discount = coupon && coupon.valid ? coupon.discount : 0;
      const total = Math.max(0, subtotal + (delivery || 0) - discount);

      subtotalEl.textContent = subtotal.toLocaleString('ru-RU') + ' ₽';
      deliveryEl.textContent = delivery === null
        ? (currentLang === 'ru' ? 'Рассчитывается' : 'Calculated')
        : (delivery === 0 ? (currentLang === 'ru' ? 'Бесплатно' : 'Free') : delivery.toLocaleString('ru-RU') + ' ₽');

      let discountRow = document.getElementById('order-discount-row');
      if (discount > 0 && !discountRow && deliveryEl) {
        discountRow = document.createElement('div');
        discountRow.id = 'order-discount-row';
        discountRow.className = 'order-summary__row coupon-discount';
        deliveryEl.parentElement.after(discountRow);
      }
      if (discountRow) {
        if (discount > 0) discountRow.innerHTML = `<span>Скидка по промокоду</span><span>−${discount.toLocaleString('ru-RU')} ₽</span>`;
        else discountRow.remove();
      }

      totalEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
      if (submitBtn) submitBtn.disabled = false;
    };

    document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
      radio.addEventListener('change', (e) => { currentDelivery = e.target.value; renderOrder(); });
    });

    renderOrder();
    document.addEventListener('cart:updated', renderOrder);

    orderFormPage.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!orderFormPage.checkValidity()) { orderFormPage.reportValidity(); return; }
      if (getCart().length === 0) return;

      const cart = getCart();
      const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
      const delivery = DELIVERY_PRICES[currentDelivery] || 0;
      const coupon = getAppliedCoupon();
      const discount = coupon && coupon.valid ? coupon.discount : 0;
      const total = Math.max(0, subtotal + delivery - discount);
      const orderNumber = 'ЭФ-' + Date.now().toString().slice(-8);

      let orders = [];
      try { orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; } catch {}
      orders.unshift({
        number: orderNumber,
        date: new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' }),
        total, status: 'pending', items: cart,
      });
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

      const numEl = document.getElementById('order-number');
      if (numEl) numEl.textContent = orderNumber;

      saveCart([]);
      localStorage.removeItem(COUPON_KEY);
      if (formSection) formSection.querySelector('form').style.display = 'none';
      if (summaryBlock) summaryBlock.style.display = 'none';
      if (successBlock) successBlock.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     20. ПОВТОРНОЕ ПРИМЕНЕНИЕ ЯЗЫКА
     ============================================================ */
  document.addEventListener('cart:updated', () => applyLang());
})();