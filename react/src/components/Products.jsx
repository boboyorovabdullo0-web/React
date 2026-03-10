import React from "react";

const products = [
  {
    id: 1,
    title: "ЛАТОФЛЕКС",
    desc: "Шпон березовый лущеный, ГОСТ 99-96",
    img: "../../public/8946d7dc7628bddb44a39a6af869282e7d506769.png"
  },
  {
    id: 2,
    title: "ФАНЕРА",
    desc: "Шпон березовый лущеный, ГОСТ 99-96",
    img: "../../public/902ace16af1e39a293ce25aecc13902f2ceaec6f.png"
  },
  {
    id: 3,
    title: "БРИКЕТЫ RUF",
    desc: "Прессованные березовые опилки",
    img: "../../public/1a9f7c812ae4067e4545c5392b0db4a794ebb799.png"
  },
  {
    id: 4,
    title: "ПИЛОМАТЕРИАЛЫ",
    desc: "Сосна, берёза, липа, осина",
    img: "../../public/eeef08a9e97318ebaff0be62b849532b0919e3b8.png"
  },
  {
    id: 5,
    title: "КРОВАТНЫЕ ОСНОВАНИЯ",
    desc: "Из березового шпона",
    img: "../../public/2c99ed1112e57bfd106adbdfef941af0e9526c52.png"
  },
  {
    id: 6,
    title: "УГОЛЬ",
    desc: "Высокоуглеродистый продукт",
    img: "../../public/9c142f8c6e9626184a778d914d61a31f213ae8c9.png"
  },
   {
    id: 7,
    title: "Саженцы",
    desc: "Из березового шпона",
    img: "../../public/5713a1cede50a2ab1378de4e5876725e860705f4.png"
  },
  {
    id: 8,
    title: "Отходы производства",
    desc: "Высокоуглеродистый продукт",
    img: "../../public/689beb176582d87396c84d30fafb82b4facce430.png"
  }
];

const Products = () => {
  return (
    <div className="bg-gray-600 ">

      <div className="max-w-7xl mx-auto px-10">

        <h1 className="text-4xl text-white font-bold mb-4">
          ПРОДУКЦИЯ ЗАВОДА
        </h1>

        <p className="text-gray-200 mb-14 max-w-xl">
          Ниже представлен список нашей продукции. Получить дополнительную
          информацию можно по контактам коммерческой службы.
        </p>

        <div className="grid grid-cols-3 gap-10">

          {products.map((e,i) => (
            <div
              key={i}
              className="bg-gray-700 p-8 text-white relative transition"
            >

              <img
                src={e.img}
                className="h-32 mx-auto mb-6 object-contain"
              />

              <h2 className="text-lg font-semibold mb-3">
                {e.title}
              </h2>

              <p className="text-gray-300 text-sm mb-6">
                {e.desc}
              </p>

              <button className="bg-green-600 px-4 py-2 text-sm hover:bg-green-700">
                Подробнее о товаре
              </button>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default Products;