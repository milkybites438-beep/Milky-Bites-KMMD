
import React, { useState } from "react";
import {
  Menu, X, ShoppingBag, ArrowUpRight, Plus, Minus,
  LayoutDashboard, Package, ClipboardList, Home,
  TrendingUp, Users, CircleDollarSign, Search,
  Play, Instagram, MessageCircle, ChevronRight
} from "lucide-react";
import "./App.css";

const videos = [
  {
    id: "e1ecb316-2abb-4f49-82c6-b8a7255e3058",
    cloud: "oz4t0ixr",
    title: "The MILKY BITES Experience",
    featured: true
  },
  { id: "00763ec0-bc88-4f2e-acf8-0d627523a05c", cloud: "ukwu1iso", title: "Made With Love" },
  { id: "00ef4771-92a0-47a8-bf22-9dd24516d63f", cloud: "ukwu1iso", title: "Sweet Moments" },
  { id: "1991bdd4-596f-4aa6-9102-ec7a4c610bb0", cloud: "ukwu1iso", title: "Our Delicious Creations" },
  { id: "3d05762c-d3bd-40bd-b7b6-58e3a1c7b4a1", cloud: "ukwu1iso", title: "Freshly Prepared" },
  { id: "f82580f6-d862-4093-b3ad-bdd15401f7a0", cloud: "ukwu1iso", title: "A Little Sweetness" },
  { id: "c5f9dd32-97fa-4e6c-a94a-c92a193b51e7", cloud: "ukwu1iso", title: "Taste The Goodness" },
  { id: "0c96df70-86e2-4cb9-b26b-b335cd1c54ec", cloud: "ukwu1iso", title: "Sweet Treats" },
  { id: "1b8b0e6b-ddcf-4362-818b-241c66d5dd1c", cloud: "ukwu1iso", title: "Made For You" },
  { id: "20ad4ef6-e7ec-4b7f-a23a-39f0dd6bdc29", cloud: "ukwu1iso", title: "The Final Touch" }
];

const products = [
  { id: 1, name: "Classic Kenkey Milkshake", category: "Milkshakes", price: 35, emoji: "🥤", description: "Our signature creamy kenkey blend." },
  { id: 2, name: "Chocolate Milkshake", category: "Milkshakes", price: 40, emoji: "🍫", description: "Rich, smooth chocolate goodness." },
  { id: 3, name: "Strawberry Milkshake", category: "Milkshakes", price: 40, emoji: "🍓", description: "Sweet strawberry and creamy milk." },
  { id: 4, name: "Classic Milky Doughnuts", category: "Doughnuts", price: 25, emoji: "🍩", description: "Soft, fluffy and delicious." },
  { id: 5, name: "Chocolate Doughnuts", category: "Doughnuts", price: 30, emoji: "🍩", description: "Dipped in smooth chocolate." },
  { id: 6, name: "Glazed Doughnuts", category: "Doughnuts", price: 25, emoji: "🍩", description: "Sweet glazed perfection." }
];

const initialOrders = [
  { id: "#MB001", customer: "Ama Mensah", item: "Classic Kenkey Milkshake", amount: 35, status: "Completed" },
  { id: "#MB002", customer: "Kofi Asare", item: "Chocolate Doughnuts", amount: 60, status: "Pending" },
  { id: "#MB003", customer: "Abena Owusu", item: "Strawberry Milkshake", amount: 40, status: "Preparing" },
  { id: "#MB004", customer: "Yaw Boateng", item: "Glazed Doughnuts", amount: 50, status: "Completed" }
];

// CHANGE THIS TO YOUR SISTER'S WHATSAPP NUMBER.
// Ghana format, without the + sign.
const WHATSAPP_NUMBER = "233000000000";

