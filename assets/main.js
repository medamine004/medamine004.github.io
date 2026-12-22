// Theme, mobile menu, one video at a time, and the project brief. No dependencies, no tracking.
(function () {
  var root = document.documentElement, $ = function (s) { return document.querySelector(s); };
  $(".theme-btn").addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark"; root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  var btn = $(".menu-btn"), nav = $("#nav");
  function menu(open) { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); }
  btn.addEventListener("click", function () { menu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); btn.focus(); } });

  var videos = document.querySelectorAll("video");
  videos.forEach(function (v) { v.addEventListener("play", function () { videos.forEach(function (o) { if (o !== v) o.pause(); }); }); });

  // The brief is only prepared here. Nothing is sent: the visitor copies it into their own e-mail.
  var form = $("#brief-form"); if (!form) return;
  var status = $("#brief-status"), problem = $("#problem"), err = $("#problem-err"), result = $("#brief-result"), out = $("#brief-text");
  function text() {
    var f = new FormData(form), g = function (k) { return String(f.get(k) || "").trim(); };
    return "What I need: " + g("kind") + "\n\nWhat is going wrong today:\n" + g("problem") + "\n\nWho will use it: " + (g("users") || "not decided") + "\nWhen: " + g("when") + (g("who") ? "\n\n" + g("who") : "");
  }
  function valid() {
    var ok = problem.value.trim().length >= 10;
    err.textContent = ok ? "" : "Write at least one sentence about the problem, so I can answer usefully.";
    problem.setAttribute("aria-invalid", String(!ok)); if (!ok) problem.focus(); return ok;
  }
  problem.addEventListener("input", function () { if (err.textContent) valid(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault(); if (!valid()) return;
    out.value = text(); result.hidden = false; out.focus(); status.textContent = "";
  });
  $("#copy-brief").addEventListener("click", function () {
    navigator.clipboard.writeText(out.value).then(function () { status.textContent = "Copied. Paste it into an e-mail to me."; },
      function () { out.select(); status.textContent = "Your browser blocked copying. The text is selected: press Ctrl+C or Cmd+C."; });
  });
})();
