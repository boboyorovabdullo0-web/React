import React from "react";
import logo5 from "../../public/Снимок экрана 2022-09-08 в 1.50.png"
import logo6 from "../../public/Снимок экрана 2022-09-08 в 1.50 (1).png"
import logo7 from "../../public/Dealroom 1.png"
import logo8 from "../../public/unnamed 1.png"
import logo9 from "../../public/f6s 3.png"
import logo10 from "../../public/B1i30JrIEAE3bt1 1.png"

const Section4 = () => {
  return (
    <div className="bg-[#1178B2] px-6 md:px-12 lg:px-20 py-20 text-white">

      <div className="grid lg:grid-cols-2 gap-10 items-center">


        <div>

          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            Попадите на радары <br /> инвесторов и партнеров
          </h1>

          <p className="text-blue-100 mb-8 max-w-md">
            В результате прохождения обучения мы создадим профиль вашей
            компании на всех международных скаутинговых площадках
          </p>

          <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold">
            Записаться в акселератор
          </button>

        </div>


        <div className="grid grid-cols-2 gap-6">

          <div className="bg-white rounded-lg flex items-center justify-center p-6">
            <img src={logo5} alt="pitchbook" className="h-6"/>
          </div>

          <div className="bg-white rounded-lg flex items-center justify-center p-6">
            <img src={logo6} alt="crunchbase" className="h-6"/>
          </div>

          <div className="bg-white rounded-lg flex items-center justify-center p-6">
            <img src={logo7} alt="dealroom" className="h-6"/>
          </div>

          <div className="bg-white rounded-lg flex items-center justify-center p-6">
            <img src={logo8} alt="vadar" className="h-6"/>
          </div>

          <div className="bg-white rounded-lg flex items-center justify-center p-6">
            <img src={logo9} alt="f6s" className="h-6"/>
          </div>

          <div className="bg-white rounded-lg flex items-center justify-center p-6">
            <img src={logo10} alt="angellist" className="h-6"/>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Section4;