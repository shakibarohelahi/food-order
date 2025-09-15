import React from "react";

export default function Header() {
  return (
    <header className="relative w-full flex flex-col">
      <div className="absolute top-0 left-0 w-full bg-red-500 text-white p-4 text-center text-2xl font-bold">
        به سامانه سفارش غذا خوش آمدید!
      </div>

      <img
        src="/assets/food-logo.jpg"
        alt="لوگو"
        className="w-full h-[400px] object-cover rounded-none"
      />
    </header>
  );
}
