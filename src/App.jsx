import { supabase } from "./lib/supabase";
import AdminDashboard from "./components/AdminDashboard";
import React, { useMemo, useState } from "react";
import {
  Menu, X, ShoppingBag, ShoppingCart, Play, Plus,
  Trash2, LayoutDashboard, Package, ClipboardList, Home,
  MessageCircle, ChevronRight, Clock, Search, LogOut,
  MapPin, User, Phone, CheckCircle
} from "lucide-react";
import "./App.css";

const WHATSAPP_NUMBER = "233593512502";

const milkshakeFlavours = [
  "Plain Kenkey", "Strawberry", "Vanilla", "Banana", "Chocolate"
];

const donutFlavours = [
  "Plain",
  "Strawberry",
  "Banana"
];

const donutPrices = {
  1: 15,
  2: 25,
  3: 40,
  4: 55,
  5: 70
};

const ghanaRegions = [
  "Ahafo",
  "Ashanti",
  "Bono",
  "Bono East",
  "Central",
  "Eastern",
  "Greater Accra",
  "North East",
  "Northern",
  "Oti",
  "Savannah",
  "Upper East",
  "Upper West",
  "Volta",
  "Western",
  "Western North"
];

const ghanaTowns = {
  "Ahafo": ["Goaso", "Bechem", "Kenyasi", "Duayaw Nkwanta", "Hwidiem", "Kukuom", "Mim"],
  "Ashanti": ["Kumasi", "Obuasi", "Ejisu", "Mampong", "Konongo", "Bekwai", "Offinso", "Agogo", "Juaso", "Ejura", "Nkawie", "Tepa", "Fomena", "Asante Mampong"],
  "Bono": ["Sunyani", "Berekum", "Dormaa Ahenkro", "Wenchi", "Sampa", "Drobo", "Jinijini"],
  "Bono East": ["Techiman", "Kintampo", "Atebubu", "Nkoranza", "Yeji", "Prang", "Tuobodom"],
  "Central": ["Cape Coast", "Kasoa", "Winneba", "Mankessim", "Swedru", "Saltpond", "Elmina", "Apam", "Dunkwa-on-Offin"],
  "Eastern": ["Koforidua", "Nkawkaw", "Nsawam", "Akosombo", "Somanya", "Akim Oda", "Aburi", "Suhum", "Mpraeso", "Donkorkrom"],
  "Greater Accra": ["Accra", "Tema", "Madina", "Adenta", "Ashaiman", "Dodowa", "Amasaman", "Dome", "Teshie", "Nungua", "Weija", "Dansoman", "Kasoa"],
  "North East": ["Nalerigu", "Walewale", "Gambaga", "Bunkpurugu", "Chereponi", "Yagaba", "Langbinsi"],
  "Northern": ["Tamale", "Yendi", "Savelugu", "Bimbilla", "Tolon", "Kumbungu", "Gushegu", "Karaga"],
  "Oti": ["Dambai", "Jasikan", "Nkwanta", "Kadjebi", "Kete Krachi", "Kpassa", "Chinderi"],
  "Savannah": ["Damongo", "Bole", "Salaga", "Buipe", "Sawla", "Daboya", "Tuna"],
  "Upper East": ["Bolgatanga", "Bawku", "Navrongo", "Paga", "Zebilla", "Sandema", "Bongo", "Zuarungu", "Garu"],
  "Upper West": ["Wa", "Tumu", "Lawra", "Jirapa", "Nandom", "Gwollu", "Funsi"],
  "Volta": ["Ho", "Hohoe", "Keta", "Aflao", "Kpando", "Anloga", "Denu", "Sogakope", "Akatsi", "Dzodze"],
  "Western": ["Sekondi", "Takoradi", "Tarkwa", "Axim", "Shama", "Bogoso", "Prestea", "Agona Nkwanta", "Elubo"],
  "Western North": ["Sefwi Wiawso", "Bibiani", "Enchi", "Juaboso", "Dadieso", "Bodi", "Akontombra"]
};

