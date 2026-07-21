import { Link } from "react-router-dom";

export default function ForgotPassword() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-700/60 bg-slate-900/85 p-8 shadow-xl">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/90">Reset access</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Forgot your password?</h2>
          <p className="mt-2 text-sm text-slate-400">Enter your email and we’ll send password reset instructions.</p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <button type="button" className="w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Send reset link
          </button>

          <div className="pt-4 text-center text-sm text-slate-400">
            <Link to="/admin/login" className="text-cyan-400 hover:text-cyan-300">Back to login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
