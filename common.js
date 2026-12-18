/* ===== 1. DATA: all products live here (edit or add products here) ===== */
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=85`;
const IMG = {
  iphone: U("1592750475338-74b7b21085ab"),
  mac: U("1517336714731-489689fd1ca8"),
  ipad: U("1544244015-0df4b3ffc6b0"),
  watch: U("1434493789847-2f02dc6ca35d"),
  airpods: U("1600294037681-c80b4cb5b434")
};
const cats = {
  iphone:  { title: "iPhone",  line: "Meet the iPhone lineup." },
  mac:     { title: "Mac",     line: "Mind-blowing. Head-turning." },
  ipad:    { title: "iPad",    line: "Light. Bright. Full of might." },
  watch:   { title: "Watch",   line: "Your health. On your wrist." },
  airpods: { title: "AirPods", line: "Magic you can hear." }
};
Object.keys(cats).forEach(c => cats[c].img = IMG[c]);

const products = [
 { id:"iphone-17-pro", cat:"iphone", name:"iPhone 17 Pro", tag:"All out. Pro.", price:134900, feat:1, specs:["6.3-inch Super Retina XDR display","Pro camera system","Powerful Pro chip","All-day battery life"] },
 { id:"iphone-17", cat:"iphone", name:"iPhone 17", tag:"Magichromatic.", price:82900, specs:["6.3-inch display","Dual camera system","Fast A-series chip","Ceramic Shield front"] },
 { id:"iphone-air", cat:"iphone", name:"iPhone Air", tag:"The thinnest iPhone.", price:119900, specs:["Ultra-thin titanium design","6.5-inch display","Pro-level performance","Single advanced camera"] },
 { id:"macbook-pro", cat:"mac", name:"MacBook Pro", tag:"Mind-blowing power.", price:169900, feat:1, specs:["Liquid Retina XDR display","Apple M-series Pro chip","Up to 22 hours battery","Three Thunderbolt ports"] },
 { id:"macbook-air", cat:"mac", name:"MacBook Air", tag:"Strikingly thin.", price:99900, specs:["13-inch Liquid Retina display","Fanless silent design","Up to 18 hours battery","Lightweight aluminium body"] },
 { id:"imac", cat:"mac", name:"iMac", tag:"Say hello to colour.", price:134900, specs:["24-inch 4.5K Retina display","Apple M-series chip","1080p FaceTime camera","Six-speaker sound system"] },
 { id:"ipad-pro", cat:"ipad", name:"iPad Pro", tag:"Unbelievably thin.", price:99900, feat:1, specs:["Ultra Retina XDR OLED display","Apple M-series chip","Works with Apple Pencil Pro","Face ID"] },
 { id:"ipad-air", cat:"ipad", name:"iPad Air", tag:"Serious performance.", price:59900, specs:["11-inch Liquid Retina display","Apple M-series chip","Works with Apple Pencil","Touch ID"] },
 { id:"watch-series", cat:"watch", name:"Apple Watch Series", tag:"Health. Fitness. Style.", price:46900, specs:["Always-On Retina display","Heart rate and sleep tracking","Water resistant","Fast charging"] },
 { id:"watch-ultra", cat:"watch", name:"Apple Watch Ultra", tag:"Built for adventure.", price:89900, specs:["Rugged titanium case","Brightest Apple Watch display","Precision dual-frequency GPS","Extra-long battery life"] },
 { id:"airpods-pro", cat:"airpods", name:"AirPods Pro", tag:"Pure sound. Quiet world.", price:24900, specs:["Active Noise Cancellation","Adaptive Audio","Spatial Audio","MagSafe charging case"] },
 { id:"airpods-4", cat:"airpods", name:"AirPods 4", tag:"Comfort meets sound.", price:12900, specs:["Redesigned comfortable fit","Personalised Spatial Audio","USB-C charging case","Voice isolation for calls"] }
];
products.forEach(p => p.img = IMG[p.cat]);

/* ===== 2. SMALL HELPERS ===== */
const $ = s => document.querySelector(s);
const money = n => "₹" + n.toLocaleString("en-IN");
const find = id => products.find(p => p.id === id);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const user = () => load("appleUser", null);
const page = document.body.dataset.page;      // which page we are on
const catName = document.body.dataset.cat;    // which category (iphone, mac...)
let cart = load("appleCart2", {});            // example: { "ipad-pro": 2 }

// If an image fails to load, show a grey placeholder instead
function fix(img) {
  img.onerror = null;
  img.src = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#e8e8ed"/><text x="50%" y="52%" font-size="40" text-anchor="middle" fill="#888" font-family="Arial">Apple</text></svg>');
}

/* ===== 3. CART LOGIC ===== */
function count() {
  const total = Object.values(cart).reduce((a, b) => a + b, 0);
  $("#count").innerText = total;
}
function change(id, n) {
  cart[id] = (cart[id] || 0) + n;
  if (cart[id] <= 0) delete cart[id];
  save("appleCart2", cart);
  count();
}
let timer;
function toast(msg) {
  const t = $("#toast");
  t.innerText = msg;
  t.classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ===== 4. NAVBAR + FOOTER (same on every page) ===== */
function layout() {
  const u = user();
  const links = Object.keys(cats).map(c =>
    `<a href="${c}.html" class="${catName === c ? "active" : ""}">${cats[c].title}</a>`).join("");
  $("#nav").innerHTML = `
    <nav class="navbar">
      <a href="index.html" class="logo">Apple</a>
      <div class="nav-links" id="links">
        <a href="index.html">Store</a>${links}
        <a href="login.html" class="${page === "login" ? "active" : ""}">${u ? "Hi, " + u.name.split(" ")[0] : "Sign In"}</a>
      </div>
      <div class="nav-right">
        <a href="cart.html" class="cart-btn" aria-label="Open bag">Bag (<span id="count">0</span>)</a>
        <button class="menu-btn" id="menu" aria-label="Open menu">&#9776;</button>
      </div>
    </nav>`;
  $("#footer").innerHTML = `
    <footer>
      <div class="fcols">
        <div><h4>Shop</h4>${links}</div>
        <div><h4>Account</h4><a href="login.html">Sign In / Create Account</a><a href="cart.html">Your Bag</a></div>
        <div><h4>About</h4><p>Educational website clone. Not affiliated with Apple Inc. Prices and products are for demo only.</p></div>
      </div>
      <p class="copy">&copy; 2026 Student Mini Project</p>
    </footer>
    <div class="toast" id="toast"></div>`;
  $("#menu").onclick = () => $("#links").classList.toggle("open");
  count();
}

/* ===== 5. PRODUCT CARD (used on many pages) ===== */
const card = p => `
  <div class="card">
    <a href="product.html?id=${p.id}"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="fix(this)"><h3>${p.name}</h3></a>
    <p>${p.tag}</p>
    <strong>From ${money(p.price)}</strong>
    <div class="btns">
      <a class="btn ghost" href="product.html?id=${p.id}">Learn more</a>
      <button class="btn add" data-id="${p.id}">Add to Bag</button>
    </div>
  </div>`;

/* ===== 6. PAGES ===== */
function home() {
  $("#tiles").innerHTML = Object.keys(cats).map(c =>
    `<a class="tile" href="${c}.html"><h2>${cats[c].title}</h2><p>${cats[c].line}</p><span>Shop &rsaquo;</span><img src="${cats[c].img}" alt="" onerror="fix(this)"></a>`).join("");
  $("#grid").innerHTML = products.filter(p => p.feat).map(card).join("");
}

function category() {
  const c = cats[catName];
  $("#hero").innerHTML = `<p class="tagline">STORE</p><h1>${c.title}</h1><h2>${c.line}</h2><img src="${c.img}" alt="${c.title}" onerror="fix(this)">`;
  $("#grid").innerHTML = products.filter(p => p.cat === catName).map(card).join("");
}

function productPage() {
  const p = find(new URLSearchParams(location.search).get("id"));
  if (!p) { $("#main").innerHTML = '<p class="empty">Product not found. <a href="index.html">Go to Store</a></p>'; return; }
  document.title = p.name + " - Apple Store";
  $("#main").innerHTML = `
    <p class="crumbs"><a href="index.html">Store</a> &rsaquo; <a href="${p.cat}.html">${cats[p.cat].title}</a> &rsaquo; ${p.name}</p>
    <section class="detail">
      <img src="${p.img}" alt="${p.name}" onerror="fix(this)">
      <div class="info">
        <p class="tagline">NEW</p>
        <h1>${p.name}</h1><h2>${p.tag}</h2>
        <p class="price">${money(p.price)}</p>
        <ul class="specs">${p.specs.map(s => `<li>${s}</li>`).join("")}</ul>
        <button class="btn add" data-id="${p.id}">Add to Bag</button>
        <a class="btn ghost" href="cart.html">View Bag</a>
      </div>
    </section>
    <section class="section grey"><h1>You might also like</h1>
      <div class="grid">${products.filter(x => x.id !== p.id).slice(0, 3).map(card).join("")}</div>
    </section>`;
}

function cartPage() {
  const ids = Object.keys(cart).filter(find);
  let total = 0;
  if (!ids.length) {
    $("#main").innerHTML = '<div class="cartpage"><h1>Your Bag</h1><p class="empty">Your bag is empty.</p><a class="btn" href="index.html">Continue Shopping</a></div>';
    return;
  }
  const rows = ids.map(id => {
    const p = find(id), n = cart[id];
    total += p.price * n;
    return `<div class="row">
      <img src="${p.img}" alt="${p.name}" onerror="fix(this)">
      <div class="info"><h3>${p.name}</h3><span>${money(p.price)}</span>
        <div class="q"><button data-a="-" data-id="${id}" aria-label="Decrease">-</button><b>${n}</b><button data-a="+" data-id="${id}" aria-label="Increase">+</button></div>
      </div>
      <button class="rm" data-a="x" data-id="${id}">Remove</button>
    </div>`;
  }).join("");
  $("#main").innerHTML = `<div class="cartpage"><h1>Your Bag</h1>${rows}
    <div class="total"><span>Total</span><strong>${money(total)}</strong></div>
    <button class="btn" id="pay">Check Out</button></div>`;
  $("#pay").onclick = () => {
    const u = user();
    if (!u) { location.href = "login.html?next=cart"; return; }   // must be logged in
    cart = {}; save("appleCart2", cart); count();
    $("#main").innerHTML = `<div class="cartpage"><h1>Thank you, ${u.name}!</h1><p class="empty">Your order has been placed (demo only, no real payment).</p><a class="btn" href="index.html">Back to Store</a></div>`;
  };
}

function loginPage() {
  const u = user();
  if (u) {
    $("#main").innerHTML = `<div class="auth"><h2>Welcome, ${u.name}</h2><p>${u.email}</p><br><button class="btn" id="out">Sign Out</button></div>`;
    $("#out").onclick = () => { localStorage.removeItem("appleUser"); location.href = "index.html"; };
    return;
  }
  $("#main").innerHTML = `<div class="auth"><h1>Apple ID</h1><br>
    <div class="tabs"><button class="on" id="t1">Sign In</button><button id="t2">Create Account</button></div>
    <form id="f">
      <input id="name" placeholder="Full name" hidden>
      <input id="email" type="email" placeholder="Email">
      <input id="pass" type="password" placeholder="Password (min 6 characters)">
      <div class="err" id="err"></div>
      <button class="btn" id="go">Sign In</button>
    </form></div>`;
  let signup = false;
  const tab = s => {
    signup = s;
    $("#t1").className = s ? "" : "on";
    $("#t2").className = s ? "on" : "";
    $("#name").hidden = !s;
    $("#go").innerText = s ? "Create Account" : "Sign In";
    $("#err").innerText = "";
  };
  $("#t1").onclick = () => tab(false);
  $("#t2").onclick = () => tab(true);
  $("#f").onsubmit = e => {
    e.preventDefault();
    const name = $("#name").value.trim(), email = $("#email").value.trim().toLowerCase(), pass = $("#pass").value;
    const err = m => { $("#err").innerText = m; };
    if (signup && !name) return err("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return err("Enter a valid email address.");
    if (pass.length < 6) return err("Password must be at least 6 characters.");
    const users = load("appleUsers", []);
    let me = users.find(x => x.email === email);
    if (signup) {
      if (me) return err("This email is already registered.");
      me = { name, email, pass };
      users.push(me);
      save("appleUsers", users);
    } else if (!me || me.pass !== pass) {
      return err("Wrong email or password.");
    }
    save("appleUser", { name: me.name, email: me.email });
    location.href = new URLSearchParams(location.search).get("next") === "cart" ? "cart.html" : "index.html";
  };
}

/* ===== 7. CLICK HANDLER (works for buttons created by JS) ===== */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-id]");
  if (!b || b.tagName === "A") return;
  const id = b.dataset.id;
  if (b.classList.contains("add")) { change(id, 1); toast(find(id).name + " added to your bag"); return; }
  change(id, b.dataset.a === "+" ? 1 : b.dataset.a === "-" ? -1 : -999);
  cartPage();
});

/* ===== 8. START ===== */
layout();
({ home, category, product: productPage, cart: cartPage, login: loginPage })[page]();
