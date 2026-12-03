// Mapa konferencji na podstronie Badania.
// Nowe miejsce: dopisz obiekt do listy `places` (współrzędne znajdziesz np. w Google Maps).
// past: true = byłem, past: false = nadchodzące.
(function () {
  var el = document.getElementById("conf-map");
  if (!el || typeof L === "undefined") {
    if (el) el.hidden = true;
    return;
  }

  var places = [
    {
      city: "Kraków, Polska", lat: 50.0647, lng: 19.945, past: true,
      events: [
        "Stan edukacji matematycznej w Polsce (2026)",
        "Syzygies and Hilbert Schemes (2024)",
        "Lefschetz Properties - konferencja i szkoła (2024)",
        "XIII Ogólnopolskie Warsztaty ze Statystyki i Analizy Danych (2025)",
        "XIX Sympozjum Matematycznych Kół Naukowych (2025)",
        "European STEAME Conference (2023)"
      ],
      soon: [
        "Geometry and Beyond (2027)",
        "Géométrie Algébrique en Liberté (2027)"
      ]
    },
    {
      city: "Lipsk, Niemcy", lat: 51.3397, lng: 12.3731, past: true,
      events: ["MEGA 2024 - Effective Methods in Algebraic Geometry"]
    },
    {
      city: "Ajia Napa, Cypr", lat: 34.9877, lng: 34.0006, past: true,
      events: ["Workshop on Commutative Algebra and Algebraic Geometry (2025)"]
    },
    {
      city: "Lanckorona, Polska", lat: 49.8467, lng: 19.7167, past: true,
      events: ["Workshop on Algebraic Geometry (2024)"]
    },
    {
      city: "Krynica-Zdrój, Polska", lat: 49.422, lng: 20.959, past: true,
      events: ["I Studencka Konferencja Naukowa „Spacery do Jabłoni” (2026)"]
    },
    {
      city: "Łódź, Polska", lat: 51.7592, lng: 19.456, past: false,
      events: ["47. Konferencja i Warsztaty „Geometria Analityczna i Algebraiczna” (2027)"]
    },
    {
      city: "Turyn, Włochy", lat: 45.0703, lng: 7.6869, past: false,
      events: ["TAGSS VI - Commutative Algebra and Algebraic Geometry (2027)"]
    }
  ];

  // Tłumaczenia dla wersji angielskiej (en/research.html). Brak wpisu = tekst bez zmian.
  var EN = {
    "Kraków, Polska": "Kraków, Poland",
    "Lipsk, Niemcy": "Leipzig, Germany",
    "Ajia Napa, Cypr": "Ayia Napa, Cyprus",
    "Lanckorona, Polska": "Lanckorona, Poland",
    "Krynica-Zdrój, Polska": "Krynica-Zdrój, Poland",
    "Łódź, Polska": "Łódź, Poland",
    "Turyn, Włochy": "Turin, Italy",
    "Nadchodzące:": "Upcoming:",
    "Stan edukacji matematycznej w Polsce (2026)": "The State of Mathematics Education in Poland (2026)",
    "Lefschetz Properties - konferencja i szkoła (2024)": "Lefschetz Properties - conference and school (2024)",
    "XIII Ogólnopolskie Warsztaty ze Statystyki i Analizy Danych (2025)": "13th National Workshop on Statistics and Data Analysis (2025)",
    "XIX Sympozjum Matematycznych Kół Naukowych (2025)": "19th Symposium of Mathematics Student Societies (2025)",
    "I Studencka Konferencja Naukowa „Spacery do Jabłoni” (2026)": "1st Student Research Conference “Spacery do Jabłoni” (2026)",
    "47. Konferencja i Warsztaty „Geometria Analityczna i Algebraiczna” (2027)": "47th Conference and Workshop “Analytic and Algebraic Geometry” (2027)"
  };
  var english = document.documentElement.lang === "en";
  function tr(s) { return (english && EN[s]) || s; }

  var map = L.map(el, { scrollWheelZoom: false, attributionControl: true });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  function esc(s) {
    return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  var bounds = [];
  places.forEach(function (p) {
    var icon = L.divIcon({
      className: "",
      html: '<span class="map-pin ' + (p.past ? "map-pin--past" : "map-pin--soon") + '"></span>',
      iconSize: [26, 26],
      iconAnchor: [13, 26],
      popupAnchor: [0, -24]
    });

    var html = "<strong>" + esc(tr(p.city)) + "</strong><ul>" +
      p.events.map(function (e) { return "<li>" + esc(tr(e)) + "</li>"; }).join("") + "</ul>";
    if (p.soon) {
      html += "<em>" + tr("Nadchodzące:") + "</em><ul>" +
        p.soon.map(function (e) { return "<li>" + esc(tr(e)) + "</li>"; }).join("") + "</ul>";
    }

    L.marker([p.lat, p.lng], { icon: icon, title: tr(p.city), alt: tr(p.city) })
      .addTo(map)
      .bindPopup(html, { maxWidth: 280 });
    bounds.push([p.lat, p.lng]);
  });

  map.fitBounds(bounds, { padding: [40, 40] });
})();
