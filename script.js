// ハンバーガーメニューの開閉（スマホ）
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('hamburger');
  var nav = document.getElementById('globalNav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }
});
