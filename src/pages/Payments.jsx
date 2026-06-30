import { useState } from "react";
import { ArrowRight, CheckCircle, Clock, Zap } from "lucide-react";

const paymentMethods = [
  { name: "SWIFT Transfer", desc: "International wire transfers via SWIFT network", speed: "1-3 days", limit: "Unlimited", icon: "🌐", active: true },
  { name: "RTGS", desc: "Real-Time Gross Settlement for high-value payments", speed: "Instant", limit: "Unlimited", icon: "⚡", active: true },
  { name: "SEPA Transfer", desc: "Euro area bank transfers via SEPA network", speed: "Same day", limit: "€999T", icon: "🇪🇺", active: true },
  { name: "ACH Transfer", desc: "US Automated Clearing House domestic transfers", speed: "1-2 days", limit: "$500B/day", icon: "🇺🇸", active: true },
  { name: "Fedwire", desc: "Federal Reserve Wire Network transfers", speed: "Instant", limit: "Unlimited", icon: "🏛️", active: true },
  { name: "CHAPS", desc: "UK same-day sterling high-value payments", speed: "Same day", limit: "£999T", icon: "🇬🇧", active: true },
  { name: "CHIPS", desc: "Clearing House Interbank Payments System", speed: "Same day", limit: "Unlimited", icon: "🏦", active: true },
  { name: "TARGET2", desc: "Trans-European Automated Real-time Gross Settlement", speed: "Instant", limit: "Unlimited", icon: "🔄", active: true },
  { name: "Blockchain Transfer", desc: "Distributed ledger asset transfers", speed: "Minutes", limit: "Unlimited", icon: "⛓️", active: true },
  { name: "CIPS", desc: "China Cross-Border Interbank Payment System", speed: "Same day", limit: "¥999Q", icon: "🇨🇳", active: true },
  { name: "Letter of Credit", desc: "Documentary credit for trade finance", speed: "3-7 days", limit: "Unlimited", icon: "📜", active: true },
  { name: "Nostro/Vostro", desc: "Correspondent banking account transfers", speed: "1-2 days", limit: "Unlimited", icon: "🔗", active: true },
  { name: "Documentary Collection", desc: "Bank-mediated trade document exchange", speed: "5-10 days", limit: "Unlimited", icon: "📁", active: true },
  { name: "Bank Guarantee", desc: "Institutional guarantee instruments", speed: "1-5 days", limit: "Unlimited", icon: "🛡️", active: true },
  { name: "Currency Swap", desc: "Cross-currency exchange agreements", speed: "T+2", limit: "Unlimited", icon: "💱", active: true },
  { name: "Gold Transfer", desc: "Physical and digital gold asset transfers", speed: "T+2", limit: "Unlimited", icon: "🥇", active: true },
];



export default function Payments() {
  const [selected, setSelected] = useState(null);
  const [sent, setSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => { setSent(false); setSelected(null); }, 3000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-playfair font-bold mb-1" style={{ color: "#0d1f3c" }}>Payment Systems</h1>
        <p className="text-gray-500 text-sm">Access all global payment rails and transfer methods</p>
      </div>

      {sent && (
        <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-2xl p-4">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <div>
            <div className="font-semibold text-green-800">Transfer Initiated Successfully</div>
            <div className="text-green-600 text-sm">Your payment has been queued for processing</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4">
        {paymentMethods.map((method) => (
          <div key={method.name} className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-all cursor-pointer"
            onClick={() => setSelected(method)}>
            <div className="flex items-start gap-3 mb-3">
              <span className="text-3xl">{method.icon}</span>
              <div className="flex-1">
                <div className="font-semibold text-gray-900 text-sm">{method.name}</div>
                <div className="text-xs text-gray-500 mt-0.5">{method.desc}</div>
              </div>
              <span className="w-2 h-2 rounded-full bg-green-400 mt-1.5 flex-shrink-0"></span>
            </div>
            <div className="flex gap-3 mt-3 pt-3 border-t border-gray-50">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-yellow-500" />
                <span className="text-xs text-gray-600">{method.speed}</span>
              </div>
              <div className="flex items-center gap-1.5 ml-auto">
                <span className="text-xs text-gray-400">Limit:</span>
                <span className="text-xs font-medium text-gray-700">{method.limit}</span>
              </div>
            </div>
            <button className="w-full mt-3 py-2 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-1.5"
              style={{ background: "linear-gradient(135deg, #0d1f3c, #1a3a6b)" }}>
              Initiate Transfer <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>

      {/* Transfer Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 w-full sm:max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{selected.icon}</span>
              <div>
                <h3 className="font-playfair font-bold text-lg" style={{ color: "#0d1f3c" }}>{selected.name}</h3>
                <p className="text-gray-500 text-sm">{selected.desc}</p>
              </div>
            </div>
            <form onSubmit={handleSend} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Recipient Bank / Account</label>
                <input className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="Bank name or IBAN / account number" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Amount</label>
                <input className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="Enter amount" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Currency</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none">
                  {["USD", "EUR", "GBP", "JPY", "CNY", "AED", "SGD", "CHF", "HKD", "KWD"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Reference / Purpose</label>
                <input className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none" placeholder="Transfer reference" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setSelected(null)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 py-3 rounded-xl text-white text-sm font-semibold" style={{ background: "linear-gradient(135deg, #c9973a, #f0c060)", color: "#0d1f3c" }}>
                  Confirm Transfer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}