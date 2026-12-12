(function () {
  // 1. Появление секций при скролле
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // 2. Переворот карт машин: на телефоне по нажатию, с клавиатуры по Enter/Space
  var touch = window.matchMedia('(hover: none)').matches;
  document.querySelectorAll('.flip').forEach(function (card) {
    card.addEventListener('click', function () { if (touch) card.classList.toggle('is-flipped'); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.classList.toggle('is-flipped'); }
    });
  });
  // Если файла с обратной стороны карты ещё нет — оставляем тёмную заглушку
  document.querySelectorAll('.flip-back img').forEach(function (img) {
    img.addEventListener('error', function () { img.style.display = 'none'; });
  });

  // 3. Форма предзаказа: обычная отправка на FormSubmit, после неё — страница «Спасибо»
  var form = document.getElementById('orderForm');
  if (form) {
    var next = document.createElement('input');
    next.type = 'hidden'; next.name = '_next';
    next.value = new URL('thank-you.html', window.location.href).href;
    form.appendChild(next);
    form.addEventListener('submit', function () {
      var btn = form.querySelector('button[type=submit]');
      btn.disabled = true; btn.textContent = 'Отправляем…';
    });
  }
})();
