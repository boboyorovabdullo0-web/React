import React from "react";

import img6 from "../../public/Снимок экрана 2022-09-08 в 1.50 (2).png";
import img7 from "../../public/Dealroom 1 (1).png";
import img8 from "../../public/Снимок экрана 2022-07-01 в 5.07 1.png";
import img9 from "../../public/Снимок экрана 2022-07-01 в 5.09 1.png";
import img10 from "../../public/Снимок экрана 2022-11-19 в 7.52.png";
import img11 from "../../public/png-clipart-in5-tech-entrepreneurship-tecom-group-startup-company-technology-others-miscellaneous-text-removebg-preview 1.png";
import img12 from "../../public/Снимок экрана 2022-11-19 в 7.54.png";
import img13 from "../../public/header-logo 1.png";
import bgImg from "../../public/Rectangle 1992.png";

const Section7 = () => {
  const data = [
    { img: img6 },
    { img: img7 },
    { img: img8 },
    { img: img9 },
    { img: img10 },
    { img: img11 },
    { img: img12 },
    { img: img13 },
  ];

  return (
    <div>
      <div className="bg-white py-12 px-6 md:px-12 lg:px-20">
        <h2 className="text-[#1178B2] font-bold text-xl md:text-2xl mb-8">
          Наши партнёры
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 items-center">
          {data.map((e, i) => (
            <div
              key={i}
              className="bg-white shadow rounded-lg flex justify-center items-center p-4 cursor-pointer transition"
            >
              <img
                src={e.img}
                className="max-h-12 object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      <div
        className="bg-cover bg-center text-white py-20 px-6 md:px-12 lg:px-20 text-center"
        style={{
          backgroundImage: `url(${bgImg})`
        }}
      >
        <h3 className="text-2xl md:text-3xl font-semibold mb-4 max-w-3xl mx-auto">
          Мы создаем международное сообщество экспертов и партнёров
        </h3>
        <p className="mb-8 max-w-xl mx-auto text-sm md:text-base">
          Если вы или ваш бизнес может быть полезен IT командам при выходе на
          международные рынки, приглашаем вас стать нашим партнёром
        </p>
        <button className="bg-[#64A3F9] hover:bg-[#4b81e6] transition text-white font-semibold py-3 px-8 rounded-lg">
          Стать партнёром
        </button>
      </div>
    </div>
  );
};

export default Section7;