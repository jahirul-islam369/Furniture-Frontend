import React from "react";
import logo from "../../assets/Home/furniro-logo.png";
import { AiOutlineMenuFold } from "react-icons/ai";
import { Link, NavLink } from "react-router";
import { IoSearchSharp, IoCloseOutline } from "react-icons/io5";
import { route } from "./FurniroNav";
import SearchPage from "./SearchPage";
import { useScrollDirection } from "../../hook/useScrollDirection";

const MobileHeader = () => {
 const scrollDirection = useScrollDirection();
  return (
    <div
      className={`lg:hidden top-0  fixed w-full z-50 bg-white shadow-sm border-b border-gray-100 ${
        scrollDirection === "down" ? "-translate-y-full" : "translate-y-0"
      } `}
    >
      {/* --- Main Top Bar --- */}
      <div className="flex items-center justify-between px-4 py-3">
        <Link
          to={"/"}
          className="flex items-center gap-2 active:scale-95 transition-transform"
        >
          <img src={logo} alt="logo" className="w-8 h-8 object-contain" />
          <h2 className="capitalize font-bold font-serif text-xl tracking-tight text-gray-800">
            Furniro
          </h2>
        </Link>

        <div className="flex items-center gap-3">
          {/* SEARCH TRIGGER */}
          <button
            title="Search"
            onClick={() =>
              document.getElementById("mobile_search_modal").showModal()
            }
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-700"
          >
            <IoSearchSharp size={24} />
          </button>

          {/* DRAWER TRIGGER */}
          <label
            htmlFor="my-drawer-1"
            className="p-2 hover:bg-gray-100 rounded-full cursor-pointer transition-colors text-gray-700"
          >
            <AiOutlineMenuFold size={26} />
          </label>
        </div>
      </div>

      {/* --- SEARCH MODAL --- */}
      <dialog
        id="mobile_search_modal"
        className="modal modal-bottom sm:modal-middle"
      >
        <div className="modal-box p-0 max-w-4xl h-[90vh] md:h-[70vh] flex flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl">
          {/* Modal Header inside box */}
          <div className="flex items-center justify-between p-4 border-b border-gray-100">
            <h3 className="font-bold text-lg">Search</h3>
            <form method="dialog">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <IoCloseOutline size={24} />
              </button>
            </form>
          </div>

          <div className="flex-1 overflow-y-auto">
            <SearchPage />
          </div>
        </div>
        <form
          method="dialog"
          className="modal-backdrop bg-black/60 backdrop-blur-sm"
        >
          <button>close</button>
        </form>
      </dialog>

      {/* --- SIDE DRAWER --- */}
      <div className="drawer drawer-start">
        <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />

        <div className="drawer-side z-[60]">
          <label htmlFor="my-drawer-1" className="drawer-overlay"></label>

          <div className="bg-white min-h-full w-72 flex flex-col shadow-2xl">
            {/* Drawer Brand Area */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <Link to={"/"}>
                <div className="flex items-center gap-2">
                  <img src={logo} alt="logo" className="w-8 h-8" />
                  <span className="font-bold text-xl font-serif">Furniro</span>
                </div>
              </Link>
              <label
                htmlFor="my-drawer-1"
                className="cursor-pointer p-1 hover:bg-gray-100 rounded-full"
              >
                <IoCloseOutline size={24} />
              </label>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col p-4 gap-2">
              {route.map((item, index) => (
                <NavLink
                  to={item.link}
                  key={index}
                  onClick={() =>
                    (document.getElementById("my-drawer-1").checked = false)
                  } // লিংকে ক্লিক করলে ড্রয়ার বন্ধ হবে
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg text-lg font-medium transition-all ${
                      isActive
                        ? "bg-p/10 text-p border-l-4 border-p"
                        : "text-gray-600 hover:bg-gray-50 hover:pl-6"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>

            {/* Footer space in drawer */}
            <div className="mt-auto p-6 border-t border-gray-50">
              <p className="text-xs text-center text-gray-400">
                © 2024 Furniro. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileHeader;
