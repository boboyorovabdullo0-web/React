import React from "react";
import "../App.css";

const Duration = () => {
  const items = [
    "Пробные 2 дня",
    "1 неделя",
    "2 недели",
    "3 недели",
    "4 недели",
  ];

  return (
    <div className="section">
      <h3>Продолжительность</h3>

      <div className="cards">
        {items.map((item, index) => (
          <div className={index === 2 ? "card active" : "card"} key={index}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Duration;