import { useState, useEffect } from "react";
// import api from "../services/api.js";
import classes from "../pages/homePage.module.css";

export default function Categories({ selectedDay }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [foods, setFoods] = useState([]);
  const [selectedFood, setSelectedFood] = useState({}); // {day: foodId}

  useEffect(() => {
    api.get("/categories").then(setCategories);
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      api.get(`/foods?categoryId=${selectedCategory.id}`).then(setFoods);
    }
  }, [selectedCategory]);

  const handleSelectFood = (foodId) => {
    setSelectedFood((prev) => ({ ...prev, [selectedDay]: foodId }));
  };

  return (
    <div>
      <div className={classes.categories}>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setSelectedCategory(c)}>
            {c.name}
          </button>
        ))}
      </div>

      <div className={classes.foods}>
        {foods.map((f) => (
          <div
            key={f.id}
            className={`${classes.food} ${
              selectedFood[selectedDay] === f.id ? classes.selected : ""
            }`}
            onClick={() => handleSelectFood(f.id)}
          >
            {f.name}
          </div>
        ))}
      </div>
    </div>
  );
}
