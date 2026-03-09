import React from "react";

const Trial = () => {
  return (
    <div className="trial">
      <div className="trial-left">
        <h2>Пробный рацион</h2>

        <p>
          Сомневаетесь? Начните с пробного меню на два дня
        </p>

        <p>
          Попробуйте полноценную дневную программу всего за 2 900 ₽
        </p>

        <button>Попробовать</button>
      </div>

      <div className="trial-right">
        <div className="circle1"></div>
        <div className="circle2"></div>
      </div>
    </div>
  );
};

export default Trial;