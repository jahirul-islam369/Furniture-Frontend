import React from 'react'
import DealsImage from "../../assets/Home/DealsImage.jpg"

const Deals = () => {
  return (
    <div
      className="relative h-[400px] lg:h-[600px] bg-no-repeat w-full bg-cover bg-fixed my-20 "
      style={{ backgroundImage: `url(${DealsImage})` }}
    >
      <div className="absolute top-0 p-5 lg:p-10 mx-10 lg:mx-30 my-10 lg:my-40 max-w-[350px] lg:max-w-[500px] bg-white  rounded-sm">
        <h4 className="font-semibold text-red-600">25% Off</h4>
        <h1 className="text-2xl font-semibold">Great Deals On Organic Foods</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisici Lorem ipsum dolor sit
          amet.
        </p>

        <div className="border text-center w-fit flex items-center g-4 border-[#E9E9E9] my-7">
          <div className="p-5">
            <h2 className="text-xl lg:text-4xl font-bold ">326</h2>
            <p>Days</p>
          </div>
          <p className="text-4xl">:</p>

          <div className="p-4">
            <h2 className="text-xl lg:text-4xl font-bold">326</h2>
            <p>Hrs</p>
          </div>
          <p className="text-4xl">:</p>

          <div className="p-4">
            <h2 className="text-xl lg:text-4xl font-bold">326</h2>
            <p>Mins</p>
          </div>
          <p className="text-4xl">:</p>

          <div className="p-4">
            <h2 className="text-xl lg:text-4xl font-bold">326</h2>
            <p>Sec</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Deals
