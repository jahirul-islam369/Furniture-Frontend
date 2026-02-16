import React from "react";
import Title from "../Shared/Title";
import { Swiper, SwiperSlide } from "swiper/react";
import { SlidesItems } from "../../Data/TestimonialData";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

import { Autoplay, Pagination, FreeMode } from "swiper/modules";

 
const Testimonial = () => {
 

  return (
    <div>
      <Title
        title={"Great Words From People "}
        subTitle={
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere culpa, unde sapiente"
        }
      />

      <Swiper
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 50,
          },
        }}

        spaceBetween={30}
        freeMode={true}
        loop={true}
        autoplay={{
          delay: 1200,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination, FreeMode]}
        className="mySwiper"
      >
        {SlidesItems.map((SlidesItem) => (
          <SwiperSlide key={SlidesItem.id}>
            <div className="mt-20 mb-20 mx-20 flex gap-5 justify-center">
              <div className="h-[300px] flex flex-col items-center w-[300px] border border-gray-300">
                <div className="p-3 -mt-[54px] rounded-full w-fit bg-white border border-white border-l border-l-gray-300 border-b border-b-gray-300 -rotate-45">
                  <img
                    src={SlidesItem.img}
                    alt=""
                    className="w-20 h-20 rounded-full object-cover rotate-45"
                  />
                </div>
                <div className="text-center">
                  <h1 className="font-bold text-2xl mt-8">{SlidesItem.role}</h1>
                  <h2 className="text-lg">{SlidesItem.name}</h2>
                  <p>{SlidesItem.desc}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Testimonial;

