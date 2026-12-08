/* Greer Janitorial Service: fills pages from data.js and runs the forms. */
(function () {
  "use strict";
  var G = window.GREER || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  function telHref(p) { return "tel:" + String(p).replace(/[^0-9+]/g, ""); }

  // Simple text fields
  $$("[data-f]").forEach(function (n) {
    var v = G[n.getAttribute("data-f")];
    if (v) { n.textContent = v; n.hidden = false; } else if (n.hasAttribute("hidden")) { n.hidden = true; }
  });

  // Contact lines
  $$("[data-contact]").forEach(function (n) {
    n.textContent = "";
    var parts = [];
    if (G.phone) parts.push(el("a", { href: telHref(G.phone) }, G.phone));
    if (G.email) parts.push(el("a", { href: "mailto:" + G.email }, G.email));
    if (G.address) parts.push(el("span", {}, G.address));
    if (!parts.length) { n.textContent = "Phone and email coming soon."; return; }
    parts.forEach(function (p, i) { if (i) n.appendChild(document.createTextNode("  |  ")); n.appendChild(p); });
  });
  $$("[data-social]").forEach(function (n) {
    [["facebook", "Facebook"], ["instagram", "Instagram"], ["linkedin", "LinkedIn"]].forEach(function (s) {
      if (G[s[0]]) { if (n.childNodes.length) n.appendChild(document.createTextNode("  ")); n.appendChild(el("a", { href: G[s[0]], rel: "noopener" }, s[1])); }
    });
    if (!n.childNodes.length) n.hidden = true;
  });

  // Services and building types
  $$("[data-services]").forEach(function (ul) {
    (G.services || []).forEach(function (s) {
      var li = el("li"); li.appendChild(el("strong", {}, s.name));
      if (s.detail) li.appendChild(el("span", {}, s.detail));
      ul.appendChild(li);
    });
    if (!ul.children.length) ul.hidden = true;
  });
  $$("[data-types]").forEach(function (ul) {
    (G.buildingTypes || []).forEach(function (t) { ul.appendChild(el("li", {}, t)); });
    ul.hidden = !ul.children.length;
  });

  // Contract tracks
  $$("[data-tracks]").forEach(function (box) {
    var t = G.tracks || {};
    [["general", "c-blue"], ["certified", "c-green"]].forEach(function (k) {
      var d = t[k[0]]; if (!d) return;
      var card = el("div", { "class": "track " + k[1] });
      card.appendChild(el("h3", {}, d.title));
      card.appendChild(el("p", {}, d.who));
      var ul = el("ul");
      (d.bullets || []).forEach(function (b) { ul.appendChild(el("li", {}, b)); });
      card.appendChild(ul);
      box.appendChild(card);
    });
  });

  // Certification levels
  var C = G.cert || {};
  var colors = ["c-green", "c-yellow", "c-red"];
  $$("[data-levels]").forEach(function (box) {
    (C.levels || []).forEach(function (L, i) {
      var art = el("article", { "class": "level " + colors[i % 3] });
      var h = el("h2"); h.appendChild(el("span", { "class": "step" }, String(i + 2)));
      h.appendChild(document.createTextNode(L.level + " Certified Cleaning Technician"));
      art.appendChild(h);
      var dl = el("dl");
      [["Covers", L.covers], ["You need", L.needs], ["Format", L.format]].forEach(function (r) {
        if (!r[1]) return; dl.appendChild(el("dt", {}, r[0])); dl.appendChild(el("dd", {}, r[1]));
      });
      art.appendChild(dl);
      box.appendChild(art);
    });
  });
  $$("[data-validity]").forEach(function (n) { n.textContent = C.validity || ""; n.hidden = !C.validity; });
  $$("[data-certlink]").forEach(function (a) { if (C.url) a.href = C.url; });

  // Mobile menu
  var btn = $(".menu"), nav = $("#nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
    });
  }

  // Forms: open the visitor's email app with everything filled in, addressed to Greer.
  $$("form[data-form]").forEach(function (form) {
    var kind = form.getAttribute("data-form");
    var msg = $(".form-msg", form);
    var certOnly = $(".cert-only", form);
    function syncTrack() {
      var t = form.querySelector("input[name=track]:checked");
      if (certOnly) certOnly.hidden = !(t && /Certified/.test(t.value));
    }
    var pre = new URLSearchParams(location.search).get("track");
    if (pre === "certified") { var r = form.querySelector("input[value='Certified Cleaning Technician']"); if (r) r.checked = true; }
    $$("input[name=track]", form).forEach(function (r) { r.addEventListener("change", syncTrack); });
    syncTrack();

    if (!G.email) {
      var b = $("button[type=submit]", form);
      b.disabled = true;
      msg.textContent = G.phone ? "Online requests are coming soon. For now, call or text " + G.phone + "." : "Online requests are coming soon.";
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!G.email) return;
      var bad = $$("[required]", form).filter(function (f) { return f.type === "checkbox" ? !f.checked : !String(f.value).trim(); });
      $$("[aria-invalid]", form).forEach(function (f) { f.removeAttribute("aria-invalid"); });
      if (bad.length) {
        bad.forEach(function (f) { f.setAttribute("aria-invalid", "true"); });
        msg.textContent = "Fill in the highlighted fields, then send again.";
        bad[0].focus();
        return;
      }
      var lines = [], fd = new FormData(form);
      fd.forEach(function (v, k) { if (k !== "agree" && String(v).trim()) lines.push(k.charAt(0).toUpperCase() + k.slice(1) + ": " + v); });
      var subject = kind === "join" ? "Application: " + (fd.get("track") || "") + " - " + fd.get("name") : "Quote request: " + fd.get("business");
      location.href = "mailto:" + G.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      msg.textContent = "Your email app should open with everything filled in. Press Send there to finish." + (G.phone ? " No email app? Call or text " + G.phone + "." : "");
    });
  });
})();
