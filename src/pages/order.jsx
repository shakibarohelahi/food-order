import React from "react";
import { useNavigate } from "react-router-dom";
export default function OrdersList() {
      const navigate = useNavigate();
  const orders = [
    { day: "شنبه", date: "1/7/1404", food: "زرشک‌پلو" },
    { day: "یکشنبه", date: "2/7/1404", food: "قرمه‌سبزی" },
    { day: "دوشنبه", date: "3/7/1404", food: "قیمه" },
    { day: "سه‌شنبه", date: "4/7/1404", food: "میرزا قاسمی" },
    { day: "چهارشنبه", date: "5/7/1404", food: "کشک بادمجان" },

 
  ];

  return (
   <div
  className="flex flex-col justify-center items-center min-h-screen bg-base-200 p-4"
  dir="rtl"
>
  <div className="w-full max-w-3xl bg-base-100 rounded-xl shadow-lg p-6">
    <h1 className="text-2xl font-bold text-center mb-6">سفارشات مهر ۱۴۰۴</h1>
    <div className="overflow-x-auto mb-6">
      <table className="table table-zebra w-full">
        <thead>
          <tr className="text-lg">
            <th>روز</th>
            <th>تاریخ</th>
            <th>غذا</th>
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
      <button
        onClick={() => navigate("/foodOrder")}
        className="btn btn-primary"
      >
        منو غذا
      </button>
    </div>
  </div>
</div>

  );
}
