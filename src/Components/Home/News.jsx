import React from 'react'
import Title from "../Shared/Title"
import newimg1 from "../../assets/Home/News1.jpg.png"
import newimg2 from "../../assets/Home/News2.jpg.png"
import newimg3 from "../../assets/Home/News3.jpg.png"

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay } from "swiper/modules";

const News = () => {
  return (
    <div className="container mx-auto">
      <Title
        title={"Latest News"}
        subTitle={
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore lacus vel facilisis."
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
        centeredSlides={true}
        freeMode={true}
        loop={{ Infinity }}
        autoplay={{
          delay: 1200,
          reverseDirection: true,
        }}
        modules={[Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className="flex  gap-5">
            <div className="border border-[#7A7A7A]">
              <div className="p-2 text-justify">
                <h4 className="text-[12px] text-black/70">By Admin | Snacks</h4>
                <h2 className="text-4 font-semibold font-poppins">
                  Urna pretium elit mauris cursus at elit
                </h2>
                <p className="text-sm text-[#64B496]">Read More</p>
              </div>
              <div>
                <img src={newimg1} alt="" className="w-full" />
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="flex gap-5">
            <div className="border border-[#7A7A7A]">
              <div className="p-2 text-justify">
                <h4 className="text-[12px] text-black/70">By Admin | Snacks</h4>
                <h2 className="text-4 font-semibold font-poppins">
                  Urna pretium elit mauris cursus at elit
                </h2>
                <p className="text-sm text-[#64B496]">Read More</p>
              </div>
              <div>
                <img src={newimg2} alt="" className="w-full" />
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className=" flex gap-5">
            <div className="border border-[#7A7A7A]">
              <div className="p-2 text-justify">
                <h4 className="text-[12px] text-black/70">By Admin | Snacks</h4>
                <h2 className="text-4 font-semibold font-poppins">
                  Urna pretium elit mauris cursus at elit
                </h2>
                <p className="text-sm text-[#64B496]">Read More</p>
              </div>
              <div>
                <img src={newimg3} alt="" className="w-full" />
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

export default News
