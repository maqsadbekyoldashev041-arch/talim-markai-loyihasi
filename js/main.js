/* Yulduz Ta'lim Markazi — asosiy JavaScript */
(function () {
  "use strict";

  // 1) Mavzu (yorug' / qorong'u) — localStorage'da saqlanadi
  const root = document.documentElement;
  const saved = safeGet("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      safeSet("theme", next);
    });
  }

  // 2) Mobil menyu
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      const open = menu.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 3) Scroll paytida paydo bo'lish animatsiyasi
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // 4) Raqamlar sanash animatsiyasi (statistika)
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    const co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        animateCount(en.target);
        co.unobserve(en.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  }
  function animateCount(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * p).toLocaleString("en-US").replace(/,/g, " ") + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // 5) Kurslarni filtrlash va qidirish (courses.html)
  const grid = document.getElementById("courseGrid");
  if (grid) {
    const cards = Array.from(grid.querySelectorAll(".course-card"));
    const chips = document.querySelectorAll(".chip");
    const search = document.getElementById("courseSearch");
    const empty = document.getElementById("emptyMsg");
    let category = "all";

    function apply() {
      const q = (search.value || "").trim().toLowerCase();
      let shown = 0;
      cards.forEach(function (card) {
        const okCat = category === "all" || card.dataset.category === category;
        const okText = card.textContent.toLowerCase().includes(q);
        const visible = okCat && okText;
        card.hidden = !visible;
        if (visible) shown++;
      });
      empty.style.display = shown ? "none" : "block";
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
        category = chip.dataset.filter;
        apply();
      });
    });
    search.addEventListener("input", apply);
  }

  // 6) Ro'yxatdan o'tish formasi validatsiyasi (contact.html)
  const form = document.getElementById("signupForm");
  if (form) {
    const rules = {
      name: function (v) { return v.trim().length >= 3 || "Ism kamida 3 ta belgidan iborat bo'lsin."; },
      phone: function (v) { return /^\+?998\d{9}$/.test(v.replace(/[\s-]/g, "")) || "Telefon raqamni +998901234567 ko'rinishida kiriting."; },
      email: function (v) { return v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Email noto'g'ri formatda."; },
      course: function (v) { return v !== "" || "Iltimos, kursni tanlang."; }
    };

    function check(input) {
      const rule = rules[input.name];
      if (!rule) return true;
      const result = rule(input.value);
      const field = input.closest(".field");
      const msg = field.querySelector(".error");
      if (result === true) {
        field.classList.remove("invalid");
        msg.textContent = "";
        return true;
      }
      field.classList.add("invalid");
      msg.textContent = result;
      return false;
    }

    form.querySelectorAll("input, select").forEach(function (inp) {
      inp.addEventListener("blur", function () { check(inp); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const inputs = Array.from(form.querySelectorAll("input, select"));
      const allOk = inputs.map(check).every(Boolean);
      const ok = document.getElementById("formSuccess");
      if (allOk) {
        // Haqiqiy loyihada bu yerda serverga so'rov (fetch) yuboriladi.
        ok.classList.add("show");
        form.reset();
      } else {
        ok.classList.remove("show");
        const firstBad = form.querySelector(".invalid input, .invalid select");
        if (firstBad) firstBad.focus();
      }
    });
  }

  // 7) Footerdagi yil
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // localStorage xavfsiz o'qish/yozish (ba'zi brauzerlarda xato berishi mumkin)
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* e'tiborsiz */ } }
})();
