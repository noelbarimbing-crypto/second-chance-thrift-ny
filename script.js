const SUPABASE_URL = "https://xerlvizgutttfgedydrf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_v8M54m2GCvz44bWBZ1yi_w_hpNTx7gC";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);
console.log("Supabase Client:", supabaseClient);

async function testSupabaseConnection() {
    const { data, error } = await supabaseClient
        .from("products")
        .select("*")
        .limit(5);

    if (error) {
        console.error("KONEKSI GAGAL:", error.message);
      alert("KONEKSI GAGAL: " + error.message);
    } else {
        console.log("KONEKSI BERHASIL:", data);
      alert("KONEKSI DATABASE BERHASIL");
    }
}
testSupabaseConnection();
alert("SCRIPT.JS BERJALAN");
// =====================================
// ===================================
// SECOND CHANCE THRIFT N/Y
// MAIN JAVASCRIPT
// ===================================

// GANTI DENGAN NOMOR WHATSAPP TOKO
// Gunakan format 62, tanpa tanda + atau 0 di depan.
const WHATSAPP_NUMBER = "6285359094943";

// ===================================
// 1. DATA PRODUK
// ===================================

const products = [
  {
    id: 1,
    name: "Vintage Oversized Hoodie",
    category: "Hoodie",
    price: 85000,
    condition: "Good Condition",
    size: "L",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
  },
  {
    id: 2,
    name: "Classic Denim Jacket",
    category: "Jacket",
    price: 120000,
    condition: "Very Good",
    size: "M",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
  },
  {
    id: 3,
    name: "Vintage Casual Shirt",
    category: "Shirt",
    price: 65000,
    condition: "Good Condition",
    size: "L",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600"
  },
  {
    id: 4,
    name: "Retro Streetwear",
    category: "Shirt",
    price: 95000,
    condition: "Very Good",
    size: "XL",
    image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=600"
  },
  {
    id: 5,
    name: "Vintage Brown Hoodie",
    category: "Hoodie",
    price: 90000,
    condition: "Good Condition",
    size: "XL",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600"
  },
  {
    id: 6,
    name: "Classic Vintage Jacket",
    category: "Jacket",
    price: 135000,
    condition: "Very Good",
    size: "L",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600"
  },
  {
    id: 7,
    name: "Retro Casual Pants",
    category: "Pants",
    price: 75000,
    condition: "Good Condition",
    size: "32",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
  },
  {
    id: 8,
    name: "Vintage Street Shirt",
    category: "Shirt",
    price: 70000,
    condition: "Very Good",
    size: "M",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  }
];

// MEMUAT PRODUK YANG TERSIMPAN
const savedProducts = JSON.parse(
  localStorage.getItem("sc_products") || "null"
);

if (Array.isArray(savedProducts)) {
  products.splice(0, products.length, ...savedProducts);
}
products.forEach(product => {
  if (!Number.isInteger(product.stock)) {
    product.stock = 5;
  }
});

saveProducts();
function saveProducts() {
  localStorage.setItem(
    "sc_products",
    JSON.stringify(products)
  );
}

// ===================================
// 2. LOCAL STORAGE
// ===================================

let users = JSON.parse(
  localStorage.getItem("sc_users") || "[]"
);

let currentUser = JSON.parse(
  localStorage.getItem("sc_currentUser") || "null"
);

let cart = JSON.parse(
  localStorage.getItem("sc_cart") || "[]"
);

function saveData() {
  localStorage.setItem("sc_users", JSON.stringify(users));
  localStorage.setItem("sc_currentUser", JSON.stringify(currentUser));
  localStorage.setItem("sc_cart", JSON.stringify(cart));
}

// ===================================
// 3. FORMAT RUPIAH
// ===================================

function formatRupiah(number) {
  return "Rp" + number.toLocaleString("id-ID");
}

// ===================================
// 4. MENAMPILKAN PRODUK
// ===================================

const productGrid = document.getElementById("productGrid");

