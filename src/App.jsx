

import React, { useMemo, useState } from "react";

import {

  Menu, X, ShoppingBag, ShoppingCart, Play, Plus, Minus,

  Trash2, LayoutDashboard, Package, ClipboardList, Home,

  MessageCircle, ChevronRight, TrendingUp, Clock, Search, LogOut

} from "lucide-react";

import "./App.css";

const WHATSAPP_NUMBER = "233593512502";

const milkshakeFlavours = ["Plain Kenkey", "Strawberry", "Vanilla", "Banana", "Chocolate"];

const donutFlavours = ["Plain", "Chocolate", "Strawberry"];

const donutPrices = {

  1: 15,

  2: 25,

  3: 40,

  4: 55,

  5: 70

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

      <img

        src="/milky-bites-logo.png"

        alt="MILKY BITES Logo"

      />

      <span>MILKY BITES</span>

    </div>

  );

}

function App() {

  const [page, setPage] = useState("home");

  const [mobileMenu, setMobileMenu] = useState(false);

  const [category, setCategory] = useState("All");

  const [search, setSearch] = useState("");

  const [milkshakeFlavour, setMilkshakeFlavour] = useState("Plain Kenkey");

  const [donutFlavour, setDonutFlavour] = useState("Plain");

  const [donutQuantity, setDonutQuantity] = useState(1);

  const [milkshakeExtraMilk, setMilkshakeExtraMilk] = useState(false);

  const [donutExtraMilk, setDonutExtraMilk] = useState(false);

  const [cart, setCart] = useState([]);

  const [adminTab, setAdminTab] = useState("overview");

  const [orders, setOrders] = useState([

    { id: "MB1001", customer: "Sample customer", items: "2 Strawberry Kenkey Milkshakes", total: 30, status: "Pending" },

    { id: "MB1002", customer: "Sample customer", items: "3 Chocolate Doughnuts", total: 40, status: "Preparing" }

  ]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const menuItems = useMemo(() => [

    { name: "Kenkey Milkshake", category: "Milkshakes", description: "Creamy kenkey milkshake in your favourite flavour.", price: 15 },

    { name: "Milky Doughnuts", category: "Doughnuts", description: "Soft, sweet milky doughnuts in three delicious flavours.", price: 15 }

  ].filter((item) => {

    const categoryMatch = category === "All" || item.category === category;

    const searchMatch = item.name.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;

  }), [category, search]);

  const addToCart = (item) => {

    setCart((current) => [...current, { ...item, id: `${Date.now()}-${Math.random()}`, quantity: 1 }]);

  };

  const addMilkshake = () => {

    const extra = milkshakeExtraMilk ? 5 : 0;

    addToCart({

      name: `${milkshakeFlavour} Kenkey Milkshake${milkshakeExtraMilk ? " + Extra Milk" : ""}`,

      price: 15 + extra,

      quantity: 1,

      details: "Milkshake"

    });

    setMilkshakeExtraMilk(false);

  };

  const addDonuts = () => {

    const basePrice = donutPrices[donutQuantity];

    const extra = donutExtraMilk ? 5 : 0;

    addToCart({

      name: `${donutQuantity} ${donutFlavour} Milky Doughnut${donutQuantity > 1 ? "s" : ""}${donutExtraMilk ? " + Extra Milk" : ""}`,

      price: basePrice + extra,

      quantity: 1,

      details: "Doughnuts"

    });

    setDonutExtraMilk(false);

  };

  const removeFromCart = (id) => {

    setCart((current) => current.filter((item) => item.id !== id));

  };

  const orderOnWhatsApp = (items = cart) => {

    if (!items.length) return;

    const orderLines = items.map((item) =>

      `• ${item.name} — ${money(item.price)}`

    ).join("\n");

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const message = `Hello MILKY BITES! I would like to place an order:\n\n${orderLines}\n\nTotal: ${money(total)}\n\nPlease let me know how to proceed.`;

    window.open(

      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,

      "_blank",

      "noopener,noreferrer"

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

    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);

  };

  if (page === "admin") {

    return (

      <div className="admin-layout">

        <aside className="admin-sidebar">

          <Logo />

          <p className="admin-label">ADMIN PANEL</p>

          <button className={adminTab === "overview" ? "admin-nav active" : "admin-nav"} onClick={() => setAdminTab("overview")}><LayoutDashboard size={18} /> Overview</button>

          <button className={adminTab === "products" ? "admin-nav active" : "admin-nav"} onClick={() => setAdminTab("products")}><Package size={18} /> Menu & prices</button>

          <button className={adminTab === "orders" ? "admin-nav active" : "admin-nav"} onClick={() => setAdminTab("orders")}><ClipboardList size={18} /> Orders</button>

          <button className="admin-nav back-home" onClick={() => setPage("home")}><Home size={18} /> View website</button>

        </aside>

        <main className="admin-main">

          <header className="admin-topbar">

            <div>

              <span className="eyebrow">MILKY BITES MANAGEMENT</span>

              <h1>{adminTab === "overview" ? "Dashboard overview" : adminTab === "products" ? "Menu and prices" : "Customer orders"}</h1>

            </div>

            <button className="outline-button" onClick={() => setPage("home")}><LogOut size={16} /> Exit dashboard</button>

          </header>

          {adminTab === "overview" && <>

            <div className="stats-grid">

              <div className="stat-card"><span>Menu categories</span><strong>2</strong><Package /></div>

              <div className="stat-card"><span>Flavours</span><strong>8</strong><ShoppingBag /></div>

              <div className="stat-card"><span>Sample orders</span><strong>{orders.length}</strong><ClipboardList /></div>

              <div className="stat-card"><span>Pending orders</span><strong>{orders.filter((o) => o.status === "Pending").length}</strong><Clock /></div>

            </div>

            <section className="admin-panel">

              <div className="panel-heading"><div><span className="eyebrow">LATEST ACTIVITY</span><h2>Recent orders</h2></div><button className="text-button" onClick={() => setAdminTab("orders")}>View all <ChevronRight size={16} /></button></div>

              <OrdersTable orders={orders.slice(0, 4)} updateOrder={updateOrder} />

            </section>

          </>}

          {adminTab === "products" && <section className="admin-panel">

            <span className="eyebrow">CURRENT MENU</span>

            <h2>Kenkey milkshake</h2>

            <p className="admin-menu-price">All flavours: <strong>GH₵15 each</strong></p>

            <div className="admin-flavours">{milkshakeFlavours.map((flavour) => <span key={flavour}>{flavour}</span>)}</div>

            <p className="admin-menu-price">Extra milk: <strong>GH₵5</strong></p>

            <hr />

            <h2>Milky doughnuts</h2>

            <div className="admin-flavours">{donutFlavours.map((flavour) => <span key={flavour}>{flavour}</span>)}</div>

            <div className="price-list">

              {Object.entries(donutPrices).map(([quantity, price]) => (

                <div key={quantity}><span>{quantity} doughnut{quantity === "1" ? "" : "s"}</span><strong>{money(price)}</strong></div>

              ))}

            </div>

            <p className="admin-menu-price">Extra milk: <strong>GH₵5</strong></p>

            <p className="admin-disclaimer">These are the menu prices currently displayed on the customer website.</p>

          </section>}

          {adminTab === "orders" && <section className="admin-panel">

            <div className="panel-heading"><div><span className="eyebrow">CUSTOMER ACTIVITY</span><h2>Orders</h2></div></div>

            <OrdersTable orders={orders} updateOrder={updateOrder} />

            <p className="admin-disclaimer">These are sample orders for the dashboard demonstration. WhatsApp orders are received directly in your WhatsApp chat.</p>

          </section>}

          <p className="admin-disclaimer">This dashboard is a front-end demonstration. It does not save orders or changes permanently and is not password-protected.</p>

        </main>

      </div>

    );

  }

  return (

    <div className="site-shell" id="home">

      <div className="announcement">A little sweetness, a lot of happiness. Welcome to MILKY BITES!</div>

      <header className="site-header">

        <Logo />

        <button className="mobile-menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation">

          {mobileMenu ? <X /> : <Menu />}

        </button>

        <nav className={mobileMenu ? "main-nav open" : "main-nav"}>

          <button onClick={() => goTo("home")}>Home</button>

          <button onClick={() => goTo("menu")}>Our menu</button>

          <button onClick={() => goTo("videos")}>Videos</button>

          <button onClick={() => goTo("about")}>About us</button>

          <button className="nav-order" onClick={() => goTo("menu")}><ShoppingBag size={16} /> Order now</button>

          <button className="cart-nav" onClick={() => goTo("cart")}><ShoppingCart size={18} /><span>{cartCount}</span></button>

        </nav>

      </header>

      <main>

        <section className="hero">

          <div className="hero-copy">

            <span className="hero-kicker">SIP · BITE · SMILE</span>

            <h1>Good vibes.<br /><em>Great bites.</em></h1>

            <p>Enjoy our creamy kenkey milkshakes and soft, sweet milky doughnuts. Pick your favourite flavour and let us make your day sweeter.</p>

            <div className="hero-actions">

              <button className="primary-button" onClick={() => goTo("menu")}>Explore our menu <ChevronRight size={18} /></button>

              <button className="secondary-button" onClick={() => goTo("videos")}><Play size={16} /> Watch our videos</button>

            </div>

            <div className="hero-note"><span>✦</span> Freshly made. Lovingly served.</div>

          </div>

          <div className="hero-art">

            <div className="hero-image-frame">

              <img src="https://res.cloudinary.com/oz4t0ixr/image/upload/f_auto,q_auto/7df3c6a6-9914-479a-8d5b-bc4885303c10" alt="MILKY BITES treat" />

            </div>

            <div className="floating-note"><strong>Made with love</strong><span>Every sip, every bite.</span></div>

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

            <p>Choose your flavour, add extra milk if you like, and order directly through WhatsApp.</p>

          </div>

          <div className="menu-tools">

            <div className="category-tabs">

              {["All", "Milkshakes", "Doughnuts"].map((item) => (

                <button key={item} className={category === item ? "category-tab selected" : "category-tab"} onClick={() => setCategory(item)}>{item}</button>

              ))}

            </div>

            <label className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search menu..." /></label>

          </div>

          <div className="order-options">

            {menuItems.some((item) => item.category === "Milkshakes") && (

              <article className="order-card">

                <div className="order-card-image milkshake-art"><span>🥤</span></div>

                <div className="order-card-content">

                  <span className="product-tag-inline">KENKEY MILKSHAKE</span>

                  <h3>Kenkey Milkshake</h3>

                  <p>Choose from five delicious flavours. Each milkshake is GH₵15.</p>

                  <label className="field-label">Choose your flavour</label>

                  <select value={milkshakeFlavour} onChange={(e) => setMilkshakeFlavour(e.target.value)}>

                    {milkshakeFlavours.map((flavour) => <option key={flavour}>{flavour}</option>)}

                  </select>

                  <label className="extra-option">

                    <input type="checkbox" checked={milkshakeExtraMilk} onChange={(e) => setMilkshakeExtraMilk(e.target.checked)} />

                    <span>Extra milk <strong>+ GH₵5</strong></span>

                  </label>

                  <div className="order-card-bottom">

                    <strong>{money(15 + (milkshakeExtraMilk ? 5 : 0))}</strong>

                    <button className="add-button" onClick={addMilkshake}><Plus size={17} /> Add to basket</button>

                  </div>

                </div>

              </article>

            )}

            {menuItems.some((item) => item.category === "Doughnuts") && (

              <article className="order-card">

                <div className="order-card-image donut-art"><span>🍩</span></div>

                <div className="order-card-content">

                  <span className="product-tag-inline">MILKY DOUGHNUTS</span>

                  <h3>Milky Doughnuts</h3>

                  <p>Choose plain, chocolate or strawberry, then select your quantity.</p>

                  <label className="field-label">Choose your flavour</label>

                  <select value={donutFlavour} onChange={(e) => setDonutFlavour(e.target.value)}>

                    {donutFlavours.map((flavour) => <option key={flavour}>{flavour}</option>)}

                  </select>

                  <label className="field-label">Choose quantity</label>

                  <select value={donutQuantity} onChange={(e) => setDonutQuantity(Number(e.target.value))}>

                    {Object.entries(donutPrices).map(([quantity, price]) => (

                      <option value={quantity} key={quantity}>{quantity} doughnut{quantity === "1" ? "" : "s"} — {money(price)}</option>

                    ))}

                  </select>

                  <label className="extra-option">

                    <input type="checkbox" checked={donutExtraMilk} onChange={(e) => setDonutExtraMilk(e.target.checked)} />

                    <span>Extra milk <strong>+ GH₵5</strong></span>

                  </label>

                  <div className="order-card-bottom">

                    <strong>{money(donutPrices[donutQuantity] + (donutExtraMilk ? 5 : 0))}</strong>

                    <button className="add-button" onClick={addDonuts}><Plus size={17} /> Add to basket</button>

                  </div>

                </div>

              </article>

            )}

          </div>

          {menuItems.length === 0 && <p className="empty-state">No menu items match your search.</p>}

          <div className="price-information">

            <h3>Our doughnut prices</h3>

            <div className="price-list">

              {Object.entries(donutPrices).map(([quantity, price]) => (

                <div key={quantity}><span>{quantity} doughnut{quantity === "1" ? "" : "s"}</span><strong>{money(price)}</strong></div>

              ))}

            </div>

            <p>Extra milk costs GH₵5 for either a kenkey milkshake or milky doughnuts.</p>

          </div>

        </section>

        <section className="cart-section section-pad" id="cart">

          <div className="section-heading compact-heading">

            <span className="eyebrow">YOUR SELECTION</span>

            <h2>Your <em>basket.</em></h2>

            <p>Check your selection before sending your order to MILKY BITES on WhatsApp.</p>

          </div>

          {cart.length === 0 ? (

            <div className="empty-cart">

              <ShoppingBag size={32} />

              <p>Your basket is waiting for something delicious.</p>

              <button className="secondary-button" onClick={() => goTo("menu")}>Browse the menu</button>

            </div>

          ) : (

            <div className="cart-panel">

              {cart.map((item) => (

                <div className="cart-row" key={item.id}>

                  <div><strong>{item.name}</strong><small>{money(item.price)}</small></div>

                  <strong>{money(item.price)}</strong>

                  <button className="remove-button" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={17} /></button>

                </div>

              ))}

              <div className="cart-total"><span>Total</span><strong>{money(cartTotal)}</strong></div>

              <button className="primary-button checkout-button" onClick={() => orderOnWhatsApp()}>Order via WhatsApp <MessageCircle size={18} /></button>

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

                  <iframe src={url} title={`MILKY BITES video ${index + 1}`} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen loading={index === 0 ? "eager" : "lazy"} />

                </div>

                <span>0{index + 1} / MILKY BITES</span>

              </div>

            ))}

          </div>

        </section>

        <section className="about-section section-pad" id="about">

          <div className="about-logo"><img src="/milky-bites-logo.png" alt="MILKY BITES logo" /></div>

          <div className="about-copy">

            <span className="eyebrow">A LITTLE ABOUT US</span>

            <h2>Made for the love of <em>good treats.</em></h2>

            <p>At MILKY BITES, we believe the little things make life sweeter. Enjoy our kenkey milkshakes in plain kenkey, strawberry, vanilla, banana and chocolate flavours, plus our plain, chocolate and strawberry milky doughnuts.</p>

            <button className="primary-button" onClick={() => orderOnWhatsApp([{ name: "MILKY BITES menu enquiry", price: 0, quantity: 1 }])}>Chat with us <MessageCircle size={17} /></button>

          </div>

        </section>

        <section className="contact-banner">

          <div><span className="eyebrow">READY FOR A TREAT?</span><h2>Your next favourite bite is one message away.</h2></div>

          <a className="light-button" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">WhatsApp MILKY BITES <MessageCircle size={18} /></a>

        </section>

      </main>

      <footer className="site-footer">

        <Logo />

        <p>KENKEY MILKSHAKE &amp; MILKY DOUGHNUTS</p>

        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><MessageCircle size={16} /> 0593512502</a>

        <div className="footer-bottom">

          <span>© {new Date().getFullYear()} MILKY BITES. All rights reserved.</span>

          <button onClick={() => { setPage("admin"); window.scrollTo(0, 0); }}>Admin dashboard</button>

        </div>

      </footer>

      <a className="floating-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" aria-label="Chat with MILKY BITES on WhatsApp"><MessageCircle size={24} /></a>

    </div>

  );

}

function OrdersTable({ orders, updateOrder }) {

  if (!orders.length) return <p className="empty-state">There are no orders yet.</p>;

  return (

    <div className="table-wrap">

      <table className="orders-table">

        <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>

        <tbody>

          {orders.map((order) => (

            <tr key={order.id}>

              <td><strong>{order.id}</strong></td>

              <td>{order.customer}</td>

              <td>{order.items}</td>

              <td>{money(order.total)}</td>

              <td>

                <select className={`status-select ${order.status.toLowerCase()}`} value={order.status} onChange={(e) => updateOrder(order.id, e.target.value)}>

                  <option>Pending</option><option>Preparing</option><option>Completed</option><option>Cancelled</option>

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
