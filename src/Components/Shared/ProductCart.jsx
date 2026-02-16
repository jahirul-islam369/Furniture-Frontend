import React from "react";
import { FaShoppingBag } from "react-icons/fa";
import Rating from "react-rating";
import { IoIosStarOutline } from "react-icons/io";
import { IoMdStar } from "react-icons/io";
import { Link } from "react-router";

const ProductCart = ({ item, isViewMode }) => {
  return (
    <Link to={`/product/${item._id}`}>
      <div
        className={` flex  border-2 border-[#E9E9E9] ${
          isViewMode == "list" ? "flex-col md:flex-row" : "flex-col"
        }`}
      >
        <div className="relative  w-full ">
          <div className="aspect-4/5 w-full overflow-hidden flex justify-center items-center bg-gray-50">
            <img
              src={item.imageUrls?.[0]}
              className={`w-full h-full object-cover hover:scale-105 transition-transform duration-700 ${
                isViewMode !== "grid" && "md:w-[300px]"
              }`}
              alt={item.title}
            />
          </div>

          {isViewMode == "grid" && (
            <div className="absolute p-2 rounded-full bg-[#E9E9E9] text-p left-1/2 -translate-x-1/2 -bottom-3 ">
              <FaShoppingBag className=" text-xl" />
            </div>
          )}
        </div>

        <div
          className={`p-5 space-y-2 ${
            isViewMode == "list" ? "text-center md:text-left" : "text-center"
          }`}
        >
          <h1 className="text-sm font-semibold line-clamp-2 h-10 mb-2 text-black/70">
            {item.category}
          </h1>
          <div
            className={`flex justify-center gap-1 items-center ${
              isViewMode == "list"
                ? "justify-center md:justify-start"
                : "justify-center"
            }`}
          >
            <Rating
              emptySymbol={<IoIosStarOutline />}
              fullSymbol={<IoMdStar />}
              readonly
              initialRating={item.rating}
            />
            <span className="text-black/70">({item.rating})</span>
          </div>
          <h2 className="text-xl line-clamp-2 h-14 font-semibold mb-2 text-black/70 font-poppins">
            {item.title}
          </h2>
          <div
            className={`flex justify-center items-center ${
              isViewMode == "list"
                ? "justify-center md:justify-start"
                : "justify-center"
            } gap-3`}
          >
            <span className="font-bold text-p text-[28px]">
              ${item.offeredPrice}
            </span>
            <del className="text-black/70 text-xl ">${item.originalPrice}</del>
          </div>
          {isViewMode == "list" && (
            <button className="btn bg-p text-white">Add to Cart</button>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCart;
