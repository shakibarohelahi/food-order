import React from "react";

export default function FoodList({
  foods,
  loading,
  selectedForDay,     // این فقط Pending روز جاریه
  confirmedForDay,    // این فقط Confirmed روز جاریه
  onSelectItem,
  selectedCategory,
  menus,
  onSelectCategory,
  currentDay          // اضافه شده: روز جاری (مثل 'saturday', 'sunday', ...)
}) {
  const isWeekend = currentDay === "thursday" || currentDay === "friday";

  return (
    <div className="flex flex-col min-h-[250px] gap-2">
      {loading ? (
        <div className="flex justify-center py-6">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : Array.isArray(foods) && foods.length > 0 ? (
        foods.map((food) => {
          const isSelectedPending = selectedForDay && selectedForDay.id === food.id;
          const isConfirmed = confirmedForDay && confirmedForDay.id === food.id;
          const dayLocked = !!confirmedForDay;

          return (
            <div
              key={food.id}
              className="flex justify-between items-center p-2 md:p-3 rounded-md bg-base-100/90 border"
            >
              <span className="text-sm md:text-base">{food.name}</span>

              {isWeekend ? (
                <button className="btn btn-sm btn-disabled"> لطفا جهت رزرو غذا بعدا بیا!</button>
              ) : dayLocked ? (
                <button className="btn btn-sm btn-disabled">
                  {isConfirmed ? "تایید شده" : "  انتخاب"}
                </button>
              ) : (
                <button
                  onClick={() => onSelectItem(food)}
                  className={`btn btn-sm btn-outline ${
                    isSelectedPending
                      ? "bg-purple-600 text-white"
                      : "text-purple-600 hover:bg-purple-100"
                  }`}
                >
                  {isSelectedPending ? "افزوده شد" : "افزودن"}
                </button>
              )}
            </div>
          );
        })
      ) : (
        <div className="flex gap-2">
          {menus &&
            menus.map((menu) => (
              <span
                key={menu.id}
                onClick={() => onSelectCategory(menu.id)}
                className={`btn btn-sm md:btn-md transition ${
                  selectedCategory === menu.id ? "btn-primary text-white" : "btn-outline/80"
                }`}
              >
                {menu.name}
              </span>
            ))}
        </div>
      )}
    </div>
  );
}


