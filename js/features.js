(function () {
  'use strict';

  const API = 'http://localhost:8080/api';

  /* ============================================================
     1. ПРОМОКОДЫ
     ============================================================ */
  let appliedCoupon = null;

  const getStoredCoupon = () => {
    try {
      const raw = localStorage.getItem('efbospas_coupon');
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  };

  const applyCoupon = async (code, total) => {
    try {
      const res = await fetch(API + '/apply-coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, total }),
      });
      return await res.json();
    } catch (e) {
      return { valid: false, message: 'Сервер недоступен. Проверьте, запущен ли Go-сервер.' };
    }
  };

  const initCoupon = () => {
    const btn = document.getElementById('coupon-apply');
    const input = document.getElementById('coupon-code');
    const msg = document.getElementById('coupon-message');
    if (!btn || !input) return;

    appliedCoupon = getStoredCoupon();
    if (appliedCoupon) {
      if (msg) {
        msg.textContent = `✓ Промокод ${appliedCoupon.code} применён: −${appliedCoupon.discount.toLocaleString('ru-RU')} ₽`;
        msg.className = 'coupon-message coupon-message--ok';
      }
      if (input) input.value = appliedCoupon.code;
    }

    const handleApply = async () => {
      const code = input.value.trim();
      if (!code) return;
      const cart = JSON.parse(localStorage.getItem('efbospas_cart') || '[]');
      const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
      if (subtotal === 0) {
        msg.textContent = 'Сначала добавьте товары в корзину';
        msg.className = 'coupon-message coupon-message--err';
        return;
      }
      msg.textContent = 'Проверяем...';
      msg.className = 'coupon-message';

      const result = await applyCoupon(code, subtotal);
      if (result.valid) {
        appliedCoupon = result;
        localStorage.setItem('efbospas_coupon', JSON.stringify(result));
        msg.textContent = `✓ ${result.message}: −${result.discount.toLocaleString('ru-RU')} ₽`;
        msg.className = 'coupon-message coupon-message--ok';
        document.dispatchEvent(new CustomEvent('cart:updated'));
      } else {
        appliedCoupon = null;
        localStorage.removeItem('efbospas_coupon');
        msg.textContent = '✕ ' + result.message;
        msg.className = 'coupon-message coupon-message--err';
        document.dispatchEvent(new CustomEvent('cart:updated'));
      }
    };

    btn.addEventListener('click', handleApply);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); handleApply(); }
    });
  };

  window.getAppliedCoupon = () => appliedCoupon || getStoredCoupon();

  /* ============================================================
     2. АКЦИИ НА ГЛАВНОЙ
     ============================================================ */
  const initPromotions = async () => {
    const container = document.getElementById('promotions');
    if (!container) return;

    try {
      const res = await fetch(API + '/promotions');
      const promos = await res.json();
      const icons = { 'promo-1': '🔥', 'promo-2': '🎁', 'promo-3': '🚚' };

      container.innerHTML = promos.map((p, i) => `
        <div class="promo-card promo-card--${p.color}" style="animation-delay: ${i * 0.1}s">
          <span class="promo-card__badge">${p.badge}</span>
          <div>
            <h3 class="promo-card__title">${p.title}</h3>
            <p class="promo-card__subtitle">${p.subtitle}</p>
          </div>
          <span class="promo-card__icon">${icons[p.id] || '⭐'}</span>
        </div>
      `).join('');
    } catch (e) {
      container.innerHTML = '<p class="coupon-message coupon-message--err">Не удалось загрузить акции. Запустите Go-сервер: <code>cd server && go run main.go</code></p>';
    }
  };

  /* ============================================================
     3. ДИНАМИЧЕСКИЕ СКИДКИ
     ============================================================ */
  const initDiscounts = async () => {
    const cards = document.querySelectorAll('[data-product-card], .product-card');
    if (!cards.length) return;

    try {
      const res = await fetch(API + '/products');
      const products = await res.json();
      const map = {};
      products.forEach((p) => { map[p.id] = p; });

      cards.forEach((card) => {
        const btn = card.querySelector('[data-add-to-cart]');
        if (!btn) return;
        const p = map[btn.dataset.id];
        if (!p || !p.discount) return;

        const media = card.querySelector('.product-card__media');
        if (media && !media.querySelector('.discount-badge')) {
          const badge = document.createElement('span');
          badge.className = 'discount-badge';
          badge.textContent = '−' + p.discount + '%';
          media.appendChild(badge);
        }

        const priceEl = card.querySelector('.product-card__price');
        if (priceEl) {
          const original = Number(btn.dataset.price);
          const discounted = Math.round(original * (100 - p.discount) / 100);
          priceEl.innerHTML = discounted.toLocaleString('ru-RU') + ' ₽' +
            '<span class="product-card__price-old">' + original.toLocaleString('ru-RU') + ' ₽</span>';
          btn.dataset.price = discounted;
          btn.dataset.originalPrice = original;
          btn.dataset.discount = p.discount;
        }
      });
    } catch (e) {
      console.warn('Скидки недоступны:', e.message);
    }
  };

  /* ============================================================
     4. ЧАТ-БОТ — УДАЛЁН
     (его заменяет React-виджет из js/react-features.js,
      чтобы не было двух кнопок чата и перехлёста в углу)
     ============================================================ */

  /* ============================================================
     ИНИЦИАЛИЗАЦИЯ
     ============================================================ */
  const init = () => {
    initCoupon();
    initPromotions();
    initDiscounts();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();