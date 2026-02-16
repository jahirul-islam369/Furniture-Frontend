import React from "react";
import p1 from "../../assets/Home/RoomInspiration-p1.png"
import p2 from "../../assets/Home/RoomInspiration-p2.png"
import { useNavigate } from "react-router";

const RoomInspiration = () => {
  const navigate=useNavigate()
  return (
    <section className="bg-[#FCF8F3] py-16 px-6 md:px-16 overflow-hidden min-h-[600px] flex items-center container mx-auto mt-10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        {/* Left Side: Content Area */}
        <div className="lg:w-1/3 text-left">
          <h1 className="text-4xl md:text-[40px] font-bold text-[#3A3A3A] leading-[1.2] mb-2">
            50+ Beautiful rooms inspiration
          </h1>
          <p className="text-[#616161] mb-8 text-base font-medium">
            Our designer already made a lot of beautiful prototipe of rooms that
            inspire you
          </p>
          <button onClick={()=>navigate("/shop")} className="bg-[#B88E2F] text-white px-9 py-3 font-semibold hover:bg-[#a17a28] transition-all">
            Explore More
          </button>
        </div>

        {/* Right Side: Slider/Carousel Placeholder Area */}
        <div className="lg:w-2/3 flex flex-col md:flex-row gap-6 relative">
          {/* Main Slide Placeholder */}
          <div className="relative w-full md:w-[404px] h-[582px] bg-[#E5E5E5] flex items-center justify-center group">
            <img src={p1} alt="" />

            {/* Overlay Info Box */}
            <div className="absolute bottom-6 left-6 flex items-end animate-fadeIn">
              <div className="bg-white/70 backdrop-blur-md p-8 pr-12">
                <div className="flex items-center gap-2 text-[#616161] text-sm mb-2">
                  <span>01</span>
                  <span className="w-7 h-[1.5px] bg-[#616161]"></span>
                  <span>Bed Room</span>
                </div>
                <h3 className="text-2xl font-bold text-[#3A3A3A]">
                  Inner Peace
                </h3>
              </div>
              <button className="bg-[#B88E2F] text-white p-3 hover:bg-[#a17a28] transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Secondary/Partial Slide Placeholder */}
          <div className="hidden md:block w-[372px] h-[486px] bg-[#D8D8D8] flex items-center justify-center self-start">
           <img src={p2} alt="" />
          </div>

          {/* Navigation - Right Arrow */}
          <button className="absolute right-[-24px] top-1/2 -translate-y-1/2 bg-white text-[#B88E2F] p-3 rounded-full shadow-xl border border-gray-50 hover:scale-110 transition-transform z-10 hidden md:block">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>

          {/* Pagination Indicators */}
          <div className="md:absolute md:bottom-8 md:left-[450px] mt-8 flex items-center gap-5">
            {/* Active Dot */}
            <div className="w-7 h-7 rounded-full border border-[#B88E2F] flex items-center justify-center cursor-pointer">
              <div className="w-2.5 h-2.5 rounded-full bg-[#B88E2F]"></div>
            </div>
            {/* Inactive Dots */}
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer hover:bg-gray-400 transition-colors"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer hover:bg-gray-400 transition-colors"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300 cursor-pointer hover:bg-gray-400 transition-colors"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomInspiration;
