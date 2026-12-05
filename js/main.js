document.addEventListener('DOMContentLoaded', function () {
  
  /* ============================================================
     ФИШКА 1: Переключатель темной темы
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
     ФИШКА 2: Анимация появления при скролле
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
     ФИШКА 3: Toast-уведомления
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
     ФИШКА 4: Живой фон в Hero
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
     ФИШКА 8: Логика полосы прогресса прокрутки
     ============================================================ */
  const progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', function() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      progressBar.style.width = scrollPercent + '%';
    });
  }

  /* ============================================================
     Валидация и логика (ПЗ14)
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
        summaryProduct.textContent = productSel.value ? opt.text : 'не вы
