
const products = [
  {id:1, name:"Pomidor", price:8000, unit:"kg", category:"Sabzavotlar", farmer:"Akmal aka", emoji:"🍅"},
  {id:2, name:"Bodring", price:7000, unit:"kg", category:"Sabzavotlar", farmer:"Akmal aka", emoji:"🥒"},
  {id:3, name:"Kartoshka", price:5000, unit:"kg", category:"Sabzavotlar", farmer:"Otabek aka", emoji:"🥔"},
  {id:4, name:"Olma", price:10000, unit:"kg", category:"Mevalar", farmer:"Gulbahor opa", emoji:"🍎"},
  {id:5, name:"Uzum", price:15000, unit:"kg", category:"Mevalar", farmer:"Gulbahor opa", emoji:"🍇"},
  {id:6, name:"Ko‘katlar", price:3000, unit:"bog‘", category:"Ko‘katlar", farmer:"Gulbahor opa", emoji:"🥬"},
  {id:7, name:"Sut", price:8000, unit:"litr", category:"Sut mahsulotlari", farmer:"Otabek aka", emoji:"🥛"},
  {id:8, name:"Qatiq", price:10000, unit:"litr", category:"Sut mahsulotlari", farmer:"Otabek aka", emoji:"🥣"},
  {id:9, name:"Mol go‘shti", price:85000, unit:"kg", category:"Go‘sht", farmer:"Akmal aka", emoji:"🥩"},
  {id:10, name:"Guruch", price:18000, unit:"kg", category:"Don mahsulotlari", farmer:"Otabek aka", emoji:"🌾"},
  {id:11, name:"Tabiiy asal", price:60000, unit:"kg", category:"Asal", farmer:"Gulbahor opa", emoji:"🍯"},
  {id:12, name:"Sabzi", price:6000, unit:"kg", category:"Sabzavotlar", farmer:"Akmal aka", emoji:"🥕"}
];

let cart = [];

function renderProducts() {
  const list = document.getElementById("product-list");
  const search = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;

  const filtered = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.farmer.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    list.innerHTML = "<p>Bu mahsulot topilmadi.</p>";
    return;
  }

  list.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">${product.emoji || "🌱"}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>📦 ${product.category}</p>
        <p>👨‍🌾 ${product.farmer}</p>
        <div class="price">${product.price.toLocaleString("uz-UZ")} so‘m / ${product.unit}</div>
        <button class="btn" onclick="addToCart(${product.id})">
          Savatchaga qo‘shish
        </button>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const found = cart.find(item => item.id === id);

  if (found) {
    found.quantity++;
  } else {
    cart.push({...product, quantity:1});
  }

  renderCart();
  alert(product.name + " savatchaga qo‘shildi!");
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent =
    total.toLocaleString("uz-UZ");

  if (cart.length === 0) {
    container.innerHTML = "<p style='text-align:center'>Savatchangiz hozircha bo‘sh.</p>";
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-row">
      <div>
        <b>${item.emoji} ${item.name}</b>
        <p>${item.price.toLocaleString("uz-UZ")} so‘m / ${item.unit}</p>
      </div>
      <div class="cart-actions">
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        <b>${item.quantity}</b>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
        <button onclick="removeFromCart(${item.id})">O‘chirish</button>
      </div>
    </div>
  `).join("");
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Avval savatchaga mahsulot qo‘shing!");
    return;
  }

  const name = prompt("Ismingizni kiriting:");
  if (!name) return;

  const phone = prompt("Telefon raqamingizni kiriting:");
  if (!phone) return;

  const address = prompt("Yetkazib berish manzilingizni kiriting:");
  if (!address) return;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  alert(
    "Rahmat, " + name + "!\n" +
    "Buyurtmangiz qabul qilindi.\n" +
    "Telefon: " + phone + "\n" +
    "Manzil: " + address + "\n" +
    "Jami: " + total.toLocaleString("uz-UZ") + " so‘m\n\n" +
    "Bu o‘quv loyihasining namoyish rejimi."
  );

  cart = [];
  renderCart();
}

function addProduct() {
  const name = document.getElementById("new-name").value.trim();
  const price = Number(document.getElementById("new-price").value);
  const unit = document.getElementById("new-unit").value;
  const category = document.getElementById("new-category").value;
  const farmer = document.getElementById("new-farmer").value.trim();
  const message = document.getElementById("farmer-message");

  if (!name || !price || price <= 0 || !farmer) {
    message.textContent = "Iltimos, barcha maydonlarni to‘ldiring!";
    return;
  }

  const emojiByCategory = {
    "Sabzavotlar":"🥕",
    "Mevalar":"🍎",
    "Ko‘katlar":"🥬",
    "Sut mahsulotlari":"🥛",
    "Go‘sht":"🥩",
    "Don mahsulotlari":"🌾",
    "Asal":"🍯"
  };

  products.push({
    id: Date.now(),
    name,
    price,
    unit,
    category,
    farmer,
    emoji: emojiByCategory[category] || "🌱"
  });

  renderProducts();

  document.getElementById("new-name").value = "";
  document.getElementById("new-price").value = "";
  document.getElementById("new-farmer").value = "";

  message.textContent = "Mahsulot namoyish uchun muvaffaqiyatli qo‘shildi!";
  document.getElementById("products").scrollIntoView();
}

function loginUser() {
  const role = document.getElementById("user-role").value;
  const name = document.getElementById("user-name").value.trim();
  const phone = document.getElementById("user-phone").value.trim();
  const message = document.getElementById("login-message");

  if (!name || !phone) {
    message.textContent = "Ism va telefon raqamingizni kiriting!";
    return;
  }

  message.textContent =
    "Xush kelibsiz, " + name + "! Siz " + role + " sifatida kirdingiz. (Namoyish rejimi)";
}

function sendMessage(event) {
  event.preventDefault();
  document.getElementById("contact-message").textContent =
    "Xabaringiz namoyish rejimida qabul qilindi. Rahmat!";
  event.target.reset();
}

function toggleMenu() {
  document.getElementById("nav").classList.toggle("show");
}

renderProducts();
renderCart();

