
import React, { useEffect, useMemo, useState } from "react";
import {
  LogOut,
  RefreshCw,
  ShoppingBag,
  TrendingUp,
  Clock,
  CheckCircle,
  MapPin,
  Phone,
  User,
  Package,
  Lock,
  AlertCircle
} from "lucide-react";

import { supabase, supabaseConfigured } from "../lib/supabase";
import "./AdminDashboard.css";

const STATUSES = ["Pending", "Processing", "Completed", "Cancelled"];

const money = (amount) =>
  `GH₵${Number(amount || 0).toFixed(2)}`;

export default function AdminDashboard() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("All");

  const isAdmin =
    session?.user?.app_metadata?.role === "admin";

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        setMessage(error.message);
      }

      setSession(data?.session || null);
      setAuthLoading(false);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setAuthLoading(false);
      setMessage("");
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (session && isAdmin) {
      loadOrders();
    } else {
      setOrders([]);
    }
  }, [session, isAdmin]);

  async function login(event) {
    event.preventDefault();
    setMessage("");

    if (!supabase) return;

    setLoggingIn(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });

    setLoggingIn(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    if (data.user?.app_metadata?.role !== "admin") {
      await supabase.auth.signOut();
      setSession(null);
      setPassword("");
      setMessage(
        "Access denied. This account is not authorised as a MILKY BITES administrator."
      );
      return;
    }

    setPassword("");
    setMessage("");
  }

  async function logout() {
    if (!supabase) return;

    await supabase.auth.signOut();
    setSession(null);
    setOrders([]);
    setMessage("");
  }

  async function loadOrders() {
    if (!supabase || !session || !isAdmin) return;

    setLoading(true);
    setMessage("");

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    setLoading(false);

    if (error) {
      setMessage(
        error.message.toLowerCase().includes("permission")
          ? "Your account does not have permission to view orders."
          : error.message
      );
      return;
    }

    setOrders(data || []);
  }

  async function updateStatus(orderId, newStatus) {
    if (!supabase || !session || !isAdmin) return;

    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);

    if (error) {
      setMessage(error.message);
      return;
    }

    setOrders((current) =>
      current.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  }

  const filteredOrders = useMemo(() => {
    if (filter === "All") return orders;
    return orders.filter((order) => order.status === filter);
  }, [orders, filter]);

  const totalSales = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + Number(order.total || 0), 0);

  const pendingCount = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const completedCount = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  if (!supabaseConfigured || !supabase) {
    return (
      <div className="mb-admin-page">
        <div className="mb-admin-message">
          <AlertCircle size={36} />
          <h2>Supabase is not connected</h2>
          <p>
            The admin dashboard cannot connect to the ordering
            database. Please check the Supabase environment settings.
          </p>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="mb-admin-page">
        <div className="mb-admin-message">
          <Lock size={36} />
          <h2>Checking admin access...</h2>
          <p>Please wait while we verify your login.</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mb-admin-page">
        <form className="mb-login-card" onSubmit={login}>
          <div className="mb-admin-logo">MB</div>
          <p className="mb-admin-eyebrow">MILKY BITES</p>
          <h1>Admin Login</h1>
          <p className="mb-login-description">
            Sign in to manage customer orders and sales.
          </p>

          <label htmlFor="admin-email">Email address</label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter admin email"
            autoComplete="username"
            required
          />

          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
            autoComplete="current-password"
            required
          />

          {message && (
            <p className="mb-admin-error" role="alert">
              {message}
            </p>
          )}

          <button
            className="mb-admin-primary"
            type="submit"
            disabled={loggingIn}
          >
            <Lock size={17} />
            {loggingIn ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mb-admin-page">
        <div className="mb-admin-message">
          <Lock size={36} />
          <h2>Access Denied</h2>
          <p>
            Your account is not authorised to access the
            MILKY BITES admin dashboard.
          </p>

          <button
            className="mb-admin-primary"
            onClick={logout}
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-admin-page">
      <header className="mb-admin-header">
        <div>
          <p className="mb-admin-eyebrow">MILKY BITES</p>
          <h1>Admin Dashboard</h1>
          <p>Manage your orders and monitor your business.</p>
        </div>

        <div className="mb-admin-header-actions">
          <button
            className="mb-admin-refresh"
            onClick={loadOrders}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button className="mb-admin-logout" onClick={logout}>
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      {message && (
        <div className="mb-admin-notice" role="alert">
          <AlertCircle size={17} />
          {message}
        </div>
      )}

      <section className="mb-admin-stats">
        <div className="mb-stat-card">
          <span className="mb-stat-icon"><ShoppingBag /></span>
          <p>Total Orders</p>
          <h2>{orders.length}</h2>
        </div>

        <div className="mb-stat-card">
          <span className="mb-stat-icon"><TrendingUp /></span>
          <p>Total Sales</p>
          <h2>{money(totalSales)}</h2>
        </div>

        <div className="mb-stat-card">
          <span className="mb-stat-icon"><Clock /></span>
          <p>Pending Orders</p>
          <h2>{pendingCount}</h2>
        </div>

        <div className="mb-stat-card">
          <span className="mb-stat-icon"><CheckCircle /></span>
          <p>Completed Orders</p>
          <h2>{completedCount}</h2>
        </div>
      </section>

      <section className="mb-orders-section">
        <div className="mb-orders-heading">
          <div>
            <h2>Customer Orders</h2>
            <p>View customer details and update order progress.</p>
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option>All</option>
            {STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="mb-admin-empty">Loading orders...</div>
        ) : filteredOrders.length === 0 ? (
          <div className="mb-admin-empty">
            <Package size={35} />
            <h3>No orders found</h3>
            <p>New customer orders will appear here.</p>
          </div>
        ) : (
          <div className="mb-order-list">
            {filteredOrders.map((order) => (
              <article className="mb-order-card" key={order.id}>
                <div className="mb-order-top">
                  <div>
                    <span className="mb-order-number">
                      Order #{String(order.id).slice(0, 8)}
                    </span>
                    <p className="mb-order-date">
                      {new Date(order.created_at).toLocaleString()}
                    </p>
                  </div>

                  <select
                    className={`mb-status-select mb-status-${String(
                      order.status
                    ).toLowerCase()}`}
                    value={order.status}
                    onChange={(event) =>
                      updateStatus(order.id, event.target.value)
                    }
                  >
                    {STATUSES.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-customer-details">
                  <p><User size={16} /> {order.customer_name}</p>
                  <p>
                    <Phone size={16} />
                    <a href={`tel:${order.customer_phone}`}>
                      {order.customer_phone}
                    </a>
                  </p>
                  <p>
                    <MapPin size={16} />
                    {[
                      order.town,
                      order.region,
                      order.delivery_address
                    ].filter(Boolean).join(", ")}
                  </p>
                </div>

                <div className="mb-order-items">
                  <h4>Order Items</h4>
                  {Array.isArray(order.items) ? (
                    order.items.map((item, index) => (
                      <div className="mb-order-item" key={index}>
                        <span>
                          {item.name || item.flavour || item.product || "Item"}
                          {item.quantity ? ` × ${item.quantity}` : ""}
                          {item.packageSize
                            ? ` (${item.packageSize}-piece pack)`
                            : ""}
                        </span>
                        <strong>
                          {money(item.total ?? item.price)}
                        </strong>
                      </div>
                    ))
                  ) : (
                    <pre>{JSON.stringify(order.items, null, 2)}</pre>
                  )}
                </div>

                <div className="mb-order-total">
                  <span>Order Total</span>
                  <strong>{money(order.total)}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="mb-admin-footer">
        MILKY BITES · Admin Management
      </footer>
    </div>
  );
}
