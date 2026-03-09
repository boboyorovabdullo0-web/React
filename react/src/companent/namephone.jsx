import React from "react";
import logo4 from "../../public/f4d8a7662e90872b3b7e9047ece8ff690fb35337.png"

const Consultation = () => {
  return (
    <div className="consultation">
      <h2>Бесплатная консультация диетолога</h2>

      <div className="form">
        <input type="text" placeholder="Ваше имя" />
        <input type="tel" placeholder="Телефон" />
        <button>Отправить заявку</button>
      </div>
      <div>
        <img style={{width:"200px"}} src={logo4} alt="" />
      </div>
    </div>
  );
};

export default Consultation;