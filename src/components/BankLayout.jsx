import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, CreditCard, Building2, ArrowLeftRight,
  Globe, Bell, ChevronDown, Menu, LogOut, Shield, Settings,
  Sun, Moon, RefreshCw
} from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";
import { auth, signOut } from "@/lib/firebase";

const navItems = [
  { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { path: "/accounts",  icon: CreditCard,       label: "Accounts" },
  { path: "/payments",  icon: ArrowLeftRight,   label: "Payments" },
  { path: "/banks",     icon: Building2,        label: "Global Banks" },
  { path: "/transfers", icon: Globe,            label: "Transfers" },
  { path: "/converter", icon: RefreshCw,        label: "Converter" },
];

export default function BankLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { dark, toggle } = useTheme();

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("pmb_auth");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-[#f0f3f8] dark:bg-[#0a1628] transition-colors duration-300">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{ background: "linear-gradient(180deg, #0a1628 0%, #0d1f3c 100%)" }}>

        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #c9973a, #f0c060)" }}>
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-white font-playfair font-bold text-sm">PMB System</div>
              <div className="text-blue-300 text-xs">Private Banking</div>
            </div>
          </div>
        </div>

        {/* User info */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
              style={{ background: "linear-gradient(135deg, #c9973a, #f0c060)" }}>MB</div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-semibold truncate">Moses Byarugaba</div>
              <div className="text-blue-300 text-xs">Platinum Account</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
          {navItems.map(({ path, icon: Icon, label }) => {
            const active = location.pathname === path;
            return (
              <Link key={path} to={path} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium
                  ${active ? "text-white" : "text-blue-300 hover:text-white hover:bg-white/5"}`}
                style={active ? { background: "linear-gradient(135deg, #c9973a44, #f0c06022)", borderLeft: "3px solid #c9973a" } : {}}>
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-white/10 space-y-1">
          {/* Dark mode toggle inside sidebar */}
          <button onClick={toggle}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-blue-300 hover:text-white hover:bg-white/5 text-sm transition-all">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
          <Link to="/settings" onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-blue-300 hover:text-white hover:bg-white/5 text-sm">
            <Settings className="w-4 h-4" /> Settings
          </Link>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 text-sm">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white dark:bg-[#0d1f3c] border-b border-gray-200 dark:border-white/10 px-6 py-4 flex items-center justify-between transition-colors duration-300">
          <button className="lg:hidden text-gray-600 dark:text-gray-300" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-5 h-5" />
          </button>
          <div className="hidden lg:flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span>Private Monetary Banking System</span>
            <span>/</span>
            <span className="text-gray-800 dark:text-gray-200 font-medium capitalize">
              {location.pathname.replace("/", "") || "Dashboard"}
            </span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            {/* Dark mode toggle in topbar */}
            <button onClick={toggle}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
              title={dark ? "Switch to light mode" : "Switch to dark mode"}>
              {dark
                ? <Sun className="w-5 h-5 text-yellow-400" />
                : <Moon className="w-5 h-5 text-gray-600" />
              }
            </button>
            <button className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
            </button>
            <div className="flex items-center gap-2 cursor-pointer ml-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg, #c9973a, #f0c060)" }}>MB</div>
              <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
