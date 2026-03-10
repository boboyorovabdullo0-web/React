import React from "react";

const activities = [
  {
    id: 1,
    title: "ПРОИЗВОДСТВО",
    desc: "Оборудование предприятия поставляется от мировых лидеров в сфере деревообработки и обеспечивает стабильный выпуск продукции.",
    mainImg: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc",
    images: [
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231",
      "https://images.unsplash.com/photo-1581092335397-9583eb92d232",
      "https://images.unsplash.com/photo-1581092588429-8e5c5f8d30f2"
    ]
  },
  {
    id: 2,
    title: "ЛЕСОУПРАВЛЕНИЕ И ЗАГОТОВКА",
    desc: "Рубка леса осуществляется на арендованных участках, обеспечивая бесперебойную поставку сырья для производства.",
    mainImg: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    images: []
  }
];

const ActivitySection = () => {
  return (
    <div className="bg-gray-200 py-20">

      <div className="max-w-7xl mx-auto px-10">

        <h1 className="text-4xl font-bold text-center mb-20 text-gray-700">
          ОСНОВНАЯ ДЕЯТЕЛЬНОСТЬ
        </h1>

        {activities.map((item) => (
          <div key={item.id} className="grid grid-cols-2 gap-12 mb-20">

            <div>
              <h2 className="text-green-600 text-2xl font-bold mb-6">
                {item.title}
              </h2>

              <p className="text-gray-600 mb-8 leading-relaxed">
                {item.desc}
              </p>

              <div className="grid grid-cols-3 gap-4">
                {item.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    className="h-28 w-full object-cover"
                  />
                ))}
              </div>
            </div>

            <div>
              <img
                src={item.mainImg}
                className="w-full h-80 object-cover"
              />
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default ActivitySection;