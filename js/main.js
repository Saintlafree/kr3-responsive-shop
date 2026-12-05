document.addEventListener('DOMContentLoaded', function () {
  
  /* ============================================================
     ФИШКА 1: Переключатель темной темы (с сохранением в localStorage)
     ============================================================ */
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme');

  if (currentTheme === 'dark') {
    document.body.classList.add('dark-theme');
    if (themeToggle) themeToggle.textContent = '☀️';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      document.body.classList.toggle('dark-theme');
      let theme = 'light';
      if (document.body.classList.contains('dark-theme')) {
        theme = 'dark';
        themeToggle.textContent = '☀️';
      } else {
        themeToggle.textContent = '🌙';
      }
      localStorage.setItem('theme', theme);
    });
  }

  /* ============================================================
     ФИШКА 2: Анимация появления при скролле (Intersection Observer)
     ============================================================ */
  const elementsToReveal = document.querySelectorAll('.section, .product-card, .feature-card');
  elementsToReveal.forEach(el => el.classList.add('reveal'));

  const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  elementsToReveal.forEach(el => observer.observe(el));

  /* ============================================================
     ФИШКА 3: Всплывающие уведомления (Toast)
     ============================================================ */
  function showToast(message) {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${message}</span>`; 
    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  /* ============================================================
     ФИШКА 4: Живой фон в Hero (создаем элементы)
     ============================================================ */
  const hero = document.querySelector('.hero');
  if (hero) {
    const circle1 = document.createElement('div');
    circle1.className = 'hero__bg-circle hero__bg-circle--1';
    const circle2 = document.createElement('div');
    circle2.className = 'hero__bg-circle hero__bg-circle--2';
    const circle3 = document.createElement('div');
    circle3.className = 'hero__bg-circle hero__bg-circle--3';
    hero.appendChild(circle1);
    hero.appendChild(circle2);
    hero.appendChild(circle3);
  }

  /* ============================================================
     БАЗОВАЯ ЛОГИКА (Валидация из КР1 + ПЗ14)
     ============================================================ */
  function showError(input, message) {
    if (!input) return;
    input.classList.add('input--error');
    const group = input.closest('.form__group') || input.closest('fieldset') || input.parentElement;
    const errorEl = group ? group.querySelector('.form-error') : null;
    if (errorEl) errorEl.textContent = message;
  }

  function clearErrors(form) {
    form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    form.querySelectorAll('.input--error').forEach(el => el.classList.remove('input--error'));
  }

  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function isPhone(v) { return /^[\+\d\s\-\(\)]{10,}$/.test(v); }

  const backBtn = document.getElementById('back-to-top');
  if (backBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) backBtn.classList.add('back-to-top--visible');
      else backBtn.classList.remove('back-to-top--visible');
    });
    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(contactForm);
      const name = contactForm.querySelector('#contact-name');
      const email = contactForm.querySelector('#contact-email');
      const message = contactForm.querySelector('#contact-message');
      let ok = true;
      if (name.value.trim().length < 2) { showError(name, 'Введите имя'); ok = false; }
      if (!isEmail(email.value.trim())) { showError(email, 'Введите корректный email'); ok = false; }
      if (message.value.trim().length < 10) { showError(message, 'Сообщение должно быть не менее 10 символов'); ok = false; }
      if (ok) { showToast('Сообщение успешно отправлено!'); contactForm.reset(); }
    });
  }

  const orderForm = document.getElementById('order-page-form');
  if (orderForm) {
    const productSel = orderForm.querySelector('#op-product');
    const qtyInput = orderForm.querySelector('#op-qty');
    const summaryProduct = document.getElementById('summary-product');
    const summaryQty = document.getElementById('summary-qty');
    const summaryDelivery = document.getElementById('summary-delivery');

    function updateSummary() {
      if (summaryProduct && productSel) {
        const opt = productSel.options[productSel.selectedIndex];
        summaryProduct.textContent = productSel.value ? opt.text : 'не выбран';
      }
      if (summaryQty && qtyInput) summaryQty.textContent = qtyInput.value || '1';
      if (summaryDelivery) {
        const checked = orderForm.querySelector('input[name="delivery"]:checked');
        const map = { pickup: 'самовывоз', courier: 'курьером по Москве', post: 'почтой России' };
        summaryDelivery.textContent = checked ? map[checked.value] : 'самовывоз';
      }
    }

    orderForm.addEventListener('change', updateSummary);
    orderForm.addEventListener('input', updateSummary);

    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors(orderForm);
      const name = orderForm.querySelector('#op-name');
      const phone = orderForm.querySelector('#op-phone');
      const email = orderForm.querySelector('#op-email');
      const qty = orderForm.querySelector('#op-qty');
      const consent = orderForm.querySelector('#op-consent');
      let ok = true;

      if (name.value.trim().length < 2) { showError(name, 'Введите имя'); ok = false; }
      if (!isPhone(phone.value.trim())) { showError(phone, 'Введите корректный телефон'); ok = false; }
      if (!isEmail(email.value.trim())) { showError(email, 'Введите корректный email'); ok = false; }
      if (!productSel.value) { showError(productSel, 'Выберите товар'); ok = false; }
      if (!qty.value || Number(qty.value) < 1) { showError(qty, 'Количество > 0'); ok = false; }
      if (!consent.checked) {
        const group = consent.closest('.form__group');
        const errEl = group ? group.querySelector('.form-error') : null;
        if (errEl) errEl.textContent = 'Необходимо согласие';
        consent.classList.add('input--error');
        ok = false;
      }
      if (ok) { showToast('Заявка оформлена!'); orderForm.reset(); updateSummary(); }
    });
    updateSummary();
  }

  // Логика объекта productData (ПЗ14)
  if (typeof productData !== 'undefined') {
    function formatPrice(price) { return price.toLocaleString('ru-RU') + ' ₽'; }
    function calculateDiscount(price, discountPercent) { return price - ((price * discountPercent) / 100); }
    function getProductStatus(isAvailable) { return isAvailable ? "В наличии" : "Нет в наличии"; }

    console.log("=== РЕЗУЛЬТАТЫ JS ===");
    console.log("Цена со скидкой:", formatPrice(calculateDiscount(productData.price, productData.discountPercent)));

    const productTitle = document.querySelector('.product-detail__title');
    if (productTitle) {
      const infoBlock = document.createElement('div');
      infoBlock.style.cssText = "margin-top: 15px; padding: 15px; background: #eaf2f8; border-left: 4px solid #1a5276; border-radius: 4px; font-size: 15px; color: #000;";
      
      const priceMsg = document.createElement('p');
      priceMsg.style.margin = "0 0 8px 0";
      priceMsg.textContent = "Цена со скидкой: " + formatPrice(calculateDiscount(productData.price, productData.discountPercent)) + " (Скидка " + productData.discountPercent + "%)";
      
      const statusMsg = document.createElement('p');
      statusMsg.style.margin = "0";
      statusMsg.style.color = productData.isAvailable ? "green" : "red";
      statusMsg.textContent = "Статус: " + getProductStatus(productData.isAvailable);

      infoBlock.appendChild(priceMsg);
      infoBlock.appendChild(statusMsg);
      productTitle.parentNode.insertBefore(infoBlock, productTitle.nextSibling);
    }
  }
});