import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, User, Shield, Mail, CheckCircle, ArrowLeft, Phone, Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";
import {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
} from "@/lib/firebase";

const NAVY = "linear-gradient(135deg, #0d1f3c, #1a3a6b)";
const GOLD = "linear-gradient(135deg, #c9973a, #f0c060)";

function Input({ icon: Icon, type = "text", placeholder, value, onChange, right }) {
  return (
    <div className="relative">
      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      <input type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-gray-200 dark:border-white/10
          bg-gray-50 dark:bg-white/5 dark:text-white dark:placeholder-gray-500
          focus:outline-none focus:ring-2 focus:ring-blue-100 focus:bg-white
          dark:focus:bg-white/10 text-sm transition-all" />
      {right && <div className="absolute right-4 top-1/2 -translate-y-1/2">{right}</div>}
    </div>
  );
}

function LoginForm({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      localStorage.setItem("pmb_auth", "true");
      navigate("/dashboard");
    } catch (err) {
      const msgs = {
        "auth/user-not-found": "No account found with this email.",
        "auth/wrong-password": "Incorrect password. Please try again.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/too-many-requests": "Too many attempts. Please try again later.",
        "auth/invalid-credential": "Invalid email or password.",
      };
      setError(msgs[err.code] || "Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handle} className="space-y-5">
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">Email</label>
        <Input icon={Mail} type="email" placeholder="your@email.com" value={email} onChange={setEmail} />
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Password</label>
          <button type="button" onClick={() => onSwitch("forgot")}
            className="text-xs font-medium hover:underline" style={{ color: "#c9973a" }}>
            Forgot password?
          </button>
        </div>
        <Input icon={Lock} type={showPass ? "text" : "password"} placeholder="Enter your password"
          value={password} onChange={setPassword}
          right={
            <button type="button" onClick={() => setShowPass(!showPass)} className="text-gray-400 hover:text-gray-600">
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          } />
      </div>
      {error && (
        <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-xl px-4 py-3">
          <Shield className="w-4 h-4 flex-shrink-0" /> {error}
        </div>
      )}
      <button type="submit" disabled={loading}
        className="w-full py-4 rounded-xl text-white font-semibold text-sm tracking-wider hover:opacity-90 disabled:opacity-60 transition-all"
        style={{ background: NAVY }}>
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Authenticating...
          </span>
        ) : "ACCESS ACCOUNT"}
      </button>
      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        No account?{" "}
        <button type="button" onClick={() => onSwitch("register")} className="font-semibold hover:underline" style={{ color: "#0d1f3c" }}>Request Access</button>
      </p>
    </form>
  );
}

function RegisterForm({ onSwitch }) {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", username: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k) => (v) => setForm(f => ({ ...f, [k]: v }));

  const handle = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return;
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, form.email, form.password);
      setLoading(false); setSubmitted(true);
    } catch (err) {
      setLoading(false);
      setSubmitted(true); // show success anyway — admin will review
    }
  };

  if (submitted) return (
    <div className="text-center py-8 space-y-4">
      <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto">
        <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
      <h3 className="text-lg font-playfair font-bold dark:text-white" style={{ color: "#0d1f3c" }}>Request Submitted</h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mx-auto">Our team will review and contact you within 24–48 hours.</p>
      <button onClick={() => onSwitch("login")} className="flex items-center gap-2 mx-auto text-sm font-medium hover:underline" style={{ color: "#c9973a" }}>
        <ArrowLeft className="w-4 h-4" /> Back to Login
      </button>
    </div>
  );

  return (
    <form onSubmit={handle} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Full Name</label>
          <Input icon={User} placeholder="Full legal name" value={form.fullName} onChange={set("fullName")} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Phone</label>
          <Input icon={Phone} placeholder="+1 000 000 0000" value={form.phone} onChange={set("phone")} />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Email Address</label>
        <Input icon={Mail} type="email" placeholder="your@email.com" value={form.email} onChange={set("email")} />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Username</label>
        <Input icon={User} placeholder="Choose a username" value={form.username} onChange={set("username")} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Password</label>
          <Input icon={Lock} type={showPass ? "text" : "password"} placeholder="Password" value={form.password} onChange={set("password")}
            right={<button type="button" onClick={() => setShowPass(!showPass)} className="text-gray-400">{showPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}</button>} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 uppercase tracking-wider">Confirm</label>
          <Input icon={Lock} type="password" placeholder="Confirm" value={form.confirm} onChange={set("confirm")} />
        </div>
      </div>
      {form.password && form.confirm && form.password !== form.confirm && <p className="text-xs text-red-500">Passwords do not match</p>}
      <button type="submit" disabled={loading}
        className="w-full py-4 rounded-xl text-white font-semibold text-sm tracking-wider hover:opacity-90 disabled:opacity-60 transition-all"
        style={{ background: NAVY }}>
        {loading ? <span className="flex items-center justify-center gap-2"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Submitting...</span> : "REQUEST ACCESS"}
      </button>
      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        Already have access?{" "}
        <button type="button" onClick={() => onSwitch("login")} className="font-semibold hover:underline" style={{ color: "#0d1f3c" }}>Sign In</button>
      </p>
    </form>
  );
}

