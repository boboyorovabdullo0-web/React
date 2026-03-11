import React from "react";
import whatsapp from "../../public/Group 664.png";
import telegram from "../../public/Group 665.png";

const Section8 = () => {
  return (
    <div className="font-sans text-white">
      <div className="bg-[#4196F2] relative overflow-hidden px-6 md:px-20 py-16 flex flex-col md:flex-row items-center justify-between">
        
        <div className="z-10 mb-10 md:mb-0">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Остались вопросы?
          </h2>

          <p className="text-blue-100 mb-10 text-lg">
            Оставьте заявку и наша команда свяжется с вами
          </p>

          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-blue-100">
              Или напишите нам:
            </p>

            <div className="flex gap-6">

              <a href="#" className="flex items-center gap-2 hover:opacity-80 transition">
                <div className="bg-white p-2 rounded-full">
                  <img src={telegram} alt="telegram" className="w-6 h-6" />
                </div>
                <span className="font-semibold">Telegram</span>
              </a>

              <a href="#" className="flex items-center gap-2 hover:opacity-80 transition">
                <div className="bg-white p-2 rounded-full">
                  <img src={whatsapp} alt="whatsapp" className="w-6 h-6" />
                </div>
                <span className="font-semibold">Whatsapp</span>
              </a>

            </div>
          </div>
        </div>

        <div className="z-10 bg-white rounded-2xl p-8 shadow-2xl w-full max-w-md">
          <form className="space-y-6">

            <input
              type="text"
              placeholder="Имя"
              className="w-full border-b border-gray-300 py-2 text-gray-800 focus:outline-none focus:border-blue-500"
            />

            <input
              type="email"
              placeholder="Почта"
              className="w-full border-b border-gray-300 py-2 text-gray-800 focus:outline-none focus:border-blue-500"
            />

            <div className="flex items-center gap-2 border-b border-gray-300 py-2">
              <span className="text-gray-500 text-sm">(971)</span>

              <img
                src="https://flagcdn.com/w20/ae.png"
                alt="UAE"
                className="w-5 h-3"
              />

              <input
                type="tel"
                className="w-full text-gray-800 focus:outline-none"
                placeholder="Телефон"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#07AF91] hover:bg-[#06967d] text-white font-bold py-4 rounded-xl transition"
            >
              Оставить заявку
            </button>

          </form>
        </div>

      </div>

      <footer className="bg-[#0A111F] px-6 md:px-20 py-10 border-t border-gray-800">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">

          <div>
            <h2 className="text-xl font-bold tracking-tighter">
              INNOMA<span className="text-blue-500">.VC</span>
            </h2>

            <p className="text-gray-500 text-xs mt-2 uppercase">
              Все права защищены
            </p>
          </div>

          <nav className="flex flex-wrap gap-6 text-sm font-medium">
            <a href="#" className="hover:text-blue-400">Кто мы?</a>
            <a href="#" className="hover:text-blue-400">Услуги</a>
            <a href="#" className="hover:text-blue-400">Акселератор</a>
            <a href="#" className="hover:text-blue-400">Новости</a>
          </nav>

          <div className="text-right">
            <p className="text-gray-400 text-sm">
              Dubai, Single Business Tower <br />
              1503, Business Bay
            </p>

            <a
              href="mailto:sales@innoma.vc"
              className="text-blue-400 text-sm hover:underline"
            >
              sales@innoma.vc
            </a>
          </div>

        </div>

      </footer>
    </div>
  );
};

export default Section8;