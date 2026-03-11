import React from "react";
import Navbar from "../companents/navbar";
import logo1 from "../../public/uae-4-2048x1367 2.png";

const Hero = () => {
  return (
    <div className="h-screen relative">

      <img
        className="absolute w-full h-full object-cover"
        src={logo1}
        alt=""
      />

      <div className="absolute w-full h-full bg-black/60"></div>

      <Navbar />

      <div className="relative z-10 text-white 
      px-6 md:px-12 lg:px-16 
      pt-32 md:pt-40 
      max-w-xl md:max-w-2xl lg:max-w-3xl">

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-6">
          Запустите <br />
          технологический IT-бизнес
          на международных рынках
        </h1>

        <p className="text-gray-200 mb-8 text-sm md:text-base">
          Открыт набор заявок на акселератор
        </p>

        <button className="bg-[#61B5E4] px-6 py-3 rounded hover:bg-[#4aa3d6] duration-300">
          Подать заявку
        </button>

      </div>

    </div>
  );
};

export default Hero;