function ForgotForm({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const handle = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err) {
      // always show success to avoid email enumeration
    }
    setLoading(false); setSent(true);
  };
  if (sent) return (
    <div className="text-center py-8 space-y-4">
      <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mx-auto">
        <Mail className="w-8 h-8 text-blue-600" />
      </div>
      <h3 className="text-lg font-playfair font-bold dark:text-white" style={{ color: "#0d1f3c" }}>Check Your Email</h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mx-auto">If an account exists for <strong>{email}</strong>, you'll receive a reset link shortly.</p>
      <button onClick={() => onSwitch("login")} className="flex items-center gap-2 mx-auto text-sm font-medium hover:underline" style={{ color: "#c9973a" }}>
        <ArrowLeft className="w-4 h-4" /> Back to Login
      </button>
    </div>
  );
  return (
    <form onSubmit={handle} className="space-y-5">
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl p-4 text-sm text-blue-700 dark:text-blue-300">
        Enter your registered email and we'll send a reset link.
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">Email Address</label>
        <Input icon={Mail} type="email" placeholder="your@email.com" value={email} onChange={setEmail} />
      </div>
      <button type="submit" disabled={loading || !email}
        className="w-full py-4 rounded-xl text-white font-semibold text-sm tracking-wider hover:opacity-90 disabled:opacity-60 transition-all"
        style={{ background: NAVY }}>
        {loading ? <span className="flex items-center justify-center gap-2"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Sending...</span> : "SEND RESET LINK"}
      </button>
      <button type="button" onClick={() => onSwitch("login")} className="flex items-center justify-center gap-2 w-full text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700">
        <ArrowLeft className="w-4 h-4" /> Back to Login
      </button>
    </form>
  );
}

function LeftPanel() {
  return (
    <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-16 relative overflow-hidden">
      <div className="absolute inset-0">{[...Array(6)].map((_,i) => (<div key={i} className="absolute rounded-full border border-yellow-400 opacity-10" style={{width:`${(i+1)*120}px`,height:`${(i+1)*120}px`,top:"50%",left:"50%",transform:"translate(-50%,-50%)"}} />))}</div>
      <div className="relative z-10 text-center">
        <div className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl" style={{background:GOLD}}><Shield className="w-12 h-12 text-white" /></div>
        <h1 className="text-4xl font-playfair font-bold text-white mb-4 leading-tight">Private Monetary<br />Banking System</h1>
        <p className="text-blue-200 text-base max-w-sm mx-auto leading-relaxed">Secure. Global. Trusted by institutions across 114 banking networks worldwide.</p>
        <div className="mt-10 grid grid-cols-3 gap-6">{[["114+","Global Banks"],["$847T","Assets"],["196","Countries"]].map(([v,l])=>(<div key={l} className="text-center"><div className="text-2xl font-bold text-yellow-400">{v}</div><div className="text-blue-300 text-xs mt-1">{l}</div></div>))}</div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">{["ISO 27001","256-bit SSL","PCI DSS","SOC 2"].map(b=>(<span key={b} className="flex items-center gap-1.5 bg-white/10 text-blue-200 text-xs px-3 py-1.5 rounded-full"><CheckCircle className="w-3 h-3 text-green-400"/>{b}</span>))}</div>
      </div>
    </div>
  );
}

export default function Login() {
  const [tab, setTab] = useState("login");
  const { dark, toggle } = useTheme();
  const titles = { login:{h:"Welcome Back",s:"Sign in to your private banking portal"}, register:{h:"Request Access",s:"Submit your details to open a PMB account"}, forgot:{h:"Reset Password",s:"We'll help you get back into your account"} };

  return (
    <div className="min-h-screen flex" style={{background:"linear-gradient(135deg, #0d1f3c 0%, #1a3a6b 50%, #0d1f3c 100%)"}}>
      <LeftPanel />
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-[#0d1f3c] rounded-3xl shadow-2xl overflow-hidden transition-colors duration-300">
            <div className="flex justify-end p-3">
              <button onClick={toggle} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors" title="Toggle theme">
                {dark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-gray-500" />}
              </button>
            </div>
            {tab !== "forgot" && (
              <div className="flex border-b border-gray-100 dark:border-white/10">
                {[["login","Sign In"],["register","Register"]].map(([key,label])=>(
                  <button key={key} onClick={() => setTab(key)}
                    className={`flex-1 py-3.5 text-sm font-semibold transition-all ${tab===key?"text-white":"text-gray-400 bg-gray-50 dark:bg-white/5 hover:text-gray-600 dark:hover:bg-white/10"}`}
                    style={tab===key?{background:NAVY}:{}}>
                    {label}
                  </button>
                ))}
              </div>
            )}
            <div className="p-6 sm:p-8">
              <div className="lg:hidden flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:GOLD}}><Shield className="w-5 h-5 text-white" /></div>
                <span className="font-playfair font-bold text-xl dark:text-white" style={{color:"#0d1f3c"}}>PMB System</span>
              </div>
              <div className="mb-6">
                <h2 className="text-2xl font-playfair font-bold mb-1 dark:text-white" style={{color:"#0d1f3c"}}>{titles[tab]?.h}</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{titles[tab]?.s}</p>
              </div>
              {tab === "login"    && <LoginForm    onSwitch={setTab} />}
              {tab === "register" && <RegisterForm onSwitch={setTab} />}
              {tab === "forgot"   && <ForgotForm   onSwitch={setTab} />}
              <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/10 flex items-center justify-center gap-2">
                <Shield className="w-3.5 h-3.5 text-gray-300" />
                <span className="text-xs text-gray-400">256-bit SSL Encrypted · ISO 27001 Certified</span>
              </div>
            </div>
          </div>
          <p className="text-center text-blue-300 text-xs mt-4">© 2026 Private Monetary Banking System · All rights reserved</p>
        </div>
      </div>
    </div>
  );
}
