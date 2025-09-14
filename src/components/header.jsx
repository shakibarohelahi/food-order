import React, { useState, useEffect } from "react";
import Skeleton from "./Skeleton";
import logo from "../assets/food-logo.jpg";

export default function Header() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // شبیه‌سازی لود شدن
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header className="relative w-full flex flex-col">
      {loading ? (
        // اسکلتون یکپارچه برای کل هدر
        <Skeleton
          width="100%"
          height="480px" // 80px هدر قرمز + 400px عکس
          className="rounded-none"
        />
      ) : (
        <>
          {/* نوار قرمز واقعی */}
          <div className="absolute top-0 left-0 w-full bg-red-500 text-white p-4 text-center font-bold">
            به سامانه سفارش غذا خوش آمدید!
          </div>
          {/* تصویر واقعی */}
          <img
            src={logo}
            alt="لوگو"
            className="w-full h-[400px] object-cover rounded-none"
          />
        </>
      )}
    </header>
  );
}



