import React from "react";
import "../App.css";

const Food = () => {
  const foods = [
    {
      img: "https://images.unsplash.com/photo-1604908176997-43149c4a2e8d",
      name: "Геркулес с яблоком",
    },
    {
      img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65",
      name: "Пицца",
    },
    {
      img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      name: "Рагу из морепродуктов",
    },
    {
      img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
      name: "Гречневая каша",
    },
  ];

  return (
    <div className="menu">
      {foods.map((food, index) => (
        <div className="food" key={index}>
          <img src={food.img} alt="" />
          <p>{food.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Food;