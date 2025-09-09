import React from "react";

export default function FoodList({
  foods,
  loading,
  selectedItem,
  onSelectItem,
  selectedCategory,
  menus,
  onSelectCategory,
}) {
  return (
    <div className="flex flex-col min-h-[250px] gap-2">
      {loading ? (
        <div className="flex justify-center py-6">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : Array.isArray(foods) && foods.length > 0 ? (
        foods.map((food) => {
          const isSelected = selectedItem && selectedItem.id === food.id;
          const isDisabled = selectedItem && !isSelected;

          return (
            <div
              key={food.id}
              className="flex justify-between items-center p-2 md:p-3 rounded-md bg-base-100/90 border"
            >
              <span className="text-sm md:text-base">{food.name}</span>
              <button
                onClick={() => onSelectItem(food)}
                disabled={isDisabled}
                className={`btn btn-sm btn-outline ${
                  isSelected
                    ? "bg-purple-600 text-white"
                    : "text-purple-600 hover:bg-purple-100"
                } ${isDisabled ? "btn-disabled opacity-50" : ""}`}
              >
                {isSelected ? "افزوده شد" : "افزودن"}
              </button>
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
