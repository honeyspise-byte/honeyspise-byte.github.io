/* Honey & Spice Articles Hub — Zero-dependency client JS */
(function () {
  "use strict";

  var root = document.documentElement;
  var storageKey = "hsgs-articles-theme";

  function applyTheme(mode) {
    if (mode === "dark" || mode === "light") {
      root.setAttribute("data-theme", mode);
    } else {
      root.removeAttribute("data-theme");
    }
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var isDark = mode === "dark" || (!mode && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      btn.textContent = isDark ? "ライト表示" : "ダーク表示";
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    }
  }

  try {
    applyTheme(localStorage.getItem(storageKey));
  } catch (e) {
    applyTheme(null);
  }

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme");
      var isDark = cur === "dark" || (!cur && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      var next = isDark ? "light" : "dark";
      try { localStorage.setItem(storageKey, next); } catch (e) {}
      applyTheme(next);
    });
  }

  // Index list filter
  var articleList = document.getElementById("article-list");
  if (articleList) {
    var rows = Array.prototype.slice.call(articleList.querySelectorAll(".article-row"));
    var searchInput = document.getElementById("article-search");
    var countEl = document.getElementById("result-count");
    var emptyEl = document.getElementById("empty-state");
    var totalCount = rows.length;
    var activeCat = "all";
    var activePrice = "all";

    function updateList() {
      var q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (row) {
        var cat = row.getAttribute("data-cat") || "";
        var price = row.getAttribute("data-price") || "";
        var hay = (row.getAttribute("data-search") || "").toLowerCase();
        var okCat = activeCat === "all" || cat === activeCat;
        var okPrice = activePrice === "all" || price === activePrice;
        var okQuery = !q || hay.indexOf(q) !== -1;
        var visible = okCat && okPrice && okQuery;
        row.hidden = !visible;
        if (visible) shown += 1;
      });
      if (countEl) {
        countEl.textContent = "表示 " + shown + "件 / 全" + totalCount + "件";
      }
      if (emptyEl) {
        emptyEl.hidden = shown !== 0;
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", updateList);
    }

    Array.prototype.slice.call(document.querySelectorAll("[data-filter-cat]")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-filter-cat") || "all";
        document.querySelectorAll("[data-filter-cat]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        updateList();
      });
    });

    Array.prototype.slice.call(document.querySelectorAll("[data-filter-price]")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        activePrice = btn.getAttribute("data-filter-price") || "all";
        document.querySelectorAll("[data-filter-price]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        updateList();
      });
    });

    updateList();
  }

  // Glossary filter
  var glossaryList = document.getElementById("glossary-list");
  if (glossaryList) {
    var gRows = Array.prototype.slice.call(glossaryList.querySelectorAll(".glossary-row"));
    var gSearch = document.getElementById("glossary-search");
    var gCount = document.getElementById("glossary-count");
    var gEmpty = document.getElementById("glossary-empty");
    var gTotal = gRows.length;
    var gCat = "all";

    function updateGlossary() {
      var q = (gSearch ? gSearch.value : "").trim().toLowerCase();
      var shown = 0;
      gRows.forEach(function (row) {
        var cat = row.getAttribute("data-cat") || "";
        var hay = (row.getAttribute("data-search") || "").toLowerCase();
        var visible = (gCat === "all" || cat === gCat) && (!q || hay.indexOf(q) !== -1);
        row.hidden = !visible;
        if (visible) shown += 1;
      });
      if (gCount) {
        gCount.textContent = "表示 " + shown + "語 / 全" + gTotal + "語";
      }
      if (gEmpty) {
        gEmpty.hidden = shown !== 0;
      }
    }

    if (gSearch) {
      gSearch.addEventListener("input", updateGlossary);
    }

    Array.prototype.slice.call(document.querySelectorAll("[data-glossary-cat]")).forEach(function (btn) {
      btn.addEventListener("click", function () {
        gCat = btn.getAttribute("data-glossary-cat") || "all";
        document.querySelectorAll("[data-glossary-cat]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        updateGlossary();
      });
    });

    updateGlossary();
  }
})();
