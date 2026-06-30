import { useState } from "react";
import { TrendingUp, Download, Plus, Eye, EyeOff } from "lucide-react";

const accounts = [
  { name: "Primary Reserve Account", number: "PMB-001-2847293", currency: "USD", balance: 847_293_847_293_847, type: "Reserve", flag: "🇺🇸", iban: "US84 7293 8472 9384 7293 84", opened: "Jan 12, 2008" },
  { name: "European Holdings", number: "PMB-EUR-3928472", currency: "EUR", balance: 392_847_293_000_000, type: "Investment", flag: "🇪🇺", iban: "EU39 2847 2930 0000 0000 00", opened: "Mar 05, 2010" },
  { name: "Asia-Pacific Trust Fund", number: "PMB-JPY-9847392", currency: "JPY", balance: 98_473_928_473_920_000, type: "Trust", flag: "🇯🇵", iban: "JP98 4739 2847 3920 0000 00", opened: "Jun 18, 2009" },
  { name: "China Sovereign Account", number: "PMB-CNY-4592837", currency: "CNY", balance: 45_928_374_920_384_000, type: "Sovereign", flag: "🇨🇳", iban: "CN45 9283 7492 0384 0000 00", opened: "Nov 22, 2011" },
  { name: "UAE Royal Reserve", number: "PMB-AED-1284729", currency: "AED", balance: 12_847_293_847_293_000, type: "Reserve", flag: "🇦🇪", iban: "AE12 8472 9384 7293 0000 00", opened: "Feb 14, 2013" },
  { name: "Singapore Digital Asset", number: "PMB-SGD-8293847", currency: "SGD", balance: 8_293_847_293_847_000, type: "Digital", flag: "🇸🇬", iban: "SG82 9384 7293 8470 0000 00", opened: "Sep 08, 2015" },
  { name: "UK Treasury Bond", number: "PMB-GBP-2938472", currency: "GBP", balance: 293_847_293_847_293, type: "Bond", flag: "🇬🇧", iban: "GB29 3847 2938 4729 3847 29", opened: "Apr 30, 2007" },
  { name: "Swiss Vault Reserve", number: "PMB-CHF-1847392", currency: "CHF", balance: 184_739_283_740_000, type: "Vault", flag: "🇨🇭", iban: "CH18 4739 2837 4000 0000 0", opened: "Jul 11, 2006" },
];

function formatBalance(n, currency) {
  if (n >= 1e15) return `${currency} ${(n / 1e15).toFixed(3)} Quadrillion`;
  if (n >= 1e12) return `${currency} ${(n / 1e12).toFixed(3)} Trillion`;
  if (n >= 1e9) return `${currency} ${(n / 1e9).toFixed(3)} Billion`;
  return `${currency} ${n.toLocaleString()}`;
}

export default function Accounts() {
  const [hideBalances, setHideBalances] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-playfair font-bold mb-0.5" style={{ color: "#0d1f3c" }}>All Accounts</h1>
          <p className="text-gray-500 text-xs sm:text-sm">Moses Byarugaba — Platinum Private Account Holder</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button onClick={() => setHideBalances(!hideBalances)} className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
            {hideBalances ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
          <button className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium"
            style={{ background: "linear-gradient(135deg, #c9973a, #f0c060)", color: "#0d1f3c" }}>
            <Plus className="w-4 h-4" /> <span>New Account</span>
          </button>
        </div>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {accounts.map((acc) => (
          <div key={acc.number} className="bg-white rounded-2xl border border-gray-100 hover:shadow-md transition-all cursor-pointer"
            onClick={() => setSelected(selected?.number === acc.number ? null : acc)}>
            <div className="p-4 sm:p-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl sm:text-3xl flex-shrink-0">{acc.flag}</span>
                <div className="min-w-0">
                  <div className="font-semibold text-gray-900 text-sm sm:text-base truncate">{acc.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5 truncate">{acc.number}</div>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-sm sm:text-lg lg:text-xl font-playfair font-bold" style={{ color: "#0d1f3c" }}>
                  {hideBalances ? "••••••••" : formatBalance(acc.balance, acc.currency)}
                </div>
                <div className="flex items-center justify-end gap-1 mt-0.5">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  <span className="text-xs text-green-600">Active</span>
                  <span className="text-xs text-gray-400 ml-1 hidden sm:inline">{acc.type}</span>
                </div>
              </div>
            </div>

            {selected?.number === acc.number && (
              <div className="px-4 sm:px-6 pb-5 border-t border-gray-100">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-4">
                  {[["IBAN/Account", acc.iban], ["Currency", acc.currency], ["Account Type", acc.type], ["Opened", acc.opened]].map(([k, v]) => (
                    <div key={k}>
                      <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">{k}</div>
                      <div className="text-xs sm:text-sm font-medium text-gray-800 break-all">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 sm:gap-3 mt-4">
                  <button className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white"
                    style={{ background: "linear-gradient(135deg, #0d1f3c, #1a3a6b)" }}>
                    Transfer Funds
                  </button>
                  <button className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm border border-gray-200 text-gray-600 hover:bg-gray-50">
                    <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Statement
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}