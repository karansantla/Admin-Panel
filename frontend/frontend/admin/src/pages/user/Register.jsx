import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {

    const [fullname, setFullname] = useState();
    const [email, setEmail] = useState();
    const [phone, setPhone] = useState();
    const [password, setPassword] = useState();
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (password !== confirmPassword) {
            alert("Password and Confirm Password do not match.");
            return;
        }
        const formdata = {
            fullname,
            email,
            phone,
            password,
            confirmPassword
        }
        try {
            const response = await axios.post(
                "http://localhost:8000/api/register",
                formdata
            );

            alert(response.data.message);
            navigate("/login");


        } catch (error) {
            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Something went wrong!");
            }
        }

    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="relative isolate overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.25),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(167,139,250,0.2),_transparent_30%)]" />
                <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid w-full gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl shadow-indigo-950/40 backdrop-blur-xl sm:p-10 lg:p-12">
                            <div className="inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3 py-1 text-sm font-medium text-indigo-300">
                                Professional Access
                            </div>
                            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                                Create your account and get started
                            </h1>
                            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
                                Join the platform with a smooth, secure registration experience built for modern teams.
                            </p>

                            <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-sm text-slate-300">
                                <p className="font-semibold text-white">Why users love it</p>
                                <ul className="mt-3 space-y-2">
                                    <li>• Fast and intuitive account setup</li>
                                    <li>• Secure credential protection</li>
                                    <li>• Ready for admin and user workflows</li>
                                </ul>
                            </div>
                        </div>

                        <div className="rounded-[2rem] border border-slate-800 bg-slate-900/85 p-8 shadow-2xl shadow-black/30 backdrop-blur sm:p-10">
                            <div className="mb-8">
                                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">Register</p>
                                <h2 className="mt-2 text-3xl font-semibold text-white">Set up your new account</h2>
                                <p className="mt-2 text-sm text-slate-400">Just a few details to get started.</p>
                            </div>

                            <form className="space-y-4" onSubmit={handleSubmit}>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-300">Full name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            value={fullname}
                                            onChange={(e) => setFullname(e.target.value)}
                                            className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-300">Phone</label>
                                        <input
                                            type="tel"
                                            placeholder="+1 234 567 890"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-300">Email address</label>
                                    <input
                                        type="email"
                                        value={email}
                                        placeholder="you@example.com"
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                                    />
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-300">Password</label>
                                        <input
                                            type="password"
                                            placeholder="Create a password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                                        />
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-300">Confirm password</label>
                                        <input
                                            type="password"
                                            placeholder="Repeat password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full rounded-2xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
                                >
                                    Create account
                                </button>
                            </form>

                            <div className="mt-6 text-sm text-slate-400">
                                Already have an account?{' '}
                                <Link to="/login" className="font-medium text-cyan-400 transition hover:text-cyan-300">
                                    Sign in
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

