// Номер и размер последней версии — с GitHub; без интернета или при ошибке остаётся текст из разметки.
(function () {
  var meta = document.querySelectorAll("[data-version]");
  if (!meta.length || !window.fetch) return;
  fetch("https://api.github.com/repos/GraZZLok/DuoCraft/releases/latest")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel || !rel.tag_name) return;
      var exe = (rel.assets || []).filter(function (a) { return a.name === "DuoCraft.exe"; })[0];
      var mb = exe ? (exe.size / 1048576).toFixed(1) : null;
      var en = document.documentElement.lang === "en";
      meta.forEach(function (el) {
        var v = rel.tag_name.replace(/^v/i, "");
        el.textContent = (en ? "Version " : "Версия ") + v + (mb ? " · " + mb + (en ? " MB" : " МБ") : "");
      });
    })
    .catch(function () {});
})();

// Скриншот на весь экран по щелчку.
(function () {
  var box = document.createElement("div");
  box.className = "zoom";
  box.innerHTML = "<img alt=\"\">";
  document.body.appendChild(box);
  var big = box.firstChild;
  document.querySelectorAll(".gallery img, .hero .shot").forEach(function (img) {
    img.addEventListener("click", function () { big.src = img.src; big.alt = img.alt; box.classList.add("on"); });
  });
  box.addEventListener("click", function () { box.classList.remove("on"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.classList.remove("on"); });
})();
