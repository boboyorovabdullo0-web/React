import React from "react";
import "../App.css";

const Calories = () => {
  const items = [
    { kcal: "900 ккал", meals: "3 блюда" },
    { kcal: "1250 ккал", meals: "4 блюда", active: true },
    { kcal: "1600 ккал", meals: "5 блюд" },
    { kcal: "2050 ккал", meals: "6 блюд" },
  ];

  return (
    <div className="section">
      <h3>Калорийность</h3>

      <div className="cards">
        {items.map((item, index) => (
          <div className={item.active ? "card active" : "card"} key={index}>
            <h4>{item.kcal}</h4>
            <p>{item.meals}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calories;