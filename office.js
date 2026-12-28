(function () {
  "use strict";
  var $ = function (i) { return document.getElementById(i); }, D = null, key = null, raw = null, tok = null, tokReady = null, etag = "", sel = "gate", lang = "en", PEND = [];
  var OWNER = /github\.io$/.test(location.hostname) ? location.hostname.split(".")[0] : "local", REPO = "liame", TEST = OWNER === "local";
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }, del: function (k) { try { localStorage.removeItem(k); } catch (e) {} } };
  lang = store.get("liame-lang") || "en"; try { PEND = JSON.parse(store.get("liame-pending") || "[]"); } catch (e) {}
  var W = {
    role: ["looks after your emails", "chăm sóc email của bạn"], office: ["Office", "Văn phòng"], chat: ["Chat", "Trò chuyện"],
    list: ["Who gets it", "Gửi cho ai"], check: ["Check the email", "Kiểm tra email"], post: ["Send", "Gửi đi"], gate: ["Gmail's door", "Cửa Gmail"], shop: ["Someone buys", "Khách mua"], bird: ["Postcard, who writes the emails", "Postcard, người viết email"],
    flow: ["How an email reaches your customer", "Một email đến tay khách như thế nào"], todo: ["Waiting for you", "Đang chờ bạn"], trust: ["Does Gmail trust us?", "Gmail có tin mình không?"],
    trust2: ["Out of 100 Gmail people we email in a week, how many open. The goal is 25.", "Cứ 100 người dùng Gmail nhận email trong tuần, bao nhiêu người mở. Mục tiêu là 25."],
    road: ["The way back", "Đường hồi phục"], road2: ["We write to more people only when Gmail trusts us again.", "Chỉ gửi rộng hơn khi Gmail tin mình trở lại."],
    day: ["Liame's day", "Một ngày của Liame"], day2: ["Vietnam time. A filled dot is a check that's done. From 10PM to 9AM Liame works quietly and asks you nothing.", "Giờ Việt Nam. Chấm đặc là lượt kiểm tra đã xong. Từ 22:00 đến 9:00 Liame làm việc yên lặng và không hỏi gì bạn."],
    diary: ["Diary", "Nhật ký"], nums: ["See the numbers", "Xem con số"], goal: ["Goal: 25", "Mục tiêu: 25"], week: ["Week of ", "Tuần "],
    legend: ["Each letter is 1 in 100 Gmail people we emailed in the last 7 days. Gold letters were opened. Tap anything in the room.", "Mỗi lá thư là 1 trong 100 người dùng Gmail nhận email 7 ngày qua. Thư vàng là thư được mở. Chạm vào bất kỳ góc nào trong phòng."],
    opened: ["Opened: ", "Đã mở: "], shut: ["Not opened: ", "Chưa mở: "], people: ["people", "người"], today: ["today", "hôm nay"], tomorrow: ["tomorrow", "ngày mai"], now: ["now", "bây giờ"], email: ["email goes out", "gửi email"],
    s_work: ["Checking Klaviyo now", "Đang kiểm tra Klaviyo"], s_reply: ["Reading your message", "Đang đọc tin nhắn của bạn"], s_rest: ["Last check {a}. Next check {b}.", "Kiểm tra lúc {a}. Lượt tới {b}."], s_short: ["Next check {b}", "Lượt tới {b}"], s_night: ["Night shift. No questions until 9AM.", "Ca đêm. Không hỏi gì đến 9:00."],
    c_here: ["Here now. Usually answers in two or three minutes.", "Đang ở đây. Thường trả lời sau 2–3 phút."], c_away: ["Away from the desk. Will answer at the {b} check.", "Đang vắng. Sẽ trả lời ở lượt {b}."], c_night: ["Night shift. Sleep well, the morning brief is ready by 9AM.", "Ca đêm. Bạn ngủ ngon, tóm tắt sáng sẽ có trước 9:00."],
    box: ["Write to Liame…", "Nhắn cho Liame…"], send: ["Send", "Gửi"], sending: ["Sending…", "Đang gửi…"], sent: ["Sent. Reaching Liame…", "Đã gửi, đang chuyển đến Liame…"], got: ["Liame got it", "Liame đã nhận"], fail: ["Not sent. Tap to try again.", "Chưa gửi được. Chạm để thử lại."],
    fine: ["Liame can answer and prepare here. Before anything in Klaviyo is sent or changed, you confirm it once in the Claude app.", "Tại đây Liame trả lời và chuẩn bị. Trước khi gửi hoặc sửa gì trong Klaviyo, bạn xác nhận một lần trong app Claude."],
    nokey: ["Chat can't connect on this device right now. Everything else is up to date.", "Chat chưa kết nối được trên thiết bị này. Phần còn lại vẫn cập nhật."],
    soon: ["The chat opens as soon as you give one permission. Until then, answer in the Claude app.", "Khung chat sẽ mở ngay khi bạn cấp một quyền. Trong lúc chờ, bạn trả lời trong app Claude nhé."],
    said: ["You said: ", "Bạn đã chọn: "], none: ["Nothing. Enjoy your day.", "Không có gì. Chúc bạn một ngày vui."],
    q1: ["What did you find today?", "Hôm nay bạn thấy gì?"], q2: ["What happens next?", "Tiếp theo là gì?"], q3: ["Explain it more simply", "Giải thích đơn giản hơn"],
    dayn: [["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ["CN", "T2", "T3", "T4", "T5", "T6", "T7"]], old: ["This page last heard from Liame at {a}.", "Lần cuối trang này nhận tin từ Liame: {a}."]
  };
  var w = function (k, o) { var s = W[k][lang === "vi" ? 1 : 0]; if (o) Object.keys(o).forEach(function (x) { s = s.replace("{" + x + "}", o[x]); }); return s; };
  var T = function (o) { return o == null ? "" : typeof o === "string" ? o : o[lang] || o.en || ""; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var vn = function (t) { return new Date((t ? Date.parse(t) : Date.now()) + 7 * 36e5); }, p2 = function (n) { return (n < 10 ? "0" : "") + n; };
  var hm = function (t) { var d = vn(t); return p2(d.getUTCHours()) + ":" + p2(d.getUTCMinutes()); }, dayOf = function (t) { return vn(t).toISOString().slice(0, 10); };
  var when = function (t) { var diff = Math.round((Date.parse(dayOf(t)) - Date.parse(dayOf())) / 864e5), d = vn(t); return hm(t) + (diff === 0 ? "" : diff === 1 ? " " + w("tomorrow") : " " + W.dayn[lang === "vi" ? 1 : 0][d.getUTCDay()] + " " + d.getUTCDate() + "/" + (d.getUTCMonth() + 1)); };
  var night = function () { var h = vn().getUTCHours(); return h >= 22 || h < 9; }, here = function () { return D && D.beat && Date.now() - Date.parse(D.beat) < 13 * 6e4; };
  var num = function (n) { return Number(n || 0).toLocaleString("en-US"); };

  /* ---------- the lock: same key as Postcard, so a device that remembers Postcard opens this too ---------- */
  var b64 = function (s) { return Uint8Array.from(atob(s.replace(/\s/g, "")), function (c) { return c.charCodeAt(0); }); };
  var openBox = function (b, k) { return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(b.iv) }, k, b64(b.ct)).then(function (x) { return JSON.parse(new TextDecoder().decode(x)); }); };
  var derive = function (pass, b) { return crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveKey"]).then(function (k) { return crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(b.salt), iterations: b.iter, hash: "SHA-256" }, k, { name: "AES-GCM", length: 256 }, true, ["decrypt"]); }); };

  /* ---------- live data ---------- */
  var fetchBox = function () {
    if (TEST) return fetch("office.json?" + Date.now()).then(function (r) { return r.json(); });
    var h = { Accept: "application/vnd.github.raw+json" }; if (tok) h.Authorization = "Bearer " + tok.token; if (etag) h["If-None-Match"] = etag;
    return fetch("https://api.github.com/repos/" + OWNER + "/" + REPO + "/contents/office.json?ref=live", { headers: h, cache: "no-store" }).then(function (r) {
      if (r.status === 304) return null;
      if (!r.ok) throw r.status; etag = r.headers.get("ETag") || ""; return r.json();
    }).catch(function () { return fetch("https://raw.githubusercontent.com/" + OWNER + "/" + REPO + "/live/office.json?" + Math.floor(Date.now() / 6e4), { cache: "no-store" }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }); });
  };
  var getToken = function () { return fetch(TEST ? "postcard-index.json" : "../postcard/data/index.json").then(function (r) { return r.json(); }).then(function (b) { return openBox(b, key); }).then(function (x) { var s = (x.hub || {}).save; if (s && s.token) tok = { token: s.token, url: s.url, ws: s.ws }; }).catch(function () {}).then(function () { chatState(); }); };
  var V = ((document.querySelector('script[src*="office.js"]') || {}).src || "").split("v=")[1] || "", fresh = function () {
    if (!D.page || D.page === V || $("box").value || PEND.some(function (m) { return m.st === "sending"; })) return;
    try { if (Date.now() - (+sessionStorage.getItem("liame-fresh") || 0) < 12e4) return; sessionStorage.setItem("liame-fresh", Date.now()); } catch (e) { return; }
    location.reload();
  };
  var timer = null, poll = function () {
    clearTimeout(timer);
    fetchBox().then(function (b) { return b && openBox(b, key).then(function (d) { if (!D || d.at >= D.at) { D = d; fresh(); paint(); } }); }).catch(function () {}).then(function () {
      var fast = PEND.length || (D && D.mode !== "between"); timer = setTimeout(poll, document.hidden ? 12e4 : !tok && !TEST ? 7e4 : fast ? 4000 : 9000);
    });
  };
  document.addEventListener("visibilitychange", function () { if (!document.hidden && D) poll(); });

  /* ---------- chat ---------- */
  var keep = function () { store.set("liame-pending", JSON.stringify(PEND)); };
  var post = function (m) {
    m.st = "sending"; m.why = ""; msgs();
    (tokReady || Promise.resolve()).then(function () { return tok || getToken(); }).then(function () { if (tok) push(m); else { m.st = "fail"; m.why = "key"; keep(); msgs(); } });
  };
  var push = function (m) {
    var body = btoa(unescape(encodeURIComponent(JSON.stringify({ op: "liame", id: m.id, text: m.text, re: m.re || "" }))));
    fetch(tok.url, { method: "POST", headers: { Authorization: "Bearer " + tok.token, Accept: "application/vnd.github+json", "Content-Type": "application/json" }, body: JSON.stringify({ ref: "main", inputs: { ws: tok.ws, mode: "hub", payload: body } }) })
      .then(function (r) { m.st = r.status === 204 ? "sent" : "fail"; m.why = r.status === 204 ? "" : String(r.status); }, function () { m.st = "fail"; m.why = "net"; }).then(function () { keep(); msgs(); poll(); });
  };
  var say = function (text, re) { text = text.trim(); if (!text) return; var m = { id: Date.now() + "-" + (Math.random().toString(36) + "000000").slice(2, 8), who: "you", at: new Date().toISOString(), text: text, re: re || "" }; PEND.push(m); keep(); post(m); if (re) todo(); if (innerWidth <= 900) tab("chat"); };
  var answered = function (k) { var p = PEND.filter(function (m) { return m.re === k; })[0]; return p && p.text; };
  var opts = function (a, done) { return done || !D.chat_open ? "" : '<div class="opts">' + a.options.map(function (o, i) { return '<button class="btn' + (i ? " line" : "") + '" data-ans="' + esc(a.key) + '" data-t="' + esc(T(o)) + '">' + esc(T(o)) + "</button>"; }).join("") + "</div>"; };
  function msgs() {
    var box = $("msgs"), end = box.scrollHeight - box.scrollTop - box.clientHeight < 90, ids = {}; D.chat.forEach(function (m) { ids[m.id] = 1; });
    var n = PEND.length; PEND = PEND.filter(function (m) { return !ids[m.id]; }); if (n !== PEND.length) keep();
    var all = D.chat.concat(PEND), h = "", lastL = -1; all.forEach(function (m, i) { if (m.who === "liame") lastL = i; });
    all.forEach(function (m, i) {
      var nx = all[i + 1], you = m.who === "you"; h += '<div class="m ' + (you ? "you" : "") + '">' + esc(T(m.text)) + "</div>"; if (m.ask) h += opts(m.ask, m.answered || answered(m.ask.key));
      if (!nx || nx.who !== m.who || m.st) h += m.st === "fail" ? '<button class="meta you" style="border:0;background:none;color:var(--clay)" data-retry="' + m.id + '">' + w("fail") + (m.why ? " (" + esc(m.why) + ")" : "") + "</button>" : '<div class="meta ' + (you ? "you" : "") + '">' + (m.st ? w(m.st) : when(m.at) + (you && i > lastL ? " · " + w("got") : "")) + "</div>";
    });
    if (all.length && all[all.length - 1].who === "you" && D.mode === "replying" && here()) h += '<div class="m typing"><i></i><i></i><i></i></div>';
    if (box.dataset.h !== h) { box.innerHTML = h; box.dataset.h = h; if (end || PEND.length) box.scrollTop = box.scrollHeight; }
    chips(); var un = D.chat.filter(function (m) { return m.who === "liame" && m.id > (store.get("liame-read") || ""); }).length, vis = innerWidth > 900 || document.body.dataset.tab === "chat";
    if (vis && !document.hidden && un) { store.set("liame-read", D.chat.filter(function (m) { return m.who === "liame"; }).pop().id); un = 0; }
    document.title = (un ? "(" + un + ") " : "") + "Liame · The post office"; document.querySelector("button[data-tab=chat]").textContent = w("chat") + (un ? " (" + un + ")" : "");
  }
  function chatState() { if (!D) return; $("chatstate").textContent = !D.chat_open ? w("s_rest", { a: when(D.checked_at), b: when(D.next_at) }) : night() ? w("c_night") : here() ? w("c_here") : w("c_away", { b: when(D.next_at) }); var ok = !!tok && D.chat_open; $("box").disabled = $("sendbtn").disabled = !ok; $("fine").textContent = !D.chat_open ? w("soon") : ok || !chatState.tried ? w("fine") : w("nokey"); chatState.tried = true; chips(); }
  function chips() { var l = D.chat[D.chat.length - 1], n = $("chips").hidden; $("chips").hidden = !tok || !D.chat_open || PEND.length > 0 || !!(l && l.ask && !l.answered); if (n !== $("chips").hidden) $("msgs").scrollTop = 1e6; }

  /* ---------- the page ---------- */
  function paint() {
    document.documentElement.lang = lang; var N = D.nums, un = 100 - Math.round(N.gmail_pct), sq = night();
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    $("t-role").textContent = w("role"); [["flow"], ["todo"], ["trust"], ["road"], ["day"], ["diary"]].forEach(function (k) { $("h-" + k[0]).textContent = w(k[0]); });
    $("s-trust").textContent = w("trust2"); $("s-road").textContent = w("road2"); $("s-day").textContent = w("day2"); $("d-nums").textContent = w("nums"); $("legend").textContent = w("legend");
    $("box").placeholder = $("l-box").textContent = w("box"); $("sendbtn").textContent = w("send"); document.querySelector("button[data-tab=office]").textContent = w("office");
    $("chips").innerHTML = ["q1", "q2", "q3"].map(function (k) { return "<button>" + w(k) + "</button>"; }).join("");
    Scene.labels({ list: w("list"), check: w("check"), post: w("post"), gate: w("gate"), shop: w("shop"), bird: w("bird"), _when: D.send && D.send.when && Date.parse(D.send.when) > Date.now() ? when(D.send.when) : "—", _opened: w("opened") + Math.round(N.gmail_pct), _shut: w("shut") + un });
    var m0 = Scene.mode; Scene.mode = D.mode + (D.step ? D.step.at : ""); Scene.set({ mode: D.mode, pct: N.gmail_pct, quiet: sq });
    if (m0 !== undefined && m0 !== Scene.mode) { if (D.mode === "working" && D.step) Scene.go(D.step.at, true); else if (D.mode === "replying") Scene.go("front", true); else Scene.release(); } else if (m0 === undefined && D.mode === "working" && D.step) Scene.go(D.step.at, true);
    status(); flow(); todo(); chart(); road(); day(); chatState(); msgs(); bubble();
    $("diary").innerHTML = D.diary.slice(-8).reverse().map(function (x) { return "<li><time>" + when(x.at) + "</time><span>" + esc(T(x.text)) + "</span></li>"; }).join("");
  }
  function status() {
    var v = vn(), W2 = W.dayn[lang === "vi" ? 1 : 0]; $("clock").innerHTML = '<span class="d">' + W2[v.getUTCDay()] + " " + v.getUTCDate() + "/" + (v.getUTCMonth() + 1) + " · </span>" + hm();
    var late = Date.now() - Date.parse(D.at) > 5 * 36e5, busy = D.mode !== "between" && here() || D.mode === "working";
    if (late) busy = false; $("status").innerHTML = '<i class="dot ' + (late ? "off" : busy ? "busy" : "") + '"></i>' + (late ? w("old", { a: when(D.at) }) : D.mode === "working" ? w("s_work") : D.mode === "replying" ? w("s_reply") : night() ? w("s_night") : innerWidth < 600 ? w("s_short", { b: when(D.next_at) }) : w("s_rest", { a: when(D.checked_at), b: when(D.next_at) }));
  }
  function flow() {
    $("flow").innerHTML = ["list", "check", "post", "gate", "shop"].map(function (k) { var s = D.stations[k]; return '<button class="node ' + (sel === k ? "sel" : "") + '" data-st="' + k + '"><span class="q">' + w(k) + '</span><span class="n">' + esc(T(s.n)) + '</span><span class="u">' + esc(T(s.u)) + '</span><span class="mark ' + s.mark + '">' + esc(T(s.word)) + "</span></button>"; }).join("");
    var s = D.stations[sel]; $("flowmore").innerHTML = "<p>" + esc(T(s.say)) + "</p>" + (s.next ? "<p>" + esc(T(s.next)) + "</p>" : "");
  }
  function todo() {
    var open = D.todo.filter(function (t) { return t.state !== "done"; });
    $("todo").innerHTML = open.map(function (t) { var a = t.answered || (t.ask && answered(t.ask.key)); return '<div class="task"><div><b>' + esc(T(t.title)) + "</b><p>" + esc(T(t.why)) + '</p></div><div class="acts">' + (a ? '<span class="said">' + w("said") + esc(a) + "</span>" : opts(t.ask, false)) + "</div></div>"; }).join("") || '<p class="sub">' + w("none") + "</p>";
  }
  function road() { $("road").innerHTML = D.road.map(function (x, i) { return '<li data-n="' + (i + 1) + '" class="' + x.state + '"><b>' + esc(T(x.title)) + "</b><span>" + esc(T(x.text)) + "</span></li>"; }).join(""); }
  function chart() {
    var R = D.reach, WD = Math.max(300, $("chart").clientWidth || 560), H = 230, l = 30, rr = 34, t = 14, b = 28, X = function (i) { return l + i * (WD - l - rr) / (R.length - 1); }, Y = function (v) { return t + (60 - v) * (H - t - b) / 60; }, o = "", mon = "";
    [0, 20, 40, 60].forEach(function (v) { o += '<line x1="' + l + '" x2="' + (WD - rr) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="#E3DFD6"/><text x="' + (l - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="12" fill="#6F6B61">' + v + "</text>"; });
    R.forEach(function (p, i) { var m = p.week.split(" ")[0]; if (m !== mon) { mon = m; o += '<text x="' + X(i) + '" y="' + (H - 6) + '" font-size="12" fill="#6F6B61">' + (lang === "vi" ? "Th" + ("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ").indexOf(m) + 1) : m) + "</text>"; } });
    o += '<line x1="' + l + '" x2="' + (WD - rr) + '" y1="' + Y(25) + '" y2="' + Y(25) + '" stroke="#252525" stroke-width="1.5" stroke-dasharray="5 5"/><text x="' + (WD - rr) + '" y="' + (Y(25) - 8) + '" text-anchor="end" font-size="13" font-weight="700" fill="#252525">' + w("goal") + "</text>";
    o += '<polyline fill="none" stroke="#9A4A3A" stroke-width="2.5" stroke-linejoin="round" points="' + R.map(function (p, i) { return X(i).toFixed(1) + "," + Y(p.pct).toFixed(1); }).join(" ") + '"/>'; var e = R[R.length - 1];
    o += '<g id="cur" visibility="hidden"><line y1="' + t + '" y2="' + (H - b) + '" stroke="#716A56"/><circle r="5" fill="#9A4A3A" stroke="#F8F7F2" stroke-width="2"/></g><circle cx="' + X(R.length - 1) + '" cy="' + Y(e.pct) + '" r="5" fill="#9A4A3A" stroke="#F8F7F2" stroke-width="2"/><text x="' + (X(R.length - 1) + 9) + '" y="' + (Y(e.pct) + 5) + '" font-size="16" font-weight="800" fill="#252525">' + Math.round(e.pct) + "</text>";
    $("chart").innerHTML = '<svg viewBox="0 0 ' + WD + " " + H + '" height="' + H + '" role="img" aria-label="' + w("trust2") + '">' + o + '<rect x="0" y="0" width="' + WD + '" height="' + H + '" fill="transparent"/></svg><div class="tip" hidden></div>';
    var tip = $("chart").querySelector(".tip"), cur = $("chart").querySelector("#cur"), s = $("chart").querySelector("svg");
    s.onpointermove = function (ev) { var q = s.getBoundingClientRect(), i = Math.max(0, Math.min(R.length - 1, Math.round(((ev.clientX - q.left) * WD / q.width - l) / (WD - l - rr) * (R.length - 1)))); tip.hidden = false; tip.textContent = w("week") + R[i].week + ": " + Math.round(R[i].pct) + " / 100"; tip.style.left = Math.max(70, Math.min(q.width - 70, X(i) * q.width / WD)) + "px"; tip.style.top = Y(R[i].pct) + "px"; cur.setAttribute("visibility", "visible"); cur.firstChild.setAttribute("x1", X(i)); cur.firstChild.setAttribute("x2", X(i)); cur.lastChild.setAttribute("cx", X(i)); cur.lastChild.setAttribute("cy", Y(R[i].pct)); };
    s.onpointerleave = function () { tip.hidden = true; cur.setAttribute("visibility", "hidden"); };
    $("numtable").innerHTML = "<table>" + R.slice().reverse().map(function (p) { return "<tr><td>" + p.week + "</td><td>" + p.pct + " / 100</td></tr>"; }).join("") + "</table>";
  }
  function day() {
    var WD = Math.max(620, $("day").clientWidth || 800), X = function (h) { return 14 + h * (WD - 28) / 24; }, o = "", v = vn(), h = v.getUTCHours() + v.getUTCMinutes() / 60;
    [[0, 9], [22, 24]].forEach(function (q) { o += '<rect x="' + X(q[0]) + '" y="34" width="' + (X(q[1]) - X(q[0])) + '" height="34" fill="#2C332F"/>'; }); o += '<rect x="' + X(9) + '" y="34" width="' + (X(22) - X(9)) + '" height="34" fill="#EADFC6"/>';
    o += '<path d="M' + (X(3) + 5) + ' 43a9 9 0 1 0 5 15 11 11 0 0 1-5-15Z" fill="#F0D48F"/>';
    D.rounds.forEach(function (r) { var dk = r < 9 || r >= 22, past = (D.ran || []).some(function (t) { var q = vn(t); return dayOf(t) === dayOf() && Math.abs(q.getUTCHours() + q.getUTCMinutes() / 60 - r) < 1.4; }); o += '<circle cx="' + X(r) + '" cy="51" r="7" fill="' + (past ? (dk ? "#F8F7F2" : "#2C332F") : "none") + '" stroke="' + (dk ? "#F8F7F2" : "#2C332F") + '" stroke-width="2"/><text x="' + X(r) + '" y="88" text-anchor="middle" font-size="13" fill="#505655">' + p2(r) + ":00</text>"; });
    if (D.send && D.send.when && Date.parse(D.send.when) > Date.now()) { var sh = vn(D.send.when).getUTCHours() + vn(D.send.when).getUTCMinutes() / 60; o += '<g transform="translate(' + (X(sh) - 13) + ' 42)"><rect width="26" height="18" fill="#C39A4C"/><path d="M0 0l13 10L26 0" fill="none" stroke="#252525" stroke-width="1.6"/></g><text x="' + Math.min(X(sh), WD - 4) + '" y="108" text-anchor="end" font-size="13" font-weight="700" fill="#252525">' + when(D.send.when) + ": " + w("email") + "</text>"; }
    o += '<line x1="' + X(h) + '" x2="' + X(h) + '" y1="26" y2="74" stroke="#9A4A3A" stroke-width="3"/><text x="' + Math.max(28, Math.min(WD - 34, X(h))) + '" y="18" text-anchor="middle" font-size="14" font-weight="700" fill="#9A4A3A">' + hm() + "</text>";
    $("day").innerHTML = '<svg viewBox="0 0 ' + WD + ' 114" height="114" role="img" aria-label="' + w("day2") + '">' + o + "</svg>";
  }

  /* ---------- what Liame says in the room ---------- */
  var at = null, bub = "";
  function bubble() {
    var el = $("bubble"), t = !D || !at ? "" : D.mode === "working" && D.step ? T(D.step.say) : D.mode === "replying" ? w("s_reply") + "…" : at === "front" ? "" : T(D.stations[at] && (night() ? D.stations[at].short || D.stations[at].say : D.stations[at].say));
    if (!t) { el.classList.remove("on"); return; } $("bubbletext").textContent = t; var x = Scene.x() * 100, W1 = el.parentNode.clientWidth, half = el.offsetWidth / 2 / W1 * 100 + 1, c = Math.max(half, Math.min(100 - half, x));
    el.style.left = c + "%"; el.style.top = "61%"; el.style.setProperty("--tail", 50 + (x - c) / (half * 2) * 100 + "%"); el.classList.add("on");
    if (innerWidth <= 900 && !pan.t) { var p = $("pan"); p.scrollTo({ left: x / 100 * p.scrollWidth - p.clientWidth / 2, behavior: "smooth" }); }
  }
  var pan = { t: 0 };
  var pick = function (k) { if (k === "bird") { sel = "check"; Scene.go("post"); $("flowmore").innerHTML = ""; flow(); $("flowmore").innerHTML = "<p>" + esc(T(D.stations.bird.say)) + "</p>"; Scene.select("bird"); return; } sel = k; flow(); Scene.select(k); if (D.mode === "between") Scene.go(k); };
  function tab(t) { document.body.dataset.tab = t; document.querySelectorAll("[data-tab]").forEach(function (b) { if (b.tagName === "BUTTON") b.classList.toggle("on", b.dataset.tab === t); }); if (t === "chat") { msgs(); $("msgs").scrollTop = 1e6; } else { chart(); day(); } scrollTo(0, 0); }
  function begin() {
    $("lock").hidden = true; $("app").hidden = false; tab("office");
    Scene.start($("scene"), { pick: pick, arrive: function (k) { at = k; bubble(); if (D.mode === "between" && ORDER.indexOf(k) >= 0 && !begin.touched) { sel = k; flow(); } }, leave: function () { at = null; bubble(); } });
    paint(); $("msgs").scrollTop = 1e6; var left = PEND.filter(function (m) { var age = Date.now() - Date.parse(m.at); return age < 864e5 && (m.st !== "sent" || age > 6e5); }); tokReady = getToken(); left.forEach(post); tokReady.then(poll); setInterval(function () { status(); chatState(); }, 15000); setInterval(day, 60000);
  }
  var ORDER = ["list", "check", "post", "gate", "shop"];
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.lang) { lang = b.dataset.lang; store.set("liame-lang", lang); paint(); } else if (b.dataset.st) { begin.touched = true; pick(b.dataset.st); } else if (b.dataset.ans) say(b.dataset.t, b.dataset.ans); else if (b.dataset.tab) tab(b.dataset.tab);
    else if (b.dataset.retry) post(PEND.filter(function (m) { return m.id === b.dataset.retry; })[0]); else if (b.parentNode === $("chips")) say(b.textContent);
  });
  $("sendform").addEventListener("submit", function (e) { e.preventDefault(); say($("box").value); $("box").value = ""; $("box").style.height = ""; });
  $("box").addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("sendform").requestSubmit(); } });
  $("box").addEventListener("input", function () { this.style.height = "auto"; this.style.height = Math.min(130, this.scrollHeight + 2) + "px"; });
  $("pan").addEventListener("pointerdown", function () { pan.t = 1; setTimeout(function () { pan.t = 0; }, 20000); });
  var rz; addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { if (D) { chart(); day(); bubble(); } }, 150); });
  $("lockform").addEventListener("submit", function (e) {
    e.preventDefault(); $("lockerr").textContent = "";
    (raw ? Promise.resolve(raw) : fetchBox()).then(function (b) { raw = b; return derive($("pw").value, b); }).then(function (k) { return openBox(raw, k).then(function (d) { key = k; D = d; if ($("keep").checked) crypto.subtle.exportKey("raw", k).then(function (x) { store.set("postcard-key", btoa(String.fromCharCode.apply(null, new Uint8Array(x)))); }); setTimeout(begin, 0); }); })
      .catch(function (er) { $("lockerr").textContent = er && er.name === "OperationError" ? "That password doesn't match. / Sai mật khẩu." : "Can't reach the office. Check your internet and try again."; });
  });
  var saved = store.get("postcard-key");
  fetchBox().then(function (b) { raw = b; if (!saved) throw 0; return crypto.subtle.importKey("raw", b64(saved), { name: "AES-GCM" }, true, ["decrypt"]).then(function (k) { return openBox(b, k).then(function (d) { key = k; D = d; setTimeout(begin, 0); }); }); }).catch(function () { $("lock").hidden = false; $("pw").focus(); });
})();
