(function () {
  var sidebar = document.getElementById("sidebar");
  var menuBtn = document.getElementById("menuBtn");
  var q = document.getElementById("q");
  var readbar = document.getElementById("readbar");
  var sideProgress = document.getElementById("sideProgress");

  /* 侧栏抽屉 */
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      sidebar.classList.toggle("open");
    });
    document.addEventListener("click", function (e) {
      if (window.innerWidth <= 900 && sidebar.classList.contains("open")) {
        if (!sidebar.contains(e.target) && e.target !== menuBtn) {
          sidebar.classList.remove("open");
        }
      }
    });
  }

  /* 搜索过滤导航 */
  if (q) {
    q.addEventListener("input", function () {
      var v = q.value.trim().toLowerCase();
      document.querySelectorAll(".nav-link").forEach(function (a) {
        var t = (a.dataset.title || a.textContent).toLowerCase();
        a.style.display = !v || t.indexOf(v) > -1 ? "" : "none";
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement !== q) {
        e.preventDefault();
        q.focus();
      }
      if (e.key === "Escape" && document.activeElement === q) {
        q.value = "";
        q.dispatchEvent(new Event("input"));
        q.blur();
      }
    });
  }

  /* 阅读进度条 */
  function updateBar() {
    if (!readbar) return;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    readbar.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();

  /* 验收勾选 + 进度 */
  var PREFIX = "agentcourse:tick:";

  function countDone() {
    var n = 0;
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(PREFIX) === 0 && localStorage.getItem(k) === "1") n++;
    }
    return n;
  }

  function renderProgress() {
    if (!sideProgress) return;
    var total = window.TICK_TOTAL || 34;
    var done = countDone();
    var pct = Math.min(100, Math.round((done / total) * 100));
    sideProgress.textContent = pct + "%";
    sideProgress.title = "已完成 " + done + " / " + total + " 项";
  }

  document.querySelectorAll("input.tick").forEach(function (box) {
    var key = PREFIX + box.dataset.k;
    if (localStorage.getItem(key) === "1") box.checked = true;
    box.addEventListener("change", function () {
      if (box.checked) localStorage.setItem(key, "1");
      else localStorage.removeItem(key);
      renderProgress();
    });
  });
  renderProgress();

  /* 键盘翻章 */
  document.addEventListener("keydown", function (e) {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      var link = document.querySelector(e.key === "ArrowLeft" ? ".pager .pg:not(.next)" : ".pager .pg.next");
      if (link && link.href && !link.classList.contains("disabled")) location.href = link.href;
    }
  });
})();