function displayProducts(list) {
  productGrid.innerHTML = "";

  if (list.length === 0) {
    productGrid.innerHTML =
      '<p class="empty-cart">Produk tidak ditemukan.</p>';
    return;
  }

  list.forEach(product => {
    productGrid.innerHTML += `
      <div class="card">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

        <div class="card-info">
          <p class="card-category">${product.category}</p>

          <h3>${product.name}</h3>

          <p class="card-price">
            ${formatRupiah(product.price)}
          </p>

          <p style="font-size:11px;margin-bottom:12px">
            ${product.condition} • Size ${product.size}
          </p>

          <button onclick="addToCart(${product.id})">
            ADD TO BAG
          </button>
        </div>
      </div>
    `;
  });
}

displayProducts(products);

// ===================================
// 5. SEARCH DAN FILTER
// ===================================

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function filterProducts() {
  const keyword = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const filtered = products.filter(product => {
    const matchName =
      product.name.toLowerCase().includes(keyword);

    const matchCategory =
      category === "all" || product.category === category;

    return matchName && matchCategory;
  });

  displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// ===================================
// 6. KERANJANG BELANJA
// ===================================

function addToCart(id) {
  const item = cart.find(product => product.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({
      id: id,
      quantity: 1
    });
  }

  saveData();
  updateCart();

  alert("Produk berhasil ditambahkan ke keranjang!");
}

function updateCart() {
  const count = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  document.getElementById("cartCount").textContent = count;

  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Keranjang masih kosong.</p>';
  }

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return;

    const subtotal = product.price * item.quantity;
    total += subtotal;

    cartItems.innerHTML += `
      <div class="cart-item">

        <img src="${product.image}" alt="${product.name}">

        <div class="cart-item-info">
          <strong>${product.name}</strong>
          <p>${formatRupiah(product.price)}</p>

          <div class="qty">
            <button onclick="changeQty(${product.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeQty(${product.id}, 1)">+</button>
          </div>
        </div>

        <button onclick="removeItem(${product.id})">
          Hapus
        </button>

      </div>
    `;
  });

  cartTotal.textContent = formatRupiah(total);
  document.getElementById("checkoutBtn").disabled =
    cart.length === 0;
}


function changeQty(id, amount) {
  const item = cart.find(p => p.id === id);
  const product = products.find(p => p.id === id);

  if (!item || !product) return;

  if (amount > 0 && item.quantity >= product.stock) {
    alert("Stok produk tidak mencukupi.");
    return;
  }

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveData();
  updateCart();
}


function removeItem(id) {
  cart = cart.filter(item => item.id !== id);

  saveData();
  updateCart();
}

updateCart();

// ===================================
// 7. MODAL
// ===================================

function openModal(id) {
  document.getElementById(id).classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    closeModal(button.dataset.close);
  });
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("active");
    }
  });
});

document.getElementById("cartBtn").addEventListener("click", () => {
  updateCart();
  openModal("cartModal");
});

// ===================================
// 8. LOGIN DAN REGISTRASI
// ===================================

let isRegister = false;

const authModal = document.getElementById("authModal");
const authForm = document.getElementById("authForm");

const authTitle = document.getElementById("authTitle");
const authSubmit = document.getElementById("authSubmit");
const switchAuth = document.getElementById("switchAuth");
const fullName = document.getElementById("fullName");
const authMessage = document.getElementById("authMessage");

document.getElementById("accountBtn").addEventListener("click", () => {
  if (currentUser) {
    const logout = confirm(
      "Kamu sedang login sebagai " +
      currentUser.name +
      ". Keluar dari akun?"
    );

    if (logout) {
      currentUser = null;
      saveData();
      updateAccountButton();
    }
  } else {
    openModal("authModal");
  }
});

