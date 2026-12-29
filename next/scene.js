/* The building. Nine rooms in the order an email travels, joined by one brass mail tube. Everything countable is real:
   100 letters at Gmail's door, one bag per order, one pinned card per planned email, machine counters from the last 30 days. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var K = { ink: "#252525", iron: "#2F4038", iron2: "#46594F", wood: "#8A5F3C", wood2: "#6E4A2D", cream: "#F8F3E4", clay: "#9A4A3A", clay2: "#7C3A2D", gold: "#C39A4C", gold2: "#E3C27C", sage: "#6F8272", skin: "#E8B88F", hair: "#2B211C", line: "#CDB88C" };
  // left edge, floor line, width, where Liame stands, wall colour
  var R = {
    numbers: [48, 300, 350, 286, "#EBDDBE"], liame: [458, 300, 340, 560, "#E4D6B4"], postcard: [798, 300, 354, 868, "#EBDDBE"],
    list: [798, 516, 354, 866, "#DCE0CF"], check: [458, 516, 340, 730, "#EBDDBE"], post: [48, 516, 350, 338, "#E4D6B4"],
    auto: [48, 732, 350, 372, "#D9DDCB"], gate: [458, 732, 340, 640, "#EBDDBE"], shop: [798, 732, 354, 846, "#E9D3BF"]
  };
  var ORDER = ["numbers", "liame", "postcard", "list", "check", "post", "auto", "gate", "shop"], LIFT = 428;
  var TUBE = "M223 112H1138V328H20V544H1174V74H223Z";
  var svg, on = {}, S = { mode: "between" }, L = { x: 560, y: 300, face: 1, t: 0, wait: 6, k: "liame", path: [], hold: false }, caps = [], tube, tubeLen = 0, last = 0, bike = { x: -200, wait: 4 };
  var $ = function (q) { return svg.querySelector(q); };
  var r = function (x, y, w, h, f, m) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${m || ""}/>`; };
  var t = function (x, y, s, size, m) { return `<text x="${x}" y="${y}" font-size="${size}" ${m || ""}>${s}</text>`; };
  var env = function (x, y, w, f, s) { var h = w * .66; return `<g transform="translate(${x} ${y})">${r(0, 0, w, h, f || K.cream, `stroke="${s || K.wood2}" stroke-width="1.2"`)}<path d="M0 0L${w / 2} ${h * .58}L${w} 0" fill="none" stroke="${s || K.wood2}" stroke-width="1.2"/></g>`; };
  var win = function (x, y, w, h) { return `<g>${r(x, y, w, h, "#BFE0E6", 'class="sky"')}<path d="M${x} ${y + h}v-16h14v-12h12v18h16v-26h10v36Z" class="far"/>${r(x, y, w, h, "none", `stroke="${K.iron}" stroke-width="5"`)}<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h * .45}h${w}" stroke="${K.iron}" stroke-width="2.5"/>${r(x - 5, y + h, w + 10, 6, K.cream, `stroke="${K.line}"`)}</g>`; };
  var desk = function (x, y, w) { return r(x, y - 52, w, 8, K.wood) + r(x + 6, y - 44, 7, 44, K.wood2) + r(x + w - 13, y - 44, 7, 44, K.wood2); };
  var lamp = function (x) { return function (y) { return `<path d="M${x} ${y}v26" stroke="${K.iron}" stroke-width="2.5"/><path d="M${x - 15} ${y + 38}l8-12h14l8 12Z" fill="${K.iron}"/><circle class="glow2" cx="${x}" cy="${y + 42}" r="58" fill="url(#lg)"/>`; }; };

  function room(k, i) {
    var a = R[k], x = a[0], f = a[1], w = a[2], y = f - 204, o = "";
    o += r(x, y, w, 204, a[4]) + r(x, f - 34, w, 34, "#000", 'opacity=".05"') + r(x, f - 36, w, 2, K.gold, 'opacity=".55"');
    o += furn[k](x, f) + `<g class="dyn" data-dyn="${k}"></g>`;
    o += `<path d="M${x + w / 2} ${y + 16}v20" stroke="${K.gold}" stroke-width="8"/><path d="M${x + w / 2 - 10} ${y + 42}l5-9h10l5 9Z" fill="${K.gold}"/>`;
    o += `<g class="plate"><rect class="pl" x="${x + 12}" y="${y + 30}" width="100" height="25" fill="${K.iron}"/><rect x="${x + 12}" y="${y + 30}" width="25" height="25" fill="${K.clay}" class="no"/><text x="${x + 24.5}" y="${y + 48}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${i + 1}</text><text class="sg" data-k="${k}" x="${x + 45}" y="${y + 48}" font-size="15" font-weight="700" fill="#F8F7F2"></text></g>`;
    return `<g class="hot" data-hot="${k}" tabindex="0" role="button">${o}<rect class="glow" x="${x + 3}" y="${y + 3}" width="${w - 6}" height="198" fill="none" stroke="${K.clay}" stroke-width="5"/></g>`;
  }
  var furn = {
    numbers: function (x, f) { return r(x + 18, f - 140, 212, 96, K.cream, `stroke="${K.wood}" stroke-width="5"`) + desk(x + 250, f, 88) + r(x + 268, f - 92, 56, 38, K.iron) + r(x + 272, f - 88, 48, 30, "#CFE3DA") + `<path class="blip" d="M${x + 275} ${f - 66}l9-8 8 5 10-12 14 4" fill="none" stroke="${K.clay}" stroke-width="2.5"/>` + r(x + 292, f - 55, 8, 4, K.iron) + `<g transform="translate(${x + 30} ${f})"><path class="tail" d="M50-7c18 4 24-10 16-18" fill="none" stroke="#3A332D" stroke-width="6" stroke-linecap="round"/><g class="belly"><path d="M2 0c-4-22 12-28 29-26 18 2 26 12 22 26Z" fill="#3A332D"/></g><path d="M-8 0c-7-10-2-21 7-21l3-6 5 5 6-5 2 7c7 7 4 20-5 20Z" fill="#3A332D"/><path d="M-2-9q3 3 6 0M7-9q3 3 6 0" stroke="#E9DABA" stroke-width="1.4" fill="none"/></g>`; },
    liame: function (x, f) { return win(x + 24, f - 140, 62, 80) + lamp(x + 232)(f - 204) + desk(x + 158, f, 150) + r(x + 176, f - 60, 34, 8, K.clay) + r(x + 179, f - 66, 28, 6, K.cream) + `<g transform="translate(${x + 262} ${f - 52})"><path d="M-17 0c0-13 7-15 17-15s17 2 17 15Z" fill="${K.ink}"/><path d="M-20-15c0-9 40-9 40 0l-5 4c-2-5-28-5-30 0Z" fill="${K.ink}" class="ring"/><circle cy="-7" r="4.5" fill="${K.cream}"/></g><g transform="translate(${x + 126} ${f - 116})"><circle r="25" fill="${K.iron}"/><circle r="20" fill="${K.cream}"/><g id="hh"><rect x="-1.8" y="-11" width="3.6" height="13" fill="${K.ink}"/></g><g id="mh"><rect x="-1.2" y="-17" width="2.4" height="20" fill="${K.ink}"/></g><circle r="2.4" fill="${K.clay}"/></g>`; },
    postcard: function (x, f) { return win(x + 272, f - 140, 48, 72) + desk(x + 118, f, 124) + r(x + 150, f - 68, 54, 16, K.iron) + r(x + 156, f - 76, 42, 9, K.iron2) + `<g class="paper">${r(x + 162, f - 96, 30, 24, "#fff", `stroke="${K.line}"`)}<path d="M${x + 167} ${f - 89}h20M${x + 167} ${f - 83}h14" stroke="${K.iron2}" stroke-width="1.6"/></g><g class="dove" transform="translate(${x + 206} ${f - 52})"><path d="M0 0c0-22 14-32 30-26 2-13 18-15 22-4l9 4-9 3c0 18-12 27-28 27l-24 6Z" fill="#F4F1EA" stroke="#7B8580" stroke-width="1.6"/><circle cx="43" cy="-29" r="2" fill="${K.ink}"/><path d="M9-6c8-10 18-10 25-2" fill="none" stroke="#7B8580" stroke-width="2"/><path d="M34-34c2-9 18-9 20-1Z" fill="${K.clay}"/></g>`; },
    list: function (x, f) { var o = r(x + 262, f - 128, 76, 128, K.wood); for (var j = 0; j < 4; j++) for (var i = 0; i < 3; i++) o += r(x + 267 + i * 23, f - 122 + j * 30, 20, 25, "#4A3222") + ((i + j * 2) % 4 ? r(x + 269 + i * 23, f - 112 + j * 30, 16, 15, (i + j) % 3 ? K.cream : K.gold2) : ""); return o; },
    check: function (x, f) { return desk(x + 24, f, 118) + env(x + 48, f - 76, 36) + `<g class="lens" transform="translate(${x + 104} ${f - 76})"><circle r="14" fill="#DCEBE6" opacity=".75"/><circle r="14" fill="none" stroke="${K.gold}" stroke-width="4"/><path d="M9 12l11 14" stroke="${K.wood2}" stroke-width="6" stroke-linecap="round"/></g>` + r(x + 162, f - 142, 160, 102, K.cream, `stroke="${K.wood}" stroke-width="5"`); },
    post: function (x, f) { return r(x + 16, f - 142, 196, 88, K.cream, `stroke="${K.wood}" stroke-width="5"`) + desk(x + 226, f, 78) + r(x + 240, f - 96, 8, 44, K.iron) + r(x + 240, f - 100, 38, 8, K.iron) + `<g class="stamp">${r(x + 262, f - 92, 7, 15, K.gold)}${r(x + 254, f - 78, 23, 8, K.clay)}</g>` + env(x + 252, f - 65, 28) + `<path d="M${x + 24} ${f}c-6-34 8-40 24-40s30 6 24 40Z" fill="#B9A27B"/><path d="M${x + 36} ${f - 38}h24" stroke="${K.wood2}" stroke-width="3"/><path d="M${x + 86} ${f}c-5-26 6-31 19-31s24 5 19 31Z" fill="#A8916B"/>`; },
    auto: function () { return ""; },
    gate: function (x, f) { return `<path d="M${x + 232} ${f}v-82a40 40 0 0 1 80 0v82Z" fill="${K.clay}" stroke="${K.iron}" stroke-width="6"/><path d="M${x + 272} ${f - 122}V${f}" stroke="${K.clay2}" stroke-width="3"/>${env(x + 254, f - 98, 36, K.cream, K.clay2)}<circle cx="${x + 265}" cy="${f - 44}" r="3.5" fill="${K.gold}"/><circle cx="${x + 279}" cy="${f - 44}" r="3.5" fill="${K.gold}"/>`; },
    shop: function (x, f) { var o = r(x + 206, f - 116, 132, 5, K.wood2) + r(x + 206, f - 84, 132, 5, K.wood2), i; for (i = 0; i < 5; i++) o += r(x + 212 + i * 25, f - 136, 18, 20, i % 2 ? K.sage : K.wood2) + r(x + 210 + i * 25, f - 140, 22, 5, K.ink) + r(x + 213 + i * 25, f - 101, 16, 17, i % 2 ? K.gold : K.cream, `stroke="${K.wood2}"`); return o + r(x + 126, f - 52, 214, 52, K.wood) + r(x + 120, f - 58, 226, 8, K.wood2); }
  };
  function draw() {
    var o = `<defs><radialGradient id="lg"><stop offset="0" stop-color="#FFE6A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE6A8" stop-opacity="0"/></radialGradient></defs><style>
      .sky,.far,#back,#street{transition:fill 1.5s}.far{fill:#8FA39A}.night .far{fill:#1A242C}.glow{opacity:0}.hot{cursor:pointer;outline:none}.hot:hover .glow,.hot:focus-visible .glow{opacity:.45}.hot.sel .glow{opacity:1}
      .glow2{opacity:0;transition:opacity 1.2s}.night .glow2{opacity:1}.star{opacity:0}.night .star{opacity:.9;animation:tw 3s infinite}.star:nth-child(2n){animation-delay:-1.4s!important}@keyframes tw{50%{opacity:.25}}
      .cloud{fill:#fff;opacity:.8;animation:cl 60s ease-in-out infinite alternate}.night .cloud{opacity:.07}@keyframes cl{to{transform:translateX(120px)}}
      .tail{animation:tl 3.2s ease-in-out infinite;transform-origin:0 100%;transform-box:fill-box}@keyframes tl{50%{transform:rotate(-18deg)}}.belly{animation:br 3.4s ease-in-out infinite;transform-origin:50% 100%;transform-box:fill-box}@keyframes br{50%{transform:scaleY(1.07)}}
      .eye{animation:bl 4.6s infinite;transform-origin:center;transform-box:fill-box}@keyframes bl{0%,95%,100%{transform:scaleY(1)}97.5%{transform:scaleY(.1)}}
      .stamp{animation:st 2.4s ease-in infinite}@keyframes st{0%,55%,100%{transform:none}70%{transform:translateY(8px)}}
      .lens{animation:ln 6s ease-in-out infinite;translate:0 0}@keyframes ln{50%{translate:-34px 3px}}
      .paper{animation:pp 7s steps(12) infinite}@keyframes pp{0%{transform:translateY(12px)}85%,100%{transform:none}}
      .dove{animation:dv 1.3s ease-in-out infinite;translate:0 0}@keyframes dv{50%{translate:0 -2.5px}}
      .blip{stroke-dasharray:80;animation:bp 4s linear infinite}@keyframes bp{from{stroke-dashoffset:80}60%,to{stroke-dashoffset:0}}
      .gear{animation:gr 7s linear infinite;transform-origin:center;transform-box:fill-box}@keyframes gr{to{transform:rotate(360deg)}}.pist{animation:ps 1.7s ease-in-out infinite}@keyframes ps{50%{transform:translateY(7px)}}
      .busy{animation:bz 1.1s infinite}@keyframes bz{50%{opacity:.25}}
      @media (prefers-reduced-motion:reduce){#scene *{animation:none!important}}</style>`, i;
    o += r(0, 0, 1200, 800, "#CFE6E6", 'id="back"') + '<g>'; for (i = 0; i < 16; i++) o += `<circle class="star" cx="${(i * 173) % 1190 + 5}" cy="${8 + (i * 29) % 52}" r="1.6" fill="#FFF3CF"/>`; o += '</g><g id="sun"></g>';
    o += '<g class="cloud"><ellipse cx="150" cy="34" rx="46" ry="11"/><ellipse cx="180" cy="26" rx="30" ry="11"/><ellipse cx="840" cy="28" rx="52" ry="10"/><ellipse cx="868" cy="20" rx="28" ry="10"/></g>';
    o += r(0, 744, 1200, 56, "#8E8B80", 'id="street"') + r(0, 744, 1200, 8, "#C9BFA6"); for (i = 0; i < 15; i++) o += r(i * 84 + 10, 774, 40, 4, "#E8E2D2", 'opacity=".7"');
    o += r(36, 84, 1128, 660, K.iron) + r(26, 78, 1148, 12, K.iron2);
    o += r(398, 96, 60, 636, "#3A4B42") + `<path d="M${LIFT} 96V732" stroke="#5C7066" stroke-width="2"/><path d="M406 96V732M450 96V732" stroke="#5C7066" stroke-width="3"/><g id="lift">${r(402, -118, 52, 122, "#54675D")}${r(407, -112, 42, 110, "#D9C79C")}<path d="M402 4h52" stroke="${K.gold}" stroke-width="4"/></g>`;
    ORDER.forEach(function (k, n) { o += room(k, n); });
    [[798, 300], [798, 516], [798, 732]].forEach(function (d) { o += r(d[0] - 4, d[1] - 204, 8, 82, K.iron) + `<path d="M${d[0] - 4} ${d[1] - 122}h8" stroke="${K.gold}" stroke-width="3"/>`; });
    [[398, 0], [458, 0]].forEach(function (d) { [300, 516, 732].forEach(function (f) { o += r(d[0] - 3, f - 204, 6, 80, K.iron); }); });
    o += r(36, 300, 362, 12, K.iron) + r(458, 300, 706, 12, K.iron) + r(36, 516, 362, 12, K.iron) + r(458, 516, 706, 12, K.iron) + r(36, 732, 1128, 12, K.iron);
    o += `<g pointer-events="none"><path d="${TUBE}" fill="none" stroke="#8F6F33" stroke-width="13" stroke-linejoin="round"/><path id="tube" d="${TUBE}" fill="none" stroke="${K.gold}" stroke-width="9" stroke-linejoin="round"/><path d="${TUBE}" fill="none" stroke="#EBD3A0" stroke-width="2.5" stroke-linejoin="round" transform="translate(-1.5 -1.5)"/></g>`;
    [[640, 112, 0], [975, 112, 0], [1138, 220, 90], [975, 328, 180], [600, 328, 180], [230, 328, 180], [20, 440, 90], [420, 544, 0], [790, 544, 0], [1174, 330, 270], [700, 74, 180]].forEach(function (a) { o += `<path transform="translate(${a[0]} ${a[1]}) rotate(${a[2]})" d="M-7-9L8 0L-7 9Z" fill="${K.clay}" stroke="#EBD3A0" stroke-width="1.5"/>`; });
    o += '<g id="caps" pointer-events="none"></g><g id="walk" pointer-events="none"></g><g id="bike" pointer-events="none"></g>';
    svg.innerHTML = o; tube = $("#tube"); tubeLen = tube.getTotalLength(); $("#walk").innerHTML = who(); $("#bike").innerHTML = scooter();
    document.querySelectorAll("[data-face]").forEach(function (f) { f.innerHTML = head(); });
    for (i = 0; i < 9; i++) { var g = document.createElementNS(NS, "g"); g.innerHTML = `<rect x="-11" y="-5.5" width="22" height="11" rx="5.5" fill="${K.cream}" stroke="${K.wood2}" stroke-width="1.5"/><path d="M-4-5.5v11M4-5.5v11" stroke="${K.clay}" stroke-width="2"/>`; $("#caps").appendChild(g); caps.push({ g: g, d: tubeLen * i / 9 }); }
  }
  function head() { return `<circle cx="0" cy="-96" r="24" fill="${K.skin}"/><path d="M-24-98c-2 12 0 16 3 20-6-4-9-26 0-32h42c9 6 6 28 0 32 3-4 5-8 3-20l-6-6h-36Z" fill="${K.hair}"/><g class="eye"><circle cx="-8" cy="-93" r="2.7" fill="${K.ink}"/><circle cx="9" cy="-93" r="2.7" fill="${K.ink}"/></g><circle cx="-14" cy="-86" r="4" fill="#DD8F72" opacity=".55"/><circle cx="15" cy="-86" r="4" fill="#DD8F72" opacity=".55"/><path d="M-5-84q5.500 6 11 0" fill="none" stroke="${K.ink}" stroke-width="2.200" stroke-linecap="round"/><path d="M-25-105c0-16 12-22 25-22s25 6 25 22Z" fill="${K.iron}"/><path d="M-27-104h56c4 0 7 3 7 6h-60c-3 0-5-3-3-6Z" fill="${K.ink}"/><g transform="translate(-8 -121)">${r(0, 0, 16, 11, K.gold)}<path d="M0 0l8 6 8-6" fill="none" stroke="${K.iron}" stroke-width="1.500"/></g>`; }
  function who() { return `<ellipse cy="1" rx="28" ry="4" opacity=".18"/><g id="flip"><g id="lg1"><path d="M-8-32v28" stroke="#3A4750" stroke-width="11" stroke-linecap="round"/><path d="M-13-3h17v6h-17Z" fill="${K.wood2}"/></g><g id="lg2"><path d="M8-32v28" stroke="#465560" stroke-width="11" stroke-linecap="round"/><path d="M3-3h17v6H3Z" fill="${K.wood2}"/></g><g id="up"><g id="ar1"><path d="M-17-64l-6 26" stroke="#38564A" stroke-width="10" stroke-linecap="round"/><circle cx="-24" cy="-35" r="5.500" fill="${K.skin}"/></g><path d="M-20-70c0-6 8-8 20-8s20 2 20 8l2 42h-44Z" fill="#456B5B"/><path d="M-12-77l12 11 12-11Z" fill="${K.clay}"/><path d="M15-74l-30 40" stroke="${K.wood}" stroke-width="4"/>${r(-26, -42, 24, 19, K.wood)}${r(-26, -42, 24, 7, K.wood2)}<g id="ar2"><path d="M17-64l11 20" stroke="#4E7767" stroke-width="10" stroke-linecap="round"/><circle cx="30" cy="-41" r="5.500" fill="${K.skin}"/><g transform="translate(24 -58)">${env(0, 0, 24)}</g></g>${head()}</g></g>`; }
  function scooter() { return `<circle cx="-20" cy="0" r="9" fill="${K.ink}"/><circle cx="24" cy="0" r="9" fill="${K.ink}"/><path d="M-30-6h22l6-4h14l8-26h6l-4 34h-12Z" fill="${K.clay}"/>${r(-34, -34, 24, 22, K.gold)}${env(-31, -30, 18, K.cream)}<path d="M-6-14v-20" stroke="#456B5B" stroke-width="13" stroke-linecap="round"/><path d="M-4-32l24 2" stroke="#456B5B" stroke-width="6" stroke-linecap="round"/><path d="M-4-14h14v12" fill="none" stroke="#3A4750" stroke-width="7"/><circle cx="-4" cy="-50" r="9" fill="${K.skin}"/><path d="M-15-50a11 11 0 0 1 22 0Z" fill="${K.cream}" stroke="${K.iron}"/>`; }

  /* ---------- the parts drawn from data ---------- */
  var esc = function (s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); };
  var dyn = {
    numbers: function (D, w, T, x, f) { var M = D.money, m = Math.max.apply(null, M.map(function (q) { return q.email; })), n = M.length, bw = 196 / n; return t(x + 28, f - 122, w("wall"), 12, `fill="${K.iron2}" font-weight="700"`) + M.map(function (q, i) { var h = Math.max(1.5, q.email / m * 56); return r(x + 28 + i * bw, f - 52 - h, bw - 5, h, i === n - 1 ? K.clay : K.sage); }).join(""); },
    liame: function (D, w, T, x, f) { var n = D.todo.filter(function (q) { return q.state !== "done" && !q.answered; }).length; return n ? `<g class="busy"><circle cx="${x + 193}" cy="${f - 84}" r="13" fill="${K.clay}"/></g>` + t(x + 193, f - 79, n, 15, 'text-anchor="middle" fill="#fff" font-weight="800"') : ""; },
    postcard: function (D, w, T, x, f) { var P = D.plan.slice(0, 5), o = P.length ? `<path d="M${x + 20} ${f - 138}q118 14 240 0" fill="none" stroke="${K.wood2}" stroke-width="1.500"/>` : ""; return o + P.map(function (p, i) { var cx = x + 26 + i * 47, y = f - 135 + [2, 5, 6, 5, 2][i]; return r(cx, y, 40, 28, i ? "#fff" : K.gold2, `stroke="${K.wood2}"`) + r(cx + 17, y - 4, 6, 8, K.clay) + t(cx + 20, y + 19, esc(p.short), 12.5, `text-anchor="middle" font-weight="700" fill="${K.ink}"`); }).join(""); },
    list: function (D, w, T, x, f) { var N = D.nums, m = N.signed || 1; return [[N.best, K.gold, "l1"], [N.good, K.sage, "l2"], [N.signed, "#A9B49F", "l3"]].map(function (q, i) { var y = f - 138 + i * 38; return t(x + 18, y + 11, `<tspan font-weight="800">${Number(q[0]).toLocaleString("en-US")}</tspan> ${w(q[2])}`, 13, `fill="${K.ink}"`) + r(x + 18, y + 16, 230, 11, "#fff", 'opacity=".5"') + r(x + 18, y + 16, 230 * q[0] / m, 11, q[1]); }).join(""); },
    check: function (D, w, T, x, f) { var up = D.send && D.send.when && Date.parse(D.send.when) > Date.now(); if (!up) return t(x + 242, f - 96, w("noth1"), 14, `text-anchor="middle" font-weight="700" fill="${K.iron2}"`) + t(x + 242, f - 76, w("noth2"), 13, `text-anchor="middle" fill="${K.iron2}"`); var c = D.send.checks || []; return c.slice(0, 4).map(function (q, i) { var y = f - 120 + i * 22; return `<path d="M${x + 174} ${y - 4}l4 5 8-10" fill="none" stroke="${q.ok ? "#5F7354" : K.clay}" stroke-width="3"/>` + t(x + 194, y + 1, esc(T(q.text)), 13, `fill="${K.ink}"`); }).join(""); },
    post: function (D, w, T, x, f) { var o = "", days = w("dayn"); D.cal.forEach(function (c, i) { var cx = x + 24 + (i % 7) * 26.500, y = f - 122 + Math.floor(i / 7) * 32; if (i < 7) o += t(cx + 12, f - 126, days[(i + 1) % 7], 11, `text-anchor="middle" fill="${K.iron2}"`); o += r(cx, y, 23, 27, c.today ? "#F1DDB0" : "#fff", `stroke="${c.today ? K.clay : K.line}" stroke-width="${c.today ? 2 : 1}"`) + t(cx + 3, y + 10, c.d, 10, `fill="${K.iron2}"`); if (c.sent) o += env(cx + 4, y + 13, 15, K.gold2); else if (c.plan) o += r(cx + 4.500, y + 13.500, 14, 9, "none", `stroke="${K.clay}" stroke-width="1.500" stroke-dasharray="2 2"`); }); return o; },
    auto: function (D, w, T, x, f) { return D.machines.slice(0, 4).map(function (m, i) { var cx = x + 14 + i * 74, o = r(cx, f - 88, 66, 88, i % 2 ? K.iron2 : K.iron); o += r(cx + 8, f - 80, 50, 24, K.cream) + t(cx + 33, f - 62, Number(m.sent).toLocaleString("en-US"), 15, `text-anchor="middle" font-weight="800" fill="${K.ink}"`); o += `<g class="gear" ${m.sent ? "" : 'style="animation:none"'}><circle cx="${cx + 20}" cy="${f - 32}" r="10" fill="none" stroke="${K.gold}" stroke-width="5" stroke-dasharray="4.500 3.350"/><circle cx="${cx + 20}" cy="${f - 32}" r="7" fill="${K.gold}"/></g>` + `<g class="pist" style="animation-delay:-${i * .4}s">${r(cx + 42, f - 100, 8, 14, K.gold)}</g>` + `<circle cx="${cx + 50}" cy="${f - 32}" r="6" fill="${m.orders ? "#8FC27A" : "#E0A04C"}" stroke="${K.cream}" stroke-width="1.500"/>`; return o + t(cx + 33, f - 108, esc(T(m.short)), 13, `text-anchor="middle" font-weight="700" fill="${K.ink}"`); }).join(""); },
    gate: function (D, w, T, x, f) { var n = Math.round(D.nums.gmail_pct), o = ""; for (var i = 0; i < 100; i++) { var g = i < n; o += env(x + 16 + (i % 20) * 10.500, f - 134 + Math.floor(i / 20) * 15, 9.500, g ? "#E7B84E" : "#fff", g ? K.wood2 : "#C2B18C"); } return o + t(x + 16, f - 42, w("gate1", { n: n }), 14, `font-weight="700" fill="${K.ink}"`); },
    shop: function (D, w, T, x, f) { var n = D.nums.orders30 || 0, o = r(x + 146, f - 92, 50, 34, K.iron) + r(x + 150, f - 88, 42, 16, "#CFE3DA") + t(x + 171, f - 76, "$" + Math.round(D.nums.revenue30 || 0), 13, `text-anchor="middle" font-weight="800" fill="${K.ink}"`); for (var i = 0; i < Math.min(n, 20); i++) o += `<g transform="translate(${x + 214 + (i % 10) * 12.500} ${f - 27 - Math.floor(i / 10) * 18 + 8})">${r(0, 0, 10, 11, K.gold2)}<path d="M2.500 0v-3h5v3" fill="none" stroke="${K.gold2}" stroke-width="1.300"/></g>`; return o + t(x + 138, f - 24, w("shop1", { n: n }), 14, 'font-weight="700" fill="#F8F3E4"'); }
  };
  function data(D, w, T) {
    ORDER.forEach(function (k) { $(`[data-dyn="${k}"]`).innerHTML = dyn[k](D, w, T, R[k][0], R[k][1]); });
    svg.querySelectorAll(".sg").forEach(function (e) { e.textContent = w(e.dataset.k); var p = e.parentNode, l = 33 + e.getComputedTextLength() + 12; p.querySelector(".pl").setAttribute("width", l); });
    svg.querySelectorAll("[data-hot]").forEach(function (g, i) { g.setAttribute("aria-label", (i + 1) + ". " + w(g.dataset.hot)); });
  }
  /* ---------- sky, clock, street ---------- */
  function hands() {
    var v = new Date(Date.now() + 7 * 36e5), m = v.getUTCMinutes() + v.getUTCSeconds() / 60, h = v.getUTCHours() + m / 60;
    $("#mh").setAttribute("transform", `rotate(${m * 6})`); $("#hh").setAttribute("transform", `rotate(${h * 30})`);
    var q = Math.floor(h * 6); if (S.hour === q) return; S.hour = q;
    var n = h >= 18.5 || h < 5.5, d = !n && (h >= 16.8 || h < 7), c = n ? "#1A2B44" : d ? "#F0B48A" : "#CFE6E6", p = n ? ((h + 24 - 18.5) % 24) / 11 : (h - 5.5) / 13;
    svg.classList.toggle("night", n); $("#back").setAttribute("fill", c); svg.querySelectorAll(".sky").forEach(function (e) { e.setAttribute("fill", c); }); $("#street").setAttribute("fill", n ? "#3B3E44" : "#8E8B80");
    $("#sun").innerHTML = n ? `<path transform="translate(${60 + p * 1060} 38)" d="M6-16a17 17 0 1 0 10 26a20 20 0 0 1-10-26Z" fill="#F0DFA8"/>` : `<circle cx="${60 + p * 1060}" cy="38" r="19" fill="#F3C667"/>`;
  }
  /* ---------- movement ---------- */
  var fast = function () { return S.mode === "working" || S.mode === "replying"; };
  function route(k) { var f = R[k][1], x = R[k][3], p = []; if (Math.abs(L.y - f) > 1) { p.push([LIFT, L.y], [LIFT, f]); } p.push([x, f]); return p; }
  function go(k, hold) { L.k = k; L.hold = !!hold; L.path = route(k); if (on.leave) on.leave(k); if (still) { var e = L.path.pop(); L.x = e[0]; L.y = e[1]; L.path = []; pose(0, false); if (on.arrive) on.arrive(k); } }
  function next() { go(ORDER[(ORDER.indexOf(L.k) + 1) % 9]); }
  function pose(dt, walking) {
    L.t += dt; var a = walking ? Math.sin(L.t * 9) * 24 : 0, bob = walking ? Math.abs(Math.sin(L.t * 9)) * -3 : Math.sin(L.t * 1.8) * -1.2, wave = walking ? -a * .7 : fast() ? Math.sin(L.t * 8) * 9 - 14 : Math.sin(L.t * 1.8) * 4;
    $("#walk").setAttribute("transform", `translate(${L.x.toFixed(1)} ${L.y.toFixed(1)})`); $("#flip").setAttribute("transform", `scale(${L.face * .8} .8)`);
    $("#lg1").setAttribute("transform", `rotate(${a} -8 -34)`); $("#lg2").setAttribute("transform", `rotate(${-a} 8 -34)`); $("#ar1").setAttribute("transform", `rotate(${-a * .8} -17 -64)`); $("#ar2").setAttribute("transform", `rotate(${wave} 17 -64)`); $("#up").setAttribute("transform", `translate(0 ${bob.toFixed(1)})`);
    if (Math.abs(L.x - LIFT) < 2) S.lift = L.y; $("#lift").setAttribute("transform", `translate(0 ${(S.lift || 300).toFixed(1)})`);
  }
  function step(dt) {
    var walking = false, sp = (fast() ? 190 : 115) * dt;
    if (L.path.length) { var p = L.path[0], dx = p[0] - L.x, dy = p[1] - L.y; if (Math.abs(dx) > .5) { walking = true; L.face = Math.sign(dx); L.x += Math.sign(dx) * Math.min(Math.abs(dx), sp); } else if (Math.abs(dy) > .5) { if (Math.abs((S.lift || 300) - L.y) > 1 && !L.called) { S.lift = L.y; } L.y += Math.sign(dy) * Math.min(Math.abs(dy), sp * 1.1); S.lift = L.y; } else { L.path.shift(); if (!L.path.length) { L.wait = S.quiet ? 24 : 11; if (on.arrive) on.arrive(L.k); } } }
    else if (!L.hold) { L.wait -= dt; if (L.wait <= 0) next(); }
    pose(dt, walking);
    caps.forEach(function (c) { c.d = (c.d + dt * (S.quiet ? 34 : fast() ? 120 : 66)) % tubeLen; var a = tube.getPointAtLength(c.d), b = tube.getPointAtLength((c.d + 4) % tubeLen); c.g.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 57.3).toFixed(0)})`); });
    if (bike.wait > 0) bike.wait -= dt; else { bike.x += 150 * dt; if (bike.x > 1290) { bike.x = -90; bike.wait = S.quiet ? 70 : 18; } } $("#bike").setAttribute("transform", `translate(${bike.x.toFixed(1)} 786)`);
  }
  function frame(n) { var dt = Math.min((n - last) / 1000 || 0, .06); last = n; step(dt); requestAnimationFrame(frame); }
  window.Scene = {
    order: ORDER, data: data, go: go, set: function (o) { Object.assign(S, o); }, release: function () { L.hold = false; L.wait = 3; }, x: function () { return L.x / 1200; },
    select: function (k) { svg.querySelectorAll(".hot").forEach(function (g) { g.classList.toggle("sel", g.dataset.hot === k); }); },
    start: function (el, h) {
      svg = el; on = h; draw(); hands(); setInterval(hands, 1000);
      var pick = function (e) { var g = e.target.closest && e.target.closest("[data-hot]"); if (g && (e.type === "click" || e.key === "Enter" || e.key === " ")) { if (e.type !== "click") e.preventDefault(); on.pick(g.dataset.hot); } };
      svg.addEventListener("click", pick); svg.addEventListener("keydown", pick);
      if (still) { step(0); on.arrive("liame"); } else { on.arrive("liame"); requestAnimationFrame(frame); }
    }
  };
})();
