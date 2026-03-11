import React from "react";
import logo11 from "../../public/Снимок экрана 2022-11-14 в 5.45 1.png"

const Section6 = () => {
  return (

    <div className="px-6 md:px-12 lg:px-20 py-20 bg-white">

      <h1 className="text-2xl md:text-3xl font-bold text-[#1178B2] mb-12">
        Кто мы?
      </h1>

      <div className="grid md:grid-cols-2 gap-12 items-center">


        <div className="flex justify-center">
          <img
            src={logo11}
            alt="dashboard"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </div>


        <div>

          <h2 className="text-lg font-semibold text-[#1178B2] mb-4">
            INNOMA.VC
          </h2>

          <p className="text-gray-600 mb-4 leading-relaxed">
            Международное аналитическое агентство по запуску IT бизнеса
            на локальных рынках регионов Азии, Ближнего Востока,
            Латинской Америки, Африки.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Наша команда состоит из профессионалов своего дела и
            основной нашей целью является помощь IT компаниям получить
            необходимые знания и пакеты документов, чтобы успешно
            запустить свой продукт на международных рынках.
          </p>

        </div>

      </div>

    </div>

  );
};

export default Section6;