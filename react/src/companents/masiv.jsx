import React from "react";

const data = [
  {
    id: 1,
    num: "01",
    title: "IT проекты на стадии идеи",
    desc: "Для стартапов, которые планируют привлечь международные инвестиции, протестировать спрос и запустить продукт",
  },
  {
    id: 2,
    num: "02",
    title: "Инновационный бизнес",
    desc: "Для уже работающего технологического бизнеса, позволим найти новые международные рынки сбыта",
  },
  {
    id: 3,
    num: "03",
    title: "Корпорации",
    desc: "Для крупного технологического бизнеса, позволим найти новые международные рынки сбыта, масштабировать бизнес",
  },
];

const Section2 = () => {
  return (
    <div className="bg-gray-100 py-20 px-5">

      <h1 className="text-blue-600 text-2xl font-bold mb-12 text-center md:text-left md:px-10">
        Для кого мы?
      </h1>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 md:px-10">

        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-10 text-center hover:shadow-xl duration-300"
          >
            <h1 className="text-5xl text-blue-400 font-bold mb-6">
              {item.num}
            </h1>

            <h2 className="font-semibold mb-3">{item.title}</h2>

            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}

      </div>

    </div>
  );
};

export default Section2