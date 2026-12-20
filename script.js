(function(){
  var WA = "6285857440674";
  function waLink(text){ return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text); }

  var PLANS = [
    { name: "1 GB", price: "Rp5.000" },
    { name: "2 GB", price: "Rp8.000" },
    { name: "3 GB", price: "Rp10.000" },
    { name: "4 GB", price: "Rp13.000" },
    { name: "5 GB", price: "Rp15.000" },
    { name: "6 GB", price: "Rp17.000" },
    { name: "7 GB", price: "Rp20.000" },
    { name: "8 GB", price: "Rp22.000" },
    { name: "9 GB", price: "Rp25.000" },
    { name: "10 GB", price: "Rp27.000" },
    { name: "Unlimited", price: "Rp30.000", best: true },
  ];

  var checkIcon = '<svg class="i" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>';

  function cardHtml(p){
    var feats = [
      (p.name === "Unlimited" ? "Unlimited* RAM" : p.name + " RAM"),
      p.best ? "Priority CPU" : "Shared CPU",
      "NVMe 450GB",
      "Garansi 30 hari"
    ];
    var li = feats.map(function(f){ return "<li>" + checkIcon + f + "</li>"; }).join("");
    var href = waLink("Halo Admin MAEL HOSTING, saya ingin order paket " + p.name);
    return (
      '<div class="plan card' + (p.best ? " best" : "") + '">' +
        '<div class="plan-top"><span class="plan-name">' + p.name + "</span>" + (p.best ? '<span class="tag">Best</span>' : "") + "</div>" +
        '<div class="plan-price">' + p.price + '<small> /30 hari</small></div>' +
        "<ul>" + li + "</ul>" +
        '<a href="' + href + '" target="_blank" rel="noopener" class="btn ' + (p.best ? "btn-primary" : "btn-ghost") + ' btn-sm">Order</a>' +
      "</div>"
    );
  }

  var grid = document.getElementById("pgrid");
  grid.innerHTML = PLANS.map(cardHtml).join("");

  var orderMsg = waLink("Halo Admin MAEL HOSTING, saya ingin order panel");
  document.getElementById("navOrder").href = orderMsg;
  document.getElementById("heroOrder").href = orderMsg;
  document.getElementById("waContact").href = waLink("Halo Admin MAEL HOSTING, saya mau order panel");
  document.getElementById("fabWa").href = waLink("Halo Admin MAEL HOSTING");

  // lightweight reveal-on-scroll (no per-frame loops, just an observer)
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    document.querySelectorAll(".rv").forEach(function(el){ obs.observe(el); });
  } else {
    document.querySelectorAll(".rv").forEach(function(el){ el.classList.add("in"); });
  }
})();
