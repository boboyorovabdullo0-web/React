import React from "react";

const Section10 = () => {

  const data = [
    {
      img: "../../public/иллюстрация-вектора-карты-в-регионе-mena-eps-167723480 1.png",
      subtitle: "Новый отчет по MENA",
      description:
        "Аналитический отчет по рынкам Ближнего Востока (инвесторы, объем раундов, ТОП сферы)",
      date: "22.11.2022",
    },
    {
      img: "../../public/434ba4f5a20d0c361d4ae733771006a7 1.png",
      subtitle: "Вебинар по особенностям рынков Ближнего Востока",
      description:
        "Поговорим с экспертами рынков в формате дискуссии",
      date: "22.11.2022",
    },
    {
      img: "../../public/Снимок экрана 2022-11-15 в 1.13 1.png",
      subtitle: "Вебинар по особенностям рынков Ближнего Востока",
      description:
        "Поговорим с экспертами рынков в формате дискуссии",
      date: "22.11.2022",
    }
  ];

  return (
    <div className="bg-gray-100 py-12 px-6 md:px-12">

      <h2 className="text-3xl font-bold text-start text-[#1178B2] mb-12">
        Мероприятия и события
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {data.map((e, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >

            <div className="h-40 bg-gray-200 flex items-center justify-center">
              <img src={e.img} alt="" className="w-full h-full object-cover"/>
            </div>

            <div className="p-6">

             

              <h4 className="font-semibold text-lg text-gray-800 mb-2">
                {e.subtitle}
              </h4>

              <p className="text-sm text-gray-600 mb-3">
                {e.description}
              </p>

              <div className="text-sm font-medium text-gray-500">
                {e.date}
              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Section10;