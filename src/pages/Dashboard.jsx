import { useState } from "react";
import { TrendingUp, ArrowUpRight, Eye, EyeOff, Globe, RefreshCw } from "lucide-react";

const accounts = [
  { name: "Primary Reserve Account", currency: "USD", balance: 847_293_847_293_847, type: "Reserve", flag: "🇺🇸", change: "+2.4%" },
  { name: "European Holdings", currency: "EUR", balance: 392_847_293_000_000, type: "Investment", flag: "🇪🇺", change: "+1.8%" },
  { name: "Asia-Pacific Trust Fund", currency: "JPY", balance: 98_473_928_473_920_000, type: "Trust", flag: "🇯🇵", change: "+3.2%" },
  { name: "China Sovereign Account", currency: "CNY", balance: 45_928_374_920_384_000, type: "Sovereign", flag: "🇨🇳", change: "+4.1%" },
  { name: "UAE Royal Reserve", currency: "AED", balance: 12_847_293_847_293_000, type: "Reserve", flag: "🇦🇪", change: "+2.9%" },
  { name: "Singapore Digital Asset", currency: "SGD", balance: 8_293_847_293_847_000, type: "Digital", flag: "🇸🇬", change: "+5.3%" },
  { name: "UK Treasury Bond", currency: "GBP", balance: 293_847_293_847_293, type: "Bond", flag: "🇬🇧", change: "+1.1%" },
  { name: "Swiss Vault Reserve", currency: "CHF", balance: 184_739_283_740_000, type: "Vault", flag: "🇨🇭", change: "+0.8%" },
];

const recentTx = [
  { from: "Bank of China", to: "PMB Reserve", amount: "$4,293,847,293,000", type: "SWIFT", status: "Completed", date: "May 21, 2026" },
  { from: "PMB Reserve", to: "UAE Central Bank", amount: "AED 2,847B", type: "Wire", status: "Completed", date: "May 20, 2026" },
  { from: "Deutsche Bank AG", to: "PMB Europe", amount: "€893,847B", type: "SEPA", status: "Completed", date: "May 20, 2026" },
  { from: "PMB Asia Fund", to: "Sumitomo Bank", amount: "¥28,473T", type: "SWIFT", status: "Processing", date: "May 19, 2026" },
  { from: "JPMorgan Chase", to: "PMB Reserve", amount: "$1,847B", type: "RTGS", status: "Completed", date: "May 19, 2026" },
];

