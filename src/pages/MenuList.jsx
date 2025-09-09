import React from "react";

const MenuList = React.memo(({ menus, selectedCategory, onSelectCategory }) => {
  if (!menus || menus.length === 0) return null;

  return (
    <div className="flex gap-2 overflow-x-auto  min-w-2 min-h-2 mb-4 scrollbar-hide justify-center">
      {menus.map((menu) => (
        <button
          key={menu.id}
          onClick={() => onSelectCategory(menu.id)}
          className={`btn btn-sm md:btn-md transition ${
            selectedCategory === menu.id ? "btn-primary text-white" : "btn-outline/80"
          }`}
        >
          {menu.name}
        </button>
      ))}
    </div>
  );
});

export default MenuList;
