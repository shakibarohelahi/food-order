import React from "react";
import Skeleton from "./Skeleton";

const MenuList = React.memo(
  ({ menus, selectedCategory, onSelectCategory, isLoadingCategories }) => {
    const placeholderCount = 5;

    return (
      <div className="flex gap-2 overflow-x-auto mb-4 scrollbar-hide justify-center">
        {isLoadingCategories && menus.length === 0
          ? Array.from({ length: placeholderCount }).map((_, index) => (
              <Skeleton
                key={index}
                width="100px"
                height="40px"
                className="rounded-md"
              />
            ))
          : menus.map((menu) => {
          
              const isSelected = String(selectedCategory) === String(menu.id);

              return (
                <button
                  key={menu.id}
                  onClick={() => onSelectCategory(String(menu.id))}
                  className={`btn-lg  md:btn-md w-24 h-10 transition ${
                    isSelected
                      ? "bg-base-200 text-gray-900 font-bold shadow-md"
                      : "btn-outline"
                  }`}
                  aria-pressed={isSelected} 
                >
                  {menu.name}
                </button>
              );
            })}
      </div>
    );
  }
);

export default MenuList;

