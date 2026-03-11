import React from "react";

import img1 from "../../public/IMG_6197 2.png";
import img2 from "../../public/test23444 1.png";
import img3 from "../../public/test233 1.png";
import img4 from "../../public/Снимок экрана 2022-09-02 в 1.56 1.png";
import img5 from "../../public/IMG_6198 2.png";

const Section9 = () => {
  return (
    <div className="px-6 md:px-12 lg:px-20 py-10">

      <div className="flex flex-wrap gap-2">

        <div className="flex-1 min-w-[120px]">
          <img src={img1} alt="gallery-1" className="w-full h-auto rounded-lg shadow-md" />
        </div>

        <div className="flex-1 min-w-[120px]">
          <img src={img2} alt="gallery-2" className="w-full h-auto rounded-lg shadow-md" />
        </div>

        <div className="flex-1 min-w-[120px]">
          <img src={img3} alt="gallery-3" className="w-full h-auto rounded-lg shadow-md" />
        </div>

        <div className="flex-1 min-w-[120px]">
          <img src={img4} alt="gallery-4" className="w-full h-auto rounded-lg shadow-md" />
        </div>

        <div className="flex-1 min-w-[120px]">
          <img src={img5} alt="gallery-5" className="w-full h-auto rounded-lg shadow-md" />
        </div>

      </div>

    </div>
  );
};

export default Section9;