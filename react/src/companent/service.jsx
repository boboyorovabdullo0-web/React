import React from "react";
import "../App.css"

const Service = () => {
  const services = [
    {
      title: "Мы жарим на сухом гриле",
      text: "Профессиональная команда поваров гарантирует вам прекрасный вкус и качество блюд",
      icon: "👨‍🍳",
    },
    {
      title: "Регулярное обновление меню",
      text: "Каждую неделю новое меню, без повтора блюд",
      icon: "📋",
    },
    {
      title: "Здоровые рецепты",
      text: "Без молочки, белой муки, сахара и консервантов",
      icon: "🏅",
    },
    {
      title: "Гарантия возврата",
      text: "100% гарантия возврата средств за предложение",
      icon: "💰",
    },
    {
      title: "Контроль температуры",
      text: "Все курьеры оснащены сумками-холодильниками",
      icon: "📦",
    },
    {
      title: "Забота о природе",
      text: "Мы собираем пластиковую упаковку на переработку",
      icon: "♻️",
    },
  ];

  return (
    <section className="service">
      <h2>О нашем сервисе</h2>

      <div className="service-grid">
        {services.map((item, index) => (
          <div className="service-card" key={index}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <div className="service-bottom">
        <div className="text">
          <h3>
            Уникальность проекта заключается в объединении медицинских знаний
            и современных методов приготовления пищи
          </h3>

          <p>
            Программы питания разработаны шеф-поваром нашей компании совместно
            с диетологами. Организм будет получать необходимые питательные
            вещества.
          </p>
        </div>

        <div className="images">
          <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d" />
          <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092" />
          <img src="https://images.unsplash.com/photo-1606787366850-de6330128bfc" />
        </div>
      </div>
    </section>
  );
};

export default Service;