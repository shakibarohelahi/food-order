import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OrdersList() {
  const navigate = useNavigate();
  const [confirmedSelections, setConfirmedSelections] = useState({});

  const getWeekDays = () => {
    const today = new Date();
    const persianIndex = (today.getDay() + 1) % 7;
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - persianIndex);

    const arr = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      const weekday = d.toLocaleDateString("fa-IR", { weekday: "long" });
      const dayNumber = d.toLocaleDateString("fa-IR", { day: "numeric" });
      const disabled = d.getDay() === 4 || d.getDay() === 5;


      arr.push({
        name: weekday,
        date: dayNumber,
        disabled,
        iso: d.toISOString().slice(0, 10),
      });
    }
    return arr;
  };

  const weekDays = getWeekDays();

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("confirmedSelections") || "{}");
      setConfirmedSelections(stored);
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
