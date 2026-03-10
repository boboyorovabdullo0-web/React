import React from "react";

const Navbar = () => {
  return (
    <div className="absolute top-0 left-0 w-full z-10">
      <div className="flex justify-between items-center px-16 py-5 text-white">

        <h1 className="text-xl font-bold">
          ГРЕМЯЧИНСКИЙ
        </h1>

        <ul className="flex gap-8 text-sm">
          <li className="cursor-pointer hover:text-green-400">ПРОДУКЦИЯ</li>
          <li className="cursor-pointer hover:text-green-400">ПОСТАВЩИКАМ</li>
          <li className="cursor-pointer hover:text-green-400">ВАКАНСИИ</li>
          <li className="cursor-pointer hover:text-green-400">НОВОСТИ</li>
          <li className="cursor-pointer hover:text-green-400">КОНТАКТЫ</li>
        </ul>

        <div className="text-sm">
          +7 (342) 250-08-88
        </div>

      </div>
    </div>
  );
};

export default Navbar;