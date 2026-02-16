import React, { useContext, useState } from "react";
import { Trash2, ShoppingCart } from "lucide-react";
import { WishlistContext } from "../Context/WishlishContext";
import Swal from "sweetalert2";
import axiosPublic from "../../Config/axiosPublic";
import { CartContext } from "../Context/CartContext";
import { AuthContext } from "../Context/AuthContext";

const WishlistItem = ({ item }) => {
  const { refetch } = useContext(WishlistContext);
  const { refetch: cartRefetch } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const { user } = useContext(AuthContext);

  const handleDeleteWishlist = async (id) => {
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
        const result = await axiosPublic.delete(`/wishlist/${id}`);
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

  const handleAddToCart = async (pID) => {
    if (!pID) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Product not loaded yet. Please try again.",
      });
      return;
    }
    if (user?.email) {
      try {
        const result = await axiosPublic.post("/cart", {
          productID: pID,
          email: user.email,
          quantity,
        });
        // console.log(result.data);
        if (result.data?.error) {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: result.data.error,
            footer: '<a href="/cartPage">view Cart</a>',
          });
        }
        if (result.data?.insertedId) {
          const deleteRes = await axiosPublic.delete(`/wishlist/${item._id}`);
          if (deleteRes.data?.deletedCount > 0) {
            Swal.fire({
              title: "Success",
              text: "Product added to cart & removed from wishlist!",
              icon: "success",
              timer: 2000, // ২ সেকেন্ড পর অটো বন্ধ হয়ে যাবে
              showConfirmButton: false,
            });
            // Swal.fire({
            //   title: "Success",
            //   text: "Product Added To cart !",
            //   icon: "success",
            //   footer: '<a href="/cartPage">view Cart</a>',
            // });
          }
          cartRefetch();
          refetch();
        }
      } catch (error) {
        // console.log(error);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: error.message,
          footer: '<a href="/cartPage">view Cart</a>',
        });
      }
    } else {
      const modal = document.getElementById("auth_modal");
      if (modal) {
        modal.showModal();
      }
    }
  };

  return (
    <tr className="hover:bg-gray-50/50 transition-colors group">
      <td className="py-5 px-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shrink-0">
            <img
              src={item.productInfo.imageUrls[0]}
              alt={item.productInfo.title}
              className="w-full h-full object-cover z-40 group-hover:scale-110 duration-500"
            />
          </div>
          <div>
            <h4 className="font-bold text-slate-800 hover:text-blue-600 cursor-pointer transition-colors">
              {item.productInfo.title}
            </h4>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">
              {item.productInfo.category}
            </p>
          </div>
        </div>
      </td>

      <td className="py-5 px-6 text-center">
        <span className="font-bold text-slate-800">
          ${item.productInfo.offeredPrice}
        </span>
      </td>

      <td className="py-5 px-6 text-center">
        <span className="badge badge-success badge-soft text-xs font-bold py-3 px-4 rounded-full">
          In Stock
        </span>
      </td>

      <td className="py-5 px-6">
        <div className="flex items-center justify-end gap-3">
          <button
            className="btn btn-circle btn-ghost btn-sm text-gray-400 hover:text-red-500 transition-colors"
            title="Remove"
            onClick={() => handleDeleteWishlist(item._id)}
          >
            <Trash2 size={20} />
          </button>
          <button
            onClick={() => handleAddToCart(item.productInfo._id)}
            className="btn btn-primary btn-sm rounded-lg flex items-center gap-2 px-4"
          >
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </td>
    </tr>
  );
};

export default WishlistItem;
