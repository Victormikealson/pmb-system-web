import { useState, useCallback } from "react";
import { ArrowLeftRight, TrendingUp, RefreshCw } from "lucide-react";

const RATES = {
  USD: 1, EUR: 0.92, GBP: 0.79, JPY: 149.50, CNY: 7.24, AED: 3.67,
  SGD: 1.34, CHF: 0.90, HKD: 7.82, KWD: 0.307, CAD: 1.36, AUD: 1.53,
  INR: 83.12, BRL: 4.97, ZAR: 18.63, NGN: 1601, KES: 129, UGX: 3760,
  GHS: 12.3, EGP: 30.9, MAD: 10.05, TZS: 2530, RWF: 1285,
};

const FLAGS = {
  USD:"🇺🇸", EUR:"🇪🇺", GBP:"🇬🇧", JPY:"🇯🇵", CNY:"🇨🇳", AED:"🇦🇪",
  SGD:"🇸🇬", CHF:"🇨🇭", HKD:"🇭🇰", KWD:"🇰🇼", CAD:"🇨🇦", AUD:"🇦🇺",
  INR:"🇮🇳", BRL:"🇧🇷", ZAR:"🇿🇦", NGN:"🇳🇬", KES:"🇰🇪", UGX:"🇺🇬",
  GHS:"🇬🇭", EGP:"🇪🇬", MAD:"🇲🇦", TZS:"🇹🇿", RWF:"🇷🇼",
};

const NAMES = {
  USD:"US Dollar", EUR:"Euro", GBP:"British Pound", JPY:"Japanese Yen",
  CNY:"Chinese Yuan", AED:"UAE Dirham", SGD:"Singapore Dollar",
  CHF:"Swiss Franc", HKD:"Hong Kong Dollar", KWD:"Kuwaiti Dinar",
  CAD:"Canadian Dollar", AUD:"Australian Dollar", INR:"Indian Rupee",
  BRL:"Brazilian Real", ZAR:"South African Rand", NGN:"Nigerian Naira",
  KES:"Kenyan Shilling", UGX:"Ugandan Shilling", GHS:"Ghanaian Cedi",
  EGP:"Egyptian Pound", MAD:"Moroccan Dirham", TZS:"Tanzanian Shilling",
  RWF:"Rwandan Franc",
};

const CURRENCIES = Object.keys(RATES);

function convert(amount, from, to) {
  if (!amount || isNaN(amount)) return "";
  const usd = parseFloat(amount) / RATES[from];
  const result = usd * RATES[to];
  if (result >= 1e9) return (result / 1e9).toFixed(4) + "B";
  if (result >= 1e6) return (result / 1e6).toFixed(4) + "M";
  return result.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 4 });
}

function getRate(from, to) {
  return (RATES[to] / RATES[from]).toFixed(6);
}

