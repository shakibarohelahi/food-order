import React, { useEffect, useState, useRef } from "react";
import { getWeekDays } from "../utils/general";
import { useNavigate, useLocation } from "react-router-dom";

export default function OrdersList() {
  const navigate = useNavigate();
  const [confirmedSelections, setConfirmedSelections] = useState({});
  const isFirstRender = useRef(true);
  const location = useLocation();

  const weekDays = getWeekDays();

  useEffect(() => {
    try {
      const stored = JSON.parse(
        localStorage.getItem("confirmedSelections") || "{}"
      );
      setConfirmedSelections((prev) => ({
        ...prev,
        ...stored,
      }));
    } catch (e) {
      console.error("خطا در بارگذاری confirmedSelections", e);
    }
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    localStorage.setItem(
      "confirmedSelections",
      JSON.stringify(confirmedSelections)
    );
  }, [confirmedSelections]);

  const orders = weekDays
    .filter((d) => !d.disabled)
    .map((d) => {
      const dateObj = new Date(d.iso);
      const dayNumber = dateObj.toLocaleDateString("fa-IR", { day: "numeric" });
      const monthName = dateObj.toLocaleDateString("fa-IR", { month: "long" });

      return {
        day: d.name,
        date: `${dayNumber} ${monthName}`,
        food: confirmedSelections[d.iso]?.name || "-",
      };
    });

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
          <div className="fixed bottom-0 left-0 w-full flex justify-evenly border-t bg-base-100 py-3 z-50 text-2xl font-bold">
            <button
              onClick={() => navigate("/Order")}
              className={`btn btn-ghost flex-1 md:flex-none md:w-44 py-3 text-xl ${
                location.pathname === "/Order" ? "bg-base-300" : ""
              }`}
            >
              لیست سفارشات
            </button>
            <button
              onClick={() => navigate("/food-menu")}
              className="btn btn-ghost flex-1 md:flex-none md:w-44 py-3 text-xl"
            >
              منو غذا
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
