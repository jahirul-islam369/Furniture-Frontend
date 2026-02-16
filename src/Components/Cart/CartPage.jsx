import React, { useContext } from "react";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import CoverPage from "../Shared/CoverPage";
import Features from "../Shared/Features";
import { useNavigate } from "react-router";
import { CartContext } from "../Context/CartContext";
import Swal from "sweetalert2";
import axiosPublic from "../../Config/axiosPublic";
import { FaMinus, FaPlus } from "react-icons/fa";
import ScrollToTop from "../scrollTop";

const CartPage = () => {
  const navigate = useNavigate();
  const { cartState, refetch, handleUpdateQuantity, error } =
    useContext(CartContext);
  console.log(cartState);

  const SubtotalPrice = cartState?.reduce(
    (acc, item) => acc + item.productInfo.originalPrice * item.quantity,
    0,
  );

  const totalPrice = cartState?.reduce(
    (acc, item) => acc + item.productInfo.offeredPrice * item.quantity,
    0,
  );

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

  const handleQuantity = (delta, item) => {
    const currentQuantity = item.quantity;

    if (delta === "+") {
      handleUpdateQuantity(item._id, currentQuantity + 1);
    } else if (delta === "-" && currentQuantity > 1) {
      handleUpdateQuantity(item._id, currentQuantity - 1);
    }
  };
  const handleClearCart = async () => {
    if (cartState.length === 0) return;

    const swalResult = await Swal.fire({
      title: "Clear your cart?",
      text: "Are you sure you want to remove all items from your cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear all",
      cancelButtonText: "Cancel",
    });

    if (swalResult.isConfirmed) {
      try {
        Swal.fire({
          title: "Clearing cart...",
          didOpen: () => {
            Swal.showLoading();
          },
        });

        // সবগুলো ডিলিট করার রিকোয়েস্ট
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

        refetch(); // কার্ট ডাটা রিফ্রেশ করা
      } catch (error) {
        console.error(error);
        Swal.fire("Error", "Could not clear the cart!", "error");
      }
    }
  };

  return (
    <div className="">
      <CoverPage title={"Cart"} subTitle1={"Home"} subTitle2={"Cart"} />
      <ScrollToTop />
      <div className="max-w-7xl mx-auto px-4 py-12 font-sans">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Side: Product Table */}
          <div className="lg:w-2/3">
            {/* Professional Header with Clear All Button */}
            <div className="flex justify-between items-center mb-6 px-2">
              <h3 className="text-xl font-bold text-black flex items-center gap-2">
                Shopping Items
                <span className="bg-[#F9F1E7] text-[#B88E2F] text-sm px-3 py-1 rounded-full">
                  {cartState?.length || 0}
                </span>
              </h3>

              {cartState?.length > 0 && (
                <button
                  onClick={handleClearCart}
                  className="flex items-center gap-2 text-red-500 hover:text-red-700 font-semibold transition-all group"
                >
                  <Trash2
                    size={18}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span className="border-b border-transparent group-hover:border-red-700">
                    Clear Shopping Cart
                  </span>
                </button>
              )}
            </div>

            {/* Table Area */}
            <div className="h-[600px] overflow-auto scrollbar-hide border border-gray-100 rounded-2xl shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#F9F1E7] text-black sticky top-0 z-20">
                  <tr>
                    <th className="py-5 px-8 font-semibold">Product</th>
                    <th className="py-5 font-semibold text-center">Price</th>
                    <th className="py-5 font-semibold text-center">Quantity</th>
                    <th className="py-5 font-semibold text-center">Subtotal</th>
                    <th className="py-5 px-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {cartState?.length > 0 ? (
                    cartState.map((item) => (
                      <tr
                        key={item._id}
                        className="hover:bg-gray-50/50 transition-colors"
                      >
                        <td className="flex items-center gap-6 py-6 px-8">
                          <div className="bg-[#F9F1E7] rounded-xl w-20 h-20 flex-shrink-0 overflow-hidden">
                            <img
                              src={item.productInfo.imageUrls[0]}
                              alt={item.productInfo.title}
                              className="w-full h-full object-cover mix-blend-multiply"
                            />
                          </div>
                          <span className="text-gray-700 font-medium">
                            {item.productInfo.title}
                          </span>
                        </td>
                        <td className="text-center text-gray-600 font-medium">
                          USD. {item.productInfo.offeredPrice.toLocaleString()}
                        </td>

                        <td className="text-center">
                          <div className="inline-flex items-center border border-gray-200 rounded-lg p-1">
                            <button
                              onClick={() => handleQuantity("-", item)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-md transition-colors"
                              disabled={item.quantity <= 1}
                            >
                              <FaMinus
                                size={12}
                                className={
                                  item.quantity <= 1
                                    ? "text-gray-300"
                                    : "text-black"
                                }
                              />
                            </button>
                            <span className="w-10 font-bold text-black">
                              {item?.quantity}
                            </span>
                            <button
                              onClick={() => handleQuantity("+", item)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-md transition-colors"
                            >
                              <FaPlus size={12} className="text-black" />
                            </button>
                          </div>
                        </td>

                        <td className="text-center text-black font-bold">
                          USD.{" "}
                          {(
                            item.productInfo.offeredPrice * item.quantity
                          ).toLocaleString()}
                        </td>
                        <td className="text-right px-8">
                          <button
                            onClick={() => handleDeleteCart(item._id)}
                            className="text-[#B88E2F] hover:text-red-500 transition-all p-2 hover:bg-red-50 rounded-full"
                          >
                            <Trash2 size={20} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="py-32 text-center">
                        <div className="flex flex-col items-center gap-4">
                          <div className="bg-gray-50 p-6 rounded-full">
                            <ShoppingCart size={48} className="text-gray-200" />
                          </div>
                          <p className="text-gray-500 text-lg font-medium">
                            Your cart is currently empty.
                          </p>
                          <button
                            onClick={() => navigate("/shop")}
                            className="flex items-center gap-2 bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition-all"
                          >
                            <ArrowLeft size={18} />
                            Return to Shop
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Side: Cart Totals */}
          <div className="lg:w-1/3">
            <div className="bg-[#F9F1E7] p-8 md:p-12 rounded-2xl flex flex-col items-center shadow-sm">
              <h2 className="text-3xl font-bold text-black mb-10">
                Cart Totals
              </h2>

              <div className="w-full space-y-6 mb-10">
                <div className="flex justify-between items-center px-2">
                  <span className="font-semibold text-black">Subtotal</span>
                  <span className="text-gray-500 font-medium">
                    USD. {SubtotalPrice?.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center px-2 border-t border-gray-200 pt-6">
                  <span className="font-bold text-black text-lg">Total</span>
                  <span className="text-[#B88E2F] text-2xl font-bold">
                    USD. {totalPrice?.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate("/checkOutPage")}
                disabled={cartState?.length === 0}
                className={`w-full border border-black text-black py-4 rounded-xl text-lg font-semibold transition-all 
                  ${cartState?.length === 0 ? "opacity-50 cursor-not-allowed" : "hover:bg-black hover:text-white active:scale-95"}`}
              >
                Check Out
              </button>
            </div>
          </div>
        </div>
      </div>

      <Features />
    </div>
  );
};

export default CartPage;
