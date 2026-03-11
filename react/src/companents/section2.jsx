import React from "react";
import avatar from "../../public/Ellipse 527.png";

const SectionMarkets = () => {
  return (
    <div className="px-6 md:px-12 lg:px-20 py-14 bg-gray-50">

      <h1 className="text-2xl md:text-3xl text-[#1178B2] font-bold mb-8">
        С какими рынками мы работаем?
      </h1>

      <div className="flex flex-wrap gap-3 mb-10">
        <button className="bg-[#9EC3D9] text-white px-5 py-2 rounded">
          Ближний восток
        </button>

        <button className="bg-gray-200 px-5 py-2 rounded">
          Азия
        </button>

        <button className="bg-gray-200 px-5 py-2 rounded">
          Латинская Америка
        </button>

        <button className="bg-gray-200 px-5 py-2 rounded">
          Африка
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-center">

       
        <div>

          <h2 className="text-xl font-semibold mb-3">
            ЧЕМ ИНТЕРЕСЕН
            <span className="text-[#07AF91]"> РЫНОК MENA:</span>
          </h2>

          <p className="text-gray-600 mb-6 max-w-md">
            ОАЭ, Саудовская Аравия, Израиль, Оман, Бахрейн,
            Катар, Тунис, Йемен, Египет, Алжир
          </p>

          <button className="bg-[#1178B2] text-white px-6 py-3 rounded mb-6">
            Выйти на рынок
          </button>

    
          <div className="flex items-center gap-3 mt-4">
            <img
              className="w-10 h-10 rounded-full"
              src={avatar}
              alt=""
            />

            <div>
              <p className="text-sm font-semibold">Фатима</p>
              <p className="text-xs text-gray-500">
                Менеджер по MENA
              </p>
            </div>
          </div>

        </div>

    
        <div className="grid grid-cols-2 gap-6">

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h1 className="text-3xl text-[#1178B2] font-bold">
              &gt;5,5
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Инвестиции pre-seed, seed
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h1 className="text-3xl text-[#1178B2] font-bold">
              &gt;300
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Акселераторов, инкубаторов
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <h1 className="text-3xl text-[#1178B2] font-bold">
              73
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Венчурных фонда
            </p>
          </div>

          <div className="bg-[#1178B2] text-white p-6 rounded-xl flex flex-col justify-center items-center">
            <span className="text-2xl">⬇</span>
            <p className="text-sm mt-2 text-center">
              Скачать отчет
              <br />
              по рынку MENA
            </p>
          </div>

        </div>

      </div>

      <div className="mt-20">

        <h1 className="text-2xl text-[#1178B2] font-bold mb-4">
          Об акселераторе IT бизнеса
        </h1>

        <p className="text-gray-600 max-w-3xl mb-10">
          Программа акселератора рассчитана на 8 недель
          интенсивного онлайн курса с вебинарами приглашенных
          экспертов по международным рынкам.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white shadow rounded-xl p-8 text-center">
            <h1 className="text-5xl text-[#1178B2] font-bold">
              3
            </h1>
            <p className="mt-2 text-gray-600">
              Месяца обучения
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-8 text-center">
            🌍
            <p className="mt-2 text-gray-600">
              Приглашенные эксперты
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-8 text-center">
            👤
            <p className="mt-2 text-gray-600">
              Персональный менеджер
            </p>
          </div>

        </div>

      </div>

     
      <div className="bg-black mt-10 rounded-xl h-[350px] flex items-center justify-center">
        <button className="bg-blue-500 w-16 h-16 rounded-full text-white text-2xl">
          ▶
        </button>
      </div>

    </div>
  );
};

export default SectionMarkets;