function App() {
  const [page, setPage] = useState("home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [adminTab, setAdminTab] = useState("Overview");
  const [orders, setOrders] = useState(initialOrders);

  const filteredProducts = products.filter(product =>
    (category === "All" || product.category === category) &&
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const addToCart = product => {
    setCart(prev => [...prev, product]);
  };

  const removeFromCart = index => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const orderWhatsApp = () => {
    if (!cart.length) return;

    const message = `Hello MILKY BITES! I would like to place an order:\n\n${cart.map(item => `• ${item.name} - GH₵${item.price}`).join("\n")}\n\nTotal: GH₵${cartTotal}\n\nPlease let me know how to proceed.`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const goTo = id => {
    setPage("home");
    setMobileMenu(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="app">

      {/* NAVIGATION */}
      <header className="navbar">
        <div className="brand" onClick={() => setPage("home")}>
          <div className="brand-mark">M<span>B</span></div>
          <div>
            <h2>MILKY BITES</h2>
            <small>EVERY BITE IS A DELIGHT</small>
          </div>
        </div>

        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a onClick={() => setPage("home")}>Home</a>
          <a onClick={() => goTo("showcase")}>Our Videos</a>
          <a onClick={() => goTo("menu")}>Our Menu</a>
          <a onClick={() => goTo("about")}>About</a>
          <button className="nav-order" onClick={() => goTo("menu")}>
            <ShoppingBag size={16}/> Order Now
          </button>
          <button className="nav-admin" onClick={() => setPage("dashboard")}>
            Admin ↗
          </button>
        </nav>
      </header>

      {page === "home" ? (
        <>
          {/* HERO */}
          <section className="hero">
            <div className="hero-content">
              <span className="eyebrow">WELCOME TO MILKY BITES</span>
              <h1>
                A Little More<br/>
                <span>Sweetness.</span>
              </h1>
              <p>
                Delicious kenkey milkshakes and soft, milky doughnuts.
                Made with love, served with happiness.
              </p>

              <div className="hero-actions">
                <button className="primary-btn" onClick={() => goTo("menu")}>
                  Explore Our Menu <ArrowUpRight size={18}/>
                </button>
                <button className="text-btn" onClick={() => goTo("showcase")}>
                  <Play size={15}/> Watch Our Videos
                </button>
              </div>

              <div className="hero-trust">
                <span>🥤</span>
                <span>🍩</span>
                <span>❤️</span>
                <p>Good food. Happy moments.</p>
              </div>
            </div>

            <div className="hero-video">
              <div className="video-frame featured-frame">
                <iframe
                  src={`https://player.cloudinary.com/embed/?cloud_name=${videos[0].cloud}&public_id=${videos[0].id}`}
                  title="MILKY BITES featured video"
                  allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                  allowFullScreen
                  loading="eager"
                />
              </div>
              <div className="video-sticker">
                <span>✨</span>
                <div><b>Fresh & Delicious</b><small>Every single time</small></div>
              </div>
            </div>
          </section>

          {/* FEATURE STRIP */}
          <section className="features">
            <div><span>🥛</span><b>Freshly Prepared</b><small>Made with care</small></div>
            <div><span>🍩</span><b>Sweet Treats</b><small>Perfect every time</small></div>
            <div><span>💛</span><b>Made With Love</b><small>Quality in every bite</small></div>
          </section>

          {/* VIDEO SHOWCASE */}
          <section className="showcase section-pad" id="showcase">
            <div className="section-heading">
              <span className="eyebrow">BEHIND THE GOODNESS</span>
              <h2>See The Sweetness <span>For Yourself.</span></h2>
              <p>A glimpse into the delicious world of MILKY BITES.</p>
            </div>

            <div className="video-grid">
              {videos.slice(1).map((video, index) => (
                <article className="video-card" key={video.id}>
                  <div className="video-frame gallery-frame">
                    <iframe
                      src={`https://player.cloudinary.com/embed/?cloud_name=${video.cloud}&public_id=${video.id}`}
                      title={video.title}
                      allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <div className="video-caption">
                    <span>0{index + 1}</span>
                    <h3>{video.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* MENU */}
          <section className="menu-section section-pad" id="menu">
            <div className="section-heading">
              <span className="eyebrow">MADE TO MAKE YOU SMILE</span>
              <h2>Choose Your <span>Favourite.</span></h2>
              <p>Find something delicious for your next craving.</p>
            </div>

            <div className="menu-controls">
              <div className="filters">
                {["All", "Milkshakes", "Doughnuts"].map(item => (
                  <button
                    key={item}
                    className={category === item ? "filter active" : "filter"}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="search-box">
                <Search size={17}/>
                <input
                  placeholder="Search our menu..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="product-grid">
              {filteredProducts.map(product => (
                <article className="product-card" key={product.id}>
                  <div className="product-visual">
                    <span className="food-emoji">{product.emoji}</span>
                    <span className="product-tag">{product.category}</span>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="product-bottom">
                      <strong>GH₵ {product.price}</strong>
                      <button onClick={() => addToCart(product)}>
                        <Plus size={17}/> Add to order
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="cart-panel">
                <div className="cart-details">
                  <b><ShoppingBag size={18}/> Your Order ({cart.length})</b>
                  {cart.map((item, index) => (
                    <div className="cart-line" key={`${item.id}-${index}`}>
                      <span>{item.name}</span>
                      <span>GH₵{item.price}</span>
                      <button onClick={() => removeFromCart(index)} aria-label="Remove item">
                        <X size={14}/>
                      </button>
                    </div>
                  ))}
                  <strong>Total: GH₵ {cartTotal}</strong>
                </div>
                <button className="primary-btn" onClick={orderWhatsApp}>
                  Order on WhatsApp <ChevronRight size={17}/>
                </button>
              </div>
            )}
          </section>

          {/* ABOUT */}
          <section className="about-section" id="about">
            <div className="about-art">
              <span>🥤</span><span>🍩</span>
              <div>MADE WITH LOVE ❤️</div>
            </div>
            <div className="about-copy">
              <span className="eyebrow">OUR LITTLE STORY</span>
              <h2>Sweetness Is Our <span>Love Language.</span></h2>
              <p>
                At MILKY BITES, we believe that the little things
                make life sweeter. That's why we bring you delicious
                kenkey milkshakes and milky doughnuts, prepared with
                love and attention to every detail.
              </p>
              <button className="primary-btn" onClick={() => goTo("menu")}>
                Discover Our Menu <ArrowUpRight size={18}/>
              </button>
            </div>
          </section>

          {/* CALL TO ACTION */}
          <section className="cta">
            <span className="eyebrow">YOUR NEXT CRAVING STARTS HERE</span>
            <h2>Life Is Sweeter With <span>MILKY BITES.</span></h2>
            <p>Don't just watch the goodness. Come and taste it!</p>
            <button className="light-btn" onClick={() => goTo("menu")}>
              Place Your Order <ArrowUpRight size={18}/>
            </button>
          </section>

          <footer className="footer">
            <div className="footer-brand">
              <div className="brand-mark">M<span>B</span></div>
              <h2>MILKY BITES</h2>
              <p>Every bite is a delight.</p>
            </div>
            <div className="footer-links">
              <a onClick={() => goTo("showcase")}>Our Videos</a>
              <a onClick={() => goTo("menu")}>Our Menu</a>
              <a onClick={() => goTo("about")}>About Us</a>
            </div>
            <small>© 2026 MILKY BITES. All rights reserved.</small>
          </footer>
        </>
      ) : (
        /* ADMIN DASHBOARD */
        <main className="dashboard">
          <aside className="sidebar">
            <div className="side-brand">
              <div className="brand-mark">M<span>B</span></div>
              <div><b>MILKY BITES</b><small>ADMIN PANEL</small></div>
            </div>

            <p className="side-label">MANAGEMENT</p>

            {[
              ["Overview", LayoutDashboard],
              ["Products", Package],
              ["Orders", ClipboardList]
            ].map(([name, Icon]) => (
              <button
                key={name}
                className={adminTab === name ? "side-item selected" : "side-item"}
                onClick={() => setAdminTab(name)}
              >
                <Icon size={19}/> {name}
              </button>
            ))}

            <p className="side-label side-other">WEBSITE</p>
            <button className="side-item" onClick={() => setPage("home")}>
              <Home size={19}/> View Homepage
            </button>
          </aside>

          <div className="dashboard-main">
            <header className="dash-header">
              <div>
                <span className="eyebrow">YOUR BUSINESS AT A GLANCE</span>
                <h1>{adminTab}</h1>
                <p>Welcome to your MILKY BITES management dashboard.</p>
              </div>
              <div className="dash-avatar">MB</div>
            </header>

            {adminTab === "Overview" && (
              <>
                <div className="stats-grid">
                  <Stat icon={<CircleDollarSign/>} label="Total Revenue" value="GH₵ 2,450" change="+12.5%"/>
                  <Stat icon={<ShoppingBag/>} label="Total Orders" value={orders.length} change="Demo data"/>
                  <Stat icon={<Package/>} label="Products" value={products.length} change="Listed"/>
                  <Stat icon={<Users/>} label="Customers" value="86" change="Demo data"/>
                </div>

                <div className="dash-panel">
                  <div className="panel-heading">
                    <h3>Recent Orders</h3>
                    <button onClick={() => setAdminTab("Orders")}>View all →</button>
                  </div>
                  <OrdersTable orders={orders.slice(0, 4)} setOrders={setOrders}/>
                </div>

                <div className="dash-panel">
                  <div className="panel-heading"><h3>Your Video Gallery</h3></div>
                  <div className="admin-video-grid">
                    {videos.slice(0, 3).map(video => (
                      <div key={video.id} className="admin-video">
                        <iframe
                          src={`https://player.cloudinary.com/embed/?cloud_name=${video.cloud}&public_id=${video.id}`}
                          title={video.title}
                          allowFullScreen
                          loading="lazy"
                        />
                        <b>{video.title}</b>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {adminTab === "Products" && (
              <div className="dash-panel">
                <div className="panel-heading">
                  <h3>Product Inventory</h3>
                  <span>{products.length} products</span>
                </div>
                {products.map(product => (
                  <div className="popular-row" key={product.id}>
                    <span>{product.emoji}</span>
                    <div className="popular-info">
                      <b>{product.name}</b>
                      <small>{product.category}</small>
                    </div>
                    <strong>GH₵ {product.price}</strong>
                  </div>
                ))}
                <p className="demo-note">Product prices are sample values. Database editing will be added in the next development stage.</p>
              </div>
            )}

            {adminTab === "Orders" && (
              <div className="dash-panel">
                <div className="panel-heading">
                  <h3>All Orders</h3>
                  <span>{orders.length} orders</span>
                </div>
                <OrdersTable orders={orders} setOrders={setOrders}/>
              </div>
            )}
          </div>
        </main>
      )}
    </div>
  );
}

function Stat({ icon, label, value, change }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <p>{label}</p>
      <h2>{value}</h2>
      <small><TrendingUp size={13}/> {change}</small>
    </div>
  );
}

function OrdersTable({ orders, setOrders }) {
  const changeStatus = (id, status) => {
    setOrders(prev => prev.map(order =>
      order.id === id ? { ...order, status } : order
    ));
  };

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Item</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.customer}</td>
              <td>{order.item}</td>
              <td>GH₵{order.amount}</td>
              <td>
                <select
                  className={`status-select ${order.status.toLowerCase()}`}
                  value={order.status}
                  onChange={e => changeStatus(order.id, e.target.value)}
                >
                  <option>Pending</option>
                  <option>Preparing</option>
                  <option>Completed</option>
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
