import { useState } from "react";
import { Search, CheckCircle } from "lucide-react";

const banks = [
  { name: "JPMorgan Chase", country: "United States", region: "Americas", flag: "🇺🇸", type: "Commercial", swift: "CHASUS33", status: "Active" },
  { name: "Bank of America", country: "United States", region: "Americas", flag: "🇺🇸", type: "Commercial", swift: "BOFAUS3N", status: "Active" },
  { name: "Citibank N.A.", country: "United States", region: "Americas", flag: "🇺🇸", type: "Commercial", swift: "CITIUS33", status: "Active" },
  { name: "Wells Fargo", country: "United States", region: "Americas", flag: "🇺🇸", type: "Commercial", swift: "WFBIUS6S", status: "Active" },
  { name: "Goldman Sachs", country: "United States", region: "Americas", flag: "🇺🇸", type: "Investment", swift: "GOLDUSGIT", status: "Active" },
  { name: "Morgan Stanley", country: "United States", region: "Americas", flag: "🇺🇸", type: "Investment", swift: "MSBCUS33", status: "Active" },
  { name: "Federal Reserve Bank", country: "United States", region: "Americas", flag: "🇺🇸", type: "Central", swift: "FRNYUS33", status: "Active" },
  { name: "Royal Bank of Canada", country: "Canada", region: "Americas", flag: "🇨🇦", type: "Commercial", swift: "ROYCCAT2", status: "Active" },
  { name: "TD Bank Group", country: "Canada", region: "Americas", flag: "🇨🇦", type: "Commercial", swift: "TDOMCATTTOR", status: "Active" },
  { name: "Banco do Brasil", country: "Brazil", region: "Americas", flag: "🇧🇷", type: "State-Owned", swift: "BRASBRRJBHE", status: "Active" },
  { name: "Itaú Unibanco", country: "Brazil", region: "Americas", flag: "🇧🇷", type: "Commercial", swift: "ITAUBRSP", status: "Active" },
  { name: "Deutsche Bank AG", country: "Germany", region: "Europe", flag: "🇩🇪", type: "Commercial", swift: "DEUTDEDB", status: "Active" },
  { name: "BNP Paribas", country: "France", region: "Europe", flag: "🇫🇷", type: "Commercial", swift: "BNPAFRPP", status: "Active" },
  { name: "HSBC Holdings", country: "United Kingdom", region: "Europe", flag: "🇬🇧", type: "Commercial", swift: "MIDLGB22", status: "Active" },
  { name: "Barclays Bank", country: "United Kingdom", region: "Europe", flag: "🇬🇧", type: "Commercial", swift: "BARCGB22", status: "Active" },
  { name: "UBS Group AG", country: "Switzerland", region: "Europe", flag: "🇨🇭", type: "Investment", swift: "UBSWCHZH80A", status: "Active" },
  { name: "Credit Suisse", country: "Switzerland", region: "Europe", flag: "🇨🇭", type: "Investment", swift: "CRESCHZZ80A", status: "Active" },
  { name: "Société Générale", country: "France", region: "Europe", flag: "🇫🇷", type: "Commercial", swift: "SOGEFRPP", status: "Active" },
  { name: "ING Bank", country: "Netherlands", region: "Europe", flag: "🇳🇱", type: "Commercial", swift: "INGBNL2A", status: "Active" },
  { name: "UniCredit", country: "Italy", region: "Europe", flag: "🇮🇹", type: "Commercial", swift: "UNCRITMM", status: "Active" },
  { name: "Santander", country: "Spain", region: "Europe", flag: "🇪🇸", type: "Commercial", swift: "BSCHESMMXXX", status: "Active" },
  { name: "European Central Bank", country: "EU", region: "Europe", flag: "🇪🇺", type: "Central", swift: "ECBFDEFFXXX", status: "Active" },
  { name: "Industrial & Commercial Bank of China", country: "China", region: "Asia", flag: "🇨🇳", type: "State-Owned", swift: "ICBKCNBJ", status: "Active" },
  { name: "China Construction Bank", country: "China", region: "Asia", flag: "🇨🇳", type: "State-Owned", swift: "PCBCCNBJ", status: "Active" },
  { name: "Agricultural Bank of China", country: "China", region: "Asia", flag: "🇨🇳", type: "State-Owned", swift: "ABOCCNBJ", status: "Active" },
  { name: "Bank of China", country: "China", region: "Asia", flag: "🇨🇳", type: "State-Owned", swift: "BKCHCNBJ", status: "Active" },
  { name: "Bank of Communications", country: "China", region: "Asia", flag: "🇨🇳", type: "Commercial", swift: "COMMCNSH", status: "Active" },
  { name: "Mitsubishi UFJ Financial", country: "Japan", region: "Asia", flag: "🇯🇵", type: "Commercial", swift: "BOTKJPJT", status: "Active" },
  { name: "Sumitomo Mitsui Banking", country: "Japan", region: "Asia", flag: "🇯🇵", type: "Commercial", swift: "SMBCJPJT", status: "Active" },
  { name: "Mizuho Financial Group", country: "Japan", region: "Asia", flag: "🇯🇵", type: "Commercial", swift: "MHCBJPJT", status: "Active" },
  { name: "Bank of Japan", country: "Japan", region: "Asia", flag: "🇯🇵", type: "Central", swift: "BOJPJPJT", status: "Active" },
  { name: "DBS Bank", country: "Singapore", region: "Asia", flag: "🇸🇬", type: "Commercial", swift: "DBSSSGSG", status: "Active" },
  { name: "OCBC Bank", country: "Singapore", region: "Asia", flag: "🇸🇬", type: "Commercial", swift: "OCBCSGSG", status: "Active" },
  { name: "Korea Development Bank", country: "South Korea", region: "Asia", flag: "🇰🇷", type: "State-Owned", swift: "KODBKRSE", status: "Active" },
  { name: "HDFC Bank", country: "India", region: "Asia", flag: "🇮🇳", type: "Commercial", swift: "HDFCINBB", status: "Active" },
  { name: "State Bank of India", country: "India", region: "Asia", flag: "🇮🇳", type: "State-Owned", swift: "SBININBB", status: "Active" },
  { name: "Reserve Bank of India", country: "India", region: "Asia", flag: "🇮🇳", type: "Central", swift: "RBISINBB", status: "Active" },
  { name: "First Abu Dhabi Bank", country: "UAE", region: "Middle East", flag: "🇦🇪", type: "Commercial", swift: "NBADAEAA", status: "Active" },
  { name: "Emirates NBD", country: "UAE", region: "Middle East", flag: "🇦🇪", type: "Commercial", swift: "EBILAEAD", status: "Active" },
  { name: "UAE Central Bank", country: "UAE", region: "Middle East", flag: "🇦🇪", type: "Central", swift: "CBUAAEAD", status: "Active" },
  { name: "Qatar National Bank", country: "Qatar", region: "Middle East", flag: "🇶🇦", type: "Commercial", swift: "QNBAQAQA", status: "Active" },
  { name: "Saudi National Bank", country: "Saudi Arabia", region: "Middle East", flag: "🇸🇦", type: "Commercial", swift: "NCBKSAJE", status: "Active" },
  { name: "Al Rajhi Bank", country: "Saudi Arabia", region: "Middle East", flag: "🇸🇦", type: "Islamic", swift: "RJHISAJE", status: "Active" },
  { name: "Kuwait Finance House", country: "Kuwait", region: "Middle East", flag: "🇰🇼", type: "Islamic", swift: "KFHOKWKW", status: "Active" },
  { name: "Standard Bank Group", country: "South Africa", region: "Africa", flag: "🇿🇦", type: "Commercial", swift: "SBZAZAJJ", status: "Active" },
  { name: "FirstRand Bank", country: "South Africa", region: "Africa", flag: "🇿🇦", type: "Commercial", swift: "FIRNZAJJ", status: "Active" },
  { name: "Stanbic Bank Uganda", country: "Uganda", region: "Africa", flag: "🇺🇬", type: "Commercial", swift: "SBICUGKA", status: "Active" },
  { name: "Centenary Bank Uganda", country: "Uganda", region: "Africa", flag: "🇺🇬", type: "Commercial", swift: "CENBUGKA", status: "Active" },
  { name: "Bank of Uganda", country: "Uganda", region: "Africa", flag: "🇺🇬", type: "Central", swift: "BOUGUGKA", status: "Active" },
  { name: "Ecobank Group", country: "Pan-Africa", region: "Africa", flag: "🌍", type: "Commercial", swift: "ECOCGHAC", status: "Active" },
  { name: "Access Bank", country: "Nigeria", region: "Africa", flag: "🇳🇬", type: "Commercial", swift: "ABNGNGLA", status: "Active" },
  { name: "Zenith Bank", country: "Nigeria", region: "Africa", flag: "🇳🇬", type: "Commercial", swift: "ZEIBNGLA", status: "Active" },
  { name: "Commercial Bank of Ethiopia", country: "Ethiopia", region: "Africa", flag: "🇪🇹", type: "State-Owned", swift: "CBETETAA", status: "Active" },
  { name: "Commonwealth Bank Australia", country: "Australia", region: "Pacific", flag: "🇦🇺", type: "Commercial", swift: "CTBAAU2S", status: "Active" },
  { name: "ANZ Banking Group", country: "Australia", region: "Pacific", flag: "🇦🇺", type: "Commercial", swift: "ANZBAU3M", status: "Active" },
];

