// Страховка для превью в iframe-песочнице (opaque origin): History API и хранилища
// могут бросать SecurityError. Приложение в превью-сборке их не использует,
// но на всякий случай вызовы history.* не роняют страницу.
(function () {
  try {
    var h = window.history;
    ['pushState', 'replaceState'].forEach(function (name) {
      var orig = h[name];
      h[name] = function () {
        try { return orig.apply(h, arguments); } catch (e) { /* in-memory: игнорируем */ }
      };
    });
  } catch (e) { /* history недоступен */ }
})();
