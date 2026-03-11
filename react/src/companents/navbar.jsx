import React from "react";
import logo1 from "../../public/INNOMA.VC.png";

const Navbar = () => {
  return (
    <div className="absolute top-0 left-0 w-full z-10">

      <div className="flex justify-between items-center 
      px-6 md:px-12 lg:px-16 py-5 text-white">

        <img className="w-28 md:w-32" src={logo1} alt="" />

        <ul className="hidden md:flex gap-6 lg:gap-8 text-sm">
          <li>Кто мы?</li>
          <li>Услуги</li>
          <li>Акселератор</li>
          <li>НОВОСТИ</li>
        </ul>

        <button className="bg-[#07AF91] px-4 py-2 rounded-xl text-sm">
          Войти
        </button>

      </div>

    </div>
  );
};

export default Navbar;