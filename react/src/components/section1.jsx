import React from "react";

const SupplySection = () => {
  return (
    <div className="w-full">

      <section className="relative w-full h-[420px]">
        <img
          src="../../public/Вход-1 1.jpg"
          alt="factory"
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative grid grid-cols-2 h-full">

          <div className="flex flex-col justify-center px-12 text-white">
            <h1 className="text-4xl font-bold leading-tight">
              СТАБИЛЬНЫЕ <br />
              ПОСТАВКИ ЗА СЧЕТ <br />
              СОБСТВЕННОЙ <br />
              ЛЕСОЗАГОТОВКИ
            </h1>

            <button className="mt-6 w-fit border border-green-400 px-6 py-2 text-green-400 hover:bg-green-500 hover:text-white transition">
              ▶ СМОТРЕТЬ ВИДЕО О ЗАВОДЕ
            </button>

            <p className="mt-6 text-sm max-w-md text-gray-200">
              Гибкий подход к условиям сотрудничества – скидки, различные формы
              оплаты, условия поставки.
            </p>
          </div>

          <div className="bg-green-600 text-white p-10 flex flex-col justify-center gap-6">
            <div>
              <h3 className="font-bold text-lg">Сертификат FSC</h3>
              <p className="text-sm opacity-90">
                Сертифицированная продукция (FSC 100%) по системе Forest
                Stewardship Council®.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg">Соответствие регламенту EUTR</h3>
              <p className="text-sm opacity-90">
                European Union Timber Regulation – предоставляем необходимые
                пакеты документов.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg">Сертификат CARB / CARB2</h3>
              <p className="text-sm opacity-90">
                Для поставок в США и другие страны, требующие сертификацию по
                стандартам выбросов формальдегида.
              </p>
            </div>
          </div>

        </div>
      </section>

      <section className="bg-gray-100 py-16 px-10">
        <h2 className="text-3xl font-bold text-gray-700 mb-10">
          ГЕОГРАФИЯ ПОСТАВОК
        </h2>

        <div className="flex justify-center">
          <img
            src="../../public/Group 1536.png"
            alt="map"
            className="max-w-5xl w-full"
          />
        </div>
      </section>

    </div>
  );
};

export default SupplySection;