/* The room. A Saigon-style post office drawn in code: five stops in the order an email travels, and Liame, who walks
   between them. What moves is tied to the data: every letter on the belt stands for 1 in 100 Gmail people. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var ST = { list: 150, check: 372, post: 592, gate: 838, shop: 1086 }, ORDER = ["list", "check", "post", "gate", "shop"];
  var C = { wall: "#E9DABA", wall2: "#DFCDA6", iron: "#2F4038", iron2: "#46594F", wood: "#8A5F3C", wood2: "#6E4A2D", cream: "#F8F3E4", clay: "#9A4A3A", gold: "#C39A4C", ink: "#252525", skin: "#E8B88F", hair: "#2B211C" };
  var svg, liame, on = {}, S = { mode: "between", pct: 6, sel: null }, L = { x: 372, to: 372, face: 1, t: 0, wait: 0, i: 1 }, letters = [], spawnN = 0, spawnT = 0, last = 0;
  var r = function (x, y, w, h, f, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '" ' + (more || "") + "/>"; };
  var env = function (x, y, w, f, s) { var h = w * .66; return '<g transform="translate(' + x + " " + y + ')">' + r(0, 0, w, h, f || C.cream, 'stroke="' + (s || C.wood2) + '" stroke-width="1.4"') + '<path d="M0 0L' + w / 2 + " " + h * .58 + "L" + w + ' 0" fill="none" stroke="' + (s || C.wood2) + '" stroke-width="1.4"/></g>'; };
  var win = function (x) {
    var p = "M" + (x - 78) + " 292V138a78 78 0 0 1 156 0V292Z", id = "w" + x, o = '<clipPath id="' + id + '"><path d="' + p + '"/></clipPath><g clip-path="url(#' + id + ')"><path class="sky" d="' + p + '"/><g class="stars">';
    [[-50, 110], [-12, 84], [34, 104], [52, 150], [-34, 158], [12, 138]].forEach(function (s, i) { o += '<circle class="star s' + i % 3 + '" cx="' + (x + s[0]) + '" cy="' + s[1] + '" r="1.8" fill="#FFF3CF"/>'; });
    o += '</g><g class="cloud"><ellipse cx="' + (x - 20) + '" cy="126" rx="30" ry="9"/><ellipse cx="' + (x + 4) + '" cy="119" rx="22" ry="9"/></g>';
    o += '<path class="far" d="M' + (x - 80) + " 292V236h22v-18h18v26h20v-44h14v-12h6v12h14v50h18v-22h26v18h22v46Z\"/>";
    o += '<path class="near" d="M' + (x + 42) + " 292c2-30 0-52-4-72 -14-4-26 2-34 12 4-16 18-24 32-20 -4-12-16-16-28-14 14-10 30-4 34 10 6-14 22-18 34-8 -12 0-22 4-26 14 14-2 26 6 30 20 -8-8-20-12-30-8 4 20 4 42 2 66Z\"/></g>";
    o += '<path d="' + p + '" fill="none" stroke="' + C.iron + '" stroke-width="9"/><path d="M' + x + " 60V292M" + (x - 78) + " 138H" + (x + 78) + "M" + (x - 78) + " 214H" + (x + 78) + '" stroke="' + C.iron + '" stroke-width="4" fill="none"/><path d="M' + x + " 138L" + (x - 55) + " 83M" + x + " 138L" + (x + 55) + ' 83" stroke="' + C.iron + '" stroke-width="3"/>' + r(x - 92, 292, 184, 12, C.cream, 'stroke="' + C.wall2 + '"');
    return o;
  };
  var sign = function (k, y, w) { return r(ST[k] - w / 2, y, w, 30, C.iron) + '<text class="sg" data-k="' + k + '" x="' + ST[k] + '" y="' + (y + 21) + '" text-anchor="middle" fill="#F8F7F2" font-size="17" font-weight="700"></text>'; };
  var hot = function (k, x, y, w, h, body) { return '<g class="hot" data-hot="' + k + '" tabindex="0" role="button"><rect class="glow" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" fill="none" stroke="#FFF6DC" stroke-width="4"/>' + body + "</g>"; };

  function draw() {
    var o = '<defs><radialGradient id="lg"><stop offset="0" stop-color="#FFE6A8" stop-opacity=".5"/><stop offset="1" stop-color="#FFE6A8" stop-opacity="0"/></radialGradient></defs>', i, j;
    o += '<style>.sky{transition:fill 1.5s}.star{opacity:0}.night .star{opacity:1;animation:tw 3s infinite}.star.s1{animation-delay:-1s!important}.star.s2{animation-delay:-2s!important}@keyframes tw{50%{opacity:.25}}.cloud{fill:#fff;opacity:.75;animation:cl 26s ease-in-out infinite alternate}.night .cloud{opacity:.08}@keyframes cl{to{transform:translateX(34px)}}.far{fill:#8FA39A;transition:fill 1.5s}.near{fill:#4F6A57;transition:fill 1.5s}.night .far{fill:#23303A}.night .near{fill:#141D1F}.lampglow{opacity:0;transition:opacity 1.2s}.night .lampglow,.dusk .lampglow{opacity:1}.fan{animation:fan 2.4s linear infinite;transform-origin:center;transform-box:fill-box}@keyframes fan{50%{transform:scaleX(.12)}}.tail{animation:tail 3.2s ease-in-out infinite;transform-origin:0 100%;transform-box:fill-box}@keyframes tail{50%{transform:rotate(-20deg)}}.belly{animation:br 3.4s ease-in-out infinite;transform-origin:50% 100%;transform-box:fill-box}@keyframes br{50%{transform:scaleY(1.06)}}.eye{animation:bl 4.6s infinite;transform-origin:center;transform-box:fill-box}@keyframes bl{0%,95%,100%{transform:scaleY(1)}97.5%{transform:scaleY(.1)}}.stamp{animation:st 2.2s ease-in infinite}@keyframes st{0%,55%,100%{transform:none}70%{transform:translateY(17px)}}.steam{animation:sm 3s infinite;opacity:0}@keyframes sm{30%{opacity:.7}100%{opacity:0;transform:translateY(-16px)}}.dove{animation:dv 5s ease-in-out infinite}@keyframes dv{0%,80%,100%{transform:none}86%{transform:translateY(-5px)}92%{transform:none}96%{transform:translateY(-3px)}}@media (prefers-reduced-motion:reduce){#scene *{animation:none!important}}</style>';
    o += r(0, 0, 1200, 440, C.wall) + r(0, 0, 1200, 26, C.iron) + r(0, 26, 1200, 7, C.gold);
    o += [262, 482, 702, 962].map(function (x) { return r(x - 13, 33, 26, 330, C.wall2) + r(x - 19, 33, 38, 12, C.cream) + r(x - 19, 340, 38, 12, C.cream); }).join("");
    o += win(150) + win(372) + win(592) + win(1086);
    o += r(0, 352, 1200, 88, C.iron2) + r(0, 346, 1200, 9, C.gold); for (i = 0; i < 20; i++) o += r(i * 62 + 6, 366, 48, 62, "none", 'stroke="#5B6F64" stroke-width="2"');
    o += r(0, 440, 1200, 160, "#D9C6A0"); for (j = 0; j < 4; j++) for (i = 0; i < 31; i++) { var tx = i * 40 - (j % 2 ? 20 : 0), ty = 440 + j * 40; o += '<path d="M' + (tx + 20) + " " + ty + "l20 20-20 20-20-20Z\" fill=\"" + ((i + j) % 2 ? "#B9785F" : "#6F8272") + '" opacity=".42"/>'; }
    // fans and lamps
    o += [262, 702].map(function (x) { return r(x - 2, 33, 4, 26, C.iron) + '<g class="fan"><ellipse cx="' + x + '" cy="62" rx="66" ry="4.5" fill="' + C.wood2 + '"/></g><circle cx="' + x + '" cy="61" r="7" fill="' + C.gold + '"/>'; }).join("");
    // the clock
    o += '<g transform="translate(838 122)"><circle r="54" fill="' + C.iron + '"/><circle r="46" fill="' + C.cream + '"/>'; for (i = 0; i < 12; i++) o += '<rect x="-1.5" y="-43" width="3" height="' + (i % 3 ? 5 : 9) + '" fill="' + C.ink + '" transform="rotate(' + i * 30 + ')"/>';
    o += '<g id="hh"><rect x="-2.6" y="-25" width="5.2" height="31" fill="' + C.ink + '"/></g><g id="mh"><rect x="-1.7" y="-38" width="3.4" height="45" fill="' + C.ink + '"/></g><g id="sh"><rect x="-.8" y="-40" width="1.6" height="50" fill="' + C.clay + '"/></g><circle r="4" fill="' + C.clay + '"/></g>';
    // 1 who gets it
    var b = r(62, 236, 176, 204, C.wood) + r(62, 236, 176, 8, C.wood2); for (j = 0; j < 4; j++) for (i = 0; i < 5; i++) { b += r(70 + i * 33, 252 + j * 45, 28, 38, "#4A3222"); if ((i * 3 + j * 5) % 4) b += r(73 + i * 33, 266 + j * 45 - (i % 2) * 4, 22, 24 + (i % 2) * 4, (i + j) % 5 ? C.cream : "#E9C98A"); }
    o += hot("list", 62, 206, 176, 234, b + sign("list", 206, 176));
    // the cat, asleep on the cabinet
    o += '<g transform="translate(112 206)"><path class="tail" d="M52-7c20 4 26-10 18-20" fill="none" stroke="#3A332D" stroke-width="7" stroke-linecap="round"/><g class="belly"><path d="M0 0c-4-26 14-32 32-30 20 2 30 14 26 30Z" fill="#3A332D"/></g><path d="M-8 0c-8-12-2-24 8-24l3-7 6 6 6-6 3 8c8 8 4 23-6 23Z" fill="#3A332D"/><path d="M-1-10q3 3 6 0M9-10q3 3 6 0" stroke="#E9DABA" stroke-width="1.6" fill="none"/></g>';
    // 2 check the email
    b = r(292, 372, 160, 12, C.wood) + r(302, 384, 11, 56, C.wood2) + r(431, 384, 11, 56, C.wood2) + r(330, 384, 84, 26, C.wood) + '<circle cx="372" cy="397" r="3.5" fill="' + C.gold + '"/>' + env(340, 340, 48) + '<g transform="translate(400 346) rotate(24)"><circle r="17" fill="#DCEBE6" opacity=".7"/><circle r="17" fill="none" stroke="' + C.gold + '" stroke-width="4.5"/>' + r(-3, 18, 6, 22, C.wood2) + "</g>";
    b += '<path d="M312 372v-46l20-24" fill="none" stroke="' + C.iron + '" stroke-width="5"/><path d="M320 296l28-6 8 24-30 10Z" fill="' + C.clay + '"/>' + r(300, 366, 24, 6, C.iron) + '<path class="lampglow" d="M330 318l26-6 36 60h-76Z" fill="#FFE7A6" opacity=".5"/>' + r(432, 356, 14, 16, C.cream) + '<path class="steam" d="M439 352q-5-7 0-13" stroke="#fff" stroke-width="2.5" fill="none"/>';
    o += hot("check", 292, 252, 160, 188, b + sign("check", 252, 160));
    // 3 send
    b = r(512, 384, 160, 56, C.wood) + r(504, 376, 176, 11, C.wood2) + r(536, 306, 12, 70, C.iron) + r(536, 300, 72, 13, C.iron) + '<g class="stamp">' + r(586, 312, 10, 22, C.gold) + r(576, 332, 30, 10, C.clay) + "</g>" + env(570, 359, 40, C.cream) + env(622, 356, 34, C.cream) + env(626, 350, 34, "#F1E3C4") + r(530, 398, 124, 28, C.wood2) + '<text id="when" x="592" y="418" text-anchor="middle" fill="#F8F7F2" font-size="16" font-weight="700"></text>';
    o += hot("post", 504, 252, 176, 188, b + sign("post", 252, 176));
    // 4 Gmail's door
    b = '<path d="M742 440V292a96 96 0 0 1 192 0V440Z" fill="' + C.cream + '"/><path d="M742 440V292a96 96 0 0 1 192 0V440" fill="none" stroke="' + C.iron + '" stroke-width="7"/><path d="M786 440V318a52 52 0 0 1 104 0V440Z" fill="' + C.clay + '"/><path d="M838 266V440M786 330h104" stroke="#7C3A2D" stroke-width="3"/>' + env(815, 286, 46, C.cream, "#7C3A2D") + '<circle cx="829" cy="376" r="4" fill="' + C.gold + '"/><circle cx="847" cy="376" r="4" fill="' + C.gold + '"/>';
    o += hot("gate", 738, 204, 200, 236, b + sign("gate", 204, 168));
    // 5 someone buys
    b = r(1010, 262, 152, 178, C.cream) + r(1010, 376, 152, 64, C.wood) + r(1002, 368, 168, 10, C.wood2) + r(1022, 332, 128, 5, C.wood2); for (i = 0; i < 6; i++) b += '<path d="M' + (1002 + i * 28) + " 262h28v18a14 14 0 0 1-28 0Z\" fill=\"" + (i % 2 ? C.cream : C.clay) + '" stroke="#7C3A2D"/>';
    b += r(1036, 306, 26, 26, C.wood2) + r(1034, 300, 30, 7, C.ink) + r(1074, 306, 26, 26, "#8FA889") + r(1072, 300, 30, 7, C.ink) + r(1112, 306, 26, 26, C.wood2) + r(1110, 300, 30, 7, C.ink) + r(1050, 348, 30, 20, C.gold) + r(1098, 344, 34, 24, "#6F8272") + '<path d="M1115 344v24M1098 354h34" stroke="' + C.cream + '" stroke-width="2.5"/>';
    o += hot("shop", 1002, 226, 168, 214, b + sign("shop", 226, 168));
    // Postcard's pigeon on the sill
    o += '<g class="hot" data-hot="bird" tabindex="0" role="button"><circle class="glow" cx="662" cy="272" r="30" fill="none" stroke="#FFF6DC" stroke-width="4"/><g class="dove"><path d="M640 280c0-16 12-24 26-20 2-10 14-12 18-4l8 3-8 3c0 14-10 22-24 22l-22 6Z" fill="#F4F1EA" stroke="#7B8580" stroke-width="1.6"/><circle cx="678" cy="258" r="1.8" fill="' + C.ink + '"/><path d="M648 276c8-8 16-8 22-2" fill="none" stroke="#7B8580" stroke-width="2"/></g></g>';
    // the plant
    o += '<g transform="translate(964 440)"><path d="M0-34C-26-60-30-84-22-98-8-84-2-60 0-34 2-70 12-96 26-104 30-80 20-54 0-34-10-52-34-58-40-54-32-38-16-32 0-34 12-46 30-48 38-42 30-30 14-28 0-34Z" fill="#4F6A57"/><path d="M-16-34h32l-5 34h-22Z" fill="' + C.clay + '"/></g>';
    o += '<g id="walk"></g>';
    // the belt in front, with the pile of unopened letters and the opened tray
    o += r(0, 528, 1200, 20, "#3B3A35") + r(0, 524, 1200, 5, "#5A584F") + '<g id="belt"></g>'; for (i = 0; i < 9; i++) o += r(60 + i * 134, 548, 12, 40, C.iron);
    o += '<g id="mail"></g>' + '<g id="bin">' + r(842, 548, 158, 46, C.iron) + r(836, 542, 170, 8, C.iron2) + '<text id="shut" x="921" y="577" text-anchor="middle" font-size="17" font-weight="700" fill="#F8F7F2"></text></g>';
    o += '<g>' + r(1036, 548, 126, 46, C.gold) + r(1030, 542, 138, 8, "#DDB768") + '<text id="opened" x="1099" y="577" text-anchor="middle" font-size="17" font-weight="700" fill="' + C.ink + '"></text></g>';
    o += '<rect id="dark" width="1200" height="600" fill="#0F1A2A" opacity="0" pointer-events="none" style="transition:opacity 1.5s"/>' + '<g class="lampglow" pointer-events="none">' + [262, 482, 702, 962].map(function (x) { return '<circle cx="' + x + '" cy="150" r="120" fill="url(#lg)"/><circle cx="' + x + '" cy="150" r="11" fill="#FFEDBE"/>'; }).join("") + '</g>';
    svg.innerHTML = o;
    var bl = ""; for (i = 0; i < 42; i++) bl += r(i * 30, 531, 3, 14, "#5A584F"); svg.querySelector("#belt").innerHTML = bl;
    liame = svg.querySelector("#walk"); liame.innerHTML = who(); document.getElementById("face").innerHTML = head();
  }
  function head() {
    return '<circle cx="0" cy="-96" r="24" fill="' + C.skin + '"/><path d="M-24-98c-2 12 0 16 3 20-6-4-9-26 0-32h42c9 6 6 28 0 32 3-4 5-8 3-20l-6-6h-36Z" fill="' + C.hair + '"/><g class="eye"><circle cx="-8" cy="-93" r="2.7" fill="' + C.ink + '"/><circle cx="9" cy="-93" r="2.7" fill="' + C.ink + '"/></g><circle cx="-14" cy="-86" r="4" fill="#DD8F72" opacity=".55"/><circle cx="15" cy="-86" r="4" fill="#DD8F72" opacity=".55"/><path class="mouth" d="M-5-84q5.5 6 11 0" fill="none" stroke="' + C.ink + '" stroke-width="2.2" stroke-linecap="round"/><path d="M-25-105c0-16 12-22 25-22s25 6 25 22Z" fill="' + C.iron + '"/><path d="M-27-104h56c4 0 7 3 7 6h-60c-3 0-5-3-3-6Z" fill="' + C.ink + '"/><g transform="translate(-8 -121)">' + r(0, 0, 16, 11, C.gold) + '<path d="M0 0l8 6 8-6" fill="none" stroke="' + C.iron + '" stroke-width="1.5"/></g>';
  }
  function who() {
    return '<ellipse cx="0" cy="1" rx="30" ry="5" fill="#000" opacity=".16"/><g id="flip"><g id="lg1"><path d="M-8-32v28" stroke="#3A4750" stroke-width="11" stroke-linecap="round"/><path d="M-13-3h17v6h-17Z" fill="' + C.wood2 + '"/></g><g id="lg2"><path d="M8-32v28" stroke="#465560" stroke-width="11" stroke-linecap="round"/><path d="M3-3h17v6H3Z" fill="' + C.wood2 + '"/></g><g id="up"><g id="ar1"><path d="M-17-64l-6 26" stroke="#38564A" stroke-width="10" stroke-linecap="round"/><circle cx="-24" cy="-35" r="5.5" fill="' + C.skin + '"/></g><path d="M-20-70c0-6 8-8 20-8s20 2 20 8l2 42h-44Z" fill="#456B5B"/><path d="M-12-77l12 11 12-11Z" fill="' + C.clay + '"/><path d="M15-74l-30 40" stroke="' + C.wood + '" stroke-width="4"/>' + r(-26, -42, 24, 19, C.wood) + r(-26, -42, 24, 7, C.wood2) + '<g id="ar2"><path d="M17-64l11 20" stroke="#4E7767" stroke-width="10" stroke-linecap="round"/><circle cx="30" cy="-41" r="5.5" fill="' + C.skin + '"/><g transform="translate(24 -58)">' + env(0, 0, 24) + "</g></g>" + head() + "</g></g>";
  }
  function sky(h) {
    var n = h >= 19 || h < 5.5, d = (h >= 17 && h < 19) || (h >= 5.5 && h < 7);
    svg.classList.toggle("night", n); svg.classList.toggle("dusk", d);
    svg.querySelectorAll(".sky").forEach(function (e) { e.style.fill = n ? "#1A2B44" : d ? "#F0B48A" : "#BFE0E6"; });
    svg.querySelector("#dark").setAttribute("opacity", h >= 22 || h < 5.5 ? .42 : n ? .16 : 0);
  }
  function hands() {
    var v = new Date(Date.now() + 7 * 36e5), s = v.getUTCSeconds(), m = v.getUTCMinutes() + s / 60, h = v.getUTCHours() + m / 60;
    svg.querySelector("#sh").setAttribute("transform", "rotate(" + s * 6 + ")"); svg.querySelector("#mh").setAttribute("transform", "rotate(" + m * 6 + ")"); svg.querySelector("#hh").setAttribute("transform", "rotate(" + h * 30 + ")");
    if (S.hour !== Math.floor(h * 4)) { S.hour = Math.floor(h * 4); sky(h); }
  }
  function spawn() {
    var g = document.createElementNS(NS, "g"), k = Math.max(1, Math.round(100 / Math.max(S.pct, 1))), win1 = spawnN++ % k === Math.min(2, k - 1);
    g.innerHTML = env(-15, -20, 30, win1 ? "#F2CE7E" : C.cream); svg.querySelector("#mail").appendChild(g); letters.push({ g: g, x: -20, y: 524, ok: win1, v: 0 });
  }
  function moveMail(dt) {
    var night = S.quiet ? .45 : 1; spawnT -= dt * night; if (spawnT <= 0) { spawn(); spawnT = .95; }
    letters = letters.filter(function (l) {
      var goal = l.ok ? 1099 : 921;
      if (l.x < goal) { l.x += 74 * dt * night; } else { l.v += 260 * dt; l.y += l.v * dt; }
      if (l.ok && l.x > 905 && l.x < goal) l.y = 524 - Math.sin((l.x - 905) / (goal - 905) * Math.PI) * 34; 
      l.g.setAttribute("transform", "translate(" + l.x.toFixed(1) + " " + l.y.toFixed(1) + ")" + (l.v ? " rotate(" + Math.min(l.v / 4, 40) + ")" : ""));
      if (l.y > 562) { l.g.remove(); return false; } return true;
    });
  }
  function moveLiame(dt) {
    var dx = L.to - L.x, go = Math.abs(dx) > 2, sp = S.mode === "working" ? 190 : 120; L.t += dt;
    if (go) { L.x += Math.sign(dx) * Math.min(Math.abs(dx), sp * dt); L.face = Math.sign(dx); if (on.walk) on.walk(true); }
    else if (!L.there) { L.there = true; L.wait = S.quiet ? 26 : 11; if (on.arrive) on.arrive(L.k); }
    else { L.wait -= dt; if (L.wait <= 0 && !L.hold) next(); }
    var a = go ? Math.sin(L.t * 9) * 24 : 0, bob = go ? Math.abs(Math.sin(L.t * 9)) * -3 : Math.sin(L.t * 1.8) * -1.2, wave = go ? -a * .7 : S.mode === "working" || S.mode === "replying" ? Math.sin(L.t * 8) * 9 - 14 : Math.sin(L.t * 1.8) * 3;
    var q = function (i) { return liame.querySelector(i); };
    liame.setAttribute("transform", "translate(" + L.x.toFixed(1) + " 512)"); q("#flip").setAttribute("transform", "scale(" + (L.face < 0 ? -1.12 : 1.12) + " 1.12)");
    q("#lg1").setAttribute("transform", "rotate(" + a + " -8 -34)"); q("#lg2").setAttribute("transform", "rotate(" + -a + " 8 -34)"); q("#ar1").setAttribute("transform", "rotate(" + -a * .8 + " -17 -64)"); q("#ar2").setAttribute("transform", "rotate(" + wave + " 17 -64)"); q("#up").setAttribute("transform", "translate(0 " + bob.toFixed(1) + ")");
  }
  function go(k, hold) { L.k = k; L.to = k === "front" ? 700 : ST[k] + (k === "shop" ? -58 : 52); L.there = false; L.hold = !!hold; L.i = Math.max(0, ORDER.indexOf(k)); if (on.leave) on.leave(); }
  function next() { go(ORDER[(L.i + 1) % ORDER.length]); }
  function frame(t) { var dt = Math.min((t - last) / 1000 || 0, .06); last = t; moveMail(dt); moveLiame(dt); requestAnimationFrame(frame); }
  window.Scene = {
    start: function (el, h) {
      svg = el; on = h; draw(); hands(); setInterval(hands, 1000);
      var pick = function (e) { var g = e.target.closest && e.target.closest("[data-hot]"); if (g && (e.type === "click" || e.key === "Enter" || e.key === " ")) { if (e.type !== "click") e.preventDefault(); on.pick(g.dataset.hot); } };
      svg.addEventListener("click", pick); svg.addEventListener("keydown", pick);
      if (still) { for (var i = 0; i < 9; i++) { spawn(); letters[i].x = 40 + i * 95; } moveMail(0); L.x = ST.check + 52; L.k = "check"; moveLiame(0); on.arrive("check"); }
      else { go("check"); requestAnimationFrame(frame); }
    },
    set: function (o) { Object.assign(S, o); },
    go: function (k, hold) { if (still) { L.x = k === "front" ? 700 : ST[k] + (k === "shop" ? -58 : 52); L.to = L.x; L.k = k; moveLiame(0); on.arrive(k); } else go(k, hold); },
    release: function () { L.hold = false; L.wait = 2; },
    select: function (k) { svg.querySelectorAll(".hot").forEach(function (g) { g.classList.toggle("sel", g.dataset.hot === k); }); },
    labels: function (o) { svg.querySelectorAll(".sg").forEach(function (t) { t.textContent = o[t.dataset.k]; }); svg.querySelectorAll("[data-hot]").forEach(function (g) { g.setAttribute("aria-label", o[g.dataset.hot]); }); ["when", "opened", "shut"].forEach(function (k) { svg.querySelector("#" + k).textContent = o["_" + k] || ""; }); },
    x: function () { return L.x / 1200; }
  };
})();
