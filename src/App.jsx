
import React, { useMemo, useState } from "react";
import {
  Menu, X, ShoppingBag, ShoppingCart, Play, Plus,
  Trash2, ChevronRight, Search, MapPin, User, Phone,
  MessageCircle
} from "lucide-react";
import { supabase, supabaseConfigured } from "./lib/supabase";
import AdminDashboard from "./components/AdminDashboard";
import "./App.css";

const WHATSAPP_NUMBER = "233593512502";

const milkshakeFlavours = [
  "Plain Kenkey",
  "Strawberry",
  "Vanilla",
  "Banana",
  "Chocolate"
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
  "Ahafo", "Ashanti", "Bono", "Bono East", "Central",
  "Eastern", "Greater Accra", "North East", "Northern",
  "Oti", "Savannah", "Upper East", "Upper West",
  "Volta", "Western", "Western North"
];

// Cities and major towns customers can select within each region.
const ghanaCities = {
  "Ahafo": ["Goaso", "Bechem", "Kenyasi", "Duayaw Nkwanta", "Hwidiem", "Kukuom", "Mim"],
  "Ashanti": ["Kumasi", "Obuasi", "Ejisu", "Mampong", "Konongo", "Bekwai", "Offinso", "Agogo", "Juaso", "Ejura", "Nkawie", "Tepa", "Fomena"],
  "Bono": ["Sunyani", "Berekum", "Dormaa Ahenkro", "Wenchi", "Sampa", "Drobo", "Jinijini"],
  "Bono East": ["Techiman", "Kintampo", "Atebubu", "Nkoranza", "Yeji", "Prang", "Tuobodom"],
  "Central": ["Cape Coast", "Kasoa", "Winneba", "Mankessim", "Swedru", "Saltpond", "Elmina", "Apam", "Dunkwa-on-Offin"],
  "Eastern": ["Koforidua", "Nkawkaw", "Nsawam", "Akosombo", "Somanya", "Akim Oda", "Aburi", "Suhum", "Mpraeso", "Donkorkrom"],
  "Greater Accra": ["Accra", "Tema", "Madina", "Adenta", "Ashaiman", "Dodowa", "Amasaman", "Dome", "Teshie", "Nungua", "Weija", "Dansoman"],
  "North East": ["Nalerigu", "Walewale", "Gambaga", "Bunkpurugu", "Chereponi", "Yagaba", "Langbinsi"],
  "Northern": ["Tamale", "Yendi", "Savelugu", "Bimbilla", "Tolon", "Kumbungu", "Gushegu", "Karaga"],
  "Oti": ["Dambai", "Jasikan", "Nkwanta", "Kadjebi", "Kete Krachi", "Kpassa", "Chinderi"],
  "Savannah": ["Damongo", "Bole", "Salaga", "Buipe", "Sawla", "Daboya", "Tuna"],
  "Upper East": ["Bolgatanga", "Bawku", "Navrongo", "Paga", "Zebilla", "Sandema", "Bongo", "Zuarungu", "Garu"],
  "Upper West": ["Wa", "Tumu", "Lawra", "Jirapa", "Nandom", "Gwollu", "Funsi"],
  "Volta": ["Ho", "Hohoe", "Keta", "Aflao", "Kpando", "Anloga", "Denu", "Sogakope", "Akatsi", "Dzodze"],
  "Western": ["Sekondi-Takoradi", "Tarkwa", "Axim", "Shama", "Bogoso", "Prestea", "Agona Nkwanta", "Elubo"],
  "Western North": ["Sefwi Wiawso", "Bibiani", "Enchi", "Juaboso", "Dadieso", "Bodi", "Akontombra"]
};

