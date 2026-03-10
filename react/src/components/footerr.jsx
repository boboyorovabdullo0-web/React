import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#2b2b2b] text-gray-300 px-10 md:px-20 py-16">
      <div className="grid md:grid-cols-5 gap-10">

        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-yellow-500"></div>
            <div className="text-white font-bold">
              ГРЕМЯЧИНСКИЙ
              <p className="text-xs font-normal">
                деревообрабатывающий комбинат
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed">
            Современное предприятие по производству
            гнуто-клееных изделий (латофлекс), фанеры,
            топливных брикетов RUF, березового угля,
            пиломатериалов
          </p>
        </div>

        <div>
          <h4 className="text-white mb-4">Реализация</h4>
          <ul className="space-y-2 text-sm">
            <li>Латофлекс</li>
            <li>Фанера</li>
            <li>Брикеты топливные RUF</li>
            <li>Пиломатериалы</li>
            <li>Кроватные основания</li>
            <li>Уголь</li>
            <li>Саженцы</li>
            <li>Отходы производства</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white mb-4">О компании</h4>
          <ul className="space-y-2 text-sm">
            <li>Продукция</li>
            <li>Деятельность</li>
            <li>Преимущества</li>
            <li>Поставщикам</li>
            <li>Вакансии</li>
            <li>Новости</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white mb-4">Отдел закупок</h4>
          <ul className="space-y-3 text-sm">
            <li>purchase@grdok.ru</li>
          </ul>

          <h4 className="text-white mt-6 mb-3">Отдел продаж</h4>
          <ul className="space-y-2 text-sm">
            <li>sale@grdok.ru</li>
            <li>@gremdok_bot</li>
            <li>
              Мелкий опт, «карандаши», <br />
              «пятак»: +7 (342) 502-16-91
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white mb-4">Контакты</h4>
          <p className="text-sm mb-6">info@grdok.ru</p>

          <h4 className="text-white mb-3">Адрес</h4>
          <p className="text-sm leading-relaxed">
            Гремячинск Пермский край
            618270 РФ, г. Гремячинск,
            ул. Коммунистическая, д.1
          </p>
        </div>
      </div>

      <div className="border-t border-gray-600 mt-14 pt-6 flex flex-col md:flex-row justify-between text-sm text-gray-400">
        <p>© 2022 ГремДок, все права защищены</p>
        <p>Политика конфиденциальности</p>
      </div>
    </footer>
  );
}


export default Footer