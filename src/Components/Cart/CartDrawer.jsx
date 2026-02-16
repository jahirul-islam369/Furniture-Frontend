import React, { useContext, useMemo } from "react"; // useState এর বদলে useMemo ব্যবহার করা ভালো
import { X, ShoppingBag, XCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { CartContext } from "../Context/CartContext";
import Swal from "sweetalert2";
import axiosPublic from "../../Config/axiosPublic";

const CartDrawer = ({ closeDrawer }) => {
  const { cartState, refetch, handleUpdateQuantity, error } =
    useContext(CartContext);
  const navigate = useNavigate();

  const handleNavigateAndClose = (path) => {
    closeDrawer(); // রিয়্যাক্ট স্টেট বন্ধ করবে
    navigate(path); // তারপর নেভিগেট করবে
  };

  // ১. সাবটোটাল ক্যালকুলেট করার সঠিক নিয়ম (useMemo ব্যবহার করা হয়েছে পারফরম্যান্সের জন্য)
  const subtotal = useMemo(() => {
    if (!cartState) return 0;
    return cartState.reduce((acc, item) => {
      const price = parseFloat(item.productInfo.originalPrice) || 0;
      const quantity = item.quantity || 1;
      return acc + price * quantity;
    }, 0);
  }, [cartState]);
  console.log(cartState);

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
    <div className="h-full w-120 bg-white p-6 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">Shopping Cart</h2>

        <button
          onClick={closeDrawer}
          className="hover:rotate-90 duration-300 p-1"
        >
          <X className="w-6 h-6 text-gray-500" />
        </button>
      </div>

      <div className="h-px bg-gray-200 mb-8" />

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto space-y-8">
        {cartState?.map((item) => (
          <div key={item._id} className="flex justify-between items-center">
            <div className="flex gap-4">
              <div className="w-[60px] h-[60px] rounded-xl overflow-hidden bg-[#F9F1E7]">
                <img
                  src={item.productInfo.imageUrls?.[0]}
                  alt={item.productInfo.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="text-xl">{item.productInfo.title}</h3>
                <div className="text-sm flex gap-3">
                  <span>{item.quantity}</span>
                  <span>x</span>
                  {/* এখানে প্রতি আইটেমের একক দাম দেখানো হচ্ছে */}
                  <span className="text-[#B88E2F]">
                    USD.{" "}
                    {parseFloat(item.productInfo.offeredPrice).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <button onClick={() => handleDeleteCart(item._id)}>
              <XCircle className="text-gray-300  hover:text-red-500" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="pt-6">
        <div className="flex justify-between mb-6">
          <span>Subtotal</span>
          {/* ফাইনাল সাবটোটাল এখানে দেখানো হচ্ছে */}
          <span className="text-[#B88E2F] font-semibold">
            USD. {subtotal.toLocaleString()}
          </span>
        </div>

        <div className="h-px bg-gray-200 mb-6" />

        <div className="flex gap-3">
          <button
            
            onClick={() => handleNavigateAndClose("/cartPage")}
            className="flex-1 border border-black rounded-full py-2 text-xs hover:bg-black hover:text-white"
          >
            Cart
          </button>
          <button
            onClick={() => handleNavigateAndClose("/checkoutPage")}
            className="flex-1 border border-black rounded-full py-2 text-xs hover:bg-black hover:text-white"
          >
            Checkout
          </button>
          <button
            onClick={() => handleNavigateAndClose("/comparisonPage")}
            className="flex-1 border border-black rounded-full py-2 text-xs hover:bg-black hover:text-white"
          >
            Comparison
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
