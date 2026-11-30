// ChakraSpace — starfield background, scroll reveal, contact form.
(function () {
  document.documentElement.classList.remove("no-js");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Starfield ---------- */
  var canvas = document.getElementById("stars");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var stars = [], shooting = null, w, h, dpr;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round((w * h) / 2600);
      stars = [];
      for (var i = 0; i < count; i++) {
        var big = Math.random() < 0.06;
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: big ? 0.9 + Math.random() * 0.9 : 0.25 + Math.random() * 0.65,
          a: 0.25 + Math.random() * 0.75,
          tw: 0.4 + Math.random() * 1.6,
          ph: Math.random() * Math.PI * 2,
          v: 0.004 + Math.random() * 0.018,
          hue: Math.random() < 0.15 ? (Math.random() < 0.5 ? "190,205,255" : "255,215,200") : "255,255,255"
        });
      }
      if (reduce) draw(0);
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        if (!reduce) { s.x -= s.v; if (s.x < -2) s.x = w + 2; }
        var a = reduce ? s.a : s.a * (0.65 + 0.35 * Math.sin(t * 0.001 * s.tw + s.ph));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + s.hue + "," + a.toFixed(3) + ")";
        ctx.fill();
        if (s.r > 1.2) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(" + s.hue + "," + (a * 0.08).toFixed(3) + ")";
          ctx.fill();
        }
      }
      if (!reduce) drawShooting();
    }

    function drawShooting() {
      if (!shooting && Math.random() < 0.0025) {
        shooting = { x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.4, len: 90 + Math.random() * 80, life: 0 };
      }
      if (!shooting) return;
      var s = shooting, p = s.life / 45;
      var x = s.x - p * 320, y = s.y + p * 140;
      var g = ctx.createLinearGradient(x, y, x + s.len, y - s.len * 0.44);
      g.addColorStop(0, "rgba(255,255,255," + (0.8 * (1 - p)).toFixed(3) + ")");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s.len, y - s.len * 0.44); ctx.stroke();
      if (++s.life > 45) shooting = null;
    }

    function loop(t) { draw(t); requestAnimationFrame(loop); }

    window.addEventListener("resize", resize);
    resize();
    if (!reduce) requestAnimationFrame(loop);
  }

  /* ---------- Reveal on scroll ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Contact form (Web3Forms) ---------- */
  var form = document.getElementById("contact-form");
  if (form && window.fetch) {
    var status = form.querySelector(".form-status");
    var button = form.querySelector("button");
    var fail = "Sorry, that didn't go through. Please email contact@chakraspace.in.";

    // Pre-select the product when arriving from a product page (contact.html?product=...)
    var params = new URLSearchParams(location.search);
    var sel = form.querySelector("select[name=interest]");
    if (sel && params.get("product")) sel.value = params.get("product");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      button.disabled = true;
      status.textContent = "Sending…";
      fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data.success) { form.reset(); status.textContent = "Thank you. We will get back to you soon."; }
          else { status.textContent = fail; }
        })
        .catch(function () { status.textContent = fail; })
        .finally(function () { button.disabled = false; });
    });
  }
})();
