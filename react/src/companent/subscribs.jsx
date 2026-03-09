import React from "react";

const Subscribe = () => {
  return (
    <div className="subscribe">
      <div className="subscribe-text">
        <h2>Будьте всегда в курсе!</h2>
        <p>Подпишитесь на рассылку и будьте всегда в курсе новинок</p>
      </div>

      <div className="subscribe-form">
        <input type="email" placeholder="Укажите вашу почту" />
        <button>Подписаться</button>
      </div>
    </div>
  );
};

export default Subscribe;