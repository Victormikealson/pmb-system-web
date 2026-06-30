import { useState } from "react";
import { ArrowRight, CheckCircle, Globe } from "lucide-react";

const history = [
  { ref: "TXN-2847293", from: "PMB Reserve (USD)", to: "Bank of China", amount: "$4,293,847,293,000", date: "May 21, 2026", status: "Completed", type: "SWIFT" },
  { ref: "TXN-2847291", from: "PMB Reserve (USD)", to: "UAE Central Bank", amount: "AED 2,847,293,000,000", date: "May 20, 2026", status: "Completed", type: "Wire" },
  { ref: "TXN-2847289", from: "PMB Europe (EUR)", to: "Deutsche Bank AG", amount: "€893,847,293,000", date: "May 20, 2026", status: "Completed", type: "SEPA" },
  { ref: "TXN-2847285", from: "PMB Asia (JPY)", to: "Sumitomo Bank", amount: "¥28,473,920,000,000", date: "May 19, 2026", status: "Processing", type: "SWIFT" },
  { ref: "TXN-2847280", from: "JPMorgan Chase", to: "PMB Reserve", amount: "$1,847,293,000,000", date: "May 19, 2026", status: "Completed", type: "RTGS" },
  { ref: "TXN-2847275", from: "PMB China (CNY)", to: "ICBC Beijing", amount: "¥5,928,374,920,000", date: "May 18, 2026", status: "Completed", type: "CIPS" },
  { ref: "TXN-2847270", from: "PMB UK (GBP)", to: "Barclays Bank", amount: "£293,847,293,000", date: "May 18, 2026", status: "Completed", type: "CHAPS" },
];

export default function Transfers() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < 3) { setStep(step + 1); return; }
    setDone(true);
    setTimeout(() => { setDone(false); setStep(1); }, 4000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-playfair font-bold mb-1" style={{ color: "#0d1f3c" }}>International Transfers</h1>
        <p className="text-gray-500 text-sm">Send funds across the global PMB network</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Transfer Form */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-gray-100 p-8">
            {done ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-playfair font-bold text-gray-900 mb-2">Transfer Initiated</h3>
                <p className="text-gray-500 text-sm">Your transfer has been submitted for processing</p>
              </div>
            ) : (
              <>
                {/* Steps */}
                <div className="flex items-center gap-2 mb-8">
                  {["Source Account", "Destination", "Confirm"].map((s, i) => (
                    <div key={s} className="flex items-center gap-2 flex-1">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${step > i + 1 ? "bg-green-500 text-white" : step === i + 1 ? "text-white" : "bg-gray-100 text-gray-400"}`}
                        style={step === i + 1 ? { background: "linear-gradient(135deg, #0d1f3c, #1a3a6b)" } : {}}>
                        {step > i + 1 ? "✓" : i + 1}
                      </div>
                      <span className={`text-xs font-medium hidden sm:block ${step === i + 1 ? "text-gray-900" : "text-gray-400"}`}>{s}</span>
                      {i < 2 && <div className="flex-1 h-px bg-gray-200 mx-1" />}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {step === 1 && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">From Account</label>
                        <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none">
                          <option>Primary Reserve Account — USD 847.29 Trillion</option>
                          <option>European Holdings — EUR 392.85 Trillion</option>
                          <option>Asia-Pacific Trust Fund — JPY 98,473.93 Trillion</option>
                          <option>China Sovereign Account — CNY 45,928.37 Trillion</option>
                          <option>UAE Royal Reserve — AED 12,847.29 Trillion</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">Transfer Type</label>
                        <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none">
                          {["SWIFT Transfer", "RTGS", "SEPA", "ACH", "CHIPS", "Fedwire", "CHAPS", "CIPS", "Blockchain", "Currency Swap"].map(t => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">Amount</label>
                          <input className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none" placeholder="0.00" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">Currency</label>
                          <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none">
                            {["USD", "EUR", "GBP", "JPY", "CNY", "AED", "SGD", "CHF"].map(c => <option key={c}>{c}</option>)}
                          </select>
                        </div>
                      </div>
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">Recipient Bank</label>
                        <input className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none" placeholder="Bank name" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">SWIFT / BIC Code</label>
                        <input className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none" placeholder="e.g. CHASUS33" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">Account / IBAN Number</label>
                        <input className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none" placeholder="Recipient account number" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">Beneficiary Name</label>
                        <input className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none" placeholder="Full legal name" />
                      </div>
                    </>
                  )}
                  {step === 3 && (
                    <div className="bg-gray-50 rounded-2xl p-5 space-y-3">
                      <h4 className="font-semibold text-gray-900 mb-4">Transfer Summary</h4>
                      {[["Transfer Type", "SWIFT Transfer"], ["From", "Primary Reserve Account (USD)"], ["Amount", "As specified"], ["Processing Time", "1-3 Business Days"], ["Fee", "Waived — Platinum Account"]].map(([k, v]) => (
                        <div key={k} className="flex justify-between text-sm">
                          <span className="text-gray-500">{k}</span>
                          <span className="font-medium text-gray-900">{v}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-3">
                    {step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="px-5 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Back</button>}
                    <button type="submit" className="flex-1 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 text-white"
                      style={{ background: "linear-gradient(135deg, #0d1f3c, #1a3a6b)" }}>
                      {step === 3 ? "Confirm & Send" : "Continue"} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Recent */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-playfair font-semibold text-gray-900 mb-5 flex items-center gap-2">
              <Globe className="w-4 h-4" style={{ color: "#c9973a" }} /> Recent Transfers
            </h3>
            <div className="space-y-4">
              {history.map((tx) => (
                <div key={tx.ref} className="pb-4 border-b border-gray-50 last:border-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-mono text-gray-400">{tx.ref}</div>
                      <div className="text-sm font-medium text-gray-800 mt-0.5">{tx.to}</div>
                      <div className="text-xs text-gray-400">{tx.date} · {tx.type}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold" style={{ color: "#0d1f3c" }}>{tx.amount}</div>
                      <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${tx.status === "Completed" ? "bg-green-50 text-green-700" : "bg-yellow-50 text-yellow-700"}`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}