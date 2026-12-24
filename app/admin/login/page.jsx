"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "../../../lib/supabase";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const supabase = getSupabase();
      const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) throw authError;
      const allowedEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.toLowerCase();
      if (!allowedEmail || data.user.email?.toLowerCase() !== allowedEmail) {
        await supabase.auth.signOut();
        throw new Error("This account is not authorised to manage the catalogue.");
      }
      router.replace("/admin/products");
    } catch (err) {
      setError(err.message || "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin-shell">
      <form className="admin-panel login-panel" onSubmit={handleSubmit}>
        <a className="admin-back" href="/">← Back to website</a>
        <div className="admin-brand">R<span>IDHVICK</span><b> UNIFORMS</b></div>
        <h1>Admin Login</h1>
        <p>Sign in to manage your knitted and woven product catalogue.</p>
        <label>Email address<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} /></label>
        <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} /></label>
        {error && <div className="admin-error">{error}</div>}
        <button className="admin-primary" disabled={busy}>{busy ? "Signing in…" : "Sign in securely"}</button>
      </form>
    </main>
  );
}
