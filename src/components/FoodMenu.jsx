import React, { useState, useEffect, useRef } from "react";
import MenuList from "./MenuList";
import FoodList from "./FoodList";
import Footer from "./Footer";
import Header from "./Header";
import { getWeekDays } from "../utils/general";
import { useLocation } from "react-router-dom";

export default function FoodMenu() {
  const location = useLocation();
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
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const isFirstPendingRender = useRef(true);
  const isFirstConfirmedRender = useRef(true);

  useEffect(() => {
    setMenus([]);
    setFoods([]);
    setSelectedCategory(null);
    setPendingSelections({});
    setConfirmedSelections({});
    setSelectedDay(weekDays.find((d) => d.isToday)?.name || weekDays[0].name);
  }, [location.key]);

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
    if (isFirstPendingRender.current) {
      isFirstPendingRender.current = false;
      return;
    }
    localStorage.setItem(
      "pendingSelections",
      JSON.stringify(pendingSelections)
    );
  }, [pendingSelections]);

  useEffect(() => {
    if (isFirstConfirmedRender.current) {
      isFirstConfirmedRender.current = false;
      return;
    }
    localStorage.setItem(
      "confirmedSelections",
      JSON.stringify(confirmedSelections)
    );
  }, [confirmedSelections]);

  useEffect(() => {
    const fetchCategories = async () => {
      setIsLoadingCategories(true);
      try {
        const res = await fetch("http://localhost:3000/api/categories");
        const data = await res.json();
        const menusData = data.data || [];
        setMenus(menusData);

        if (menusData.length > 0) {
          const firstId = String(menusData[0].id);
          setSelectedCategory(firstId);
          fetchFoods(firstId);
        }
      } catch {
        setError("خطا در دریافت منوها");
      } finally {
        setIsLoadingCategories(false);
      }
    };

    fetchCategories();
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
      setSelectedCategory(String(categoryId));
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
      if (!wd || wd.disabled) return;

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

    setPendingSelections((prev) => ({
      ...prev,
      [selectedIso]: { id: item.id, name: item.name },
    }));
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col" dir="rtl">
      <div className="w-full flex justify-center flex-1 overflow-y-auto">
        <div className="w-full max-w-5xl bg-white rounded-lg shadow-md p-4 md:p-8 flex flex-col gap-6 min-h-0">
          <Header />
          <img
            src="/assets/food-logo.jpg"
            alt="لوگو"
            className="w-full h-[400px] object-cover rounded-none"
          />
          <div className="overflow-x-auto scrollbar-hide mb-4 px-2">
            <div className="flex gap-2 justify-center min-w-max md:items-center">
              {weekDays.map((day) => (
                <button
                  key={day.iso}
                  dir="rtl"
                  disabled={day.disabled}
                  onClick={() => setSelectedDay(day.name)}
                  className={`min-w-[72px] flex-shrink-0 flex flex-col items-center px-3 py-1.5 rounded-xl transition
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
                  <span className="text-sm md:text-base font-medium">
                    {day.name}
                  </span>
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
          </div>

          {error && (
            <div className="alert alert-error mb-4">
              <span>{error}</span>
            </div>
          )}

          <MenuList
            menus={menus}
            isLoadingCategories={isLoadingCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
          />

          <FoodList
            foods={foods}
            loading={loading}
            selectedForDay={selectedIso ? pendingSelections[selectedIso] : null}
            confirmedForDay={
              selectedIso ? confirmedSelections[selectedIso] : null
            }
            onSelectItem={selectItem}
            selectedCategory={selectedCategory}
            menus={menus}
            onSelectCategory={handleSelectCategory}
          />

          <div className="flex justify-center mb-12">
            <button
              onClick={submitOrders}
              className="btn btn-primary w-full max-w-xs"
              disabled={!hasPendingToSubmit}
            >
              ثبت سفارش‌ها
            </button>
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}
