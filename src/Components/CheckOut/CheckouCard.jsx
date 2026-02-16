import React from "react";
import { GoStar, GoStarFill } from "react-icons/go";
import { RxCross2 } from "react-icons/rx";
import Rating from "react-rating";

const CheckoutCard = ({ item }) => {
  return (
    <div className="flex gap-4 relative">
      <img
        className="w-28 h-28 object-cover "
        src={item?.productInfo?.imageUrls?.[0]}
        alt=""
      />
      <div className="space-y-2">
        <h2 className="text-xl font-semibold ">{item?.productInfo?.title}</h2>
        <Rating
          emptySymbol={<GoStar className="text-xl text-p" />}
          fullSymbol={<GoStarFill className="text-xl text-p" />}
          initialRating={4}
          readonly
        />
        <div className="space-x-3">
          <span className="font-bold text-p text-lg">
            {" "}
            ${item?.productInfo?.offeredPrice}
          </span>
          <del className=" text-black/70  ">
            ${item?.productInfo?.originalPrice}
          </del>
        </div>
      </div>

      <p className="absolute flex gap-1 bg-p  p-2 py-1 text-white font-bold text-lg rounded-md items-center top-1/2 right-0 -translate-y-1/2">
        <RxCross2 /> {item?.quantity}
      </p>
    </div>
  );
};

export default CheckoutCard;
