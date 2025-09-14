import React, { useState, useEffect } from "react";
import MenuList from "./MenuList";
import FoodList from "./FoodList";
import Footer from "./Footer";
import Header from "./Header";
import { getWeekDays } from "../utils/general";

export default function FoodMenu() {
  const [menus, setMenus] = useState([]);
  const [foods, setFoods] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weekDays, setWeekDays] = useState(getWeekDays);
  const [selectedDay, setSelectedDay] = useState(() => {
    const todayObj = weekDays.find((d) => d.isToday);
    return todayObj ? todayObj.name : weekDays[0].name;
  });
  const [pendingSelections, setPendingSelections] = useState({});
  const [confirmedSelections, setConfirmedSelections] = useState({});




  useEffect(() => {
    // شبیه‌سازی لود شدن
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);




  useEffect(() => {
    fetch("http://localhost:3000/api/categories")
      .then((res) => res.json())
      .then((data) => setMenus(data.data || []))
      .catch(() => setError("خطا در دریافت منوها"));
  }, []);

  useEffect(() => {
    try {
      const storedPending = JSON.parse(
        localStorage.getItem("pendingSelections") || "{}"
      );
      const storedConfirmed = JSON.parse(
        localStorage.getItem("confirmedSelections") || "{}"
      );
      setPendingSelections(storedPending);
      setConfirmedSelections(storedConfirmed);
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "pendingSelections",
      JSON.stringify(pendingSelections)
    );
  }, [pendingSelections]);

  useEffect(() => {
    localStorage.setItem(
      "confirmedSelections",
      JSON.stringify(confirmedSelections)
    );
  }, [confirmedSelections]);

  useEffect(() => {
    if (menus && menus.length > 0 && !selectedCategory) {
      fetchFoods(menus[0].id);
    }
  }, [menus]);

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
    } catch {
      setError("خطا در دریافت غذاها");
      setFoods([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCategory = (categoryId) => {
    fetchFoods(categoryId);
  };

  const submitOrders = () => {
    const newConfirmed = { ...confirmedSelections };
    const newPending = { ...pendingSelections };

    Object.keys(pendingSelections).forEach((iso) => {
      const wd = weekDays.find((w) => w.iso === iso);
      if (!wd) return;
      if (wd.disabled) return;

      newConfirmed[iso] = pendingSelections[iso];
      delete newPending[iso];
    });

    setConfirmedSelections(newConfirmed);
    setPendingSelections(newPending);

    alert("سفارش‌ها ثبت نهایی شدند.");
  };

  const hasPendingToSubmit = Object.keys(pendingSelections).length > 0;

  const selectedDayObj = weekDays.find((d) => d.name === selectedDay);
  const selectedIso = selectedDayObj ? selectedDayObj.iso : null;

  const selectItem = (item) => {
    if (!selectedIso) return;
    if (confirmedSelections[selectedIso]) return;

    setPendingSelections((prev) => {
      const next = { ...prev };
      if (next[selectedIso] && next[selectedIso].id === item.id) {
        delete next[selectedIso];
      } else {
        next[selectedIso] = { id: item.id, name: item.name };
      }
      return next;
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col" dir="rtl">
      {/* Main Container */}
      <div className="w-full flex justify-center py-6">
        <div className="w-full max-w-5xl bg-white rounded-lg shadow-md p-4 md:p-8 flex flex-col gap-6">
          {/* Header */}
          <Header />

          {/* Week Days */}
          <div className="flex gap-2 overflow-x-auto py-2 scrollbar-hide justify-center mb-4">
            {weekDays.map((day) => (
              <button
                key={day.iso}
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

          {/* Error Alert */}
          {error && (
            <div className="alert alert-error mb-4">
              <span>{error}</span>
            </div>
          )}

          {/* Menu List */}
          <MenuList
            menus={menus}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />

          {/* Food List */}
          <FoodList
            foods={foods}
            loading={loading}
            selectedForDay={selectedIso ? pendingSelections[selectedIso] : null}
            confirmedForDay={selectedIso ? confirmedSelections[selectedIso] : null}
            onSelectItem={selectItem}
            selectedCategory={selectedCategory}
            menus={menus}
            onSelectCategory={handleSelectCategory}
          />

          {/* Submit Button */}
          <div className="flex gap-2 justify-center mt-4">
            <button
              onClick={submitOrders}
              className="btn btn-primary"
              disabled={!hasPendingToSubmit}
            >
              ثبت سفارش‌ها
            </button>
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </div>
  );
}

