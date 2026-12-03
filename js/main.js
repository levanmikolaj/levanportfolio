// Rysuje twierdzenie Pascala: sześciokąt abcdef wpisany w elipsę.
// Przecięcia przeciwległych boków x = cd ∩ fa, y = ab ∩ de, z = bc ∩ ef
// leżą na jednej prostej (prostej Pascala).
(function () {
  document.documentElement.classList.add("js");

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Oznaczenie „Nowe” przy materiałach: widoczne przez 7 dni od daty w data-added
  document.querySelectorAll(".new-badge[data-added]").forEach(function (b) {
    var days = (Date.now() - new Date(b.getAttribute("data-added") + "T00:00:00").getTime()) / 864e5;
    b.hidden = !(days >= 0 && days < 7);
  });

  // Menu na telefonie: przycisk „Menu” otwiera i zamyka listę podstron
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  if (nav && toggle) {
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!nav.classList.contains("is-open"));
    });
    document.addEventListener("click", function (e) {
      if (!nav.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  var svg = document.getElementById("curve");
  if (!svg) return;
  var NS = "http://www.w3.org/2000/svg";

  // Widoczny fragment płaszczyzny (kwadrat)
  var X0 = -1.2, X1 = 1.2, Y0 = -1.2, Y1 = 1.2, SIZE = 500;
  function sx(x) { return ((x - X0) / (X1 - X0)) * SIZE; }
  function sy(y) { return SIZE - ((y - Y0) / (Y1 - Y0)) * SIZE; }

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    svg.appendChild(n);
    return n;
  }

  // Elipsa x²/A² + y²/B² = 1
  var A = 1, B = 0.72;
  function onConic(t) { return [A * Math.cos(t), B * Math.sin(t)]; }

  function meet(p, q, r, s) {
    var d = (p[0] - q[0]) * (r[1] - s[1]) - (p[1] - q[1]) * (r[0] - s[0]);
    var a = p[0] * q[1] - p[1] * q[0], b = r[0] * s[1] - r[1] * s[0];
    return [(a * (r[0] - s[0]) - (p[0] - q[0]) * b) / d, (a * (r[1] - s[1]) - (p[1] - q[1]) * b) / d];
  }

  // Wierzchołki a, b, c, d, e, f (kąty parametryzacji elipsy)
  var names = ["a", "b", "c", "d", "e", "f"];
  var angles = [2.124, 5.328, 1.371, 3.686, 0.22, 4.6];
  var P = angles.map(onConic);

  var X = meet(P[2], P[3], P[5], P[0]); // cd ∩ fa
  var Yp = meet(P[0], P[1], P[3], P[4]); // ab ∩ de
  var Z = meet(P[1], P[2], P[4], P[5]); // bc ∩ ef

  var drawn = [];

  // Stożkowa
  drawn.push(el("ellipse", {
    class: "branch draw", cx: sx(0), cy: sy(0),
    rx: (A / (X1 - X0)) * SIZE, ry: (B / (Y1 - Y0)) * SIZE
  }));

  // Boki sześciokąta ab, bc, cd, de, ef, fa
  for (var i = 0; i < 6; i++) {
    var p = P[i], q = P[(i + 1) % 6];
    var ln = el("line", { class: "chord draw", x1: sx(p[0]), y1: sy(p[1]), x2: sx(q[0]), y2: sy(q[1]) });
    ln.style.animationDelay = (0.9 + i * 0.12) + "s";
    drawn.push(ln);
  }

  // Prosta Pascala przez x, y, z, lekko przedłużona za skrajne punkty
  var dx = Z[0] - X[0], dy = Z[1] - X[1], ext = 0.28;
  var pascal = el("line", {
    class: "pascal draw",
    x1: sx(X[0] - dx * ext), y1: sy(X[1] - dy * ext),
    x2: sx(Z[0] + dx * ext), y2: sy(Z[1] + dy * ext)
  });
  pascal.style.animationDelay = "2.1s";
  drawn.push(pascal);

  drawn.forEach(function (n) {
    var len = n.getTotalLength ? n.getTotalLength() : 1200;
    n.style.setProperty("--len", Math.ceil(len) + 1);
  });

  function label(text, x, y, delay) {
    var t = el("text", { class: "label pop", x: x, y: y, "text-anchor": "middle", "dominant-baseline": "middle" });
    t.textContent = text;
    t.style.animationDelay = delay + "s";
  }

  // Wierzchołki z podpisami na zewnątrz elipsy
  P.forEach(function (p, i) {
    var c = el("circle", { class: "pt pop", cx: sx(p[0]), cy: sy(p[1]), r: 7 });
    c.style.animationDelay = (0.6 + i * 0.08) + "s";
    var t = angles[i];
    label(names[i], sx(1.17 * A * Math.cos(t)), sy(1.25 * B * Math.sin(t)), 0.6 + i * 0.08);
  });

  // Punkty Pascala x, y, z
  [[X, "x"], [Yp, "y"], [Z, "z"]].forEach(function (item, i) {
    var p = item[0];
    var c = el("circle", { class: "pt pt--sum pop", cx: sx(p[0]), cy: sy(p[1]), r: 9 });
    c.style.animationDelay = (2.4 + i * 0.15) + "s";
    label(item[1], sx(p[0]) - 6, sy(p[1]) + 32, 2.4 + i * 0.15);
  });
})();
