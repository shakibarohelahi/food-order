import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation(); 

  return (
    <div className="fixed bottom-0 left-0 w-full flex justify-evenly border-t bg-base-100 py-2 z-50">
      <button
        onClick={() => navigate("/order")}
        className="btn btn-ghost flex-1 md:flex-none md:w-40"
      >
        لیست سفارشات
      </button>
      <button
        onClick={() => navigate("/food-menu")}
        className={`btn btn-ghost flex-1 md:flex-none md:w-40 ${
          location.pathname === "/food-menu" ? "bg-base-200" : ""
        }`}
      >
        منو غذا
      </button>
    </div>
  );
}

