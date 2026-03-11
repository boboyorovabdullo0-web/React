import React from "react";
import logo2 from "../../public/kisspng-competitor-analysis-market-research-marketing-quan-5b102810d85456 1.png";
import logo3 from "../../public/rocket 1.png";

const Section1 = () => {
  return (
    <div className="px-6 md:px-12 lg:px-20 py-10">

      <h1 className="text-2xl md:text-3xl lg:text-[36px] text-[#1178B2] mb-10">
        Наши услуги
      </h1>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

        <div>
          <h1 className="text-[#1178B2] text-xl font-semibold">
            Аналитические исследования
          </h1>

          <p className="max-w-[450px] mt-3 text-gray-700">
            Одним из наших ключевых направлений является анализ
            технологических трендов на международных рынках.
            Мы проводим анализ на основе публичных исследований
            McKinsey, BCG, PWC, Deloitte, Accenture, EY,
            Crunchbase, Dealroom, F6S, PitchBook а также
            агрегируем данные из открытых международных источников.
          </p>

          <button className="bg-[#07AF91] px-4 py-2 mt-4 rounded text-white">
            Узнать подробнее
          </button>
        </div>

        <div>
          <img
            className="w-[250px] md:w-[300px] lg:w-[350px]"
            src={logo2}
            alt=""
          />
        </div>

      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 mt-16">

        <div>
          <img
            className="w-[250px] md:w-[300px] lg:w-[350px]"
            src={logo3}
            alt=""
          />
        </div>

        <div>
          <h1 className="text-[#1178B2] text-xl font-semibold">
            Онлайн акселератор для IT бизнеса
          </h1>

          <p className="max-w-[450px] mt-3 text-gray-700">
            Онлайн программа акселерации IT бизнеса позволит
            вашей команде открыть новые горизонты и возможности
            для бизнеса на глобальных рынках. В результате
            программы вы получите возможность презентовать
            свой проект для международных инвесторов.
          </p>

          <button className="bg-[#07AF91] px-4 py-2 mt-4 rounded text-white">
            Узнать подробнее
          </button>
        </div>

      </div>

    </div>
  );
};

export default Section1;