const videos = [
  "https://player.cloudinary.com/embed/?cloud_name=oz4t0ixr&public_id=e1ecb316-2abb-4f49-82c6-b8a7255e3058",
  "https://player.cloudinary.com/embed/?cloud_name=ukwu1iso&public_id=00763ec0-bc88-4f2e-acf8-0d627523a05c",
  "https://player.cloudinary.com/embed/?cloud_name=ukwu1iso&public_id=00ef4771-92a0-47a8-bf22-9dd24516d63f",
  "https://player.cloudinary.com/embed/?cloud_name=ukwu1iso&public_id=1991bdd4-596f-4aa6-9102-ec7a4c610bb0",
  "https://player.cloudinary.com/embed/?cloud_name=ukwu1iso&public_id=3d05762c-d3bd-40bd-b7b6-58e3a1c7b4a1",
  "https://player.cloudinary.com/embed/?cloud_name=ukwu1iso&public_id=f82580f6-d862-4093-b3ad-bdd15401f7a0",
  "https://player.cloudinary.com/embed/?cloud_name=ukwu1iso&public_id=c5f9dd32-97fa-4e6c-a94a-c92a193b51e7",
  "https://player.cloudinary.com/embed/?cloud_name=ukwu1iso&public_id=0c96df70-86e2-4cb9-b26b-b335cd1c54ec",
  "https://player.cloudinary.com/embed/?cloud_name=ukwu1iso&public_id=1b8b0e6b-ddcf-4362-818b-241c66d5dd1c",
  "https://player.cloudinary.com/embed/?cloud_name=ukwu1iso&public_id=20ad4ef6-e7ec-4b7f-a23a-39f0dd6bdc29"
];

const money = (amount) => `GH₵${Number(amount).toFixed(2)}`;

