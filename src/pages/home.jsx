import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/food-logo.jpg";
const days = [
  { name: "شنبه", date: "1", disabled: false },
  { name: "یکشنبه", date: "2", disabled: false },
  { name: "دوشنبه", date: "3", disabled: false },
  { name: "سه‌شنبه", date: "4", disabled: false },
  { name: "چهارشنبه", date: "5", disabled: false },
  { name: "پنج‌شنبه", date: "6", disabled: true },
  { name: "جمعه", date: "7", disabled: true },
];

const categories = [
  {
    name: "منو اول",
    items: [
      "سبزی پلو با تن ماهی",
      " چلوخورش قورمه سبزی",
      "زرشک پلو با مرغ",
      "لوبیا پلو با گوشت",
      "چلو کباب زعفرانی",
      "چلو خورش کرفس",
      "چلوجوجه کباب لبنانی",
      "عدس پلو با گوشت",
      "باقالی پلو باگوشت",
      "چلو خورش فسنجان",
      "چلو جوجه کباب زعفرانی",
      "ته چین با جوجه کباب",
      "چلو کباب تابه ای",
      "چلو خورش الو اسفناج",
      "چلوجوجه کباب حلزونی",
      "استامبولی با ته دیگ",
      "چلو خورش قیمه",
      "ته چین با ران مرغ ",
    ],
  },
  {
    name: "منو دوم",
    items: [
      "خوراک اکبر جوجه",
      "ساندویچ ژامبون تنوری",
      "خوراک دلمه برگ مو/گوجه",
      "خوراک جوجه کباب",
      "خوراک میرزاقاسمی",
      "ساندوچ برگر",
      "خوراک بندری",
      "خوراک مرغ سوخاری",
      "دیزی",
      "لازانیا",
      "ماکارانی",
      "خوراک کشک بادمجان",
      "خوراک فیله مرغ با سس قارچ",
      "ساندویچ ژامبون سرد",
      "خوراک کوفته تبریزی",
      "خوراک کتف و بال",
      "خوراک کتلت گوشت",
      "خوراک فیله مرغ سوخاری با قارچ و پنیر",
      "خوراک کوفته المانی",
      "خوراک ماهی غزل الا",
    ],
  },
  {
    name: " منو سوم",
    items: [
      "سالاد سزار",
      "سالاد فرانسوی",
      "سالاد لبنانی",
      "سالاد قارچ",
      "سالاد تن ماهی",
      "سالاد ماکارانی",
      "سالاد سیب زمینی",
      "سالاد روسی",
    ],
  },
  { name: " منو چهارم", items: ["پک ارگانیک"] },
  {
    name: " منو پنجم",
    items: [
      "استیک مرغ رژیمی",
      "جیم پک",
      "ماهی غزل الا رژیمی",
      "عدسی",
      "فیله مرغ ماستی",
      "جوجه کباب زعفرانی رژیمی",
      "جوجه ترش رژیمی",
    ],
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedItems, setSelectedItems] = useState([]);

  const toggleItem = (item) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter((i) => i !== item));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col px-4 md:px-16 lg:px-32 mx-auto max-w-5xl"
      dir="rtl"
    >
      <header className="h-96 bg-cover bg-center bg-fixed mb-6">
        <img src={logo} alt="لوگو" className="w-full h-full object-cover" />
      </header>
      <div className="flex gap-2 overflow-x-auto py-2 scrollbar-hide justify-center mb-4">
        {days.map((day) => (
          <button
            key={day.name}
            disabled={day.disabled}
            onClick={() => setSelectedDay(day.name)}
            className={`flex flex-col items-center px-3 py-1.5 md:px-4 md:py-2 rounded-xl transition
          ${
            selectedDay === day.name
              ? "bg-primary text-white shadow-md"
              : "bg-primary-content"
          }
          ${
            day.disabled
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-base-300/80"
          }`}
          >
            <span className="text-xs md:text-sm font-medium">{day.name}</span>
            <span
              className={`w-6 h-6 md:w-8 md:h-8 flex items-center justify-center mt-1 rounded-full text-xs md:text-sm font-semibold
          ${
            selectedDay === day.name
              ? "bg-white text-primary"
              : "bg-primary/20 text-primary"
          }`}
            >
              {day.date}
            </span>
          </button>
        ))}
      </div>

      <div className="flex gap-2 overflow-x-auto mb-4 scrollbar-hide justify-center">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setSelectedCategory(cat)}
            className={`btn btn-sm md:btn-md transition
          ${
            selectedCategory.name === cat.name
              ? "btn-primary text-white"
              : "btn-outline/80"
          }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 py-2">
        {selectedCategory.items.map((item) => (
          <div
            key={item}
            className="flex justify-between items-center p-2 md:p-3 rounded-md bg-base-100/90 border"
          >
            <span className="text-sm md:text-base">{item}</span>
            <button
              onClick={() => toggleItem(item)}
              className={`btn btn-sm btn-outline
    ${
      selectedItems.includes(item)
        ? "bg-purple-600 text-white"
        : "text-purple-600 hover:bg-purple-100"
    }`}
            >
              {selectedItems.includes(item) ? "افزوده شد" : "افزودن"}
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={() => alert("سفارش ثبت شد!")}
        className="btn btn-primary mt-4 self-center"
      >
        تایید سفارش‌ها
      </button>

      <div className="fixed bottom-0 left-0 w-full flex  justify-evenly border-t bg-base-100 py-2">
        <button
          onClick={() => navigate("/order")}
          className="btn btn-ghost flex-1 md:flex-none md:w-40"
        >
          لیست سفارشات
        </button>
        <button
          onClick={() => navigate("/home")}
          className="btn btn-ghost flex-1 md:flex-none md:w-40"
        >
          منو غذا
        </button>
      </div>
    </div>
  );
}
