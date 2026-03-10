import React from "react";
import Navbar from "../components/navbar";
import logo1 from "../../public/0d4ebf1b29b16c6345c1ae6cf6b4a65d58d2c72c.png";

const Hero = () => {
  return (
    <div className="h-screen relative ">

      <img
        className="absolute w-full h-full object-cover"
        src={logo1}
        alt=""
      />

      <div className="absolute w-full h-full bg-black/60"></div>

      <Navbar/>

      <div className="relative z-10 text-white px-16 pt-52 max-w-3xl">

        <h1 className="text-6xl font-bold leading-tight mb-6">
          ГРУППА КОМПАНИЙ <br />
          ГРЕМЯЧИНСКИЙ ДОК
        </h1>

        <p className="text-gray-200 mb-8">
          Современное предприятие по производству гнуто-клееных изделий,
          фанеры, топливных брикетов RUF, березового угля.
        </p>

        <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded">
          Связаться с нами
        </button>

      </div>

    </div>
  );
};

export default Hero;