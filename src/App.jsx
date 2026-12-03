
import React, { useMemo, useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  Menu, X, ShoppingBag, ShoppingCart, Plus, Minus, Trash2,
  LayoutDashboard, Package, ClipboardList, Home, MessageCircle,
  ChevronRight, TrendingUp, Clock, Search, LogOut, Milk,
  CheckCircle, MapPin, User, Phone, Lock, RefreshCw
} from "lucide-react";
import "./App.css";

const WHATSAPP_NUMBER = "233593512502";
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = SUPABASE_URL && SUPABASE_ANON_KEY
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const milkshakeFlavours = [
  "Plain Kenkey", "Strawberry", "Vanilla", "Banana", "Chocolate"
];

const donutFlavours = ["Plain", "Chocolate", "Strawberry", "Banana"];
const donutPrices = { 1: 15, 2: 25, 3: 40, 4: 55, 5: 70 };

const ghanaRegions = [
  "Ahafo", "Ashanti", "Bono", "Bono East", "Central", "Eastern",
  "Greater Accra", "North East", "Northern", "Oti", "Savannah",
  "Upper East", "Upper West", "Volta", "Western", "Western North"
];

const money = (amount) =>
  `GH₵${Number(amount || 0).toFixed(2).replace(/\.00$/, "")}`;

const heroImage =
  "https://res.cloudinary.com/oz4t0ixr/image/upload/f_auto,q_auto/7df3c6a6-9914-479a-8d5b-bc4885303c10";

