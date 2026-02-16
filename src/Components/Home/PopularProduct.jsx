import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import productBanner from "../../assets/Home/Product-banner.png";
import ProductCart from "../Shared/ProductCart";
import Title from "../Shared/Title";
import useFetch from "../../hook/useFetch";

const PopularProduct = () => {
 

  const { data: ProductData , loading,error,refetch} = useFetch("product");
  const {data:category}=useFetch("category")

  return (
    <div className="container mx-auto mt-20 ">
      <Title
        title={"PoPular Product"}
        subTitle={
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore lacus vel facilisis."
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mt-10 px-12">
        <div className="text-center space-y-1 p-2">
          {category.map((item, idx) => (
            <div
              key={idx}
              className="p-3 bg-[#E3E3E3] rounded-lg flex justify-between "
            >
              <h2>{item?.name}</h2>
              <p>
                <FaArrowRightLong />
              </p>
            </div>
          ))}
          <div className="relative h-[500px] lg:h-[800px] w-full  ">
            <img src={productBanner} alt="" className="h-full object-cover" />
            <div className="absolute top-36 p-4  text-white">
              <p className="text-3xl text-white/90">Juicy</p>
              <h2 className="text-5xl font-bold text-[#F7E7AA] ">Fruits</h2>
              <p>100% Natural</p>
              <button className="btn bg-p mt-3">Shop Now</button>
            </div>
          </div>
        </div>

        <div className="col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-2 lg:gap-3">
          {ProductData.slice(0,6).map((item, idx) => (
            <ProductCart key={idx} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularProduct;
