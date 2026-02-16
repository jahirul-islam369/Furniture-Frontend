import React from "react";
import coverpageImage from "../../assets/Home/coverpagebanner.png";
import logo from "../../assets/Home/furniro-logo.png"
import { Link } from "react-router";

const CoverPage = ({ title, subTitle1, subTitle2 }) => {
  return (
    <div
      style={{
        backgroundImage: `url('${coverpageImage}')`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="w-full "
    >
      <div className="relative w-full h-64 md:h-[316px] flex items-center justify-center overflow-hidden ">
        <div className="relative  text-center px-4">
          <div className="flex justify-center m-3">
            <Link to={"/"}>
              {" "}
              <img src={logo} alt="" />
            </Link>
          </div>
          <h1 className="text-3xl md:text-5xl font-semibold  text-black mb-2 tracking-wide">
            {title}
          </h1>

          <nav className="flex items-center justify-center gap-1.5 text-sm md:text-base">
            <span className="font-semibold text-black hover:underline cursor-pointer">
              {subTitle1}
            </span>

            <span className="text-black font-bold mx-1">
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 inline-block"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>

            <span className="font-light text-black opacity-80">
              {subTitle2}
            </span>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;