switchAuth.addEventListener("click", () => {
  isRegister = !isRegister;

  authTitle.textContent = isRegister
    ? "Create Account"
    : "Login Account";

  authSubmit.textContent = isRegister
    ? "REGISTER"
    : "LOGIN";

  fullName.classList.toggle("hidden", !isRegister);
  fullName.required = isRegister;

  switchAuth.textContent = isRegister
    ? "Login di sini"
    : "Daftar di sini";

  authMessage.textContent = "";
});


authForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value
        .trim().toLowerCase();

    const password = document.getElementById("password").value;

    authMessage.textContent = "Memproses...";

    try {
        if (isRegister) {
            const name = fullName.value.trim();

            if (!name) {
                authMessage.textContent = "Nama harus diisi.";
                return;
            }

            if (password.length < 6) {
                authMessage.textContent =
                    "Password minimal 6 karakter.";
                return;
            }

            const { data, error } =
                await supabaseClient.auth.signUp({
                    email: email,
                    password: password,
                    options: {
                        data: {
                            full_name: name
                        }
                    }
                });

            if (error) throw error;

            if (data.session) {
                currentUser = {
                    name: name,
                    email: email
                };

                updateAccountButton();

                authMessage.textContent =
                    "Registrasi berhasil!";

                setTimeout(() => {
                    closeModal("authModal");
                    authForm.reset();
                    resetAuthForm();
                }, 700);

            } else {
                authMessage.textContent =
                    "Registrasi berhasil. Periksa email untuk verifikasi akun.";
            }

        } else {
            const { data, error } =
                await supabaseClient.auth.signInWithPassword({
                    email: email,
                    password: password
                });

            if (error) throw error;

            const user = data.user;

            let displayName =
                user.user_metadata?.full_name ||
                email.split("@")[0];

            const { data: profile } =
                await supabaseClient
                    .from("profiles")
                    .select("full_name")
                    .eq("id", user.id)
                    .maybeSingle();

            if (profile?.full_name) {
                displayName = profile.full_name;
            }

            currentUser = {
                name: displayName,
                email: user.email
            };

            updateAccountButton();

            authMessage.textContent = "Login berhasil!";

            setTimeout(() => {
                closeModal("authModal");
                authForm.reset();
                resetAuthForm();
            }, 700);
        }

    } catch (error) {
        console.error("AUTH ERROR:", error);
        authMessage.textContent = error.message;
    }
});


function resetAuthForm() {
  isRegister = false;
  authTitle.textContent = "Login Account";
  authSubmit.textContent = "LOGIN";
  fullName.classList.add("hidden");
  fullName.required = false;
  switchAuth.textContent = "Daftar di sini";
  authMessage.textContent = "";
}

function updateAccountButton() {
  const button = document.getElementById("accountBtn");

  button.textContent = currentUser
    ? "Hi, " + currentUser.name.split(" ")[0]
    : "Login";
}

updateAccountButton();

// ===================================
// 9. CHECKOUT
// ===================================

document.getElementById("checkoutBtn").addEventListener("click", () => {

  if (cart.length === 0) {
    alert("Keranjang masih kosong.");
    return;
  }

  if (!currentUser) {
    closeModal("cartModal");
    alert("Silakan login terlebih dahulu.");

    openModal("authModal");
    return;
  }

  document.getElementById("customerName").value =
    currentUser.name;

  document.getElementById("checkoutSummary").innerHTML =
    "<strong>Ringkasan pesanan:</strong><br>" +
    cart.map(item => {
      const product = products.find(p => p.id === item.id);

      return `${product.name} x ${item.quantity} = ${
        formatRupiah(product.price * item.quantity)
      }`;
    }).join("<br>") +
    "<br><strong>Total: " +
    formatRupiah(getTotal()) +
    "</strong>";

  closeModal("cartModal");
  openModal("checkoutModal");
});

function getTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);

    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

// ===================================
// 10. PESAN MELALUI WHATSAPP
// ===================================