// Kumasi towns, neighbourhoods and communities.
const cityTowns = {
  "Kumasi": [
    "Abrepo",
    "Abrepo Junction",
    "Abuakwa",
    "Abuakwa Manhyia",
    "Aburaso",
    "Abuontem",
    "Adiebeba",
    "Adoato",
    "Adum",
    "Adukrom",
    "Adumanu",
    "Ahensua Kokoben",
    "Ahinsan Estate",
    "Ahodwo",
    "Ahwiaa",
    "Amanfrom",
    "Amakom",
    "Ampeyoo",
    "Anloga Junction",
    "Anomangye",
    "Anwomaso",
    "Apatrapa",
    "Asabi",
    "Asafo",
    "Asawase",
    "Asenemaso",
    "Ashanti New Town (AshTown)",
    "Asokore Mampong",
    "Asokwa",
    "Asuogya",
    "Asuoyeboa",
    "Atafoa",
    "Atasemanso",
    "Atimatim",
    "Atonsu",
    "Atonsu Agogo",
    "Atonsu S-Line",
    "Atasomanso",
    "Ayeduase",
    "Ayigya",
    "Bamso",
    "Bantama",
    "Bebu",
    "Boadi",
    "Bokankye",
    "Bohyen",
    "Bomso",
    "Breman",
    "Bremang",
    "Brofoyedru",
    "Buokrom",
    "Buokrom Estate",
    "Daban",
    "Dakodwom",
    "Danyame",
    "Deduako",
    "Denkyemuoso",
    "Denyame",
    "Dichemso",
    "Domeabra",
    "Duase",
    "Ebuom",
    "Edwenase",
    "Esereso",
    "Esreso",
    "Fankyenebra",
    "Fante New Town",
    "Feyiase",
    "Foase",
    "Fumesua",
    "Gyeduase",
    "Gyaakye",
    "Gyinyase",
    "Heman",
    "Kaase",
    "Kaase Estate",
    "Kaase Industrial Area",
    "Kenyase",
    "Kentinkrono",
    "Kodie",
    "Kotei",
    "Kotei-Deduako",
    "Konkromase",
    "Krofrom",
    "Kromoase",
    "Kropo",
    "Kwadaso",
    "Kwadaso Estate",
    "Kwamo",
    "Maakro",
    "Manhyia",
    "Manhyia Palace Area",
    "Mampongten",
    "Maxima",
    "Mbrom",
    "Medoma",
    "Mile 9",
    "Moshie Zongo",
    "Mpatasie",
    "New Suame",
    "New Tafo",
    "Nhyiaeso",
    "North Suntreso",
    "Nkontomire",
    "Ntonso",
    "Nyankyerenease",
    "Nyameso",
    "Oduom",
    "Oforikrom",
    "Oforikrom Estates",
    "Ohwim",
    "Ohwimase",
    "Ohwinase",
    "Old Suame",
    "Old Tafo",
    "Paraku",
    "Pankrono",
    "Pankrono Estate",
    "Patase",
    "Patase Estate",
    "Pataase Estates",
    "Piase",
    "Santasi",
    "Santasi Anyinam",
    "Sawaba",
    "Sepe-Buokrom",
    "Sepaase",
    "Sofoline",
    "South Suntreso",
    "Sokoban",
    "Sokoban Wood Village",
    "Subin",
    "Suame",
    "Tanoso",
    "Tanodumase",
    "Tapass",
    "Tafo Zongo",
    "Tech Estates",
    "Tech Junction",
    "Tikrom",
    "Tikrom Junction",
    "Trabuom",
    "TUC",
    "Zongo Junction"
  ]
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
  const isAdminRoute =
    window.location.pathname.replace(/\/+$/, "") === "/admin";

  if (isAdminRoute) {
    return <AdminDashboard />;
  }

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

  const [selectedDonuts, setSelectedDonuts] = useState(["Plain"]);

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

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerRegion, setCustomerRegion] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerTown, setCustomerTown] = useState("");
  const [customTown, setCustomTown] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSaved, setOrderSaved] = useState(false);

  const cartCount = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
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

  const addToCart = (items) => {
    const newItems = items.map((item) => ({
      ...item,
      id: `${Date.now()}-${Math.random()}`,
      quantity: Number(item.quantity ?? 1)
    }));

    setCart((current) => [...current, ...newItems]);

    setCheckoutMessage("");
    setWhatsappLink("");
    setOrderSaved(false);
  };

  const toggleMilkshake = (flavour) => {
    setSelectedMilkshakes((current) =>
      current.includes(flavour)
        ? current.filter((item) => item !== flavour)
        : [...current, flavour]
    );
  };

  const toggleDonut = (flavour) => {
    setSelectedDonuts((current) =>
      current.includes(flavour)
        ? current.filter((item) => item !== flavour)
        : [...current, flavour]
    );
  };

  const addMilkshakes = () => {
    if (selectedMilkshakes.length === 0) {
      setCheckoutMessage("Please select at least one milkshake flavour.");
      return;
    }

    const itemsToAdd = selectedMilkshakes.map((flavour) => {
      const quantity = Number(milkshakeQuantities[flavour] || 1);
      const price = 15 + (milkshakeExtraMilk ? 5 : 0);

      return {
        name: `${flavour} Kenkey Milkshake${milkshakeExtraMilk ? " + Extra Milk" : ""}`,
        product: "Kenkey Milkshake",
        flavour,
        price,
        quantity,
        extraMilk: milkshakeExtraMilk
      };
    });

    addToCart(itemsToAdd);

    setSelectedMilkshakes([]);
    setMilkshakeQuantities({
      "Plain Kenkey": 1,
      Strawberry: 1,
      Vanilla: 1,
      Banana: 1,
      Chocolate: 1
    });
    setMilkshakeExtraMilk(false);
  };

  const addDonuts = () => {
    if (selectedDonuts.length === 0) {
      setCheckoutMessage("Please select at least one doughnut flavour.");
      return;
    }

    const itemsToAdd = selectedDonuts.map((flavour) => {
      const packageSize = Number(donutPackageSizes[flavour] || 1);
      const packageCount = Number(donutPackageCounts[flavour] || 1);
      const price = donutPrices[packageSize] + (donutExtraMilk ? 5 : 0);

      return {
        name: `${flavour} Milky Doughnuts (${packageSize}-piece package)${donutExtraMilk ? " + Extra Milk" : ""}`,
        product: "Milky Doughnuts",
        flavour,
        packageSize,
        price,
        quantity: packageCount,
        extraMilk: donutExtraMilk
      };
    });

    addToCart(itemsToAdd);

    setSelectedDonuts([]);
    setDonutPackageSizes({
      Plain: 1,
      Strawberry: 1,
      Banana: 1
    });
    setDonutPackageCounts({
      Plain: 1,
      Strawberry: 1,
      Banana: 1
    });
    setDonutExtraMilk(false);
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
    setOrderSaved(false);
    setWhatsappLink("");
    setCheckoutMessage("");
  };

  const submitOrder = async () => {
    if (isSubmitting || orderSaved) return;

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
      !customerCity ||
      !town ||
      !deliveryAddress.trim()
    ) {
      setCheckoutMessage(
        "Please complete your name, phone number, region, city, town and delivery address."
      );
      return;
    }

    if (!supabaseConfigured || !supabase) {
      setCheckoutMessage(
        "The ordering service is not configured yet. Please contact MILKY BITES directly on WhatsApp."
      );
      return;
    }

    const total = Number(cartTotal.toFixed(2));

    const orderItems = cart.map((item) => ({
      name: item.name,
      product: item.product,
      flavour: item.flavour,
      packageSize: item.packageSize || null,
      quantity: item.quantity,
      price: item.price,
      total: Number((item.price * item.quantity).toFixed(2)),
      extraMilk: Boolean(item.extraMilk)
    }));

    const whatsappItems = orderItems.map((item) => {
      const packageText = item.packageSize
        ? ` (${item.packageSize} pieces per package)`
        : "";

      return (
        `• ${item.name}${packageText}\n` +
        `  Quantity: ${item.quantity}\n` +
        `  Unit/package price: ${money(item.price)}\n` +
        `  Line total: ${money(item.total)}`
      );
    }).join("\n\n");

    const message =
      `Hello MILKY BITES! I would like to place an order.\n\n` +
      `CUSTOMER DETAILS\n` +
      `Name: ${customerName.trim()}\n` +
      `Phone: ${customerPhone.trim()}\n` +
      `Region: ${customerRegion}\n` +
      `City: ${customerCity}\n` +
      `Town/Community: ${town}\n` +
      `Delivery address: ${deliveryAddress.trim()}\n\n` +
      `ORDER DETAILS\n${whatsappItems}\n\n` +
      `TOTAL: ${money(total)}\n\n` +
      `Thank you!`;

    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    const whatsappWindow = window.open("about:blank", "_blank");

    setIsSubmitting(true);
    setCheckoutMessage("Saving your order securely...");

    try {
      const { error } = await supabase.from("orders").insert({
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        region: customerRegion,

        // Keep the existing database column and include the city.
        town: `${customerCity} - ${town}`,

        delivery_address: deliveryAddress.trim(),
        items: orderItems,
        total,
        status: "Pending"
      });

      if (error) {
        if (whatsappWindow) whatsappWindow.close();

        console.error("Supabase order error:", error);

        setCheckoutMessage(
          "We could not save your order. Please try again. Your order has not been submitted."
        );
        return;
      }

      setOrderSaved(true);
      setWhatsappLink(url);
      setCheckoutMessage(
        "Your order has been saved successfully! Now send the order details to MILKY BITES on WhatsApp."
      );

      if (whatsappWindow) {
        whatsappWindow.location.href = url;
      }
    } catch (error) {
      if (whatsappWindow) whatsappWindow.close();

      console.error("Order submission error:", error);

      setCheckoutMessage(
        "Something went wrong while saving your order. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const goTo = (id) => {
    setMobileMenu(false);

    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth"
      });
    }, 80);
  };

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
            <ShoppingCart size={18} />
            <span>{cartCount}</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="hero-kicker">SIP · BITE · SMILE</span>

            <h1>
              Good vibes.<br />
              <em>Great bites.</em>
            </h1>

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
              Select as many flavours as you like, choose your quantities,
              and add your selection to your basket.
            </p>
          </div>

          <div className="menu-tools">
            <div className="category-tabs">
              {["All", "Milkshakes", "Doughnuts"].map((item) => (
                <button
                  key={item}
                  className={
                    category === item
                      ? "category-tab selected"
                      : "category-tab"
                  }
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
                    Choose one or more of our five delicious flavours.
                    Each milkshake is GH₵15.
                  </p>

                  <label className="field-label">
                    Select your flavours
                  </label>

                  {milkshakeFlavours.map((flavour) => (
                    <label className="extra-option" key={flavour}>
                      <input
                        type="checkbox"
                        checked={selectedMilkshakes.includes(flavour)}
                        onChange={() => toggleMilkshake(flavour)}
                      />
                      <span>{flavour}</span>
                    </label>
                  ))}

                  {selectedMilkshakes.length > 0 && (
                    <div>
                      <label className="field-label">
                        Quantity for each selected flavour
                      </label>

                      {selectedMilkshakes.map((flavour) => (
                        <div key={flavour}>
                          <label className="field-label">{flavour}</label>
                          <select
                            value={milkshakeQuantities[flavour]}
                            onChange={(e) =>
                              setMilkshakeQuantities((current) => ({
                                ...current,
                                [flavour]: Number(e.target.value)
                              }))
                            }
                          >
                            {Array.from({ length: 10 }, (_, index) => index + 1)
                              .map((quantity) => (
                                <option key={quantity} value={quantity}>
                                  {quantity}
                                </option>
                              ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  )}

                  <label className="extra-option">
                    <input
                      type="checkbox"
                      checked={milkshakeExtraMilk}
                      onChange={(e) => setMilkshakeExtraMilk(e.target.checked)}
                    />
                    <span>
                      Extra milk <strong>+ GH₵5 per milkshake</strong>
                    </span>
                  </label>

                  <div className="order-card-bottom">
                    <strong>
                      {money(
                        selectedMilkshakes.reduce(
                          (sum, flavour) =>
                            sum +
                            (15 + (milkshakeExtraMilk ? 5 : 0)) *
                            Number(milkshakeQuantities[flavour] || 1),
                          0
                        )
                      )}
                    </strong>

                    <button className="add-button" onClick={addMilkshakes}>
                      <Plus size={17} /> Add selected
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
                    Select multiple flavours. Each flavour can have its
                    own package size and number of packages.
                  </p>

                  <label className="field-label">
                    Select your flavours
                  </label>

                  {donutFlavours.map((flavour) => (
                    <label className="extra-option" key={flavour}>
                      <input
                        type="checkbox"
                        checked={selectedDonuts.includes(flavour)}
                        onChange={() => toggleDonut(flavour)}
                      />
                      <span>{flavour}</span>
                    </label>
                  ))}

                  {selectedDonuts.map((flavour) => (
                    <div key={flavour}>
                      <label className="field-label">
                        {flavour} — package size
                      </label>

                      <select
                        value={donutPackageSizes[flavour]}
                        onChange={(e) =>
                          setDonutPackageSizes((current) => ({
                            ...current,
                            [flavour]: Number(e.target.value)
                          }))
                        }
                      >
                        {Object.entries(donutPrices).map(([quantity, price]) => (
                          <option value={quantity} key={quantity}>
                            {quantity} doughnut{quantity === "1" ? "" : "s"}
                            {" — "}
                            {money(price)}
                          </option>
                        ))}
                      </select>

                      <label className="field-label">
                        {flavour} — number of packages
                      </label>

                      <select
                        value={donutPackageCounts[flavour]}
                        onChange={(e) =>
                          setDonutPackageCounts((current) => ({
                            ...current,
                            [flavour]: Number(e.target.value)
                          }))
                        }
                      >
                        {Array.from({ length: 10 }, (_, index) => index + 1)
                          .map((count) => (
                            <option key={count} value={count}>
                              {count} package{count === 1 ? "" : "s"}
                            </option>
                          ))}
                      </select>
                    </div>
                  ))}

                  <label className="extra-option">
                    <input
                      type="checkbox"
                      checked={donutExtraMilk}
                      onChange={(e) => setDonutExtraMilk(e.target.checked)}
                    />
                    <span>
                      Extra milk <strong>+ GH₵5 per package</strong>
                    </span>
                  </label>

                  <div className="order-card-bottom">
                    <strong>
                      {money(
                        selectedDonuts.reduce((sum, flavour) => {
                          const size = Number(donutPackageSizes[flavour] || 1);
                          const count = Number(donutPackageCounts[flavour] || 1);
                          const packagePrice =
                            donutPrices[size] + (donutExtraMilk ? 5 : 0);

                          return sum + packagePrice * count;
                        }, 0)
                      )}
                    </strong>

                    <button className="add-button" onClick={addDonuts}>
                      <Plus size={17} /> Add selected
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>

          {menuItems.length === 0 && (
            <p className="empty-state">
              No menu items match your search.
            </p>
          )}

          <div className="price-information">
            <h3>Our doughnut prices</h3>

            <div className="price-list">
              {Object.entries(donutPrices).map(([quantity, price]) => (
                <div key={quantity}>
                  <span>
                    {quantity} doughnut{quantity === "1" ? "" : "s"}
                  </span>
                  <strong>{money(price)}</strong>
                </div>
              ))}
            </div>

            <p>
              Extra milk costs GH₵5 per milkshake or per doughnut package.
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

              <button
                className="secondary-button"
                onClick={() => goTo("menu")}
              >
                Browse the menu
              </button>
            </div>
          ) : (
            <div className="cart-panel">
              {cart.map((item) => (
                <div className="cart-row" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <small>
                      {item.quantity} × {money(item.price)}
                    </small>
                  </div>

                  <strong>
                    {money(item.price * item.quantity)}
                  </strong>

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
                    Select your region, city and town or community,
                    then enter your detailed delivery address.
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

                {/* STEP 1: REGION */}
                <label className="field-label">
                  <MapPin size={16} /> Step 1 — Select your region
                </label>

                <select
                  value={customerRegion}
                  onChange={(e) => {
                    setCustomerRegion(e.target.value);
                    setCustomerCity("");
                    setCustomerTown("");
                    setCustomTown("");
                  }}
                >
                  <option value="">Choose your region</option>

                  {ghanaRegions.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>

                {/* STEP 2: CITY */}
                {customerRegion && (
                  <>
                    <label className="field-label">
                      <MapPin size={16} /> Step 2 — Select your city or major town
                    </label>

                    <select
                      value={customerCity}
                      onChange={(e) => {
                        setCustomerCity(e.target.value);
                        setCustomerTown("");
                        setCustomTown("");
                      }}
                    >
                      <option value="">Choose your city</option>

                      {(ghanaCities[customerRegion] || []).map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </>
                )}

                {/* STEP 3: TOWN / COMMUNITY */}
                {customerCity && (
                  <>
                    <label className="field-label">
                      <MapPin size={16} /> Step 3 — Select your town or community
                    </label>

                    <select
                      value={customerTown}
                      onChange={(e) => {
                        setCustomerTown(e.target.value);
                        setCustomTown("");
                      }}
                    >
                      <option value="">Choose your town or community</option>

                      {(cityTowns[customerCity] || []).map((town) => (
                        <option key={town} value={town}>
                          {town}
                        </option>
                      ))}

                      <option value="__other__">
                        My town/community is not listed
                      </option>
                    </select>
                  </>
                )}

                {customerTown === "__other__" && (
                  <>
                    <label className="field-label">
                      Enter your town or community
                    </label>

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

                {whatsappLink && (
                  <a
                    className="primary-button checkout-button"
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open WhatsApp and send order
                    <MessageCircle size={18} />
                  </a>
                )}

                <button
                  className="primary-button checkout-button"
                  onClick={submitOrder}
                  disabled={isSubmitting || orderSaved}
                >
                  {isSubmitting
                    ? "Saving your order..."
                    : orderSaved
                    ? "Order saved successfully"
                    : "Save order and continue to WhatsApp"}

                  <MessageCircle size={18} />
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
              strawberry and banana milky doughnuts.
            </p>

            <button
              className="primary-button"
              onClick={() =>
                window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank")
              }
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
          <span>
            © {new Date().getFullYear()} MILKY BITES. All rights reserved.
          </span>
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

export default App;
