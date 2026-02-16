import React from "react";
import p1 from "../../assets/Home/FuniroFurniture-pic-1.png";
import p2 from "../../assets/Home/FuniroFurniture-pic-2.png";
import p3 from "../../assets/Home/FuniroFurniture-pic-3.png";
import p4 from "../../assets/Home/FuniroFurniture-pic-4.png";
import p5 from "../../assets/Home/FuniroFurniture-pic-5.png";
import p6 from "../../assets/Home/FuniroFurniture-pic-6.png";
import p7 from "../../assets/Home/FuniroFurniture-pic-7.png";
import p8 from "../../assets/Home/FuniroFurniture-pic-8.png";
import p9 from "../../assets/Home/FuniroFurniture-pic-9.png";

const FuniroFurniture = () => {
  return (
    <section className="py-16 overflow-hidden">
      {/* Title Section */}
      <div className="text-center mb-10 px-4 font-poppins">
        <p className="text-gray-600 text-sm md:text-lg mb-2">
          Share your setup with
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-[#3A3A3A]">
          #FuniroFurniture
        </h2>
      </div>

      {/* Main Gallery Container */}
      {/* মোবাইলে গ্রিড ভিউ এবং বড় স্ক্রিনে অরিজিনাল মেসনারি লেআউট */}
      <div className="relative w-full">
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:h-[720px] w-full transition-all duration-500">
          {/* Left Side Group */}
          <div className="hidden md:flex flex-col gap-4 w-full md:w-[500px] shrink-0">
            <div className="flex items-end gap-4 h-[321px]">
              <div className="w-[15%] h-full -ml-20 overflow-hidden rounded-sm">
                <img
                  src={p1}
                  alt="furniture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 h-[280px] overflow-hidden rounded-sm">
                <img
                  src={p2}
                  alt="furniture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="flex items-start gap-4 h-[350px]">
              <div className="w-[35%] h-full -ml-10 overflow-hidden rounded-sm">
                <img
                  src={p3}
                  alt="furniture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 h-[220px] overflow-hidden rounded-sm">
                <img
                  src={p4}
                  alt="furniture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Center Image (সব ডিভাইসে বড় দেখাবে) */}
          <div className="w-full px-4 md:px-0 md:w-[320px] h-[300px] md:h-[450px] flex-shrink-0 overflow-hidden rounded-sm shadow-xl">
            <img
              src={p5}
              alt="furniture"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
            />
          </div>

          {/* Right Side Group */}
          <div className="hidden md:flex flex-col gap-4 w-full md:w-[550px] flex-shrink-0">
            <div className="flex items-end gap-4 h-[380px]">
              <div className="w-[45%] h-[330px] overflow-hidden rounded-sm">
                <img
                  src={p6}
                  alt="furniture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="w-[55%] h-full overflow-hidden rounded-sm">
                <img
                  src={p7}
                  alt="furniture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="flex items-start gap-4 h-[300px]">
              <div className="w-[35%] h-[220px] overflow-hidden rounded-sm">
                <img
                  src={p8}
                  alt="furniture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="w-[45%] h-[180px] overflow-hidden rounded-sm">
                <img
                  src={p9}
                  alt="furniture"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Mobile Only View: Grid for better UX */}
          <div className="grid grid-cols-2 gap-2 md:hidden px-4">
            {[p1, p2, p3, p4, p6, p7, p8, p9].map((img, index) => (
              <div key={index} className="h-40 overflow-hidden rounded-md">
                <img
                  src={img}
                  alt="furniture"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FuniroFurniture;