document.getElementById("checkoutForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();

    if (!currentUser || cart.length === 0) {
      alert("Silakan login dan isi keranjang.");
      return;
    }

    const name =
      document.getElementById("customerName").value.trim();

    const phone =
      document.getElementById("customerPhone").value.trim();

    const address =
      document.getElementById("customerAddress").value.trim();

    const shipping =
      document.getElementById("shippingMethod").value;

    const total = getTotal();

    let message =
      "HALO SECOND CHANCE THRIFT N/Y!\n\n" +
      "Saya ingin melakukan pemesanan:\n\n";

    message += "Nama: " + name + "\n";
    message += "Nomor WhatsApp: " + phone + "\n";
    message += "Alamat: " + address + "\n";
    message += "Pengiriman: " + shipping + "\n\n";

    message += "DETAIL PRODUK:\n";

    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);

      message +=
        "- " + product.name +
        " x " + item.quantity +
        " = " + formatRupiah(product.price * item.quantity) +
        "\n";
    });

    message +=
      "\nTOTAL: " + formatRupiah(total) +
      "\n\nMohon konfirmasi ketersediaan barang dan ongkir. Terima kasih!";

// SIMPAN RIWAYAT PESANAN
const orderItems = cart.map(item => {
  const product = products.find(
    p => p.id === item.id
  );

  return {
    productId: item.id,
    name: product ? product.name : "Produk",
    price: product ? product.price : 0,
    quantity: item.quantity,
    subtotal: product
      ? product.price * item.quantity
      : 0
  };
});

const order = {
  id: "SC-" + Date.now(),
  date: new Date().toLocaleString("id-ID"),
  customerName: document.getElementById("customerName").value,
  customerPhone: document.getElementById("customerPhone").value,
  customerAddress: document.getElementById("customerAddress").value,
  shippingMethod: document.getElementById("shippingMethod").value,
  items: orderItems,
  total: getTotal(),
  status: "Menunggu konfirmasi"
};

const savedOrders = JSON.parse(
  localStorage.getItem("sc_orders") || "[]"
);

savedOrders.push(order);

localStorage.setItem(
  "sc_orders",
  JSON.stringify(savedOrders)
);
alert(
  "Jumlah pesanan tersimpan: " +
  JSON.parse(localStorage.getItem("sc_orders") || "[]").length
);
    
// LANJUTKAN CHECKOUT WHATSAPP

    const whatsappURL =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);

    window.location.assign(whatsappURL);
  }
);

// ===================================
// 11. KONTAK WHATSAPP
// ===================================

document.getElementById("contactLink").href =
  "https://wa.me/" + WHATSAPP_NUMBER;

// ===================================
// SELESAI
// ===================================

console.log("Second Chance Thrift N/Y is ready!");

// ===================================
// 12. ADMIN DASHBOARD
// ===================================

// PIN ADMIN UNTUK DEMO LOKAL
const ADMIN_PIN = "NY2026";

// AMBIL ELEMEN ADMIN
const adminBtn = document.getElementById("adminBtn");
const adminForm = document.getElementById("adminProductForm");
const adminList = document.getElementById("adminProductList");
const adminMessage = document.getElementById("adminMessage");

function escapeAdminHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}


// BUKA DASHBOARD ADMIN
adminBtn.addEventListener("click", async () => {
  try {
    const { data: authData, error: authError } =
      await supabaseClient.auth.getUser();

    if (authError || !authData.user) {
      alert("Silakan login terlebih dahulu.");
      openModal("authModal");
      return;
    }

    const { data: profile, error } =
      await supabaseClient
        .from("profiles")
        .select("role")
        .eq("id", authData.user.id)
        .single();

    if (error) throw error;

    if (profile.role !== "admin") {
      alert("Akses ditolak. Akun bukan administrator.");
      return;
    }

    openModal("adminModal");

    renderAdminProducts();
    renderAdminOrders();

  } catch (error) {
    console.error("ADMIN ERROR:", error);
    alert("Gagal memverifikasi administrator: " + error.message);
  }
});


