import { useEffect, useState } from "react";


import { Routes, Route } from "react-router-dom";
import Login from "./components/login";
import  FoodMenu from "./components/food-menu";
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
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  );
}

export default App;
