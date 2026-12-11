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

  // 3. Отправка формы предзаказа на почту (через FormSubmit) и переход на страницу «Спасибо»
  var form = document.getElementById('orderForm');
  if (form) {
    var btn = form.querySelector('button[type=submit]');
    var msg = form.querySelector('.form-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = 'Отправляем…'; msg.style.display = 'none';
      fetch(form.dataset.endpoint, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (res.ok && String(res.j.success) === 'true') { window.location.href = 'thank-you.html'; }
          else { throw new Error('send'); }
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = label;
          msg.textContent = 'Не удалось отправить заявку. Попробуйте ещё раз или напишите нам: g4storee.help@gmail.com';
          msg.style.display = 'block';
        });
    });
  }
})();

