import React, { useContext, useEffect } from "react";
import CartItem from "./CartItem";
import { Link } from "react-router";
import Title from "../Shared/Title";
import useFetch from "../../hook/useFetch";
import ProductCart from "../Shared/ProductCart";
import { AuthContext } from "../Context/AuthContext";
import { CartContext } from "../Context/CartContext";
import axiosPublic from "../../Config/axiosPublic";
import Swal from "sweetalert2";
import { MdDelete } from "react-icons/md";

const Cart = () => {
  // const { user } = useContext(AuthContext);
  // console.log(user)
  // const { data: cart, refetch } = useFetch(`cart/${user?.email}`);
  const { data: ProductData } = useFetch("product");
  const { cartState, refetch, handleUpdateQuantity ,error} = useContext(CartContext);


  if (error?.includes("NO Token Found")) {
    return (
      
      <div className="py-20 text-center flex flex-col items-center mt-26">
        <p>Session Expired. Please Login To Continue.</p>
        <Link to="/login">
          <button className="bg-primary btn btn-primary my-4 text-lg text-white">
            Go to Login
          </button>
        </Link>
      </div>
    );
  }

  // useEffect(()=>{
  //   refetch()
  // },[user])

  // console.log(cart)

    const handleDeleteAll = () => {
      try {
        Swal.fire({
          title: "Are you sure?",
          text: "You won't be able to revert this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
          confirmButtonText: "Yes, delete it!",
        }).then((result) => {
          if (result.isConfirmed) {
            axiosPublic.delete("/cart").then((res) => {
              if (res?.data?.deletedCount > 0) {
                refetch();
                Swal.fire({
                  title: "Deleted!",
                  text: "Your file has been deleted.",
                  icon: "success",
                });
              }
            });
          }
        });
      } catch (error) {
        console.log(error);
      }
    };


  return (
    <div className="container mx-auto py-5">
      <div className="overflow-x-auto">
        {/* head */}
        <table className="table bg-[#F7f7f7] min-w-[700px]">
          <thead className="bg-[#E9E9E9]">
            <tr className="text-lg">
              <th>Product</th>
              <th> Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {/* row-1 */}
            {cartState?.map((item, index) => (
              <CartItem
                key={index}
                item={item}
                refetch={refetch}
                handleUpdateQuantity={handleUpdateQuantity}
              />
            ))}
          </tbody>
        </table>

        <div className="flex justify-between my-2 text-lg min-w-[700px]">
          <Link to={"#"} className="underline text-black/80">
            Continue Shopping
          </Link>

          <div className="flex gap-5">
            <button
              onClick={handleDeleteAll}
              className="btn bg-red-600 text-white"
            >
              <MdDelete /> Clear Cart
            </button>
            <Link to={"/checkout"}>
              <button className="btn bg-p text-white">Checkout</button>
            </Link>
          </div>
        </div>
      </div>

     
    </div>
  );
};

export default Cart;