export default function Converter() {
  const [amount, setAmount] = useState("1");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("UGX");
  const [lastUpdated] = useState(new Date().toLocaleString());

  const result = convert(amount, from, to);
  const rate = getRate(from, to);
  const reverseRate = getRate(to, from);

  const swap = useCallback(() => { setFrom(to); setTo(from); }, [from, to]);

  const popularPairs = [
    ["USD","EUR"],["USD","GBP"],["USD","UGX"],["USD","KES"],
    ["EUR","GBP"],["USD","JPY"],["USD","NGN"],["USD","ZAR"],
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-playfair font-bold mb-1 dark:text-white" style={{ color: "#0d1f3c" }}>
          Currency Converter
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-2">
          <RefreshCw className="w-3.5 h-3.5" />
          Reference rates — last updated {lastUpdated}
        </p>
      </div>

      {/* Main converter card */}
      <div className="bg-white dark:bg-[#0d1f3c] rounded-2xl border border-gray-100 dark:border-white/10 p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">

          {/* From */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Amount</label>
            <input
              type="number" value={amount} onChange={e => setAmount(e.target.value)}
              className="w-full px-4 py-3.5 text-2xl font-bold rounded-xl border border-gray-200 dark:border-white/10
                bg-gray-50 dark:bg-white/5 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-100
                dark:focus:ring-white/20 transition-all"
              placeholder="0.00"
            />
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-3">From</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">{FLAGS[from]}</span>
              <select value={from} onChange={e => setFrom(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-white/10
                  bg-gray-50 dark:bg-[#0a1628] dark:text-white focus:outline-none text-sm font-medium appearance-none">
                {CURRENCIES.map(c => <option key={c} value={c}>{c} — {NAMES[c]}</option>)}
              </select>
            </div>
          </div>

          {/* Swap button */}
          <div className="flex justify-center">
            <button onClick={swap}
              className="p-3 rounded-full text-white shadow-lg hover:scale-110 active:scale-95 transition-transform"
              style={{ background: "linear-gradient(135deg, #c9973a, #f0c060)" }}>
              <ArrowLeftRight className="w-5 h-5" />
            </button>
          </div>

          {/* To */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Result</label>
            <div className="w-full px-4 py-3.5 text-2xl font-bold rounded-xl border border-gray-200 dark:border-white/10
              bg-blue-50 dark:bg-white/5 dark:text-yellow-400 text-blue-900 min-h-[56px]">
              {result || "—"}
            </div>
            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-3">To</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">{FLAGS[to]}</span>
              <select value={to} onChange={e => setTo(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 dark:border-white/10
                  bg-gray-50 dark:bg-[#0a1628] dark:text-white focus:outline-none text-sm font-medium appearance-none">
                {CURRENCIES.map(c => <option key={c} value={c}>{c} — {NAMES[c]}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Exchange rate info */}
        <div className="mt-6 p-4 rounded-xl bg-gray-50 dark:bg-white/5 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-sm font-medium dark:text-white">
              1 {from} = <span className="font-bold" style={{ color: "#c9973a" }}>{rate} {to}</span>
            </span>
          </div>
          <div className="text-gray-300 dark:text-white/20 hidden sm:block">|</div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            1 {to} = <span className="font-medium dark:text-gray-300">{reverseRate} {from}</span>
          </span>
        </div>
      </div>

      {/* Popular pairs */}
      <div>
        <h2 className="text-base font-playfair font-semibold mb-3 dark:text-white" style={{ color: "#0d1f3c" }}>
          Popular Pairs
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {popularPairs.map(([f, t]) => (
            <button key={`${f}-${t}`} onClick={() => { setFrom(f); setTo(t); setAmount("1"); }}
              className={`bg-white dark:bg-[#0d1f3c] rounded-xl border p-4 text-left hover:shadow-md transition-all
                ${from === f && to === t ? "border-yellow-400 dark:border-yellow-400" : "border-gray-100 dark:border-white/10"}`}>
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-base">{FLAGS[f]}</span>
                <span className="text-xs text-gray-400">/</span>
                <span className="text-base">{FLAGS[t]}</span>
              </div>
              <div className="text-sm font-bold dark:text-white" style={{ color: "#0d1f3c" }}>{f}/{t}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {getRate(f, t)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* All rates table */}
      <div>
        <h2 className="text-base font-playfair font-semibold mb-3 dark:text-white" style={{ color: "#0d1f3c" }}>
          All Rates vs {from}
        </h2>
        <div className="bg-white dark:bg-[#0d1f3c] rounded-2xl border border-gray-100 dark:border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 dark:bg-white/5 border-b border-gray-100 dark:border-white/10">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Currency</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rate</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hidden sm:table-cell">
                    {amount || 1} {from} =
                  </th>
                </tr>
              </thead>
              <tbody>
                {CURRENCIES.filter(c => c !== from).map(c => (
                  <tr key={c} onClick={() => setTo(c)}
                    className={`border-b border-gray-50 dark:border-white/5 hover:bg-blue-50/50 dark:hover:bg-white/5 cursor-pointer transition-colors
                      ${to === c ? "bg-yellow-50 dark:bg-yellow-400/10" : ""}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{FLAGS[c]}</span>
                        <div>
                          <div className="text-sm font-semibold dark:text-white">{c}</div>
                          <div className="text-xs text-gray-400">{NAMES[c]}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-bold dark:text-white">{getRate(from, c)}</span>
                    </td>
                    <td className="px-4 py-3 text-right hidden sm:table-cell">
                      <span className="text-sm font-medium" style={{ color: "#c9973a" }}>
                        {convert(amount || "1", from, c)} {c}
                      </span>
                    </td>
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
