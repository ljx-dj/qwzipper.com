/* ============ Products page rendering ============ */
function currentLang() {
  return localStorage.getItem("qianwei_lang") || "zh";
}
function tt(key) {
  var dict = I18N[currentLang()] || I18N.zh;
  return dict[key] != null ? dict[key] : (I18N.zh[key] != null ? I18N.zh[key] : key);
}

function renderProducts() {
  var content = document.getElementById("productContent");
  if (!content) return;
  var lang = currentLang();
  var html = "";
  PRODUCTS.forEach(function (p, idx) {
    var imgs = p.imgs
      .map(function (src, i) {
        return '<img src="assets/images/' + src + '" alt="' + tt(p.catKey) + (i + 1) + '" loading="lazy">';
      })
      .join("");
    var specBlock = p.specKey
      ? '<div class="box"><h4><span class="dot"></span>' + tt("products.spec") + '</h4><p style="font-size:14px;color:var(--gray);">' + tt(p.specKey) + "</p></div>"
      : "";
    var feats = p.features.map(function (k) { return "<li>" + tt(k) + "</li>"; }).join("");
    html +=
      '<section class="product-block" id="prod-' + p.id + '">' +
        '<div class="product-block-head">' +
          '<div>' +
            '<h2><span class="idx">' + (idx + 1) + "</span>" + tt(p.catKey) + "</h2>" +
            '<div class="tagline">' + tt(p.tag) + "</div>" +
          "</div>" +
          '<div class="sizes"><b>' + tt("products.spec") + ":</b> " + (p.specKey ? tt(p.specKey) : "—") + "</div>" +
        "</div>" +
        '<div class="product-gallery">' + imgs + "</div>" +
        '<div class="product-desc">' +
          '<div class="box"><h4><span class="dot"></span>' + tt("products.intro") + '</h4><p style="font-size:14.5px;color:var(--gray);">' + tt(p.summary) + "</p></div>" +
          '<div class="box"><h4><span class="dot"></span>' + tt("products.features") + "</h4><ul>" + feats + "</ul></div>" +
          '<div class="box"><h4><span class="dot"></span>' + tt("products.apply") + '</h4><p style="font-size:14px;color:var(--gray);">' + tt(p.applyKey) + "</p></div>" +
          (specBlock || '<div class="box"><h4><span class="dot"></span>' + tt("products.custom.t") + '</h4><p style="font-size:14px;color:var(--gray);">' + tt("products.custom.d") + "</p></div>") +
        "</div>" +
      "</section>";
  });
  content.innerHTML = html;

  // sidebar links
  var sidebar = document.getElementById("productSidebar");
  if (sidebar) {
    var links = "";
    PRODUCTS.forEach(function (p, idx) {
      links += '<a href="#prod-' + p.id + '" data-target="prod-' + p.id + '">' +
        '<span>' + (idx + 1) + ".</span> " + tt(p.catKey) + "</a>";
    });
    sidebar.innerHTML = '<h3>' + tt("products.title") + "</h3>" + links;
    bindSidebar();
  }
}

function bindSidebar() {
  var links = document.querySelectorAll('#productSidebar a[data-target]');
  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var el = document.getElementById(a.getAttribute("data-target"));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      links.forEach(function (x) { x.classList.remove("active"); });
      a.classList.add("active");
      history.replaceState(null, "", "#" + a.getAttribute("data-target"));
    });
  });
}

/* scroll-spy to highlight sidebar */
function spyActive() {
  var links = document.querySelectorAll('#productSidebar a[data-target]');
  var pos = window.scrollY + 130;
  var current = null;
  PRODUCTS.forEach(function (p) {
    var el = document.getElementById("prod-" + p.id);
    if (el && el.offsetTop <= pos) current = "prod-" + p.id;
  });
  links.forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("data-target") === current);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderProducts();
  window.addEventListener("scroll", spyActive, { passive: true });
  spyActive();
});
