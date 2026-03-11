import React from "react";

const ResultsSection = () => {

  const data = [
    {
      id: "01", 
      title: "Документы по продукту",
      text: "Бизнес план, отчет по анализу рынка, маркетинговый план, unit экономика, список гипотез, проект MVP"
    },
    {
      id: "02",
      title: "Обратная связь от рынка",
      text: "Проведение исследований целевой аудитории позволит сформировать Product market fit"
    },
    {
      id: "03",
      title: "Продвижение продукта",
      text: "Продвижение продукта через аналитические системы партнеров"
    },
    {
      id: "04",
      title: "Подписка на отчеты",
      text: "Подписка на аналитические отчеты по международным рынкам"
    },
    {
      id: "05",
      title: "Подписка на отчеты",
      text: "Подписка на аналитические отчеты по международным рынкам"
    },
    {
      id: "06",
      title: "Подписка на отчеты",
      text: "Подписка на аналитические отчеты по международным рынкам"
    }
  ];

  return (

    <div className="bg-gray-100 px-6 md:px-12 lg:px-20 py-16">

      <h1 className="text-2xl md:text-3xl font-bold text-[#1178B2] mb-12 text-center">
        Что вы получите в результате?
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {data.map((e,i) => (

          <div
            key={i}
            className="bg-white rounded-xl shadow-md p-8 text-center transition"
          >

            <div className="text-4xl font-bold text-blue-200 mb-4">
              {e.id}
            </div>

            <h2 className="font-semibold text-gray-800 mb-3">
              {e.title}
            </h2>

            <p className="text-sm text-gray-600">
              {e.text}
            </p>

          </div>

        ))}

      </div>

    </div>

  );
};

export default ResultsSection;