import React from 'react'
import "../App.css";
import logo from "../../public/107823765_764851841011463_3291585847262786341_n 1.png"

const User = () => {
  return (
   <section className="hero">

      <div className="hero-left">
        <h1>
          Прогрессивное питание <br />
          на каждый день
        </h1>

        <p>
          Сбалансированный рацион в современном формате — Супер-боул
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Подобрать питание</button>
          <button className="btn-outline">Получить консультацию</button>
        </div>
      </div>

      <div className="hero-right">
        <img src={logo} alt="food" />
      </div>

    </section>
  )
}

export default User
