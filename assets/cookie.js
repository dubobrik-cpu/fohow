/* Согласие на cookie и Яндекс Метрику (152-ФЗ). Метрика запускается только после «Принять».
   Выбор хранится в localStorage: fohow-cookie = yes | no. Ссылка с data-cookie-settings открывает плашку снова. */
(function () {
  var KEY = 'fohow-cookie', ID = 114807224;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function metrika() {
    if (window.ym) return;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
      k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + ID, 'ym');
    window.ym(ID, 'init', { ssr: true, clickmap: true, accurateTrackBounce: true, trackLinks: true });
  }

  var bar;
  function show() {
    if (bar) { bar.hidden = false; return; }
    bar = document.createElement('div');
    bar.className = 'cookie-bar';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Согласие на cookie');
    bar.innerHTML =
      '<p>Сайт использует cookie и сервис Яндекс Метрика, чтобы считать посещения. Метрика включится, только если вы согласитесь. ' +
      'Подробнее в <a href="/politika.html">Политике обработки персональных данных</a></p>' +
      '<div class="cookie-btns"><button type="button" class="btn btn-red btn-sm" data-c="yes">Принять</button>' +
      '<button type="button" class="btn btn-line btn-sm" data-c="no">Отказаться</button></div>';
    bar.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!v) return;
      var was = get();
      set(v);
      bar.hidden = true;
      if (v === 'yes') metrika();
      else if (was === 'yes') location.reload(); // отказ после согласия: перезагрузка выключает уже запущенную Метрику
    });
    document.body.appendChild(bar);
  }

  function init() {
    var v = get();
    if (v === 'yes') metrika();
    else if (v !== 'no') show();
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (a) { e.preventDefault(); show(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
