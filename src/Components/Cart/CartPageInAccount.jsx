import React, { useContext } from "react";
import {
  Trash2,
  ShoppingBag,
  ArrowLeft,
  Minus,
  Plus,
  RefreshCw,
} from "lucide-react";
import { useNavigate, Link } from "react-router";
import { CartContext } from "../Context/CartContext";
import Swal from "sweetalert2";
import axiosPublic from "../../Config/axiosPublic";

const CartPageInAccount = () => {
  const navigate = useNavigate();
  const { cartState, refetch, handleUpdateQuantity } = useContext(CartContext);

  // Calculations
  const subtotalMRP = cartState?.reduce(
    (acc, item) => acc + item.productInfo.originalPrice * item.quantity,
    0,
  );

  const totalOfferedPrice = cartState?.reduce(
    (acc, item) => acc + item.productInfo.offeredPrice * item.quantity,
    0,
  );

  const totalSavings = subtotalMRP - totalOfferedPrice;

  // Single Item Delete
  const handleDeleteCart = async (id) => {
    const swalResult = await Swal.fire({
      title: "Remove item?",
      text: "Do you want to remove this furniture from your cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#000",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
    });

    if (swalResult?.isConfirmed) {
      try {
        const result = await axiosPublic.delete(`/cart/${id}`);
        if (result.data?.deletedCount > 0) {
          refetch();
          Swal.fire("Removed!", "Item has been removed.", "success");
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  // Clear All Cart Functionality
  const handleClearAllCart = async () => {
    if (!cartState || cartState.length === 0) return;

    const swalResult = await Swal.fire({
      title: "Clear entire cart?",
      text: "This will remove all items from your shopping cart.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all!",
      cancelButtonText: "Cancel",
    });

    if (swalResult.isConfirmed) {
      try {
        Swal.fire({
          title: "Clearing cart...",
          didOpen: () => Swal.showLoading(),
        });

        // Promise.all ব্যবহার করে সব ডিলিট করা
        const deletePromises = cartState.map((item) =>
          axiosPublic.delete(`/cart/${item._id}`),
        );
        await Promise.all(deletePromises);

        Swal.fire({
          icon: "success",
          title: "Cleared!",
          text: "Your cart is now empty.",
          timer: 1500,
          showConfirmButton: false,
        });
        refetch();
      } catch (error) {
        console.error(error);
        Swal.fire("Error", "Could not clear cart!", "error");
      }
    }
  };

  const handleQuantity = (delta, item) => {
    if (delta === "+") {
      handleUpdateQuantity(item._id, item.quantity + 1);
    } else if (delta === "-" && item.quantity > 1) {
      handleUpdateQuantity(item._id, item.quantity - 1);
    }
  };

  if (!cartState || cartState.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="bg-gray-50 p-8 rounded-full mb-6">
          <ShoppingBag size={64} className="text-gray-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
        <p className="text-gray-500 mt-2 mb-8 text-center">
          Looks like you haven't added any furniture yet.
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="btn bg-black text-white hover:bg-gray-800 px-10 rounded-full flex items-center gap-2"
        >
          <ArrowLeft size={18} /> Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-2">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <Link
              to="/shop"
              className="text-sm font-medium text-gray-500 hover:text-black flex items-center gap-2 mb-2 transition-colors"
            >
              <ArrowLeft size={14} /> Continue Shopping
            </Link>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
              Shopping Cart{" "}
              <span className="text-gray-400 font-light text-2xl">
                ({cartState.length})
              </span>
            </h1>
          </div>

          {/* Professional Clear All Button */}
          <button
            onClick={handleClearAllCart}
            className="flex items-center gap-2 text-red-500 hover:text-white border border-red-200 hover:bg-red-500 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 active:scale-95 bg-white shadow-sm"
          >
            <RefreshCw size={16} />
            Clear All Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Product List */}
          <div className="lg:col-span-2 space-y-4">
            {/* Desktop Table Header */}
            <div className="hidden md:grid grid-cols-5 bg-white p-5 rounded-xl shadow-sm border border-gray-100 font-semibold text-gray-500 mb-2 uppercase text-xs tracking-wider">
              <div className="col-span-2">Product Details</div>
              <div className="text-center">Price</div>
              <div className="text-center">Quantity</div>
              <div className="text-right">Subtotal</div>
            </div>

            {cartState.map((item) => (
              <div
                key={item._id}
                className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md group"
              >
                <div className="flex flex-col md:grid md:grid-cols-5 items-center gap-6">
                  {/* Image & Title */}
                  <div className="col-span-2 flex items-center gap-5 w-full">
                    <div className="w-24 h-24 rounded-xl bg-gray-50 overflow-hidden border border-gray-100 shrink-0">
                      <img
                        src={item.productInfo.imageUrls[0]}
                        alt={item.productInfo.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 leading-tight text-lg">
                        {item.productInfo.title}
                      </h3>
                      <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-semibold">
                        SKU: {item.productInfo._id.slice(-6)}
                      </p>
                      <button
                        onClick={() => handleDeleteCart(item._id)}
                        className="text-red-400 hover:text-red-600 flex items-center gap-1 text-xs mt-3 md:hidden font-medium"
                      >
                        <Trash2 size={14} /> Remove Item
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-center">
                    <span className="md:hidden text-gray-400 text-xs block mb-1">
                      Unit Price
                    </span>
                    <span className="font-bold text-gray-700">
                      ${item.productInfo.offeredPrice.toLocaleString()}
                    </span>
                  </div>

                  {/* Quantity Controller */}
                  <div className="flex justify-center">
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                      <button
                        onClick={() => handleQuantity("-", item)}
                        className="p-2.5 hover:bg-gray-50 text-gray-500 transition-colors disabled:opacity-30"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-gray-800 text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantity("+", item)}
                        className="p-2.5 hover:bg-gray-50 text-gray-500 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal & Delete */}
                  <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-6">
                    <div className="text-right">
                      <span className="md:hidden text-gray-400 text-xs block mb-1">
                        Total
                      </span>
                      <span className="font-black text-black text-xl">
                        $
                        {(
                          item.productInfo.offeredPrice * item.quantity
                        ).toLocaleString()}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeleteCart(item._id)}
                      className="hidden md:flex items-center justify-center bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all p-2.5 rounded-xl border border-transparent hover:border-red-100"
                      title="Remove from cart"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 sticky top-32">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-4">
                Order Summary
              </h2>

              <div className="space-y-5 mb-10">
                <div className="flex justify-between text-gray-500 font-medium">
                  <span>Subtotal (MRP)</span>
                  <span className="line-through text-gray-400">
                    ${subtotalMRP.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-gray-700 font-semibold">
                  <span>Discounted Price</span>
                  <span>${totalOfferedPrice.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-emerald-600 text-sm font-bold bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/50">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    Your Total Savings
                  </div>
                  <span>- ${totalSavings.toLocaleString()}</span>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">
                      Total Payable
                    </span>
                    <span className="text-3xl font-black text-black">
                      ${totalOfferedPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate("/checkOutPage")}
                className="w-full bg-black text-white py-2 rounded-2xl font-bold text-md hover:bg-gray-800 transition-all active:scale-[0.98] shadow-2xl shadow-gray-300 flex items-center justify-center gap-1 group"
              >
                Proceed to Checkout
                <ArrowLeft
                  className="rotate-180 group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </button>

              <div className="mt-8 grid grid-cols-2 gap-4 text-center">
                <div className="bg-gray-50 p-3 rounded-xl">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">
                    Secure Payment
                  </p>
                </div>
                <div className="bg-gray-50 p-3 rounded-xl">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">
                    Easy Returns
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPageInAccount;