// TAMPILKAN DAFTAR PRODUK
function renderAdminProducts() {
  document.getElementById("adminProductCount").textContent =
    products.length;

  document.getElementById("adminStockCount").textContent =
    products.length;

  adminList.innerHTML = "";

  if (products.length === 0) {
    adminList.innerHTML =
      '<p class="empty-cart">Belum ada produk.</p>';
    return;
  }

  products.forEach(product => {
    adminList.innerHTML += `
      <div class="admin-product">

        <img
          src="${escapeAdminHTML(product.image)}"
          alt="${escapeAdminHTML(product.name)}">

        <div class="admin-product-info">
          <strong>${escapeAdminHTML(product.name)}</strong>
          ${formatRupiah(product.price)}
          <br>
          ${escapeAdminHTML(product.category)}
• Size ${escapeAdminHTML(product.size)}

<div class="admin-stock">
  Stok: ${product.stock} buah
</div>
        </div>

        <div class="admin-product-actions">
          <button
            class="edit-btn"
            onclick="editProduct(${product.id})">
            EDIT
          </button>

          <button
            class="delete-btn"
            onclick="deleteProduct(${product.id})">
            HAPUS
          </button>
        </div>

      </div>
    `;
  });
}

// KOMPRES FOTO DARI GALERI HP
function compressProductImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("File harus berupa gambar."));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      reject(new Error("Ukuran foto maksimal 10 MB."));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement("canvas");

        const maxWidth = 1000;
        const maxHeight = 1000;

        let width = img.width;
        let height = img.height;

        const scale = Math.min(
          1,
          maxWidth / width,
          maxHeight / height
        );

        width = Math.round(width * scale);
        height = Math.round(height * scale);

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };

      img.onerror = () => reject(
        new Error("Foto tidak dapat dibaca.")
      );

      img.src = reader.result;
    };

    reader.onerror = () => reject(
      new Error("Gagal membaca foto.")
    );

    reader.readAsDataURL(file);
  });
}

// TAMBAH DAN EDIT PRODUK
adminForm.addEventListener("submit", async event => {
  event.preventDefault();

  const id = document.getElementById("editProductId").value;

  const name =
    document.getElementById("adminProductName").value.trim();

  const category =
    document.getElementById("adminProductCategory").value;

  const price =
    Number(document.getElementById("adminProductPrice").value);

  const size =
    document.getElementById("adminProductSize").value.trim();

  const condition =
    document.getElementById("adminProductCondition").value;

  
const imageInput = document.getElementById("adminProductImage");
const imageFile = imageInput.files[0];

const oldProduct = id
  ? products.find(p => p.id === Number(id))
  : null;

let image = oldProduct ? oldProduct.image : "";

try {
  if (imageFile) {
    image = await compressProductImage(imageFile);
  }

  if (!image) {
    
      adminMessage.textContent = "Silakan pilih foto produk.";
      return;
    }

    const stock = Math.max(
      0,
      Number(document.getElementById("adminProductStock").value) || 0
    );

    if (id && oldProduct) {
      Object.assign(oldProduct, {
        name,
        category,
        price,
        size,
        condition,
        image,
        stock
      });

      adminMessage.textContent = "Produk berhasil diperbarui.";
    } else {
      products.push({
        id: Date.now(),
        name,
        category,
        price,
        size,
        condition,
        image,
        stock
      });

      adminMessage.textContent = "Produk berhasil ditambahkan.";
    }

    saveProducts();
    displayProducts(products);
    renderAdminProducts();

    adminForm.reset();
    document.getElementById("editProductId").value = "";

    const preview = document.getElementById("adminImagePreview");
    preview.src = "";
    preview.style.display = "none";

    document.getElementById("cancelEdit").classList.add("hidden");

  } catch (error) {
    adminMessage.textContent =
      error.message || "Gagal menyimpan produk.";
  }
});

// ==================================
// 13. MANAJEMEN RIWAYAT PESANAN
// ==================================

