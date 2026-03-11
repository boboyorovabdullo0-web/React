import React from "react";

const ProgramSection = () => {
  return (
    <div className="bg-gray-100 px-6 md:px-12 lg:px-20 py-16">

      <h1 className="text-2xl md:text-3xl font-bold text-[#1178B2] mb-10">
        Программа акселератора
      </h1>

      <div className="space-y-4">

        <div className="bg-white rounded-xl shadow">

          <div className="flex justify-between items-center p-5 border-b">

            <h2 className="text-[#1178B2] font-semibold">
              Модуль 1 Тенденции и тренды современного мира
            </h2>

            <div className="bg-[#1178B2] text-white w-8 h-8 flex items-center justify-center rounded-full">
              ▲
            </div>

          </div>

          <div className="p-5 text-gray-600 space-y-3 text-sm">

            <p>
              Тема 1. Куда движутся IT тренды? Аналитика Gartner,
              разбор отчетов консалтинговых компаний
            </p>

            <p>
              Тема 2. Рынки Ближнего Востока, Азии, Латинской Америки
            </p>

            <p>
              Тема 3. Что такое внутренние и внешние инновации?
              Как искать инновационные идеи?
            </p>

            <p className="text-[#1178B2]">
              9 видео роликов, вебинар с приглашенным экспертом
            </p>

          </div>

        </div>

        <div className="bg-white rounded-xl shadow flex justify-between items-center p-5">

          <h2 className="text-[#1178B2] font-semibold">
            Модуль 2 Стартап подход к созданию международного IT продукта
          </h2>

          <div className="bg-[#1178B2] text-white w-8 h-8 flex items-center justify-center rounded-full">
            ▼
          </div>

        </div>

        <div className="bg-white rounded-xl shadow flex justify-between items-center p-5">

          <h2 className="text-[#1178B2] font-semibold">
            Модуль 3 Бизнес моделирование и поиск Product Market Fit
          </h2>

          <div className="bg-[#1178B2] text-white w-8 h-8 flex items-center justify-center rounded-full">
            ▼
          </div>

        </div>

        <div className="bg-white rounded-xl shadow flex justify-between items-center p-5">

          <h2 className="text-[#1178B2] font-semibold">
            Модуль 4 Определение рынка и исследование Целевой аудитории
          </h2>

          <div className="bg-[#1178B2] text-white w-8 h-8 flex items-center justify-center rounded-full">
            ▼
          </div>

        </div>

        <div className="bg-white rounded-xl shadow flex justify-between items-center p-5">

          <h2 className="text-[#1178B2] font-semibold">
            Модуль 5 Что такое MVP и почему это важно
          </h2>

          <div className="bg-[#1178B2] text-white w-8 h-8 flex items-center justify-center rounded-full">
            ▼
          </div>

        </div>

        <div className="bg-white rounded-xl shadow flex justify-between items-center p-5">

          <h2 className="text-[#1178B2] font-semibold">
            Модуль 6 Unit экономика и финансовое моделирование
          </h2>

          <div className="bg-[#1178B2] text-white w-8 h-8 flex items-center justify-center rounded-full">
            ▼
          </div>

        </div>

        <div className="bg-white rounded-xl shadow flex justify-between items-center p-5">

          <h2 className="text-[#1178B2] font-semibold">
            Модуль 7 Что такое дорожная карта продукта?
          </h2>

          <div className="bg-[#1178B2] text-white w-8 h-8 flex items-center justify-center rounded-full">
            ▼
          </div>

        </div>

        <div className="bg-white rounded-xl shadow flex justify-between items-center p-5">

          <h2 className="text-[#1178B2] font-semibold">
            Модуль 8 Документы для международных инвесторов
          </h2>

          <div className="bg-[#1178B2] text-white w-8 h-8 flex items-center justify-center rounded-full">
            ▼
          </div>

        </div>

        <div className="bg-white rounded-xl shadow p-5 text-[#1178B2] font-semibold">
          Демо день
        </div>

      </div>

      <button className="mt-10 bg-[#1178B2] text-white px-7 py-3 rounded-lg">
        Получить полную программу
      </button>

    </div>
  );
};

export default ProgramSection;