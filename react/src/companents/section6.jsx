import React from "react";

const Section5 = () => {

  const data = [
    {
      title: "Анализ международных рынков",
      items: [
        "Анализ конкурентов",
        "Анализ инвесторов",
        "Размер рынка (TAM,SAM,SOM)",
        "Анализ СМИ",
        "Анализ запросов в сети интернет"
      ],
      time: "7 раб. дней",
      lang: "рус. / англ.",
      price: "$1 000"
    },
    {
      title: "Упаковка стартапа под локальные рынки",
      items: [
        "Анализ локальных рынков",
        "Бизнес план",
        "Питч презентация",
        "Финансовый план",
        "Расчет юнит экономики",
        "Проведение каст дева"
      ],
      time: "7 раб. дней",
      lang: "рус. / англ.",
      price: "$1 000"
    },
    {
      title: "Акселератор вашего бизнеса",
      items: [
        "Онлайн доступ к курсам",
        "Документы для бизнеса",
        "Питч презентация",
        "Демо день",
        "Продвижение по результатам"
      ],
      time: "7 раб. дней",
      lang: "рус. / англ.",
      price: "$1 000"
    }
  ];

  return (

    <div className="bg-gray-100 px-6 md:px-12 lg:px-20 py-16">

      <h1 className="text-2xl md:text-3xl font-bold text-[#1178B2] mb-12">
        Стоимость
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {data.map((e,i) => (

          <div
            key={i}
            className="bg-white rounded-xl shadow-md p-8 flex flex-col justify-between"
          >

            <div>

              <h2 className="font-semibold text-gray-800 mb-4">
                {e.title}
              </h2>

              <ul className="text-sm text-gray-600 space-y-2 mb-6">

                {e.items.map((item,index) => (
                  <li key={index}>
                    {index + 1}. {item}
                  </li>
                ))}

              </ul>

              <div className="border-t pt-4 text-sm text-gray-700 space-y-2">
                <p><b>Готовность</b> {e.time}</p>
                <p><b>Язык</b> {e.lang}</p>
                <p className="text-[#1178B2] font-bold">{e.price}</p>
              </div>

            </div>

            <button className="mt-6 bg-[#1178B2] hover:bg-[#0f6fa5] text-white py-2 rounded-lg transition">
              Оставить заявку
            </button>

          </div>

        ))}

      </div>

    </div>

  );
};

export default Section5;