function Logo() {
  return (
    <div className="brand-logo">
      <img src="/milky-bites-logo.png" alt="MILKY BITES Logo" />
      <span>MILKY BITES</span>
    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const [selectedMilkshakes, setSelectedMilkshakes] = useState([
  "Plain Kenkey"
]);

const [milkshakeQuantities, setMilkshakeQuantities] = useState({
  "Plain Kenkey": 1,
  Strawberry: 1,
  Vanilla: 1,
  Banana: 1,
  Chocolate: 1
});

const [selectedDonuts, setSelectedDonuts] = useState([
  "Plain"
]);

const [donutPackageSizes, setDonutPackageSizes] = useState({
  Plain: 1,
  Strawberry: 1,
  Banana: 1
});

const [donutPackageCounts, setDonutPackageCounts] = useState({
  Plain: 1,
  Strawberry: 1,
  Banana: 1
});

const [milkshakeExtraMilk, setMilkshakeExtraMilk] = useState(false);
const [donutExtraMilk, setDonutExtraMilk] = useState(false);

  const [cart, setCart] = useState([]);
  const [adminTab, setAdminTab] = useState("overview");

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerRegion, setCustomerRegion] = useState("");
  const [customerTown, setCustomerTown] = useState("");
  const [customTown, setCustomTown] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const [orders, setOrders] = useState([
    {
      id: "MB1001",
      customer: "Sample customer",
      phone: "Not provided",
      location: "Not provided",
      items: "2 Strawberry Kenkey Milkshakes",
      total: 30,
      status: "Pending"
    }
  ]);

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const menuItems = useMemo(() => [
    {
      name: "Kenkey Milkshake",
      category: "Milkshakes",
      description: "Creamy kenkey milkshake in your favourite flavour.",
      price: 15
    },
    {
      name: "Milky Doughnuts",
      category: "Doughnuts",
      description: "Soft, sweet milky doughnuts in delicious flavours.",
      price: 15
    }
  ].filter((item) => {
    const categoryMatch =
      category === "All" || item.category === category;
    const searchMatch =
      item.name.toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  }), [category, search]);

  const addToCart = (item) => {
    setCart((current) => [
      ...current,
      {
        ...item,
        id: `${Date.now()}-${Math.random()}`,
        quantity: 1
      }
    ]);
  };

  const addMilkshakes = () => {
  if (selectedMilkshakes.length === 0) {
    setCheckoutMessage("Please select at least one milkshake flavour.");
    return;
  }

  selectedMilkshakes.forEach((flavour) => {
    const quantity = Number(milkshakeQuantities[flavour] || 1);
    const price = 15 + (milkshakeExtraMilk ? 5 : 0);

    addToCart({
      name: `${flavour} Kenkey Milkshake${milkshakeExtraMilk ? " + Extra Milk" : ""}`,
      flavour,
      product: "Kenkey Milkshake",
      price,
      quantity,
      details: "Milkshake"
    });
  });

  setMilkshakeExtraMilk(false);
};

const addDonuts = () => {
  if (selectedDonuts.length === 0) {
    setCheckoutMessage("Please select at least one doughnut flavour.");
    return;
  }

  selectedDonuts.forEach((flavour) => {
    const packageSize = Number(donutPackageSizes[flavour] || 1);
    const packageCount = Number(donutPackageCounts[flavour] || 1);
    const price = donutPrices[packageSize] + (donutExtraMilk ? 5 : 0);

    addToCart({
      name: `${flavour} Milky Doughnuts (${packageSize}-piece package)${donutExtraMilk ? " + Extra Milk" : ""}`,
      flavour,
      product: "Milky Doughnuts",
      packageSize,
      price,
      quantity: packageCount,
      details: "Doughnuts"
    });
  });

  setDonutExtraMilk(false);
};

  const removeFromCart = (id) => {
    setCart((current) => current.filter(
      (item) => item.id !== id
    ));
  };

  const submitOrder = () => {
    if (!cart.length) {
      setCheckoutMessage("Please add items to your basket first.");
      return;
    }

    const town = customerTown === "__other__"
      ? customTown.trim()
      : customerTown;

    if (
      !customerName.trim() ||
      !customerPhone.trim() ||
      !customerRegion ||
      !town ||
      !deliveryAddress.trim()
    ) {
      setCheckoutMessage(
        "Please complete your name, phone number, region, town and delivery address."
      );
      return;
    }

    const location = `${town}, ${customerRegion}. Delivery address: ${deliveryAddress.trim()}`;

    const orderItems = cart.map((item) =>
      `• ${item.name} — ${money(item.price)}`
    ).join("\n");

    const message =
      `Hello MILKY BITES! I would like to place an order.\n\n` +
      `CUSTOMER DETAILS\n` +
      `Name: ${customerName.trim()}\n` +
      `Phone: ${customerPhone.trim()}\n` +
      `Region: ${customerRegion}\n` +
      `Town: ${town}\n` +
      `Delivery address: ${deliveryAddress.trim()}\n\n` +
      `ORDER DETAILS\n${orderItems}\n\n` +
      `Total: ${money(cartTotal)}\n\n` +
      `Thank you!`;

    const newOrder = {
      id: `MB${Date.now().toString().slice(-7)}`,
      customer: customerName.trim(),
      phone: customerPhone.trim(),
      location,
      items: cart.map((item) => item.name).join(", "),
      total: cartTotal,
      status: "Pending"
    };

    // Add the order to the currently open admin dashboard state.
    setOrders((current) => [newOrder, ...current]);

    // Open WhatsApp with the customer's complete order.
    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setCheckoutMessage(
      "Your order has been prepared. Please send the WhatsApp message to complete your order."
    );
  };

  const updateOrder = (id, status) => {
    setOrders((current) => current.map((order) =>
      order.id === id ? { ...order, status } : order
    ));
  };

  const goTo = (id) => {
    setPage("home");
    setMobileMenu(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth"
      });
    }, 80);
  };

  if (page === "admin") {
    return (
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <Logo />
          <p className="admin-label">ADMIN PANEL</p>

          <button
            className={adminTab === "overview" ? "admin-nav active" : "admin-nav"}
            onClick={() => setAdminTab("overview")}
          >
            <LayoutDashboard size={18} /> Overview
          </button>

          <button
            className={adminTab === "products" ? "admin-nav active" : "admin-nav"}
            onClick={() => setAdminTab("products")}
          >
            <Package size={18} /> Menu & prices
          </button>

          <button
            className={adminTab === "orders" ? "admin-nav active" : "admin-nav"}
            onClick={() => setAdminTab("orders")}
          >
            <ClipboardList size={18} /> Orders
          </button>

          <button
            className="admin-nav back-home"
            onClick={() => setPage("home")}
          >
            <Home size={18} /> View website
          </button>
        </aside>

        <main className="admin-main">
          <header className="admin-topbar">
            <div>
              <span className="eyebrow">MILKY BITES MANAGEMENT</span>
              <h1>
                {adminTab === "overview"
                  ? "Dashboard overview"
                  : adminTab === "products"
                  ? "Menu and prices"
                  : "Customer orders"}
              </h1>
            </div>

            <button
              className="outline-button"
              onClick={() => setPage("home")}
            >
              <LogOut size={16} /> Exit dashboard
            </button>
          </header>

          {adminTab === "overview" && (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <span>Menu categories</span>
                  <strong>2</strong>
                  <Package />
                </div>
                <div className="stat-card">
                  <span>Flavours</span>
                  <strong>9</strong>
                  <ShoppingBag />
                </div>
                <div className="stat-card">
                  <span>Orders in this session</span>
                  <strong>{orders.length}</strong>
                  <ClipboardList />
                </div>
                <div className="stat-card">
                  <span>Pending orders</span>
                  <strong>{orders.filter((o) => o.status === "Pending").length}</strong>
                  <Clock />
                </div>
              </div>

              <section className="admin-panel">
                <div className="panel-heading">
                  <div>
                    <span className="eyebrow">LATEST ACTIVITY</span>
                    <h2>Recent orders</h2>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setAdminTab("orders")}
                  >
                    View all <ChevronRight size={16} />
                  </button>
                </div>
                <OrdersTable orders={orders.slice(0, 4)} updateOrder={updateOrder} />
              </section>
            </>
          )}

          {adminTab === "products" && (
            <section className="admin-panel">
              <span className="eyebrow">CURRENT MENU</span>
              <h2>Kenkey milkshake</h2>
              <p className="admin-menu-price">
                All flavours: <strong>GH₵15 each</strong>
              </p>
              <div className="admin-flavours">
                {milkshakeFlavours.map((flavour) => (
                  <span key={flavour}>{flavour}</span>
                ))}
              </div>
              <p className="admin-menu-price">
                Extra milk: <strong>GH₵5</strong>
              </p>

              <hr />

              <h2>Milky doughnuts</h2>
              <div className="admin-flavours">
                {donutFlavours.map((flavour) => (
                  <span key={flavour}>{flavour}</span>
                ))}
              </div>

              <div className="price-list">
                {Object.entries(donutPrices).map(([quantity, price]) => (
                  <div key={quantity}>
                    <span>{quantity} doughnut{quantity === "1" ? "" : "s"}</span>
                    <strong>{money(price)}</strong>
                  </div>
                ))}
              </div>

              <p className="admin-menu-price">
                Extra milk: <strong>GH₵5</strong>
              </p>
            </section>
          )}

          {adminTab === "orders" && (
            <section className="admin-panel">
              <div className="panel-heading">
                <div>
                  <span className="eyebrow">CUSTOMER ACTIVITY</span>
                  <h2>Orders and customer details</h2>
                </div>
              </div>

              <OrdersTable orders={orders} updateOrder={updateOrder} />

              <p className="admin-disclaimer">
                Orders shown here are held temporarily in this browser session.
                A shared database is required for permanent storage and access
                across devices.
              </p>
            </section>
          )}

          <p className="admin-disclaimer">
            Dashboard demonstration: orders are not yet stored in a permanent
            shared database.
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="site-shell" id="home">
      <div className="announcement">
        A little sweetness, a lot of happiness. Welcome to MILKY BITES!
      </div>

      <header className="site-header">
        <Logo />

        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenu ? "main-nav open" : "main-nav"}>
          <button onClick={() => goTo("home")}>Home</button>
          <button onClick={() => goTo("menu")}>Our menu</button>
          <button onClick={() => goTo("videos")}>Videos</button>
          <button onClick={() => goTo("about")}>About us</button>
          <button className="nav-order" onClick={() => goTo("menu")}>
            <ShoppingBag size={16} /> Order now
          </button>
          <button className="cart-nav" onClick={() => goTo("cart")}>
            <ShoppingCart size={18} /><span>{cartCount}</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="hero-kicker">SIP · BITE · SMILE</span>
            <h1>Good vibes.<br /><em>Great bites.</em></h1>
            <p>
              Enjoy our creamy kenkey milkshakes and soft, sweet milky
              doughnuts. Pick your favourite flavour and let us make your
              day sweeter.
            </p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => goTo("menu")}>
                Explore our menu <ChevronRight size={18} />
              </button>
              <button className="secondary-button" onClick={() => goTo("videos")}>
                <Play size={16} /> Watch our videos
              </button>
            </div>
            <div className="hero-note">
              <span>✦</span> Freshly made. Lovingly served.
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-image-frame">
              <img
                src="https://res.cloudinary.com/oz4t0ixr/image/upload/f_auto,q_auto/7df3c6a6-9914-479a-8d5b-bc4885303c10"
                alt="MILKY BITES treat"
              />
            </div>
            <div className="floating-note">
              <strong>Made with love</strong>
              <span>Every sip, every bite.</span>
            </div>
            <span className="hero-spark spark-one">✦</span>
            <span className="hero-spark spark-two">✳</span>
          </div>
        </section>

        <section className="trust-strip">
          <div><strong>01</strong><span>Deliciously creamy</span></div>
          <div><strong>02</strong><span>Freshly prepared</span></div>
          <div><strong>03</strong><span>Made to make you smile</span></div>
        </section>

        <section className="menu-section section-pad" id="menu">
          <div className="section-heading">
            <span className="eyebrow">THE GOOD STUFF</span>
            <h2>Find your <em>favourite.</em></h2>
            <p>
              Choose your flavour, add extra milk if you like, and add
              your selection to your basket.
            </p>
          </div>

          <div className="menu-tools">
            <div className="category-tabs">
              {["All", "Milkshakes", "Doughnuts"].map((item) => (
                <button
                  key={item}
                  className={category === item ? "category-tab selected" : "category-tab"}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <label className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search menu..."
              />
            </label>
          </div>

          <div className="order-options">
            {menuItems.some((item) => item.category === "Milkshakes") && (
              <article className="order-card">
                <div className="order-card-image milkshake-art">
                  <span>🥤</span>
                </div>

                <div className="order-card-content">
                  <span className="product-tag-inline">KENKEY MILKSHAKE</span>
                  <h3>Kenkey Milkshake</h3>
                  <p>
                    Choose from five delicious flavours. Each milkshake
                    is GH₵15.
                  </p>

                  <label className="field-label">Choose your flavour</label>
                  <select
                    value={milkshakeFlavour}
                    onChange={(e) => setMilkshakeFlavour(e.target.value)}
                  >
                    {milkshakeFlavours.map((flavour) => (
                      <option key={flavour}>{flavour}</option>
                    ))}
                  </select>

                  <label className="extra-option">
                    <input
                      type="checkbox"
                      checked={milkshakeExtraMilk}
                      onChange={(e) => setMilkshakeExtraMilk(e.target.checked)}
                    />
                    <span>Extra milk <strong>+ GH₵5</strong></span>
                  </label>

                  <div className="order-card-bottom">
                    <strong>{money(15 + (milkshakeExtraMilk ? 5 : 0))}</strong>
                    <button className="add-button" onClick={addMilkshake}>
                      <Plus size={17} /> Add to basket
                    </button>
                  </div>
                </div>
              </article>
            )}

            {menuItems.some((item) => item.category === "Doughnuts") && (
              <article className="order-card">
                <div className="order-card-image donut-art">
                  <span>🍩</span>
                </div>

                <div className="order-card-content">
                  <span className="product-tag-inline">MILKY DOUGHNUTS</span>
                  <h3>Milky Doughnuts</h3>
                  <p>
                    Choose your flavour and select your doughnut package.
                  </p>

                  <label className="field-label">Choose your flavour</label>
                  <select
                    value={donutFlavour}
                    onChange={(e) => setDonutFlavour(e.target.value)}
                  >
                    {donutFlavours.map((flavour) => (
                      <option key={flavour}>{flavour}</option>
                    ))}
                  </select>

                  <label className="field-label">Choose quantity</label>
                  <select
                    value={donutQuantity}
                    onChange={(e) => setDonutQuantity(Number(e.target.value))}
                  >
                    {Object.entries(donutPrices).map(([quantity, price]) => (
                      <option value={quantity} key={quantity}>
                        {quantity} doughnut{quantity === "1" ? "" : "s"} — {money(price)}
                      </option>
                    ))}
                  </select>

                  <label className="extra-option">
                    <input
                      type="checkbox"
                      checked={donutExtraMilk}
                      onChange={(e) => setDonutExtraMilk(e.target.checked)}
                    />
                    <span>Extra milk <strong>+ GH₵5</strong></span>
                  </label>

                  <div className="order-card-bottom">
                    <strong>
                      {money(donutPrices[donutQuantity] + (donutExtraMilk ? 5 : 0))}
                    </strong>
                    <button className="add-button" onClick={addDonuts}>
                      <Plus size={17} /> Add to basket
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>

          {menuItems.length === 0 && (
            <p className="empty-state">No menu items match your search.</p>
          )}

          <div className="price-information">
            <h3>Our doughnut prices</h3>
            <div className="price-list">
              {Object.entries(donutPrices).map(([quantity, price]) => (
                <div key={quantity}>
                  <span>{quantity} doughnut{quantity === "1" ? "" : "s"}</span>
                  <strong>{money(price)}</strong>
                </div>
              ))}
            </div>
            <p>
              Extra milk costs GH₵5 for either a kenkey milkshake
              or milky doughnuts.
            </p>
          </div>
        </section>

        <section className="cart-section section-pad" id="cart">
          <div className="section-heading compact-heading">
            <span className="eyebrow">YOUR SELECTION</span>
            <h2>Your <em>basket.</em></h2>
            <p>
              Check your selection and enter your delivery details
              before sending your order.
            </p>
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={32} />
              <p>Your basket is waiting for something delicious.</p>
              <button className="secondary-button" onClick={() => goTo("menu")}>
                Browse the menu
              </button>
            </div>
          ) : (
            <div className="cart-panel">
              {cart.map((item) => (
                <div className="cart-row" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <small>{money(item.price)}</small>
                  </div>
                  <strong>{money(item.price)}</strong>
                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}

              <div className="cart-total">
                <span>Total</span>
                <strong>{money(cartTotal)}</strong>
              </div>

              <div className="delivery-form">
                <div className="section-heading compact-heading">
                  <span className="eyebrow">DELIVERY INFORMATION</span>
                  <h2>Your <em>location.</em></h2>
                  <p>
                    Enter your contact details and delivery location
                    so we can process your order.
                  </p>
                </div>

                <label className="field-label">
                  <User size={16} /> Full name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  autoComplete="name"
                />

                <label className="field-label">
                  <Phone size={16} /> Phone number
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="e.g. 024 123 4567"
                  autoComplete="tel"
                />

                <label className="field-label">
                  <MapPin size={16} /> Select your region
                </label>
                <select
                  value={customerRegion}
                  onChange={(e) => {
                    setCustomerRegion(e.target.value);
                    setCustomerTown("");
                    setCustomTown("");
                  }}
                >
                  <option value="">Choose your region</option>
                  {ghanaRegions.map((region) => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>

                {customerRegion && (
                  <>
                    <label className="field-label">
                      <MapPin size={16} /> Select your town
                    </label>
                    <select
                      value={customerTown}
                      onChange={(e) => {
                        setCustomerTown(e.target.value);
                        setCustomTown("");
                      }}
                    >
                      <option value="">Choose your town</option>
                      {(ghanaTowns[customerRegion] || []).map((town) => (
                        <option key={town} value={town}>{town}</option>
                      ))}
                      <option value="__other__">My town is not listed</option>
                    </select>
                  </>
                )}

                {customerTown === "__other__" && (
                  <>
                    <label className="field-label">Enter your town</label>
                    <input
                      type="text"
                      value={customTown}
                      onChange={(e) => setCustomTown(e.target.value)}
                      placeholder="Type your town or community"
                    />
                  </>
                )}

                <label className="field-label">
                  <MapPin size={16} /> Detailed delivery location
                </label>
                <textarea
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Enter your area, street, house number, landmark or directions"
                  rows={4}
                />

                <p className="admin-disclaimer">
                  Please check that your phone number and delivery
                  address are correct before placing your order.
                </p>

                {checkoutMessage && (
                  <p role="status" className="checkout-message">
                    {checkoutMessage}
                  </p>
                )}

                <button
                  className="primary-button checkout-button"
                  onClick={submitOrder}
                >
                  Send order via WhatsApp <MessageCircle size={18} />
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="video-section section-pad" id="videos">
          <div className="section-heading light-heading">
            <span className="eyebrow">A CLOSER LOOK</span>
            <h2>See the <em>goodness.</em></h2>
            <p>Take a look at the MILKY BITES experience.</p>
          </div>

          <div className="video-grid">
            {videos.map((url, index) => (
              <div className="video-card" key={url}>
                <div className="video-frame">
                  <iframe
                    src={url}
                    title={`MILKY BITES video ${index + 1}`}
                    allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                    allowFullScreen
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
                <span>0{index + 1} / MILKY BITES</span>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="about-logo">
            <img src="/milky-bites-logo.png" alt="MILKY BITES logo" />
          </div>

          <div className="about-copy">
            <span className="eyebrow">A LITTLE ABOUT US</span>
            <h2>Made for the love of <em>good treats.</em></h2>
            <p>
              At MILKY BITES, we believe the little things make life sweeter.
              Enjoy our kenkey milkshakes in plain kenkey, strawberry,
              vanilla, banana and chocolate flavours, plus our plain,
              chocolate, strawberry and banana milky doughnuts.
            </p>
            <button
              className="primary-button"
              onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank")}
            >
              Chat with us <MessageCircle size={17} />
            </button>
          </div>
        </section>

        <section className="contact-banner">
          <div>
            <span className="eyebrow">READY FOR A TREAT?</span>
            <h2>Your next favourite bite is one message away.</h2>
          </div>
          <a
            className="light-button"
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp MILKY BITES <MessageCircle size={18} />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <Logo />
        <p>KENKEY MILKSHAKE &amp; MILKY DOUGHNUTS</p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={16} /> 0593512502
        </a>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MILKY BITES. All rights reserved.</span>
          <button onClick={() => {
            setPage("admin");
            window.scrollTo(0, 0);
          }}>
            Admin dashboard
          </button>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with MILKY BITES on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}

function OrdersTable({ orders, updateOrder }) {
  if (!orders.length) {
    return <p className="empty-state">There are no orders yet.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Location</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td><strong>{order.id}</strong></td>
              <td>{order.customer}</td>
              <td>{order.phone}</td>
              <td>{order.location}</td>
              <td>{order.items}</td>
              <td>{money(order.total)}</td>
              <td>
                <select
                  className={`status-select ${order.status.toLowerCase()}`}
                  value={order.status}
                  onChange={(e) => updateOrder(order.id, e.target.value)}
                >
                  <option>Pending</option>
                  <option>Preparing</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
