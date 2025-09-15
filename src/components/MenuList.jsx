import React from "react";
import Skeleton from "./Skeleton";

const MenuList = React.memo(
  ({ menus, selectedCategory, onSelectCategory, isLoadingCategories }) => {
    // اگر منوها هنوز لود نشده‌اند، اسکلتون نمایش بده

    const placeholderCount = 5; // تعداد اسکلتون‌های فرضی قبل از لود واقعی

    return (
      <div className="flex gap-2 overflow-x-auto min-w-2 min-h-2 mb-4 scrollbar-hide justify-center">
        {isLoadingCategories && menus.length === 0
          ? Array.from({ length: placeholderCount }).map((_, index) => (
              <Skeleton
                key={index}
                width="100px"
                height="40px"
                className="rounded-[4px]"
              />
            ))
          : menus.map((menu) => (
              <button
                key={menu.id}
                onClick={() => onSelectCategory(menu.id)}
                className={`w-[100px] h-10 btn btn-sm md:btn-md transition ${
                  selectedCategory === menu.id
                    ? "btn-primary text-white"
                    : "btn-outline/80"
                }`}
              >
                {menu.name}
              </button>
            ))}
      </div>
    );
  }
);

export default MenuList;
