import React from "react";

import person from "../../public/Group 841.png";
import logo12 from "../../public/Ellipse 545.png";
import logo13 from "../../public/Ellipse 546.png";
import logo14 from "../../public/Ellipse 548.png";
import logo15 from "../../public/Ellipse 544.png";
import Section9 from "./section11";

const SectionExperts = () => {

  const data = [
    {
      name: "Юрий Ким",
      img: logo12,
      text: "Проведение исследования целевой аудитории позволит сформировать Product market fit"
    },
    {
      name: "Эшли Абрамс",
      img: logo13,
      text: "Проведение исследования целевой аудитории позволит сформировать Product market fit"
    },
    {
      name: "Фатими Юсуф",
      img: logo14,
      text: "Проведение исследования целевой аудитории позволит сформировать Product market fit"
    },
    {
      name: "Майкл Донован",
      img: logo15,
      text: "Проведение исследования целевой аудитории позволит сформировать Product market fit"
    }
  ];

  return (

    <div className="px-6 md:px-12 lg:px-20 py-20 bg-[#F5F7FA]">


      <div className="bg-white rounded-xl shadow-md p-8 grid md:grid-cols-2 gap-8">

        <div className="flex justify-center">
          <img
            src={person}
            alt="roman"
            className="w-72 rounded-xl"
          />
        </div>

        <div className="flex flex-col justify-center">

          <p className="text-gray-600 mb-4">
            Всем привет! Меня зовут Роман. Последние 6 лет я являюсь частью
            инновационной экосистемы СНГ. Прошел путь от проектного менеджера
            до руководителя продукта.
          </p>

          <p className="text-gray-600 mb-4">
            За 6 лет работы увидел множество ошибок и отсутствие ориентации
            акселерационных программ под запросы стартапов.
          </p>

          <h3 className="font-semibold text-gray-800">
            Роман Гайн
          </h3>

          <p className="text-gray-500 text-sm">
            Основатель INNOMA.VC
          </p>

        </div>

      </div>


<Section9/>

      <h1 className="text-2xl md:text-3xl font-bold text-[#1178B2] mt-16 mb-10">
        Эксперты и трекеры программы
      </h1>


      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {data.map((e,i) => (

          <div
            key={i}
            className="bg-white rounded-xl shadow-md p-6 text-center"
          >

            <img
              src={e.img}
              alt={e.name}
              className="w-28 h-28 rounded-full mx-auto mb-4"
            />

            <h3 className="font-semibold text-gray-800">
              {e.name}
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              {e.text}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

};

export default SectionExperts;