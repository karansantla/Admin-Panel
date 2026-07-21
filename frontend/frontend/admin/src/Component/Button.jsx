import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";

export default function Button() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("admin");

        alert("Logout Successfully");

        navigate("/login");

      
    };

    return (
        <button
            onClick={handleLogout}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-red-500 hover:text-white"
        >
            <ArrowRightOnRectangleIcon className="h-5 w-5 text-red-300 group-hover:text-white" />
            Logout
        </button>
    );
}