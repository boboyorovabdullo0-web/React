import React from "react";

const ContactSection =() => {
  return (
    <section className="w-full min-h-screen bg-[url('/factory.jpg')] bg-cover bg-center flex items-center">
      <div className="w-full bg-black/60 py-20 px-6 md:px-16 flex flex-col lg:flex-row justify-between items-start gap-10">

        <div className="text-white max-w-xl">
          <h2 className="text-4xl font-bold mb-6">
            СВЯЖИТЕСЬ С НАШИМ <br /> СПЕЦИАЛИСТОМ
          </h2>

          <p className="text-gray-300 mb-8">
            Заинтересованы в сотрудничестве или остались вопросы?
            Заполните форму обратной связи и наши менеджеры обязательно
            свяжутся с вами
          </p>

          <div className="flex gap-8 mt-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full border border-green-400 flex items-center justify-center">
                ✓
              </div>
              <span className="text-sm text-gray-200">
                Ответим в течение 15 минут
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full border border-green-400 flex items-center justify-center">
                ✓
              </div>
              <span className="text-sm text-gray-200">
                Бережем ваши персональные данные
              </span>
            </div>
          </div>
        </div>

        <div className="bg-green-600 p-8 rounded-lg w-full max-w-md text-white shadow-2xl">
          <h3 className="text-lg mb-4 font-semibold">Контактное лицо</h3>

          <input
            type="text"
            placeholder="Ф.И.О."
            className="w-full mb-4 p-3 rounded text-black"
          />

          <div className="flex gap-3 mb-4">
            <input
              type="text"
              placeholder="+7 999 192 19 19"
              className="w-1/2 p-3 rounded text-black"
            />

            <input
              type="email"
              placeholder="info@mail.ru"
              className="w-1/2 p-3 rounded text-black"
            />
          </div>

          <select className="w-full mb-4 p-3 rounded text-black">
            <option>Причина обращения</option>
            <option>Сотрудничество</option>
            <option>Вопрос</option>
          </select>

          <textarea
            placeholder="Напишите суть вашего вопроса"
            className="w-full mb-4 p-3 rounded text-black h-28"
          />

          <label className="flex items-center gap-2 text-sm mb-4">
            <input type="checkbox" />
            Нажимая кнопку я соглашаюсь с политикой конфиденциальности
          </label>

          <button className="w-full border border-white py-3 rounded hover:bg-white hover:text-green-700 transition">
            Связаться с нами
          </button>
        </div>
      </div>


    </section>





  );
}

export default ContactSection