// コラムの「リンクをコピー」ボタン。JSが動くときだけ表示する。
(function () {
  document.querySelectorAll('.share-copy').forEach(function (btn) {
    var status = btn.parentNode.querySelector('.share-status');
    btn.hidden = false;
    btn.addEventListener('click', function () {
      var url = btn.getAttribute('data-url');
      var done = function () { status.textContent = 'リンクをコピーしました'; };
      var fail = function () { status.textContent = 'コピーできませんでした。アドレスバーのURLをお使いください'; };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(done, fail);
      } else {
        var ta = document.createElement('textarea');
        ta.value = url; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy') ? done() : fail(); } catch (e) { fail(); }
        document.body.removeChild(ta);
      }
    });
  });
})();