const regions = ["All", "Americas", "Europe", "Asia", "Middle East", "Africa", "Pacific"];

export default function Banks() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");

  const filtered = banks.filter(b =>
    (region === "All" || b.region === region) &&
    (b.name.toLowerCase().includes(search.toLowerCase()) || b.country.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-playfair font-bold mb-1" style={{ color: "#0d1f3c" }}>Global Banking Network</h1>
        <p className="text-gray-500 text-xs sm:text-sm">Connected to {banks.length}+ correspondent banks across 6 regions worldwide</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[["🌐", banks.length + "+", "Partner Banks"], ["🌍", "6", "Regions"], ["💱", "47", "Currencies"], ["⚡", "99.98%", "Network Uptime"]].map(([icon, v, l]) => (
          <div key={l} className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 text-center">
            <div className="text-xl sm:text-2xl mb-1 sm:mb-2">{icon}</div>
            <div className="text-lg sm:text-2xl font-playfair font-bold" style={{ color: "#0d1f3c" }}>{v}</div>
            <div className="text-xs text-gray-500 mt-0.5 sm:mt-1">{l}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white"
            placeholder="Search banks or countries..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {regions.map(r => (
            <button key={r} onClick={() => setRegion(r)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-semibold transition-all ${region === r ? "text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
              style={region === r ? { background: "linear-gradient(135deg, #0d1f3c, #1a3a6b)" } : {}}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Banks Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px]">
            <thead>
              <tr className="text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100 bg-gray-50">
                <th className="text-left p-3 sm:p-4 font-medium">Bank</th>
                <th className="text-left p-3 sm:p-4 font-medium hidden sm:table-cell">Country</th>
                <th className="text-left p-3 sm:p-4 font-medium hidden md:table-cell">Type</th>
                <th className="text-left p-3 sm:p-4 font-medium hidden lg:table-cell">SWIFT Code</th>
                <th className="text-left p-3 sm:p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((bank, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-blue-50/30 transition-colors">
                  <td className="p-3 sm:p-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="text-lg sm:text-xl">{bank.flag}</span>
                      <div>
                        <div className="font-medium text-xs sm:text-sm text-gray-900">{bank.name}</div>
                        <div className="text-xs text-gray-400 sm:hidden">{bank.country}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 sm:p-4 text-sm text-gray-600 hidden sm:table-cell">{bank.country}</td>
                  <td className="p-3 sm:p-4 hidden md:table-cell">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      bank.type === "Central" ? "bg-purple-50 text-purple-700" :
                      bank.type === "Investment" ? "bg-blue-50 text-blue-700" :
                      bank.type === "Islamic" ? "bg-green-50 text-green-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>{bank.type}</span>
                  </td>
                  <td className="p-3 sm:p-4 text-xs font-mono text-gray-500 hidden lg:table-cell">{bank.swift}</td>
                  <td className="p-3 sm:p-4">
                    <span className="flex items-center gap-1 text-xs font-medium text-green-700 whitespace-nowrap">
                      <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-green-500" /> Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}