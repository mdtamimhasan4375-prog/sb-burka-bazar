(function () {
  "use strict";
  var SHOP = window.SHOP, COLLECTIONS = window.COLLECTIONS;

  function waLink(message) {
    return "https://wa.me/" + SHOP.whatsapp + "?text=" + encodeURIComponent(message);
  }
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove("show"); }, 3600);
  }

  /* ---------- Collection cards ---------- */
  var grid = document.getElementById("collectionGrid");
  function renderCollections(filter) {
    grid.innerHTML = "";
    COLLECTIONS.filter(function (c) { return filter === "all" || c.cat === filter; })
      .forEach(function (c) {
        var card = document.createElement("article");
        card.className = "card reveal in";
        var msg = "আসসালামু আলাইকুম, আমি S.B.Burka Bazar-এর \"" + c.bn + "\" (" + c.name + ") সম্পর্কে জানতে চাই। দাম ও available সাইজ/রঙ জানাবেন কি?";
        card.innerHTML =
          '<div class="card-media" data-lightbox="' + c.image + '">' +
            '<img src="' + c.image + '" alt="' + c.bn + '" loading="lazy">' +
            '<span class="card-tag">' + c.tag + "</span></div>" +
          '<div class="card-body">' +
            '<span class="en">' + c.name + "</span><h3>" + c.bn + "</h3>" +
            "<p>" + c.desc + "</p>" +
            '<div class="price-line">💬 দাম জানতে ইনবক্স করুন</div>' +
            '<div class="card-actions">' +
              '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink(msg) + '">WhatsApp-এ জিজ্ঞেস করুন</a>' +
              '<button class="btn btn-soft" data-pick="' + c.id + '">অর্ডার ফর্মে নিন</button>' +
            "</div></div>";
        grid.appendChild(card);
      });
    bindLightbox();
    grid.querySelectorAll("[data-pick]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.getElementById("fCollection").value = b.getAttribute("data-pick");
        document.getElementById("order").scrollIntoView({ behavior: "smooth" });
        toast("কালেকশনটি অর্ডার ফর্মে বসানো হয়েছে ✅");
      });
    });
  }
  renderCollections("all");

  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      renderCollections(chip.getAttribute("data-filter"));
    });
  });

  /* ---------- Gallery ---------- */
  var galleryImages = [
    "images/7249359.jpg", "images/7249737.jpg", "images/8422391.jpg",
    "images/8422405.jpg", "images/19298248.jpg", "images/3625776.jpg",
    "images/8002581.jpg", "images/8487228.jpg", "images/8422394.jpg",
    "images/8526279.jpg"
  ];
  var gal = document.getElementById("galleryGrid");
  galleryImages.forEach(function (src) {
    var fig = document.createElement("figure");
    fig.setAttribute("data-lightbox", src);
    fig.innerHTML = '<img src="' + src + '" alt="বোরকা ও হিজাব স্টাইল" loading="lazy">';
    gal.appendChild(fig);
  });

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  function bindLightbox() {
    document.querySelectorAll("[data-lightbox]").forEach(function (el) {
      if (el._bound) return;
      el._bound = true;
      el.addEventListener("click", function () {
        lightboxImg.src = el.getAttribute("data-lightbox");
        lightbox.hidden = false;
      });
    });
  }
  bindLightbox();
  function closeLightbox() { lightbox.hidden = true; lightboxImg.src = ""; }
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("mainNav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "✕" : "☰";
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      menuBtn.textContent = "☰";
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q"), a = item.querySelector(".faq-a");
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (o) {
        o.classList.remove("open");
        o.querySelector(".faq-a").style.maxHeight = "0px";
      });
      if (!isOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  /* ---------- Order form ---------- */
  var sel = document.getElementById("fCollection");
  sel.innerHTML = '<option value="">— কালেকশন বেছে নিন —</option>' +
    COLLECTIONS.map(function (c) {
      return '<option value="' + c.id + '">' + c.bn + " (" + c.name + ")</option>";
    }).join("");

  document.querySelectorAll("[data-order-type]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.getElementById("fType").value = b.getAttribute("data-order-type");
      document.getElementById("order").scrollIntoView({ behavior: "smooth" });
      toast("পাইকারি অর্ডার ফর্ম তৈরি ✅ তথ্য পূরণ করুন");
    });
  });

  function field(id) { return document.getElementById(id); }
  function setError(inputId, errorId, msg) {
    field(inputId).classList.toggle("invalid", !!msg);
    field(errorId).textContent = msg || "";
    return !msg;
  }
  function validate() {
    var ok = true, firstBad = null;
    function check(inputId, errorId, msg) {
      if (!setError(inputId, errorId, msg)) { ok = false; if (!firstBad) firstBad = field(inputId); }
    }
    check("fCollection", "eCollection", sel.value ? "" : "অনুগ্রহ করে একটি কালেকশন বেছে নিন।");
    var qty = parseInt(field("fQty").value, 10);
    check("fQty", "eQty", (qty >= 1 && qty <= 1000) ? "" : "পরিমাণ ১ থেকে ১০০০ পিসের মধ্যে হতে হবে।");
    check("fName", "eName", field("fName").value.trim().length >= 3 ? "" : "আপনার পুরো নাম লিখুন (কমপক্ষে ৩ অক্ষর)।");
    var phone = field("fPhone").value.replace(/[\s-]/g, "");
    check("fPhone", "ePhone", /^(01[3-9]\d{8}|\+8801[3-9]\d{8})$/.test(phone) ? "" : "সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন 01XXXXXXXXX)।");
    check("fAddress", "eAddress", field("fAddress").value.trim().length >= 10 ? "" : "সম্পূর্ণ ঠিকানা লিখুন (বাসা, এলাকা, জেলা)।");
    if (firstBad) firstBad.focus();
    return ok;
  }
  function buildMessage() {
    var c = COLLECTIONS.filter(function (x) { return x.id === sel.value; })[0];
    var lines = [
      "আসসালামু আলাইকুম, আমি S.B.Burka Bazar থেকে অর্ডার করতে চাই।",
      "————————————",
      "অর্ডারের ধরন: " + field("fType").value,
      "কালেকশন: " + (c ? c.bn + " (" + c.name + ")" : ""),
      "পরিমাণ: " + field("fQty").value + " পিস",
      "সাইজ: " + field("fSize").value
    ];
    if (field("fColour").value.trim()) lines.push("পছন্দের রঙ: " + field("fColour").value.trim());
    lines.push("নাম: " + field("fName").value.trim());
    lines.push("মোবাইল: " + field("fPhone").value.trim());
    lines.push("ঠিকানা: " + field("fAddress").value.trim());
    if (field("fNote").value.trim()) lines.push("নোট: " + field("fNote").value.trim());
    lines.push("————————————");
    lines.push("অনুগ্রহ করে দাম ও ডেলিভারির বিস্তারিত জানাবেন। ধন্যবাদ।");
    return lines.join("\n");
  }
  function showPreview() {
    field("previewText").textContent = buildMessage();
    field("orderPreview").hidden = false;
  }
  field("previewBtn").addEventListener("click", function () {
    if (!validate()) { toast("⚠️ লাল চিহ্নিত ঘরগুলো ঠিক করে পূরণ করুন"); return; }
    showPreview();
    field("orderPreview").scrollIntoView({ behavior: "smooth", block: "center" });
  });
  ["fCollection", "fQty", "fName", "fPhone", "fAddress"].forEach(function (id) {
    field(id).addEventListener("input", function () {
      field(id).classList.remove("invalid");
    });
  });
  field("orderForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) { toast("⚠️ লাল চিহ্নিত ঘরগুলো ঠিক করে পূরণ করুন"); return; }
    showPreview();
    toast("✅ অর্ডার তৈরি! WhatsApp খুলছে — শুধু Send চাপুন");
    window.open(waLink(buildMessage()), "_blank", "noopener");
  });

  /* ---------- Copy phone ---------- */
  document.getElementById("copyPhoneBtn").addEventListener("click", function () {
    var num = SHOP.phoneDisplay;
    function done() { toast("📋 ফোন নম্বর কপি হয়েছে: " + num); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(num).then(done, function () { toast("নম্বরটি হলো: " + num); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = num; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (err) { toast("নম্বরটি হলো: " + num); }
      document.body.removeChild(ta);
    }
  });

  /* ---------- Reveal on scroll + back to top ---------- */
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) {
    if (io) io.observe(el); else el.classList.add("in");
  });
  var backTop = document.getElementById("backTop");
  window.addEventListener("scroll", function () {
    backTop.classList.toggle("show", window.scrollY > 600);
  }, { passive: true });
  backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
