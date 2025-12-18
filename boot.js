(() => {
  const ensureBanner = () => {
    let el = document.getElementById("jsErrorBanner");
    if (el) return el;
    el = document.createElement("div");
    el.id = "jsErrorBanner";
    el.style.display = "none";
    document.body.prepend(el);
    return el;
  };

  const show = (html) => {
    const el = ensureBanner();
    el.innerHTML = html;
    el.style.display = "block";
  };

  window.addEventListener("error", (e) => {
    show(
      '<div class="js-banner">' +
        '<div class="js-banner__title">حدث خطأ في JavaScript</div>' +
        '<div class="js-banner__text">هذا الخطأ يمنع عمل الروابط. افتح <b>Console</b> (F12) وشاهد رسالة الخطأ.</div>' +
      '</div>'
    );
  });

  setTimeout(() => {
    if (!window.__ISM_READY) {
      show(
        '<div class="js-banner">' +
          '<div class="js-banner__title">التطبيق لم يبدأ</div>' +
          '<div class="js-banner__text">إذا الروابط لا تعمل: تأكد أن الملفات <b>index.html</b> و <b>app.js</b> و <b>style.css</b> في نفس المجلد، وافتح الموقع بمتصفح Chrome/Edge (بعض معاينات IDE تمنع JavaScript).</div>' +
        '</div>'
      );
    }
  }, 1200);
})();