function Logo() {
  return (
    <a className="brand-logo" href="#home" aria-label="Milky Bites home">
      <img src="/milky-bites-logo.png" alt="MILKY BITES logo" />
      <span>MILKY BITES</span>
    </a>
  );
}

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function ProductCard({ title, description, type, onAdd }) {
  const isMilkshake = type === "milkshake";
  const flavours = isMilkshake ? milkshakeFlavours : donutFlavours;
  const [quantities, setQuantities] = useState(
    Object.fromEntries(flavours.map((flavour) => [flavour, 0]))
  );
  const [extraMilk, setExtraMilk] = useState(false);
  const [packageSize, setPackageSize] = useState(1);
  const [packages, setPackages] = useState(
    Object.fromEntries(flavours.map((flavour) => [flavour, 0]))
  );

  const selectedTotal = isMilkshake
    ? flavours.reduce((sum, flavour) => {
        const qty = Number(quantities[flavour] || 0);
        return sum + qty * (15 + (extraMilk ? 5 : 0));
      }, 0)
    : flavours.reduce((sum, flavour) => {
        return sum + Number(packages[flavour] || 0) * donutPrices[packageSize];
      }, 0);

  const changeValue = (setter, values, flavour, value) => {
    setter({ ...values, [flavour]: Math.max(0, Number(value) || 0) });
  };

  const addSelected = () => {
    const items = isMilkshake
      ? flavours.filter((flavour) => quantities[flavour] > 0).map((flavour) => ({
          id: `milkshake-${flavour}-${extraMilk ? "extra" : "regular"}`,
          name: `${flavour} Kenkey Milkshake`,
          flavour,
          type: "Milkshake",
          quantity: Number(quantities[flavour]),
          unitPrice: 15 + (extraMilk ? 5 : 0),
          extraMilk,
          total: Number(quantities[flavour]) * (15 + (extraMilk ? 5 : 0))
        }))
      : flavours.filter((flavour) => packages[flavour] > 0).map((flavour) => ({
          id: `donut-${flavour}-${packageSize}`,
          name: `${flavour} Milky Doughnuts`,
          flavour,
          type: "Doughnuts",
          packageSize: Number(packageSize),
          quantity: Number(packages[flavour]),
          unitPrice: donutPrices[packageSize],
          total: Number(packages[flavour]) * donutPrices[packageSize]
        }));

    if (!items.length) {
      alert(isMilkshake
        ? "Please select a quantity for at least one milkshake flavour."
        : "Please select at least one doughnut package.");
      return;
    }

    onAdd(items);
    setQuantities(Object.fromEntries(flavours.map((flavour) => [flavour, 0])));
    setPackages(Object.fromEntries(flavours.map((flavour) => [flavour, 0])));
    setExtraMilk(false);
  };

  return (
    <article className="order-card">
      <div className={`order-card-image ${isMilkshake ? "milkshake-art" : "donut-art"}`}>
        <span>{isMilkshake ? "🥤" : "🍩"}</span>
      </div>
      <div className="order-card-content">
        <span className="product-tag-inline">
          {isMilkshake ? "FRESHLY PREPARED" : "SOFT & DELICIOUS"}
        </span>
        <h3>{title}</h3>
        <p>{description}</p>

        {isMilkshake ? (
          <>
            <div className="flavour-picker">
              {flavours.map((flavour) => (
                <div className="flavour-line" key={flavour}>
                  <label>{flavour}</label>
                  <div className="quantity-control">
                    <button type="button" onClick={() =>
                      changeValue(setQuantities, quantities, flavour, quantities[flavour] - 1)
                    }><Minus size={14} /></button>
                    <span>{quantities[flavour]}</span>
                    <button type="button" onClick={() =>
                      changeValue(setQuantities, quantities, flavour, quantities[flavour] + 1)
                    }><Plus size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
            <label className="extra-option">
              <input
                type="checkbox"
                checked={extraMilk}
                onChange={(event) => setExtraMilk(event.target.checked)}
              />
              <span>Extra milk <strong>+GH₵5 per drink</strong></span>
            </label>
            <p className="price-hint">GH₵15 each · Extra milk GH₵5 per drink</p>
          </>
        ) : (
          <>
            <label className="field-label">Choose package size for each flavour</label>
            <select value={packageSize} onChange={(event) => setPackageSize(Number(event.target.value))}>
              {Object.entries(donutPrices).map(([size, price]) => (
                <option key={size} value={size}>
                  {size} doughnut{size === "1" ? "" : "s"} — {money(price)}
                </option>
              ))}
            </select>
            <div className="flavour-picker">
              {flavours.map((flavour) => (
                <div className="flavour-line" key={flavour}>
                  <label>{flavour} packages</label>
                  <div className="quantity-control">
                    <button type="button" onClick={() =>
                      changeValue(setPackages, packages, flavour, packages[flavour] - 1)
                    }><Minus size={14} /></button>
                    <span>{packages[flavour]}</span>
                    <button type="button" onClick={() =>
                      changeValue(setPackages, packages, flavour, packages[flavour] + 1)
                    }><Plus size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
            <p className="price-hint">Choose a package size, then enter the number of packages for each flavour.</p>
          </>
        )}

        <div className="order-card-bottom">
          <strong>{money(selectedTotal)}</strong>
          <button className="add-button" type="button" onClick={addSelected}>
            <Plus size={15} /> Add selected
          </button>
        </div>
      </div>
    </article>
  );
}

function CheckoutForm({ cart, total, onClose, onOrderPlaced }) {
  const [customer, setCustomer] = useState({
    fullName: "", phone: "", region: "", town: "", address: ""
  });
  const [sending, setSending] = useState(false);

  const update = (field, value) =>
    setCustomer((current) => ({ ...current, [field]: value }));

  const submitOrder = async (event) => {
    event.preventDefault();
    if (!cart.length) return alert("Your cart is empty.");
    if (!customer.fullName.trim() || !customer.phone.trim() ||
        !customer.region || !customer.town.trim() || !customer.address.trim()) {
      return alert("Please complete all delivery details.");
    }

    setSending(true);
    const orderNumber = `MB-${Date.now().toString().slice(-8)}`;
    const order = {
      order_number: orderNumber,
      customer_name: customer.fullName.trim(),
      phone: customer.phone.trim(),
      region: customer.region,
      town: customer.town.trim(),
      delivery_address: customer.address.trim(),
      items: cart,
      total,
      status: "pending"
    };

    try {
      if (!supabase) {
        alert("The Supabase database is not connected yet. Please complete the Supabase setup before accepting online orders.");
        setSending(false);
        return;
      }

      const { error } = await supabase.from("orders").insert(order);
      if (error) throw error;

      const itemLines = cart.map((item) => {
        const detail = item.type === "Doughnuts"
          ? `${item.quantity} package(s) × ${item.packageSize} doughnut package(s)`
          : `${item.quantity} drink(s)${item.extraMilk ? " with extra milk" : ""}`;
        return `• ${item.name} — ${detail}: ${money(item.total)}`;
      }).join("\n");

      const message =
`*NEW MILKY BITES ORDER*
Order: ${orderNumber}

*CUSTOMER DETAILS*
Name: ${customer.fullName}
Phone: ${customer.phone}
Region: ${customer.region}
Town/City: ${customer.town}
Delivery location: ${customer.address}

*ORDER*
${itemLines}

*TOTAL: ${money(total)}*

Thank you for ordering from MILKY BITES!`;

      onOrderPlaced();
      window.open(whatsappLink(message), "_blank");
      onClose();
      alert(`Your order ${orderNumber} has been saved. WhatsApp will open so you can send the order to MILKY BITES.`);
    } catch (error) {
      console.error(error);
      alert(`We could not save your order: ${error.message || "Please try again."}`);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <form className="checkout-modal" onSubmit={submitOrder}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">ALMOST THERE</span>
            <h2>Delivery details</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose}><X /></button>
        </div>
        <p className="checkout-intro">Enter your details so we can process your MILKY BITES order.</p>

        <label className="field-label">Full name</label>
        <input required value={customer.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="Your full name" />

        <label className="field-label">Phone number</label>
        <input required type="tel" value={customer.phone} onChange={(e) => update("phone", e.target.value)} placeholder="e.g. 024 000 0000" />

        <label className="field-label">Region</label>
        <select required value={customer.region} onChange={(e) => update("region", e.target.value)}>
          <option value="">Select your region</option>
          {ghanaRegions.map((region) => <option key={region}>{region}</option>)}
        </select>

        <label className="field-label">Town / City</label>
        <input required value={customer.town} onChange={(e) => update("town", e.target.value)} placeholder="Enter your town or city" />

        <label className="field-label">Detailed delivery location</label>
        <textarea required rows="3" value={customer.address} onChange={(e) => update("address", e.target.value)} placeholder="House number, street, landmark or directions" />

        <div className="checkout-summary">
          <span>Order total</span>
          <strong>{money(total)}</strong>
        </div>
        <button className="primary-button checkout-submit" disabled={sending}>
          {sending ? "Submitting order..." : "Place order & continue to WhatsApp"}
          <ChevronRight size={17} />
        </button>
        <p className="secure-note">Your order is saved to the MILKY BITES dashboard before WhatsApp opens.</p>
      </form>
    </div>
  );
}

function CartSection({ cart, setCart, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.total, 0);

  const removeItem = (id) => setCart((items) => items.filter((item) => item.id !== id));

  return (
    <section className="cart-section section-pad" id="cart">
      <div className="section-heading compact-heading">
        <span className="eyebrow">YOUR SELECTION</span>
        <h2>Your <em>shopping cart</em></h2>
        <p>Review your items before completing your order.</p>
      </div>
      {!cart.length ? (
        <div className="empty-cart">
          <ShoppingBag size={38} />
          <strong>Your cart is empty</strong>
          <p>Add your favourite milkshakes and doughnuts to get started.</p>
          <a className="primary-button" href="#order">Explore the menu</a>
        </div>
      ) : (
        <div className="cart-panel">
          {cart.map((item) => (
            <div className="cart-row" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <small>
                  {item.type === "Doughnuts"
                    ? `${item.quantity} package(s) · ${item.packageSize} doughnuts per package`
                    : `${item.quantity} drink(s)${item.extraMilk ? " · Extra milk" : ""}`}
                </small>
                <small>{money(item.total)}</small>
              </div>
              <button className="remove-button" type="button" onClick={() => removeItem(item.id)} aria-label="Remove item">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <div className="cart-total"><span>Total</span><strong>{money(total)}</strong></div>
          <button className="primary-button checkout-button" onClick={onCheckout}>
            Continue to checkout <ChevronRight size={17} />
          </button>
        </div>
      )}
    </section>
  );
}

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const signIn = async (event) => {
    event.preventDefault();
    if (!supabase) return alert("Supabase is not configured yet.");
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return alert(error.message);
    onLogin(data.session);
  };

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={signIn}>
        <Logo />
        <span className="eyebrow">MANAGEMENT PORTAL</span>
        <h1>Admin sign in</h1>
        <p>Sign in with your authorised dashboard account.</p>
        <label className="field-label">Email address</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Admin email" />
        <label className="field-label">Password</label>
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        <button className="primary-button checkout-submit" disabled={loading}>
          <Lock size={16} /> {loading ? "Signing in..." : "Sign in"}
        </button>
        <a href="#home" className="back-link">Back to website</a>
      </form>
    </div>
  );
}

function AdminDashboard({ session, onLogout }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("Overview");
  const [errorMessage, setErrorMessage] = useState("");

  const loadOrders = async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setErrorMessage(error.message);
    else {
      setOrders(data || []);
      setErrorMessage("");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) return alert(error.message);
    setOrders((current) => current.map((order) =>
      order.id === id ? { ...order, status } : order
    ));
  };

  const totalSales = orders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + Number(order.total || 0), 0);

  const navItems = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Orders", icon: ClipboardList },
    { label: "Menu & prices", icon: Package }
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Logo />
        <p className="admin-label">MANAGEMENT</p>
        {navItems.map(({ label, icon: Icon }) => (
          <button key={label} className={`admin-nav ${tab === label ? "active" : ""}`} onClick={() => setTab(label)}>
            <Icon size={17} /> {label}
          </button>
        ))}
        <button className="admin-nav back-home" onClick={() => window.location.hash = "home"}>
          <Home size={17} /> View website
        </button>
        <button className="admin-nav" onClick={onLogout}>
          <LogOut size={17} /> Sign out
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <div>
            <span className="eyebrow">MILKY BITES MANAGEMENT</span>
            <h1>{tab}</h1>
          </div>
          <button className="outline-button" onClick={loadOrders}>
            <RefreshCw size={15} /> Refresh orders
          </button>
        </div>

        {errorMessage && <div className="error-message">{errorMessage}</div>}

        {tab === "Overview" && (
          <>
            <div className="stats-grid">
              <div className="stat-card"><span>Total orders</span><strong>{orders.length}</strong><ClipboardList /></div>
              <div className="stat-card"><span>Pending orders</span><strong>{orders.filter(o => o.status === "pending").length}</strong><Clock /></div>
              <div className="stat-card"><span>Completed orders</span><strong>{orders.filter(o => o.status === "completed").length}</strong><CheckCircle /></div>
              <div className="stat-card"><span>Order value</span><strong>{money(totalSales)}</strong><TrendingUp /></div>
            </div>
            <div className="admin-panel">
              <div className="panel-heading">
                <div><span className="eyebrow">LATEST ACTIVITY</span><h2>Recent orders</h2></div>
                <button className="text-button" onClick={() => setTab("Orders")}>View all <ChevronRight size={15} /></button>
              </div>
              <OrdersTable orders={orders.slice(0, 5)} loading={loading} updateStatus={updateStatus} />
            </div>
          </>
        )}

        {tab === "Orders" && (
          <div className="admin-panel">
            <div className="panel-heading">
              <div><span className="eyebrow">CUSTOMER PURCHASES</span><h2>All orders</h2></div>
              <span>{orders.length} orders</span>
            </div>
            <OrdersTable orders={orders} loading={loading} updateStatus={updateStatus} showDetails />
          </div>
        )}

        {tab === "Menu & prices" && (
          <div className="admin-panel">
            <span className="eyebrow">CURRENT MENU</span>
            <h2>Milkshakes</h2>
            <p className="admin-menu-price">All Kenkey milkshake flavours: <strong>GH₵15 each</strong></p>
            <p className="admin-menu-price">Extra milk: <strong>+GH₵5 per drink</strong></p>
            <div className="admin-flavours">{milkshakeFlavours.map(f => <span key={f}>{f}</span>)}</div>
            <hr />
            <h2>Milky Doughnuts</h2>
            <p className="admin-menu-price">Available flavours</p>
            <div className="admin-flavours">{donutFlavours.map(f => <span key={f}>{f}</span>)}</div>
            <div className="price-list">
              {Object.entries(donutPrices).map(([size, price]) => (
                <div key={size}><span>{size} doughnut{size === "1" ? "" : "s"}</span><strong>{money(price)}</strong></div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function OrdersTable({ orders, loading, updateStatus, showDetails = false }) {
  if (loading) return <p className="empty-state">Loading orders...</p>;
  if (!orders.length) return <p className="empty-state">No orders have been received yet.</p>;

  return (
    <div className="table-wrap">
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order</th><th>Customer</th><th>Total</th><th>Status</th>
            {showDetails && <th>Delivery details</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td><strong>{order.order_number || order.id}</strong><small>{new Date(order.created_at).toLocaleString()}</small></td>
              <td>{order.customer_name}<small>{order.phone}</small></td>
              <td><strong>{money(order.total)}</strong></td>
              <td>
                <select className={`status-select ${order.status}`} value={order.status} onChange={(e) => updateStatus(order.id, e.target.value)}>
                  <option value="pending">Pending</option>
                  <option value="preparing">Preparing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
              {showDetails && (
                <td>
                  {order.region}, {order.town}
                  <small>{order.delivery_address}</small>
                  <small>{Array.isArray(order.items) ? order.items.map(item => `${item.quantity} × ${item.name}`).join(", ") : ""}</small>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [adminSession, setAdminSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(window.location.hash === "#admin");

  useEffect(() => {
    const handleHash = () => setIsAdmin(window.location.hash === "#admin");
    window.addEventListener("hashchange", handleHash);

    if (supabase) {
      supabase.auth.getSession().then(({ data }) => {
        if (data.session) setAdminSession(data.session);
      });
    }
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.total, 0);

  const addItems = (newItems) => {
    setCart((current) => {
      const next = [...current];
      newItems.forEach((item) => {
        const existingIndex = next.findIndex((row) => row.id === item.id);
        if (existingIndex >= 0) {
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: next[existingIndex].quantity + item.quantity,
            total: next[existingIndex].total + item.total
          };
        } else next.push(item);
      });
      return next;
    });
    document.getElementById("cart")?.scrollIntoView({ behavior: "smooth" });
  };

  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setAdminSession(null);
    window.location.hash = "home";
    setIsAdmin(false);
  };

  if (isAdmin) {
    if (!adminSession) return <AdminLogin onLogin={setAdminSession} />;
    return <AdminDashboard session={adminSession} onLogout={logout} />;
  }

  return (
    <div className="site-shell" id="home">
      <div className="announcement">FRESHLY MADE WITH LOVE · ORDER FROM MILKY BITES</div>
      <header className="site-header">
        <Logo />
        <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
          <button onClick={() => { document.getElementById("home").scrollIntoView(); setMenuOpen(false); }}>Home</button>
          <button onClick={() => { document.getElementById("order").scrollIntoView(); setMenuOpen(false); }}>Our Menu</button>
          <button onClick={() => { document.getElementById("about").scrollIntoView(); setMenuOpen(false); }}>About Us</button>
          <button className="cart-nav" onClick={() => { document.getElementById("cart").scrollIntoView(); setMenuOpen(false); }}>
            <ShoppingCart size={17} /> Cart <span>{cartCount}</span>
          </button>
          <button className="nav-order" onClick={() => { document.getElementById("order").scrollIntoView(); setMenuOpen(false); }}>Order now</button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="hero-kicker">A LITTLE TASTE OF HAPPINESS</span>
          <h1>Good days<br />start with <em>good bites.</em></h1>
          <p>Enjoy delicious Kenkey milkshakes and soft, delightful Milky Doughnuts, freshly made for you.</p>
          <div className="hero-actions">
            <a href="#order" className="primary-button">Explore our menu <ChevronRight size={17} /></a>
            <a href="#about" className="secondary-button">Our story</a>
          </div>
          <div className="hero-note"><span>✦</span> Made fresh. Served with love.</div>
        </div>
        <div className="hero-art">
          <div className="hero-image-frame"><img src={heroImage} alt="MILKY BITES treat" /></div>
          <div className="floating-note"><strong>Made with love</strong><span>Every bite, every sip.</span></div>
          <span className="hero-spark spark-one">✳</span><span className="hero-spark spark-two">✦</span>
        </div>
      </section>

      <section className="trust-strip">
        <div><strong>01</strong><span>Freshly prepared</span></div>
        <div><strong>02</strong><span>Delicious flavours</span></div>
        <div><strong>03</strong><span>Made for sharing</span></div>
      </section>

      <section className="menu-section section-pad" id="order">
        <div className="section-heading">
          <span className="eyebrow">THE MILKY BITES MENU</span>
          <h2>Your favourites, <em>made fresh.</em></h2>
          <p>Choose your flavours and quantities, then add them to your cart.</p>
        </div>
        <div className="menu-tools">
          <div className="category-tabs">
            <span className="category-tab selected">Milkshakes & Doughnuts</span>
          </div>
          <label className="search-box"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search menu..." /></label>
        </div>
        <div className="order-options">
          {(!search || "kenkey milkshake milkshakes".includes(search.toLowerCase())) && (
            <ProductCard
              title="Kenkey Milkshake"
              description="A smooth and delicious milkshake in your favourite flavour."
              type="milkshake"
              onAdd={addItems}
            />
          )}
          {(!search || "milky doughnuts doughnut donuts".includes(search.toLowerCase())) && (
            <ProductCard
              title="Milky Doughnuts"
              description="Soft, tasty doughnuts available in four delicious flavours."
              type="donut"
              onAdd={addItems}
            />
          )}
        </div>
        <div className="price-information">
          <h3>Milky Doughnuts package prices</h3>
          <div className="price-list">
            {Object.entries(donutPrices).map(([size, price]) => (
              <div key={size}><span>{size} doughnut{size === "1" ? "" : "s"}</span><strong>{money(price)}</strong></div>
            ))}
          </div>
          <p>Kenkey milkshakes cost GH₵15 each. Extra milk is GH₵5 per drink.</p>
        </div>
      </section>

      <CartSection cart={cart} setCart={setCart} onCheckout={() => setCheckoutOpen(true)} />

      <section className="about-section section-pad" id="about">
        <div className="about-logo"><img src="/milky-bites-logo.png" alt="MILKY BITES logo" /></div>
        <div className="about-copy">
          <span className="eyebrow">OUR STORY</span>
          <h2>A little sweetness makes <em>every day better.</em></h2>
          <p>At MILKY BITES, we believe good food brings people together. We make delicious Kenkey milkshakes and Milky Doughnuts to add a little joy to your day.</p>
          <a className="primary-button" href="#order">Order your favourites <ChevronRight size={17} /></a>
        </div>
      </section>

      <section className="contact-banner">
        <div><span className="eyebrow">READY FOR A TREAT?</span><h2>Your next favourite bite is waiting.</h2></div>
        <a className="light-button" href={whatsappLink("Hello MILKY BITES, I would like to make an enquiry.")} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> Chat with us
        </a>
      </section>

      <footer className="site-footer">
        <Logo />
        <p>KENKEY MILKSHAKES · MILKY DOUGHNUTS</p>
        <a href={whatsappLink("Hello MILKY BITES!")} target="_blank" rel="noreferrer"><MessageCircle size={16} /> 0593512502</a>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MILKY BITES. All rights reserved.</span>
          <button onClick={() => { window.location.hash = "admin"; setIsAdmin(true); }}>Admin</button>
        </div>
      </footer>

      <a className="floating-whatsapp" href={whatsappLink("Hello MILKY BITES!")} target="_blank" rel="noreferrer" aria-label="WhatsApp MILKY BITES">
        <MessageCircle size={25} />
      </a>

      {checkoutOpen && (
        <CheckoutForm
          cart={cart}
          total={cartTotal}
          onClose={() => setCheckoutOpen(false)}
          onOrderPlaced={() => setCart([])}
        />
      )}
    </div>
  );
}
