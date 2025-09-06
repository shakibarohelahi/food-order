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
    { day: "شنبه", date: "8/7/1404", food: "جوجه‌کباب" },
    { day: "یکشنبه", date: "9/7/1404", food: "فسنجان" },
    { day: "دوشنبه", date: "10/7/1404", food: "عدس‌پلو" },
    { day: "سه‌شنبه", date: "11/7/1404", food: "باقالی‌پلو با مرغ" },
    { day: "چهارشنبه", date: "12/7/1404", food: "کتلت" },
    { day: "شنبه", date: "15/7/1404", food: "خوراک مرغ" },
    { day: "یکشنبه", date: "16/7/1404", food: "کوکو سبزی" },
    { day: "دوشنبه", date: "17/7/1404", food: "خورش کرفس" },
    { day: "سه‌شنبه", date: "18/7/1404", food: "کوفته تبریزی" },
    { day: "چهارشنبه", date: "19/7/1404", food: "ماکارونی" },
    { day: "شنبه", date: "22/7/1404", food: "مرغ شکم‌پر" },
    { day: "یکشنبه", date: "23/7/1404", food: "قلیه‌ماهی" },
    { day: "دوشنبه", date: "24/7/1404", food: "خوراک لوبیا" },
    { day: "سه‌شنبه", date: "25/7/1404", food: "حلیم" },
    { day: "چهارشنبه", date: "26/7/1404", food: "لازانیا" },
    { day: "شنبه", date: "29/7/1404", food: "استانبولی‌پلو" },
    { day: "یکشنبه", date: "30/7/1404", food: "خوراک بادمجان" },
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
        onClick={() => navigate("/home")}
        className="btn btn-primary"
      >
        منو غذا
      </button>
    </div>
  </div>
</div>

  );
}
