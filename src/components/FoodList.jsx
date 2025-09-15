import React from "react";
import Skeleton from "./Skeleton";
export default function FoodList({
  foods,
  loading,
  selectedForDay,
  confirmedForDay,
  onSelectItem,
  selectedCategory,
  menus,
  onSelectCategory,
  currentDay,
}) {
  const isWeekend = currentDay === "thursday" || currentDay === "friday";

  return (
    <div className="flex flex-col min-h-[250px] gap-2 font-semibold">
      {loading ? (
        <div className="flex-col gap-2 overflow-x-auto min-w-2 min-h-2 mb-4 scrollbar-hide justify-center">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="flex justify-between items-center p-2 md:p-3 rounded-md bg-base-100/90 border"
              style={{ minWidth: "200px" }}
            >
              <Skeleton width="70%" height="1rem" className="rounded" />

              <Skeleton width="50px" height="30px" className="rounded-md" />
            </div>
          ))}
        </div>
      ) : Array.isArray(foods) && foods.length > 0 ? (
        foods.map((food) => {
          const isSelectedPending =
            selectedForDay && selectedForDay.id === food.id;
          const isConfirmed = confirmedForDay && confirmedForDay.id === food.id;
          const dayLocked = !!confirmedForDay;

          return (
            <div
              key={food.id}
              className="flex justify-between items-center p-2 md:p-3 rounded-md bg-base-100/90 border "
            >
              <span className="text-sm md:text-base">{food.name}</span>

              {isWeekend ? (
                <button className="btn btn-sm btn-disabled">
                  لطفا جهت رزرو غذا بعدا بیا!
                </button>
              ) : dayLocked ? (
                <button className="btn btn-sm btn-disabled">
                  {isConfirmed ? "تایید شده" : "غیرقابل انتخاب"}
                </button>
              ) : (
                <button
                  onClick={() => onSelectItem(food)}
                  className={`btn btn-sm btn-outline  ${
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
                  selectedCategory === menu.id
                    ? "btn-primary text-white"
                    : "btn-outline/80"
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
