const $ = s => document.querySelector(s);
const grid = $("#grid"), view = $("#view"), catalog = $("#catalog"), menu = $("#menu"), burger = $("#burger");
let category = "Semua";

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}

// Placeholder tampil di bawah foto; bila foto gagal dimuat, <img> dihapus.
function photo(p) {
  const img = el("img", { alt: p.name, loading: "lazy" });
  img.onerror = () => img.remove();
  img.src = p.image;
  return el("div", { className: "shot" }, el("div", { className: "ph", textContent: p.name }), img);
}

function renderGrid() {
  const q = $("#search").value.trim().toLowerCase();
  const list = PRODUCTS.filter(p =>
    (category === "Semua" || p.category === category) && p.name.toLowerCase().includes(q));
  grid.replaceChildren(...list.map((p, i) => {
    const card = el("a", { className: "card", href: "#/produk/" + p.id }, photo(p), el("h2", { textContent: p.name }));
    card.style.animationDelay = i * 40 + "ms";
    return card;
  }));
  $("#empty").hidden = list.length > 0;
}

function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 3000);
}

function send(channel, message) {
  const wa = CONFIG.whatsapp.replace(/\D/g, "");
  const tg = CONFIG.telegram.replace(/^@/, "").trim();
  const id = channel === "telegram" ? tg : wa;
  if (!id) return toast("Kontak belum diatur. Isi di config.js.");
  const base = channel === "telegram" ? "https://t.me/" : "https://wa.me/";
  el("a", { href: base + id + "?text=" + encodeURIComponent(message), target: "_blank", rel: "noopener" }).click();
}

function backButton() {
  return el("button", { className: "back", textContent: "← Back ke katalog", onclick: () => location.hash = "#/" });
}

function renderDetail(p) {
  const info = el("div", {},
    el("span", { className: "tag", textContent: p.category }),
    p.note && el("span", { className: "tag", textContent: p.note }),
    el("h1", { textContent: p.name }),
    p.description && el("p", { className: "desc", textContent: p.description }),
    p.billing && el("p", { className: "desc", textContent: "Billing: " + p.billing }));

  if (p.functions?.length) {
    info.append(el("h3", { textContent: "Role Function" }),
      el("ul", { className: "specs" }, ...p.functions.map(f => el("li", { textContent: f }))));
  }

  const pricelist = p.pricelist || (p.roles?.length ? [{ title: "Pricelist Role", items: p.roles }] : null);
  if (pricelist) {
    pricelist.forEach(group => {
      info.append(el("h3", { textContent: group.title }));
      group.items.forEach(([name, price]) => {
        const radio = el("input", { type: "radio", name: "paket", value: `${group.title} - ${name} (${price})` });
        info.append(el("label", { className: "price" },
          el("span", {}, radio, name), el("b", { textContent: price })));
      });
    });
  } else {
    info.append(el("h3", { textContent: "Pricelist" }),
      el("p", { className: "desc", textContent: "Hubungi admin untuk informasi harga." }));
  }

  if (p.specs) {
    info.append(el("h3", { textContent: p.category === "Hosting" ? "Spesifikasi Server" : "Spesifikasi" }),
      el("ul", { className: "specs" }, ...p.specs.map(s => el("li", { textContent: s }))));
  }

  info.append(el("button", {
    className: "btn", textContent: "Order Now", onclick: () => {
      const picked = info.querySelector("input[name=paket]:checked");
      if (pricelist && !picked) return toast("Pilih paket terlebih dahulu.");
      send(CONFIG.orderVia, `Halo MAEL DIGITAL, saya ingin order.\nProduk: ${p.name}` +
        (picked ? `\nPaket: ${picked.value}` : ""));
    }
  }));

  view.replaceChildren(backButton(), el("article", { className: "detail" }, photo(p), info));
}

function renderContact() {
  const links = document.querySelector(".foot-in").cloneNode(true);
  links.className = "contact-links";
  view.replaceChildren(backButton(), el("div", { className: "contact" },
    el("h1", { textContent: "Contact" }), links));
}

function route() {
  const [, page, id] = location.hash.split("/");
  const product = page === "produk" && PRODUCTS.find(p => p.id === id);
  const detail = Boolean(product) || page === "contact";
  catalog.hidden = detail;
  view.hidden = !detail;
  if (product) renderDetail(product);
  else if (page === "contact") renderContact();

  const active = page === "contact" ? "contact"
    : product ? (product.category === "Hosting" ? "panel" : "products")
    : page === "products" ? "products" : "home";
  menu.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.dataset.nav === active));
  setMenu(false);
  document.title = (product ? product.name + " — " : "") + "MAEL DIGITAL";
  window.scrollTo(0, 0);
}

function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}

burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = () => setMenu(false);
$("#search").oninput = renderGrid;
document.querySelectorAll(".chip").forEach(chip => chip.onclick = () => {
  category = chip.dataset.cat;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === chip));
  renderGrid();
});

window.addEventListener("hashchange", route);
renderGrid();
route();
