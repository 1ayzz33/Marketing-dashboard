import React, { useState, useEffect } from "react";
import ogProfile from "./assets/og.jpeg";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LineChart, Line,
} from "recharts";
import {
  LayoutDashboard, Megaphone, Users, BarChart3, FileText,
  Settings, PlusCircle, GraduationCap, Bell, Moon, Search,
  Download, Trash2, LogOut,
} from "lucide-react";

// ---------------- DATA ----------------
const leadsData = [
  { month: "Jan", leads: 40 },
  { month: "Feb", leads: 65 },
  { month: "Mar", leads: 50 },
  { month: "Apr", leads: 90 },
  { month: "May", leads: 75 },
  { month: "Jun", leads: 110 },
];

const salesGrowth = [
  { month: "Jan", sales: 200 },
  { month: "Feb", sales: 350 },
  { month: "Mar", sales: 300 },
  { month: "Apr", sales: 500 },
  { month: "May", sales: 450 },
  { month: "Jun", sales: 650 },
];

const trafficSources = [
  { name: "Social", value: 400 },
  { name: "Email", value: 300 },
  { name: "Ads", value: 300 },
  { name: "Organic", value: 200 },
];

const COLORS = ["#2563eb", "#6366f1", "#8b5cf6", "#a78bfa"];

const initialCampaigns = [
  { id: 1, name: "Abuja Promo", channel: "Instagram", budget: "₦850,000", status: "Active" },
  { id: 2, name: "Email Awareness", channel: "Email", budget: "₦320,000", status: "Pending" },
  { id: 3, name: "Lagos Holiday Sale", channel: "Google Ads", budget: "₦1,200,000", status: "Active" },
];

const initialCustomers = [
  { id: 1, name: "John Agbo", source: "Email Campaign" },
  { id: 2, name: "Ibrahim Addra", source: "Facebook Ads" },
  { id: 3, name: "Suleiman Tanimu", source: "Google Ads" },
  { id: 4, name: "Pius Agede", source: "Instagram Marketing" },
  { id: 5, name: "Chinedu Okafor", source: "Referral" },
  { id: 6, name: "Amina Bello", source: "WhatsApp Marketing" },
  { id: 7, name: "Emeka Nwoye", source: "Twitter Ads" },
];

