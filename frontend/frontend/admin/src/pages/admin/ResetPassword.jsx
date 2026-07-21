import { Link, useParams } from "react-router-dom";

export default function ResetPassword() {
  const { token } = useParams();

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-[2rem] border border-slate-700/60 bg-slate-900/85 p-8 shadow-xl">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-400/90">Reset password</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Create a new password</h2>
          <p className="mt-2 text-sm text-slate-400">Enter a new password and confirm it below.</p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">New password</label>
            <input
              type="password"
              placeholder="Enter new password"
              className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">Confirm password</label>
            <input
              type="password"
              placeholder="Confirm new password"
              className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <button type="button" className="w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Update password
          </button>

          <div className="pt-4 text-center text-sm text-slate-400">
            <Link to="/admin/login" className="text-cyan-400 hover:text-cyan-300">Back to login</Link>
          </div>

          <input type="hidden" value={token || ""} />
        </form>
      </div>
    </div>
  );
}
