import React from 'react'
import "../App.css";

const Header = () => {
  return (
    <header className="header">

      <div className="logo">
        НОРА ЕСТЬ
      </div>

      <nav className="nav">
        <a href="#">Подбор рациона</a>
        <a href="#">Программы питания</a>
        <a href="#">О нас</a>
        <a href="#">Доставка</a>
        <a href="#">Акции</a>
        <a href="#">FAQ</a>
        <a href="#">Отзывы</a>
      </nav>

      <div className="contact">
        <span className="call">Перезвоните мне</span>
        <p className="phone">+7 988 500-1-700</p>
      </div>

    </header>
  )
}

export default Header
