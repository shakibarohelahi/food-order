import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/food-logo.jpg";
import MenuList from "./MenuList";
import FoodList from "./FoodList";
import Footer from "./footer";
export default function Home() {
  const [menus, setMenus] = useState([]);
  const [foods, setFoods] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);

  const days = [
    { name: "شنبه", date: "1", disabled: false },
    { name: "یکشنبه", date: "2", disabled: false },
    { name: "دوشنبه", date: "3", disabled: false },
    { name: "سه‌شنبه", date: "4", disabled: false },
    { name: "چهارشنبه", date: "5", disabled: false },
    { name: "پنج‌شنبه", date: "6", disabled: true },
    { name: "جمعه", date: "7", disabled: true },
  ];

  useEffect(() => {
    fetch("http://localhost:3000/api/categories")
      .then((res) => res.json())
      .then((data) => setMenus(data.data || []))
      .catch((err) => setError("خطا در دریافت منوها"));
  }, []);

  const fetchFoods = async (categoryId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `http://localhost:3000/api/foods?categoryId=${categoryId}`
      );
      const data = await response.json();
      setFoods(data.data || []);
      setSelectedCategory(menus.find((menu) => menu.id === categoryId));
      setSelectedItem(null);
    } catch (err) {
      setError("خطا در دریافت غذاها");
      setFoods([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCategory = (categoryId) => {
    fetchFoods(categoryId);
  };

  const selectItem = (item) => {
    if (selectedItem && selectedItem.id === item.id) setSelectedItem(null);
    else setSelectedItem(item);
  };

  useEffect(() => {
    if (menus && menus.length > 0 && !selectedCategory) {
      fetchFoods(menus[0].id);
    }
  }, [menus]);

  return (
    <div
      className="flex flex-col min-h-screen px-4 md:px-16 lg:px-32 mx-auto max-w-5xl pb-16 transition-all duration-200 ease-in-out"
      dir="rtl"
    >
      <header className="h-96 bg-cover bg-center bg-fixed mb-6">
        <img src={logo} alt="لوگو" className="w-full h-full object-cover" />
      </header>

      <div className="flex gap-2 overflow-x-auto py-2 scrollbar-hide justify-center mb-4 ">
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

      {error && (
        <div className="alert alert-error mb-4">
          <span>{error}</span>
        </div>
      )}

      <MenuList
        menus={menus}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />

      <FoodList
        foods={foods}
        loading={loading}
        selectedItem={selectedItem}
        onSelectItem={selectItem}
      />

      <button
        onClick={() =>
          alert(
            `سفارش ثبت شد: ${selectedItem ? selectedItem.name : "هیچ غذایی"}!`
          )
        }
        className="btn btn-primary mt-4 self-center"
        disabled={!selectedItem}
      >
        تایید سفارش‌ها
      </button>

      <Footer />
    </div>
  );
}
