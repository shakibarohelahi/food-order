import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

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
    <div className="p-4 flex flex-col min-h-screen" dir="rtl">
      <div className="flex justify-between mb-4 overflow-x-auto gap-2">
        {days.map((day) => (
          <button
            key={day.name}
            disabled={day.disabled}
            onClick={() => setSelectedDay(day.name)}
            className={`flex flex-col items-center px-4 py-2 rounded-xl transition 
              ${
                selectedDay === day.name
                  ? "bg-purple-500 text-white shadow-md"
                  : "bg-gray-100"
              } 
              ${
                day.disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-200"
              }`}
          >
            <span className="text-sm font-medium">{day.name}</span>
            <span
              className={`w-8 h-8 flex items-center justify-center mt-1 rounded-full text-sm font-semibold
              ${
                selectedDay === day.name
                  ? "bg-white text-purple-600"
                  : "bg-purple-100 text-purple-700"
              }`}
            >
              {day.date}
            </span>
          </button>
        ))}
      </div>

      <div className="flex overflow-x-auto mb-4 gap-2">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-md transition
              ${
                selectedCategory.name === cat.name
                  ? "bg-purple-500 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 mb-4">
        {selectedCategory.items.map((item) => (
          <div
            key={item}
            className="flex justify-between items-center p-2 border rounded-md bg-white"
          >
            <span>{item}</span>
            <button
              onClick={() => toggleItem(item)}
              className="btn btn-outline btn-sm"
            >
              {selectedItems.includes(item) ? "حذف" : "افزودن"}
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={() => alert("سفارش ثبت شد!")}
        className="btn btn-primary mb-4"
      >
        تایید سفارش‌ها
      </button>

      <div className="flex justify-around border-t pt-2 mt-auto">
        <button
          onClick={() => navigate("/order")}
          className="btn btn-ghost flex-1"
        >
          لیست سفارشات
        </button>
        <button
          onClick={() => navigate("/home")}
          className="btn btn-ghost flex-1"
        >
          منو غذا
        </button>
      </div>
    </div>
  );
}