// ---------------- COMPONENTS ----------------

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@oganga.com" && password === "admin123") {
      setError("");
      onLogin(true);
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="w-full max-w-md p-6">
        <div className="card p-8 mx-auto">
          <div className="text-center mb-8">
            <GraduationCap className="w-10 h-10 text-brand-600 dark:text-brand-400 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Oganga INC</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Marketing Dashboard</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email address</label>
              <input
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
              <input
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
            <button
              type="submit"
              className="btn-primary w-full"
            >
              Sign in
            </button>
          </form>
          <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-6">
            Admin: Umar Oganga
          </p>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ setPage, activePage }) {
  const menu = [
    { name: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
    { name: "campaigns", label: "Campaigns", icon: <Megaphone size={16} /> },
    { name: "customers", label: "Customers", icon: <Users size={16} /> },
    { name: "analytics", label: "Analytics", icon: <BarChart3 size={16} /> },
    { name: "reports", label: "Reports", icon: <FileText size={16} /> },
    { name: "settings", label: "Settings", icon: <Settings size={16} /> },
  ];

  return (
    <aside className="hidden lg:flex lg:w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          <span className="text-xl font-bold text-slate-900 dark:text-slate-100">Oganga INC</span>
        </div>
      </div>
      <nav className="p-4 space-y-1">
        {menu.map((m) => {
          const isActive = activePage === m.name;
          return (
            <button
              key={m.name}
              onClick={() => setPage(m.name)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-md transition-colors ${
                isActive
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              }`}
            >
              {m.icon}
              <span>{m.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="mt-auto p-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setPage("logout")}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
        >
          <LogOut size={16} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}

const MOBILE_MENU_ITEMS = [
  { name: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
  { name: "campaigns", label: "Campaigns", icon: <Megaphone size={16} /> },
  { name: "customers", label: "Customers", icon: <Users size={16} /> },
  { name: "analytics", label: "Analytics", icon: <BarChart3 size={16} /> },
  { name: "reports", label: "Reports", icon: <FileText size={16} /> },
  { name: "settings", label: "Settings", icon: <Settings size={16} /> },
];

function MobileSidebar({ setPage, activePage, isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50 transform transition-transform duration-300 translate-x-0">
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            <span className="text-xl font-bold text-slate-900 dark:text-slate-100">Oganga INC</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
            <span className="sr-only">Close menu</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="p-4 space-y-1">
          {MOBILE_MENU_ITEMS.map((m) => {
            const isActive = activePage === m.name;
            return (
              <button
                key={m.name}
                onClick={() => { setPage(m.name); onClose(); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-md transition-colors ${
                  isActive
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                }`}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="mt-auto p-4 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={() => { setPage("logout"); onClose(); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
          >
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Header({ toggleDark, onMenuClick, mobileMenuOpen }) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 rounded-md"
            aria-label="Open menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search dashboard…"
            className="ml-2 text-sm bg-transparent border-0 focus:ring-0 dark:text-slate-300 placeholder:text-slate-400 dark:placeholder:text-slate-500 w-48"
          />
        </div>
        <div className="flex items-center gap-4">
          <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400 cursor-pointer" />
          <button
            onClick={toggleDark}
            className="w-5 h-5 text-slate-600 dark:text-slate-400 cursor-pointer"
            aria-label="Toggle dark mode"
          >
            <Moon className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <img src={ogProfile} className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700" alt="Profile" />
            <span className="text-sm font-medium text-slate-900 dark:text-slate-100 hidden sm:block">Umar Oganga</span>
          </div>
        </div>
      </div>
    </header>
  );
}

// ---------------- DASHBOARD ----------------
function Dashboard() {
  const [leads, setLeads] = useState(0);

  useEffect(() => {
    let i = setInterval(() => {
      setLeads((p) => (p >= 430 ? (clearInterval(i), 430) : p + 5));
    }, 20);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="page-header">
        <div>
          <h2 className="page-title">Dashboard</h2>
          <p className="page-subtitle">Overview of your marketing performance.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card">
          <p className="stat-label">Total Leads</p>
          <span className="stat-value">{leads}</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">Active Campaigns</p>
          <span className="stat-value">8</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">Conversion Rate</p>
          <span className="stat-value">24%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="section-title">Monthly Leads</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={leadsData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="leads" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h3 className="section-title">Traffic Sources</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={trafficSources} dataKey="value" outerRadius={100}>
                {trafficSources.map((e, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="section-title">Sales Growth</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={salesGrowth}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ---------------- CAMPAIGNS ----------------
function Campaigns() {
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [name, setName] = useState("");
  const [channel, setChannel] = useState("");
  const [budget, setBudget] = useState("");

  const add = (e) => {
    e.preventDefault();
    if (!name || !channel || !budget) return;
    setCampaigns([
      ...campaigns,
      {
        id: Date.now(),
        name,
        channel,
        budget: "₦" + budget,
        status: "Active",
      },
    ]);
    setName("");
    setChannel("");
    setBudget("");
  };

  const remove = (id) => {
    setCampaigns(campaigns.filter((c) => c.id !== id));
  };

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="page-header">
        <div>
          <h2 className="page-title">Campaigns</h2>
          <p className="page-subtitle">Manage your marketing campaigns.</p>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="section-title mb-4">Add Campaign</h3>
        <form onSubmit={add} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Campaign name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Campaign name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Channel</label>
            <input
              className="input"
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              placeholder="Channel"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Budget (₦)</label>
            <input
              className="input"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. 850000"
              type="number"
              required
            />
          </div>
          <button type="submit" className="btn-primary">
            Add Campaign
          </button>
        </form>
      </div>

      <div className="card overflow-hidden">
        <table className="table">
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Channel</th>
              <th>Budget</th>
              <th>Status</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.channel}</td>
                <td>{c.budget}</td>
                <td>
                  <span
                    className={`badge ${c.status === "Active" ? "badge-active" : "badge-pending"}`}
                  data-testid={`campaign-status-${c.id}`}
                  style={{ color: c.status === "Active" ? "#15803d" : "#92400e" }}
                  data-active={c.status === "Active" ? "true" : "false"}
                >
                  {c.status}
                </span>
              </td>
              <td className="text-right">
                <button
                  onClick={() => remove(c.id)}
                  className="text-sm text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------------- CUSTOMERS ----------------
function Customers() {
  const [customers, setCustomers] = useState(initialCustomers);

  const remove = (id) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="page-header">
        <div>
          <h2 className="page-title">Customers</h2>
          <p className="page-subtitle">Manage your customer leads.</p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Source</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.source}</td>
                <td className="text-right">
                  <button
                    onClick={() => remove(c.id)}
                    className="text-sm text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------------- ANALYTICS ----------------
function Analytics() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="page-header">
        <div>
          <h2 className="page-title">Analytics</h2>
          <p className="page-subtitle">Key performance metrics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stat-card">
          <p className="stat-label">Ad Click Rate</p>
          <span className="stat-value">12.4%</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">Customer Acquisition Cost</p>
          <span className="stat-value">₦18,000</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">Marketing ROI</p>
          <span className="stat-value">230%</span>
        </div>
        <div className="stat-card">
          <p className="stat-label">Email Open Rate</p>
          <span className="stat-value">38%</span>
        </div>
      </div>
    </div>
  );
}

// ---------------- REPORTS ----------------
function Reports() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="page-header">
        <div>
          <h2 className="page-title">Reports</h2>
          <p className="page-subtitle">Export marketing performance reports.</p>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2">
          <Download size={16} />
          <button className="btn-ghost text-sm">Export Report</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-5">
          <h3 className="section-title">Monthly Marketing Performance</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">View monthly campaign results.</p>
        </div>
        <div className="card p-5">
          <h3 className="section-title">Campaign Conversion Report</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Track conversion rates by campaign.</p>
        </div>
        <div className="card p-5">
          <h3 className="section-title">Customer Acquisition Report</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Analyze customer acquisition channels.</p>
        </div>
      </div>
    </div>
  );
}

// ---------------- SETTINGS ----------------
function SettingsPage() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="page-header">
        <div>
          <h2 className="page-title">Settings</h2>
          <p className="page-subtitle">Manage your account and preferences.</p>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="section-title mb-4">Account</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Company name</label>
            <input className="input" defaultValue="Oganga INC" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Admin email</label>
            <input className="input" type="email" defaultValue="admin@oganga.com" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- MAIN ----------------

function renderPage(pageName) {
  switch (pageName) {
    case "campaigns":
      return <Campaigns />;
    case "customers":
      return <Customers />;
    case "analytics":
      return <Analytics />;
    case "reports":
      return <Reports />;
    case "settings":
      return <SettingsPage />;
    default:
      return <Dashboard />;
  }
}

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [loggedIn, setLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
  };

  if (!loggedIn) return <Login onLogin={setLoggedIn} />;
  if (page === "logout") {
    setLoggedIn(false);
    setPage("dashboard");
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <MobileSidebar
        setPage={setPage}
        activePage={page}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
      <div className="flex min-h-screen">
        <Sidebar setPage={setPage} activePage={page} />
        <div className="flex-1">
          <Header
            toggleDark={toggleDark}
            onMenuClick={() => setMobileMenuOpen(true)}
            mobileMenuOpen={mobileMenuOpen}
          />
          <main>
            {renderPage(page)}
          </main>
        </div>
      </div>
    </div>
  );
}
