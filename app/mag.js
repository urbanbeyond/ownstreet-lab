/* R-047 매거진 스타일: 머리 줄의 날짜(한국 시간)와 메뉴 → 안내 접이식 열기. 주문 흐름과는 무관하다. */
(function () {
  var DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var el = document.getElementById('mastDate');
    if (!el) return;
    var k = new Date(Date.now() + 9 * 3600 * 1000); // KST
    el.textContent = k.getUTCFullYear() + '.' + pad(k.getUTCMonth() + 1) + '.' + pad(k.getUTCDate()) + ' ' +
      DAYS[k.getUTCDay()] + ' ' + pad(k.getUTCHours()) + ':' + pad(k.getUTCMinutes()) + ' KST';
  }
  tick(); setInterval(tick, 30000);
  document.querySelectorAll('.mast-nav a[data-acc]').forEach(function (a) {
    a.addEventListener('click', function () {
      var d = document.querySelectorAll('#info details')[Number(a.dataset.acc)];
      if (d) d.open = true;
    });
  });
})();
