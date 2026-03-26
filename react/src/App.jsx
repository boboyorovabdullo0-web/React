import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import "./style.css";

import { Autoplay, Pagination } from "swiper/modules";

const App = () => {
  const slides = [
    {
      id: 1,
      name:"Optimus Prime",
      img: "/src/assets/Снимок экрана 2026-01-29 081002.png",
    },
    {
      id: 2,
      name:"abu",
      img: "/src/assets/Снимок экрана 2026-01-29 081431.png",
    },
    {
      id: 3,
      name:"mahmudjon",
      img: "/src/assets/Снимок экрана 2026-01-29 081002.png",
    },
    {
      id: 4,
      name:"mahmud",
      img: "/src/assets/Снимок экрана 2026-01-29 081039.png",
    },
    {
      id: 5,
      name:"abu",
      img: "/src/assets/Снимок экрана 2026-01-29 081331.png",
    },
  ];

  return (
    <Swiper
      slidesPerView={3}
      spaceBetween={30}
      pagination={true}
      modules={[Pagination, Autoplay]}
      className="mySwiper"
      loop={true}
      autoplay={{
      delay: 500,
      disableOnInteraction: false,
      }}
    >
      {slides.map((e) => (
        <SwiperSlide key={e.id} className="flex flex-col">
          <img src={e.img} alt=""/>
          <h1>My name is:{e.name}</h1>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
export default App
