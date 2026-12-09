/* AD PLAY - script.js */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Loader */
  window.addEventListener('load', function () {
    setTimeout(function () {
      var l = document.getElementById('loader');
      if (l) l.classList.add('done');
    }, 700);
  });

  /* Ano no rodapé */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* Navegação: sombra ao rolar + menu mobile */
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');
  var links = document.getElementById('links');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* Fade-in ao rolar */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = (Array.prototype.indexOf.call(e.target.parentNode.children, e.target) % 6) * 70 + 'ms';
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Contadores animados */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = +el.dataset.count, suffix = el.dataset.suffix || '', dur = 1800, start = null;
    if (reduce) { el.textContent = target.toLocaleString('pt-BR') + suffix; return; }
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(target * ease).toLocaleString('pt-BR') + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { runCounter(e.target); co.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { co.observe(c); });
  } else {
    counters.forEach(runCounter);
  }

  /* FAQ accordion */
  document.querySelectorAll('.qa').forEach(function (item) {
    var btn = item.querySelector('.q'), panel = item.querySelector('.a');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.qa.open').forEach(function (o) {
        o.classList.remove('open');
        o.querySelector('.q').setAttribute('aria-expanded', 'false');
        o.querySelector('.a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* Carrossel de depoimentos */
  if (document.getElementById('carousel')) {
  var track = document.querySelector('.track');
  var slides = document.querySelectorAll('.slide');
  var dotsBox = document.getElementById('dots');
  var idx = 0, timer;
  slides.forEach(function (_, i) {
    var b = document.createElement('button');
    b.setAttribute('aria-label', 'Depoimento ' + (i + 1));
    b.addEventListener('click', function () { go(i); restart(); });
    dotsBox.appendChild(b);
  });
  function go(i) {
    idx = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + idx * 100 + '%)';
    dotsBox.querySelectorAll('button').forEach(function (d, k) { d.classList.toggle('on', k === idx); });
  }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { go(idx + 1); }, 5000); }
  var car = document.getElementById('carousel');
  car.addEventListener('mouseenter', function () { clearInterval(timer); });
  car.addEventListener('mouseleave', restart);
  var sx = 0;
  car.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  car.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) { go(idx + (dx < 0 ? 1 : -1)); restart(); }
  });
  go(0); restart();
  }

  /* Partículas de fundo */
  var canvas = document.getElementById('particles');
  if (canvas && !reduce) {
    var ctx = canvas.getContext('2d');
    var W, H, pts = [], colors = ['#A020F0', '#FF00FF', '#00BFFF'];
    var mouse = { x: -999, y: -999 };
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(90, Math.floor(W * H / 16000));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * W, y: Math.random() * H,
          vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
          r: Math.random() * 1.8 + .6, c: colors[i % 3]
        });
      }
    }
    window.addEventListener('resize', size);
    window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    var running = true;
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) draw();
    });
    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        var dxm = p.x - mouse.x, dym = p.y - mouse.y, dm = Math.sqrt(dxm * dxm + dym * dym);
        if (dm < 110) { p.x += dxm / dm * 1.2; p.y += dym / dm * 1.2; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.2832);
        ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 10;
        ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 12000) {
            ctx.shadowBlur = 0;
            ctx.strokeStyle = 'rgba(160,32,240,' + (0.22 * (1 - d / 12000)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    size(); draw();
  }
})();
