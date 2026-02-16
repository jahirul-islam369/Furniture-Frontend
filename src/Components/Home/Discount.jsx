import React from "react";
import discount1 from "../../assets/Home/discount1.jpg.png";
import discount2 from "../../assets/Home/discount2.jpg.png";
import Title from "../Shared/Title";

const Discount = () => {
  const categories = [
    {
      name: "Cake & Milk",
      items: 65,
    },
    {
      name: "Fresh Meat",
      items: 30,
    },
    {
      name: "Vegetables",
      items: 25,
    },
    {
      name: "Apple & Mango",
      items: 45,
    },
    {
      name: "Strawberry",
      items: 68,
    },
  ];



  return (
    <div>
      <Title
        title={"Discount Page"}
        subTitle={
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere culpa, unde sapiente "
        }
      />

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-3 px-20 ">
        <div className="space-y-2 text-center">
          {categories.map((item, index) => (
            <div key={index} className="p-4 bg-[#E3E3E3] rounded-lg">
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-sm text-black/70">({item.items})</p>
            </div>
          ))}
          <div className=" p-8 bg-[#E3E3E3] rounded-lg">
            <h2 className="text-2xl font-semibold text-p">View More</h2>
          </div>
        </div>

        <div className="relative">
          <img src={discount1} className="h-full" alt="" />
          <div className="absolute top-0 text-white left-0 right-0 bottom-0">
            <div className="flex p-5 gap-2">
              <h2 className="text-5xl font-bold">93</h2>
              <div className="text-sm text-white/80">
                <p>%</p>
                <p>OFF</p>
              </div>
            </div>
            <div className="absolute bottom-10 text-center left-1/2 -translate-x-1/2 ">
              <h2 className="text-2xl font-semibold font-serif bg-black rounded-2xl p-2">
                Cake
              </h2>
              <button className=" p-2 font-semibold rounded bg-p mt-3 border-none ">
                Shop Now
              </button>
            </div>
          </div>
        </div>

        <div className="relative">
          <img src={discount2} className="h-full " alt="" />
          <div className="absolute text-white top-0 left-0 right-0 bottom-0">
            <div className="flex p-5 gap-2">
              <h2 className="text-5xl font-bold">50</h2>
              <div className="text-sm text-white/80">
                <p>%</p>
                <p>OFF</p>
              </div>
            </div>
            <div className="absolute bottom-10 text-center left-1/2 -translate-x-1/2 ">
              <h2 className="text-2xl font-semibold font-serif bg-black rounded-2xl p-2 ">
                Milk
              </h2>
              <button className=" p-2 font-semibold rounded bg-p mt-3 border-none ">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discount;
