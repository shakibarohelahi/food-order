import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getWeekDays } from "../utils/general";   // 🔹 همینو اضافه کن

export default function OrdersList() {
  const navigate = useNavigate();
  const [confirmedSelections, setConfirmedSelections] = useState({});

  const weekDays = getWeekDays();   // 🔹 دیگه تابع جدا ننویس

useEffect(() => {
  try {
    const stored = JSON.parse(localStorage.getItem("confirmedSelections") );
    setConfirmedSelections((prev) => ({
      ...prev,     // نگه داشتن داده‌های قبلی
      ...stored,   // اضافه کردن داده‌های جدید از localStorage
    }));
  } catch (e) {
    // ignore
  }
}, []);

  const orders = weekDays
    .filter((d) => !d.disabled)
    .map((d) => ({
      day: d.name,
      date: d.date,
      food: confirmedSelections[d.iso] ? confirmedSelections[d.iso].name : "—",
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
