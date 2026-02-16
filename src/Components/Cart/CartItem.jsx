import React, { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import axiosPublic from "../../Config/axiosPublic";
import Swal from "sweetalert2";

const CartItem = ({ item, refetch, handleUpdateQuantity }) => {
  const quantity = item?.quantity;

  const handleQuantity = (delta) => {
    delta == "+"
      ? handleUpdateQuantity(item._id, quantity + 1)
      : quantity > 1
      ? handleUpdateQuantity(item._id, quantity - 1)
      : null;
  };

  const handleDeleteCart = async (id) => {
    try {
      const swalResult = await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      });

      if (swalResult?.isConfirmed) {
        const result = await axiosPublic.delete(`/cart/${id}`);
        console.log(result.data);
        //  2nd if ta best practic..Mind It
        if (result.data?.deletedCount > 0) {
          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
          });
          refetch();
        }
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
      });
    }
  };

  return (
    <tr>
      <th className="flex gap-2 items-center">
        <img
          src={item?.productInfo?.imageUrls?.[0]}
          alt=""
          className="w-16 h-16 object-cover"
        />
        <p>{item?.productInfo?.title}</p>
      </th>
      <td>${item?.productInfo?.offeredPrice}</td>
      <td>
        <div className="join">
          <button onClick={() => handleQuantity("+")} className="btn join-item">
            <FaPlus />{" "}
          </button>
          <button className="btn join-item">{item?.quantity}</button>
          <button onClick={() => handleQuantity("-")} className="btn join-item">
            <FaMinus />{" "}
          </button>
        </div>
      </td>
      <td>${item?.quantity * item?.productInfo?.offeredPrice}</td>
      <td>
        <div>
          <RiDeleteBin6Line
            onClick={() => handleDeleteCart(item._id)}
            className="hover:scale-[1.2] mx-4 text-2xl duration-300 cursor-pointer hover:font-bold"
          />
        </div>
      </td>
    </tr>
  );
};

export default CartItem;
