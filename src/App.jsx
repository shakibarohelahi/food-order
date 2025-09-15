import { useEffect, useState } from "react";

import "./styles/font.css";
import { Routes, Route } from "react-router-dom";
import Login from "./components/login";
import FoodMenu from "./components/FoodMenu";
import OrdersList from "./components/order";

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
    <>
      <Routes>
        <Route path="" element={<Login />} />
        <Route path="food-menu" element={<FoodMenu />} />
        <Route path="order" element={<OrdersList />} />
      </Routes>
    </>
  );
}

export default App;
