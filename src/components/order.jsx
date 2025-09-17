import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getWeekDays } from "../utils/general";  

export default function OrdersList() {
  const navigate = useNavigate();
  const [confirmedSelections, setConfirmedSelections] = useState({});
  const isFirstRender = useRef(true);

  const weekDays = getWeekDays();  

  // بارگذاری داده‌های قبلی از localStorage
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("confirmedSelections") || "{}");
      setConfirmedSelections((prev) => ({
        ...prev,    
        ...stored,   
      }));
    } catch (e) {
      console.error("خطا در بارگذاری confirmedSelections", e);
    }
  }, []);

  // اگر بخوای localStorage اینجا هم آپدیت بشه وقتی confirmedSelections تغییر کرد:
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return; // جلوگیری از overwrite روی mount اولیه
    }
    localStorage.setItem("confirmedSelections", JSON.stringify(confirmedSelections));
  }, [confirmedSelections]);

  const orders = weekDays
    .filter((d) => !d.disabled)
    .map((d) => ({
      day: d.name,
      date: d.date,
      food: confirmedSelections[d.iso]?.name || "-", // نمایش داده قبلی اگر وجود داشته باشد
    }));

  return (
    <div
      className="flex flex-col justify-center items-center min-h-screen bg-base-200 p-4"
      dir="rtl"
    >
      <div className="w-full max-w-3xl bg-base-100 rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-6">سفارش‌ها</h1>
        <div className="overflow-x-auto mb-6">
          <table className="table table-zebra w-full">
            <thead>
              <tr className="text-lg">
                <th>روز</th>
                <th>تاریخ</th>
                <th>غذا (تأییدشده)</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={index}>
                  <td className="font-semibold">{order.day}</td>
                  <td>{order.date}</td>
                  <td>{order.food}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center">
          <button onClick={() => navigate("/food-menu")} className="btn btn-primary">
            منو غذا
          </button>
        </div>
      </div>
    </div>
  );
}
