import { useEffect, useState } from "react";

import "./styles/font.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import FoodMenu from "./components/FoodMenu";
import OrdersList from "./components/Order";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const url = "http://localhost:3000/api/categories";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      console.log(result.data);
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/food-menu" element={<FoodMenu />} />
      <Route path="/Order" element={<OrdersList />} />
    </Routes>
  );
}

export default App;
