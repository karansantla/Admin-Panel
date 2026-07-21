import { ArrowTrendingUpIcon, UsersIcon, ShoppingBagIcon, ChartBarIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";

const stats = [
    { label: "Total sales", value: "$98.4K", icon: ShoppingBagIcon },
    { label: "Active users", value: "1.24K", icon: UsersIcon },
    { label: "Conversion", value: "6.8%", icon: ArrowTrendingUpIcon },
    { label: "Revenue", value: "$19.2K", icon: ChartBarIcon },
];
export default function DashboardHome() {
    const navigate = useNavigate();
    useEffect(() => {
        verifyUser();
    }, []);
    const verifyUser = async () => {

        try {
            const token = localStorage.getItem("token");
            const res = await axios.get("http://localhost:8000/api/verify", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            if (res.data.user.role !== "admin") {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/admin/login");
            }
        } catch (error) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            navigate("/admin/login");
        }
    }

    return (
        <div className="space-y-8">
            <section className="grid gap-6 xl:grid-cols-4">
                {stats.map((item) => {
                    const Icon = item.icon;
                    return (
                        <article key={item.label} className="rounded-[2rem] border border-slate-700/60 bg-slate-900/85 p-6 shadow-xl shadow-slate-950/30">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                                    <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
                                </div>
                                <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300">
                                    <Icon className="h-6 w-6" />
                                </div>
                            </div>
                        </article>
                    );
                })}
            </section>

            <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
                <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/85 p-6 shadow-xl shadow-slate-950/30">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-white">Performance report</h3>
                            <p className="mt-2 text-sm text-slate-400">A quick glance at the latest key metrics and activity trends.</p>
                        </div>
                        <button className="rounded-3xl bg-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-700">
                            View details
                        </button>
                    </div>

                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                        <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-300">
                            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Weekly revenue</p>
                            <p className="mt-4 text-3xl font-semibold text-white">$14,876</p>
                            <p className="mt-3 text-sm text-slate-400">Revenue is up 12.4% from last week.</p>
                        </div>
                        <div className="rounded-3xl bg-slate-950/80 p-5 text-slate-300">
                            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">New orders</p>
                            <p className="mt-4 text-3xl font-semibold text-white">382</p>
                            <p className="mt-3 text-sm text-slate-400">Orders are steady with healthy growth.</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-[2rem] border border-slate-700/50 bg-slate-900/85 p-6 shadow-xl shadow-slate-950/30">
                    <h3 className="text-lg font-semibold text-white">Activity feed</h3>
                    <p className="mt-2 text-sm text-slate-400">Latest events from your store and admin team.</p>

                    <div className="mt-6 space-y-4">
                        <div className="rounded-3xl bg-slate-950/80 p-4 text-slate-300">
                            <p className="font-semibold text-white">New product added</p>
                            <p className="mt-1 text-sm text-slate-400">Your team added 24 new variants to the mobile collection.</p>
                        </div>
                        <div className="rounded-3xl bg-slate-950/80 p-4 text-slate-300">
                            <p className="font-semibold text-white">Server uptime stable</p>
                            <p className="mt-1 text-sm text-slate-400">All systems are running with zero incidents today.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