function formatBalance(n, currency) {
  if (n >= 1e15) return `${currency} ${(n / 1e15).toFixed(2)}Q`;
  if (n >= 1e12) return `${currency} ${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `${currency} ${(n / 1e9).toFixed(2)}B`;
  return `${currency} ${n.toLocaleString()}`;
}

function formatBalanceFull(n, currency) {
  if (n >= 1e15) return `${currency} ${(n / 1e15).toFixed(3)} Quadrillion`;
  if (n >= 1e12) return `${currency} ${(n / 1e12).toFixed(3)} Trillion`;
  if (n >= 1e9) return `${currency} ${(n / 1e9).toFixed(3)} Billion`;
  return `${currency} ${n.toLocaleString()}`;
}

export default function Dashboard() {
  const [hideBalances, setHideBalances] = useState(false);
  const totalUSD = 847293847293847 + 392847293000000 * 1.08 + 98473928473920000 / 155 + 45928374920384000 / 7.2;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500 mb-1">Welcome back,</p>
          <h1 className="text-xl sm:text-2xl font-playfair font-bold" style={{ color: "#0d1f3c" }}>Moses Byarugaba</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Platinum Private Account · Last login: Today 09:42 AM</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button onClick={() => setHideBalances(!hideBalances)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-600 hover:bg-gray-50 transition-colors">
            {hideBalances ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span className="hidden sm:inline">{hideBalances ? "Show" : "Hide"} Balances</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-white text-xs sm:text-sm font-medium"
            style={{ background: "linear-gradient(135deg, #0d1f3c, #1a3a6b)" }}>
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Total Net Worth Card */}
      <div className="relative overflow-hidden rounded-2xl p-5 sm:p-8 text-white"
        style={{ background: "linear-gradient(135deg, #0a1628 0%, #1a3a6b 60%, #0d2d5e 100%)" }}>
        <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #c9973a, transparent)", transform: "translate(30%, -30%)" }} />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Globe className="w-4 h-4 text-yellow-400" />
            <span className="text-blue-200 text-xs sm:text-sm">Total Portfolio Net Worth</span>
          </div>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-bold mb-2">
            {hideBalances ? "••••••••" : `USD ${(totalUSD / 1e12).toFixed(3)} Trillion`}
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-xs sm:text-sm">+3.47% this month</span>
            </div>
            <span className="text-blue-300 text-xs hidden sm:inline">Across 8 currencies · 114 banks</span>
          </div>
        </div>
        <div className="hidden md:flex absolute bottom-6 right-8 gap-6">
          {[["SWIFT", "Active"], ["RTGS", "Active"], ["SEPA", "Active"]].map(([s, v]) => (
            <div key={s} className="text-center">
              <div className="text-yellow-400 font-semibold text-sm">{s}</div>
              <div className="text-green-400 text-xs">{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Accounts Grid */}
      <div>
        <h2 className="text-base sm:text-lg font-playfair font-semibold mb-3 sm:mb-4" style={{ color: "#0d1f3c" }}>Account Balances</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
          {accounts.map((acc) => (
            <div key={acc.name} className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl">{acc.flag}</span>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{acc.type}</div>
                    <div className="text-xs sm:text-sm font-medium text-gray-800 leading-tight">{acc.name}</div>
                  </div>
                </div>
                <span className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full whitespace-nowrap">
                  <TrendingUp className="w-3 h-3" />{acc.change}
                </span>
              </div>
              <div className="text-base sm:text-lg font-playfair font-bold" style={{ color: "#0d1f3c" }}>
                {hideBalances ? "••••••••" : formatBalance(acc.balance, acc.currency)}
              </div>
              <div className="text-xs text-gray-400 mt-0.5 hidden sm:block">
                {hideBalances ? "" : formatBalanceFull(acc.balance, acc.currency)}
              </div>
              <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
                <span className="text-xs text-gray-400">Account Active</span>
                <button className="text-xs font-medium flex items-center gap-1 hover:underline" style={{ color: "#c9973a" }}>
                  View <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h2 className="text-base sm:text-lg font-playfair font-semibold mb-3 sm:mb-4" style={{ color: "#0d1f3c" }}>Recent Transactions</h2>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100">
                  <th className="text-left p-3 sm:p-4 font-medium">From / To</th>
                  <th className="text-left p-3 sm:p-4 font-medium">Amount</th>
                  <th className="text-left p-3 sm:p-4 font-medium hidden sm:table-cell">Type</th>
                  <th className="text-left p-3 sm:p-4 font-medium">Status</th>
                  <th className="text-left p-3 sm:p-4 font-medium hidden md:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentTx.map((tx, i) => (
                  <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-3 sm:p-4">
                      <div className="text-xs sm:text-sm font-medium text-gray-800">{tx.from}</div>
                      <div className="text-xs text-gray-400">→ {tx.to}</div>
                    </td>
                    <td className="p-3 sm:p-4 text-xs sm:text-sm font-semibold whitespace-nowrap" style={{ color: "#0d1f3c" }}>
                      {hideBalances ? "••••" : tx.amount}
                    </td>
                    <td className="p-3 sm:p-4 hidden sm:table-cell">
                      <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">{tx.type}</span>
                    </td>
                    <td className="p-3 sm:p-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap ${tx.status === "Completed" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="p-3 sm:p-4 text-xs text-gray-400 hidden md:table-cell whitespace-nowrap">{tx.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}