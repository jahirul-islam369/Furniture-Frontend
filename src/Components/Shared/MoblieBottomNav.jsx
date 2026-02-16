import React, { useContext, useState } from "react";
import { FaCartShopping, FaUserLarge } from "react-icons/fa6";
import { IoMdHeart } from "react-icons/io";

import { MdHome, MdSupervisorAccount } from "react-icons/md";
import { Link } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { IoLogInOutline } from "react-icons/io5";
import { useScrollDirection } from "../../hook/useScrollDirection";
import Login from "../Auth/Login";
import Signup from "../Auth/Signup";
import { CartContext } from "../Context/CartContext";
import { WishlistContext } from "../Context/WishlishContext";

const MoblieBottomNav = () => {
  const { user } = useContext(AuthContext);
  const scrollDirection = useScrollDirection();
  const [view, setView] = useState("login");
  const { wishlistState } = useContext(WishlistContext)
  const { cartState } = useContext(CartContext);

  return (
    <>
      <ul
        className={`flex bg-white justify-between lg:hidden z-50 fixed bottom-0 text-p w-full py-3 gap-5 ${
          scrollDirection === "down" ? "translate-y-0" : "translate-y-full"
        } `}
      >
        <Link to={"/"} className="flex-1">
          <li className="flex flex-col items-center gap-1">
            {" "}
            <MdHome className="text-4xl" /> Home
          </li>
        </Link>

        {user?.email ? (
          <Link to={"/user/myOrder"} className="flex-1">
            <li className="flex flex-col items-center gap-1">
              {" "}
              <MdSupervisorAccount className="text-4xl" /> Account
            </li>
          </Link>
        ) : (
          <li
            onClick={() => {
              setView("login");
              document.getElementById("auth_modal2").showModal();
            }}
            className="flex flex-col items-center gap-1"
          >
            <IoLogInOutline className="text-4xl font-bold" />
            Login
          </li>
        )}

        <Link to={"/wishlist"} className="flex-1 ">
          <li className=" flex flex-1 flex-col items-center gap-1 cursor-pointer relative">
            {" "}
            <IoMdHeart className="text-4xl" /> WishList
            {wishlistState?.length > 0 && (
              <span className="absolute -top-2 right-3 bg-black text-white text-[15px] w-5 h-5 flex items-center font-semibold justify-center rounded-full p-3">
                {wishlistState.length}
              </span>
            )}
          </li>
        </Link>
        <Link to={"/cartPage"} className="flex-1 ">
          <li className="flex  flex-col items-center gap-1 cursor-pointer relative ">
            {" "}
            <FaCartShopping className="text-4xl" /> Cart
            {cartState?.length > 0 && (
              <span className="absolute -top-2 right-3 bg-black text-white text-[15px] w-5 h-5 flex items-center font-semibold justify-center rounded-full p-3">
                {cartState.length}
              </span>
            )}
          </li>
        </Link>
      </ul>

      {/* AUTH MODAL */}
      {/* <dialog id="auth_modal2" className="modal">
        <div className="modal-box w-full max-w-2xl p-0 max-h-[90vh] overflow-y-auto no-scrollbar ">
          {view === "login" ? (
            <Login switchToSignup={() => setView("signup")} />
          ) : (
            <Signup switchToLogin={() => setView("login")} />
          )}
        </div>
        <form
          method="dialog"
          className="modal-backdrop bg-black/40 backdrop-blur-sm"
        >
          <button>close</button>
        </form>
      </dialog> */}

      {/* AUTH MODAL - Mobile Optimized */}
      <dialog id="auth_modal2" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box w-full max-w-2xl p-0 bg-white sm:rounded-2xl rounded-t-[30px] max-h-[92vh] overflow-y-auto no-scrollbar relative shadow-2xl">
          {/* মোবাইল ডিভাইসের জন্য উপরে একটি ছোট 'Handle' বা বার - যা দেখতে প্রিমিয়াম লাগে */}
          <div className="flex justify-center pt-3 pb-1 sm:hidden">
            <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
          </div>

          {/* Close Button (X) - ডান কোণায় সুন্দর একটি ক্লোজ বাটন */}
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4 z-50 bg-gray-100 hover:bg-gray-200 transition-colors">
              ✕
            </button>
          </form>

          {/* Content Area */}
          <div className="px-1 pb-6">
            {view === "login" ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                <Login switchToSignup={() => setView("signup")} />
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                <Signup switchToLogin={() => setView("login")} />
              </div>
            )}
          </div>
        </div>

        {/* Backdrop: ঝাপসা ব্যাকগ্রাউন্ড যা মোডালকে আরও ফুটিয়ে তুলবে */}
        <form
          method="dialog"
          className="modal-backdrop bg-black/60 backdrop-blur-[2px] transition-all"
        >
          <button className="cursor-default">close</button>
        </form>
      </dialog>
    </>
  );
};

export default MoblieBottomNav;
