import React from "react";
import "../App.css"
import logo1 from "../../public/936d35333cb8b61182c5c624a44ecf19abbc0ef8.png"

const Delivery = () => {
  return (
    <section className="delivery">

      <h2>Карта доставки</h2>

      <p className="delivery-text">
        Доставка осуществляется каждый день с 06:00 до 12:00.
        Выбор интервала — 2 часа.
      </p>

      <div className="delivery-container">

       
        <div className="map">
          <img
            src={logo1}
            alt="map"
          />
        </div>

        <div className="delivery-info">

          <button className="btn green">По городу бесплатно</button>

          <button className="btn yellow">
            Пригород 25 км — 100 ₽
          </button>

          <button className="btn orange">
            Пригород 35 км — 300 ₽
          </button>

          <button className="btn red">
            Пригород 50 км — 500 ₽
          </button>

          <div className="phone">
            <p>Уточните стоимость и время доставки</p>

            <h3>+7 988 500-1-700</h3>

            <span>с 09:00 до 21:00</span>
          </div>

          <button className="call-btn">Перезвоните мне</button>

        </div>
      </div>
    </section>
  );
};

export default Delivery;