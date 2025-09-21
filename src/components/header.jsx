import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 w-full bg-red-500 text-white p-4 text-center text-sm font-bold flex items-center justify-center md:text-2xl">
      <span className="pl-8">به سامانه سفارش غذا خوش آمدید!</span>

      <button
        onClick={() => navigate("/login")}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white text-red-500 font-medium px-4 py-2 rounded-lg shadow hover:bg-gray-300"
      >
        خروج
      </button>
    </header>
  );
}
