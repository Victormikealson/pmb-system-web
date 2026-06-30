import { useState } from "react";
import { Eye, EyeOff, Lock, CheckCircle, Shield, User, Mail, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  auth,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  signOut,
} from "@/lib/firebase";

function PasswordField({ label, value, onChange, show, onToggle, placeholder }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wider">{label}</label>
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input type={show ? "text" : "password"} value={value} onChange={e => onChange(e.target.value)}
          placeholder={placeholder} required
          className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-gray-200 dark:border-white/10
            bg-white dark:bg-white/5 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm" />
        <button type="button" onClick={onToggle} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

export default function Settings() {
  const [currentPw, setCurrentPw]   = useState("");
  const [newPw, setNewPw]           = useState("");
  const [confirmPw, setConfirmPw]   = useState("");
  const [showC, setShowC]           = useState(false);
  const [showN, setShowN]           = useState(false);
  const [showCf, setShowCf]         = useState(false);
  const [error, setError]           = useState("");
  const [success, setSuccess]       = useState(false);
  const [loading, setLoading]       = useState(false);
  const navigate = useNavigate();

  const user = auth.currentUser;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess(false);
    if (newPw.length < 6) { setError("New password must be at least 6 characters."); return; }
    if (newPw !== confirmPw) { setError("New passwords do not match."); return; }
    setLoading(true);
    try {
      // Re-authenticate first
      const credential = EmailAuthProvider.credential(user.email, currentPw);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPw);
      setSuccess(true);
      setCurrentPw(""); setNewPw(""); setConfirmPw("");
      setTimeout(() => setSuccess(false), 4000);
    } catch (err) {
      const msgs = {
        "auth/wrong-password": "Current password is incorrect.",
        "auth/weak-password": "New password is too weak.",
        "auth/requires-recent-login": "Please log out and log in again before changing your password.",
      };
      setError(msgs[err.code] || "Failed to update password. Please try again.");
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("pmb_auth");
    navigate("/login");
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-playfair font-bold mb-1 dark:text-white" style={{ color: "#0d1f3c" }}>Account Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Manage your security preferences</p>
      </div>

      {/* Account info card */}
      {user && (
        <div className="bg-white dark:bg-[#0d1f3c] rounded-2xl border border-gray-100 dark:border-white/10 p-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white"
              style={{ background: "linear-gradient(135deg, #c9973a, #f0c060)" }}>
              {user.email?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <User className="w-4 h-4 text-gray-400" />
                {user.displayName || "PMB Account Holder"}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-1">
                <Mail className="w-4 h-4" /> {user.email}
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                <span className="text-xs text-green-600 font-medium">Verified Account</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Change password card */}
      <div className="bg-white dark:bg-[#0d1f3c] rounded-2xl border border-gray-100 dark:border-white/10 p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #0d1f3c, #1a3a6b)" }}>
            <Lock className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">Change Password</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Update your Firebase account password</p>
          </div>
        </div>

        {success && (
          <div className="flex items-center gap-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 mb-6">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <div>
              <div className="font-semibold text-green-800 dark:text-green-400 text-sm">Password Updated Successfully</div>
              <div className="text-green-600 dark:text-green-500 text-xs mt-0.5">Your new password is now active</div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-xl px-4 py-3 mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <PasswordField label="Current Password" value={currentPw} onChange={setCurrentPw} show={showC} onToggle={() => setShowC(!showC)} placeholder="Enter current password" />
          <PasswordField label="New Password"     value={newPw}     onChange={setNewPw}     show={showN} onToggle={() => setShowN(!showN)} placeholder="Enter new password (min 6 chars)" />
          <PasswordField label="Confirm Password" value={confirmPw} onChange={setConfirmPw} show={showCf} onToggle={() => setShowCf(!showCf)} placeholder="Confirm new password" />

          {newPw && confirmPw && newPw !== confirmPw && <p className="text-xs text-red-500">Passwords do not match</p>}
          {newPw && confirmPw && newPw === confirmPw && (
            <p className="text-xs text-green-600 flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Passwords match</p>
          )}

          <button type="submit" disabled={loading}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-white font-semibold text-sm tracking-wide hover:opacity-90 disabled:opacity-60 transition-all"
            style={{ background: "linear-gradient(135deg, #0d1f3c, #1a3a6b)" }}>
            {loading ? <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Updating...</span> : "Update Password"}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-100 dark:border-white/10 flex items-center gap-2">
          <Shield className="w-4 h-4 text-gray-400" />
          <span className="text-xs text-gray-400">Password updated via Firebase Authentication — encrypted and secure</span>
        </div>
      </div>

      {/* Sign out */}
      <div className="bg-white dark:bg-[#0d1f3c] rounded-2xl border border-gray-100 dark:border-white/10 p-6">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-1">Sign Out</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Sign out of your account on this device</p>
        <button onClick={handleLogout}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-medium text-sm hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </div>
  );
}
