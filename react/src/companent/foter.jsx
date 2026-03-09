import React from "react";

const Footer = () => {
  return (
    <div className="footer">

      <div className="footer-top">

        <div className="footer-contact">
          <h3>+7 988 500-1-700</h3>
          <p>Ежедневно с 09:00 до 21:00</p>
        </div>

        <div className="footer-email">
          <h3>hello@pora-poest.com</h3>
        </div>

        <div className="footer-social">
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
        </div>

      </div>

      <div className="footer-middle">
        <p>
          ООО «ПораПоесть», г. Краснодар, ул. Кубанская Набережная улица,
          дом 5, офис 4
        </p>
      </div>

      <div className="footer-bottom">

        <div className="copyright">
          © 2021 ПораПоесть — сервис доставки прогрессивного питания
        </div>

        <div className="payments">
          <span>VISA</span>
          <span>MC</span>
          <span>МИР</span>
          <span>ApplePay</span>
          <span>GPay</span>
        </div>

      </div>

    </div>
  );
};

export default Footer;