function renderAdminOrders() {
  const orderList = document.getElementById("adminOrderList");
  const orderCount = document.getElementById("adminOrderCount");
  const pendingCount = document.getElementById("pendingOrderCount");

  if (!orderList || !orderCount || !pendingCount) return;

  let orders = [];

  try {
    orders = JSON.parse(
      localStorage.getItem("sc_orders") || "[]"
    );

    if (!Array.isArray(orders)) orders = [];
  } catch (error) {
    console.error("Gagal membaca pesanan:", error);
  }

  orderCount.textContent = orders.length;

  pendingCount.textContent = orders.filter(
    order => order.status === "Menunggu konfirmasi"
  ).length;

  if (orders.length === 0) {
    orderList.innerHTML = "<p>Belum ada pesanan masuk.</p>";
    return;
  }

  orderList.innerHTML = orders.map(order => `
    <div class="order-card">
      <h4>Pesanan ${escapeOrderText(order.id)}</h4>
      <p><b>Tanggal:</b> ${escapeOrderText(order.date)}</p>
      <p><b>Nama:</b> ${escapeOrderText(order.customerName)}</p>
      <p><b>WhatsApp:</b> ${escapeOrderText(order.customerPhone)}</p>
      <p><b>Alamat:</b> ${escapeOrderText(order.customerAddress)}</p>
      <p><b>Kurir:</b> ${escapeOrderText(order.shippingMethod)}</p>

      <p><b>Produk:</b></p>
      <ul>
        ${(Array.isArray(order.items) ? order.items : []).map(item => `
          <li>
            ${escapeOrderText(item.name)}
            x ${Number(item.quantity)}
            = ${formatRupiah(Number(item.subtotal))}
          </li>
        `).join("")}
      </ul>

      <h4>Total: ${formatRupiah(Number(order.total))}</h4>

      <label>Status Pesanan</label>
      <select class="order-status" data-id="${escapeOrderText(order.id)}">
        ${[
          "Menunggu konfirmasi",
          "Diproses",
          "Dikirim",
          "Selesai",
          "Dibatalkan"
        ].map(status => `
          <option value="${status}"
            ${order.status === status ? "selected" : ""}>
            ${status}
          </option>
        `).join("")}
      </select>

      <button type="button"
        class="delete-order-btn"
        data-id="${escapeOrderText(order.id)}">
        HAPUS PESANAN
      </button>
    </div>
  `).join("");
}

// AMANKAN TEKS PESANAN
function escapeOrderText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// UBAH STATUS PESANAN
function updateOrderStatus(id, status) {
  const orders = JSON.parse(
    localStorage.getItem("sc_orders") || "[]"
  );

  const order = orders.find(item => item.id === id);
  if (!order) return;

  order.status = status;

  localStorage.setItem("sc_orders", JSON.stringify(orders));
  renderAdminOrders();
}

// HAPUS PESANAN
function deleteOrder(id) {
  if (!confirm("Yakin ingin menghapus pesanan ini?")) return;

  const orders = JSON.parse(
    localStorage.getItem("sc_orders") || "[]"
  );

  const updatedOrders = orders.filter(
    order => order.id !== id
  );

  localStorage.setItem(
    "sc_orders",
    JSON.stringify(updatedOrders)
  );

  renderAdminOrders();
}

// EVENT STATUS DAN HAPUS PESANAN
const adminOrderListElement =
  document.getElementById("adminOrderList");

if (adminOrderListElement) {
  adminOrderListElement.addEventListener("change", event => {
    if (event.target.classList.contains("order-status")) {
      updateOrderStatus(
        event.target.dataset.id,
        event.target.value
      );
    }
  });

  adminOrderListElement.addEventListener("click", event => {
    if (event.target.classList.contains("delete-order-btn")) {
      deleteOrder(event.target.dataset.id);
    }
  });
}

// TAMPILKAN RIWAYAT PESANAN
renderAdminOrders();
