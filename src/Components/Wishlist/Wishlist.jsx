import React, { useContext } from "react";
import ProductData from "../../Data/ProductData"; // আপনার ডাটা সোর্স
import WishlistItem from "./WishlistItem";
import { Link } from "react-router";
import { ShoppingCart, ArrowLeft, HeartOff, Trash2 } from "lucide-react";
import { AuthContext } from "../Context/AuthContext";
import PageName from "../Shared/PageName";
import ScrollToTop from "../scrollTop";
import { WishlistContext } from "../Context/WishlishContext";
import { CartContext } from "../Context/CartContext";
import Swal from "sweetalert2";
import axiosPublic from "../../Config/axiosPublic";


const Wishlist = () => {
  const { wishlistState, refetch: wishlistRefetch } =
    useContext(WishlistContext);
  const { user } = useContext(AuthContext);
  const { refetch: cartRefetch } = useContext(CartContext);

  // ধরুন উইশলিস্ট খালি কি না তা চেক করার জন্য
  const hasItems = wishlistState && wishlistState.length > 0;

  const handleMoveAllToCart = async () => {
    if (!user?.email) {
      Swal.fire("Error", "Please login first!", "error");
      return;
    }

    try {
      Swal.fire({
        title: "Moving items...",
        didOpen: () => {
          Swal.showLoading();
        },
      });

   
      const cartPromises = wishlistState.map((item) =>
        axiosPublic.post("/cart", {
          productID: item.productInfo._id,
          email: user.email,
          quantity: 1,
        }),
      );

      await Promise.all(cartPromises);

      const deletePromises = wishlistState.map((item) =>
        axiosPublic.delete(`/wishlist/${item._id}`),
      );
      await Promise.all(deletePromises);

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "All items moved to cart successfully.",
        timer: 2000,
        showConfirmButton: false,
      });

      cartRefetch(); 
      wishlistRefetch();
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Something went wrong while moving items!", "error");
    }
  };
  const handleClearAllWishlist = async () => {
    if (wishlistState.length === 0) return;

    const swalResult = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to remove all items from your wishlist?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#64748b",
      confirmButtonText: "Yes, clear it!",
      cancelButtonText: "No, keep them",
    });

    if (swalResult.isConfirmed) {
      try {
        Swal.fire({
          title: "Clearing wishlist...",
          didOpen: () => {
            Swal.showLoading();
          },
        });

        const deletePromises = wishlistState.map((item) =>
          axiosPublic.delete(`/wishlist/${item._id}`),
        );

        await Promise.all(deletePromises);

        Swal.fire({
          icon: "success",
          title: "Cleared!",
          text: "Your wishlist has been cleared.",
          timer: 1500,
          showConfirmButton: false,
        });

        wishlistRefetch();
      } catch (error) {
        console.error(error);
        Swal.fire("Error", "Could not clear wishlist!", "error");
      }
    }
  };
  return (
    <>
      <ScrollToTop />
     
      <div className="max-w-5xl mx-auto mb-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
              My Wishlist
            </h2>
            <p className="text-gray-500 mt-1">
              You have {wishlistState.length} items saved in your wishlist.
            </p>
          </div>
          <Link
            to="/shop"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </Link>
        </div>

        {!hasItems ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <div className="bg-gray-50 p-6 rounded-full mb-4">
              <HeartOff size={48} className="text-gray-300" />
            </div>
            <h3 className="text-xl font-semibold text-slate-700">
              Your wishlist is empty
            </h3>
            <p className="text-gray-500 mb-6">
              Looks like you haven't added any furniture to your wishlist yet.
            </p>
            <Link
              to="/shop"
              className="btn bg-slate-900 text-white hover:bg-slate-800 px-8 rounded-xl"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          /* Wishlist Content */
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-auto max-h-[400px] scrollbar-hide">
              <table className="table w-full border-collapse ">
                {/* head */}
                <thead className="bg-gray-50 z-45 border-b border-gray-100 sticky top-0">
                  <tr className="text-slate-600 uppercase text-xs tracking-wider">
                    <th className="py-5 px-6 font-semibold">Product Details</th>
                    <th className="py-5 px-6 font-semibold text-center">
                      Unit Price
                    </th>
                    <th className="py-5 px-6 font-semibold text-center">
                      Stock Status
                    </th>
                    <th className="py-5 px-6 font-semibold text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {wishlistState.map((item, index) => (
                    <WishlistItem key={index} item={item} />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer Actions */}
            {/* Footer Actions */}
            <div className="p-6 bg-gray-50/50 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-gray-100">
              <p className="text-sm text-gray-500 italic max-w-md">
                * Furniture prices are subject to change based on custom
                materials and seasonal offers.
              </p>

              <div className="flex items-center gap-3 w-full md:w-auto">
                {/* Clear All Button - Outline Style */}
                <button
                  onClick={handleClearAllWishlist}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 border border-red-200 text-red-600 bg-white hover:bg-red-50 rounded-xl font-semibold transition-all duration-300 active:scale-95"
                >
                  <Trash2 size={18} />
                  Clear All
                </button>

                {/* Move All to Cart Button - Primary Style */}
                <button
                  onClick={handleMoveAllToCart}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3 bg-slate-900 text-white hover:bg-slate-800 rounded-xl font-semibold transition-all duration-300 active:scale-95 shadow-lg shadow-slate-200"
                >
                  <ShoppingCart size={18} />
                  Move All to Cart
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;
