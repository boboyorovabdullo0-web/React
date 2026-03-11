import React from 'react'
import logo4 from "../../public/Group 757.png"

const Section3 = () => {
  return (
     <div
      className="bg-cover bg-center py-24 text-center"
      style={{
        backgroundImage: `url(${logo4})`
      }}
    >
      <div className="bg-black/50 p-10">

        <h1 className="bg-green-500 text-white text-2xl md:text-3xl font-bold p-4 inline-block">
          НАУЧИТЕСЬ ИССЛЕДОВАТЬ ИНОСТРАННЫЕ РЫНКИ
        </h1>

        <p className="text-white mt-6">
          Наша команда поможет вам изучить рынки Ближнего Востока
        </p>

        <button className="mt-6 bg-blue-500 text-white px-6 py-3 rounded-lg">
          Получить консультацию
        </button>

      </div>
    </div>
  )
}

export default Section3
