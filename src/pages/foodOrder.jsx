import React, { useState, useEffect } from "react";
import MenuList from "./MenuList";
import FoodList from "./FoodList";
import Footer from "./footer";
import Header from "./header";

export default function Home() {
  const [menus, setMenus] = useState([]);
  const [foods, setFoods] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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
      const isToday = d.toDateString() === today.toDateString();
      const disabled = d.getDay() === 4 || d.getDay() === 5;

      arr.push({
        name: weekday,
        date: dayNumber,
        disabled,
        isToday,
        iso: d.toISOString().slice(0, 10),
      });
    }
    return arr;
  };

  const initialWeek = getWeekDays();
  const [weekDays, setWeekDays] = useState(initialWeek);

  const [selectedDay, setSelectedDay] = useState(() => {
    const todayObj = initialWeek.find((d) => d.isToday);
    return todayObj ? todayObj.name : initialWeek[0].name;
  });


  const [pendingSelections, setPendingSelections] = useState({});

  const [confirmedSelections, setConfirmedSelections] = useState({});

  
  useEffect(() => {
    fetch("http://localhost:3000/api/categories")
      .then((res) => res.json())
      .then((data) => setMenus(data.data || []))
      .catch(() => setError("خطا در دریافت منوها"));
  }, []);


  useEffect(() => {
    try {
      const storedPending = JSON.parse(localStorage.getItem("pendingSelections") || "{}");
      const storedConfirmed = JSON.parse(localStorage.getItem("confirmedSelections") || "{}");
      setPendingSelections(storedPending);
      setConfirmedSelections(storedConfirmed);
    } catch (e) {
   
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("pendingSelections", JSON.stringify(pendingSelections));
  }, [pendingSelections]);


  useEffect(() => {
    localStorage.setItem("confirmedSelections", JSON.stringify(confirmedSelections));
  }, [confirmedSelections]);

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


  useEffect(() => {
    if (menus && menus.length > 0 && !selectedCategory) {
      fetchFoods(menus[0].id);
    }
  }, [menus]);

 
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

  return (
    <div
      className="flex flex-col min-h-screen px-4 md:px-16 lg:px-32 mx-auto max-w-5xl pb-16 transition-all duration-200 ease-in-out"
      dir="rtl"
    >
      <Header />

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

        selectedForDay={selectedIso ? pendingSelections[selectedIso] : null}
        confirmedForDay={selectedIso ? confirmedSelections[selectedIso] : null}
        onSelectItem={selectItem}
        selectedCategory={selectedCategory}
        menus={menus}
        onSelectCategory={handleSelectCategory}
      />

      <div className="flex gap-2 justify-center mt-4">
        <button
          onClick={submitOrders}
          className="btn btn-primary"
          disabled={!hasPendingToSubmit}
        >
          ثبت سفارش‌ها
        </button>
  
      </div>

      <Footer />
    </div>
  );
}
