import React from "react";

const news = [
  {
    id: 1,
    title: "Вышли на международный рынок",
    desc: "Оборудование предприятия поставляется от мировых лидеров.",
    date: "25.12.2021",
    img: "../../public/unsplash_6tAIO3pxde4.jpg"
  },
  {
    id: 2,
    title: "Встреча с европейскими коллегами",
    desc: "Оборудование предприятия поставляется от мировых лидеров.",
    date: "25.12.2021",
    img: "../../public/unsplash_okI5SSlYAvM.jpg"
  },
  {
    id: 3,
    title: "Новое оборудование",
    desc: "Оборудование предприятия поставляется от мировых лидеров.",
    date: "25.12.2021",
    img: "../../public/unsplash_8KfCR12oeUM.jpg"
  }
];

const News = () => {
  return (
    <section className="py-16 px-10 bg-gray-100">

      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-gray-700">НОВОСТИ</h2>

        <button className="text-green-600 font-medium">
          Читать все новости →
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {news.map((item) => (
          <div key={item.id} className="group">

            <img
              src={item.img}
              alt={item.title}
              className="w-full h-[200px] object-cover mb-4"
            />

            <h3 className="text-lg font-semibold text-gray-700 mb-2 group-hover:text-green-600">
              {item.title}
            </h3>

            <p className="text-gray-600 text-sm mb-3">
              {item.desc}
            </p>

            <span className="text-green-600 text-sm">
              {item.date}
            </span>

          </div>
        ))}
      </div>

    </section>
  );
};

export default News;