import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { IoCartOutline, IoSearchSharp } from "react-icons/io5";
import { MdSupervisorAccount } from "react-icons/md";
import { IoMdHeartEmpty } from "react-icons/io";
import { FaUserLarge } from "react-icons/fa6";
import { RiArrowDropDownLine } from "react-icons/ri";

import logo from "../../assets/Home/Meubel House_Logos-05.svg";
import useFetch from "../../hook/useFetch";
import { CartContext } from "../Context/CartContext";
import { AuthContext } from "../Context/AuthContext";

import CartDrawer from "../Cart/CartDrawer";
import Login from "../Auth/Login";
import Signup from "../Auth/Signup";
import { AiOutlineLogin } from "react-icons/ai";
import SearchPage from "./SearchPage";
import { WishlistContext } from "../Context/WishlishContext";

export const route = [
  { name: "Home", link: "/" },
  { name: "Shop", link: "/shop" },
  { name: "About", link: "/about" },
  { name: "Blog", link: "/blog" },
  { name: "Contact", link: "/contact" },
];

// const FurniroNav = () => {
//   const [showSearch, setShowSearch] = useState(false);
//   const [isDropDownOpen, setIsDropDownOpen] = useState(false);

//   const { data: category = [] } = useFetch("category");
//   const { cartState } = useContext(CartContext);
//   const { user } = useContext(AuthContext);

//     // const [view, setView] = useState("login");

//   const wrapperRef = useRef(null);

//   //  outside click close
//   // useEffect(() => {
//   //   const handleClickOutside = (e) => {
//   //     if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
//   //       setShowSearch(false);
//   //       setIsDropDownOpen(false);
//   //     }
//   //   };
//   //   document.addEventListener("mousedown", handleClickOutside);
//   //   return () => document.removeEventListener("mousedown", handleClickOutside);
//   // }, []);

//   return (
//     <>
//       {/* ================= NAVBAR ================= */}
//       <div className="flex justify-between items-center px-15 py-8 shadow-sm bg-white relative z-50">
//         {/* LOGO */}
//         <div className="flex gap-2 items-center">
//           <Link to={"/"}>
//             {" "}
//             <img src={logo} alt="logo" />
//           </Link>
//           <Link to={"/"}>
//             <h1 className="capitalize font-bold font-serif text-4xl">
//               Furniro
//             </h1>
//           </Link>
//         </div>

//         {/* MENU */}
//         <ul className="flex gap-9">
//           {route.map((item, index) => (
//             <NavLink
//               key={index}
//               to={item.link}
//               className={({ isActive }) =>
//                 isActive
//                   ? "text-primary font-semibold"
//                   : "hover:scale-110 duration-300"
//               }
//             >
//               {item.name}
//             </NavLink>
//           ))}
//         </ul>

//         {/* ICONS */}
//         <ul className="flex gap-4 text-3xl items-center">
//           {user?.email ? (
//             <>
//               <Link to="/user/myOrder">
//                 <MdSupervisorAccount />
//               </Link>

//               {/* SEARCH ICON */}
//               {/* <li
//                 className="cursor-pointer"
//                 onClick={() => {
//                   setShowSearch((prev) => !prev);
//                   setIsDropDownOpen(false);
//                 }}
//               >
//                 <IoSearchSharp />
//               </li> */}

//               {/* Open the modal using document.getElementById('ID').showModal() method */}
//               <button
//                 className=""
//                 onClick={() =>
//                   document.getElementById("my_modal_2").showModal()
//                 }
//               >
//                 <IoSearchSharp />
//               </button>
//               <dialog id="my_modal_2" className="modal">
//                 <div className="modal-box">
//                   <SearchPage/>
//                 </div>
//                 <form method="dialog" className="modal-backdrop">
//                   <button>close</button>
//                 </form>
//               </dialog>

//               <Link to="/wishlist">
//                 <IoMdHeartEmpty />
//               </Link>

//               <div className="drawer drawer-end">
//                 <input
//                   id="my-drawer-5"
//                   type="checkbox"
//                   className="drawer-toggle"
//                 />

//                 {/* Cart Icon */}
//                 <div className="drawer-content">
//                   <label htmlFor="my-drawer-5" className="cursor-pointer">
//                     <div className="relative">
//                       <IoCartOutline size={22} />
//                       <span className="absolute -top-2 -right-2 bg-p text-white text-[10px] px-1 rounded-full">
//                         {cartState?.length || 0}
//                       </span>
//                     </div>
//                   </label>
//                 </div>

//                 {/* Drawer Side */}
//                 <div className="drawer-side z-50 transition-all duration-500">
//                   <label
//                     htmlFor="my-drawer-5"
//                     className="drawer-overlay"
//                   ></label>

//                   <CartDrawer />
//                 </div>
//               </div>
//             </>
//           ) : (
//             <div>
//               {/* Open the modal using document.getElementById('ID').showModal() method */}
//               <button
//                 onClick={() => {
//                   setView("login");
//                   document.getElementById("auth_modal").showModal();
//                 }}
//                 className="text-lg flex font-semibold items-center justify-center"
//               >
//                 <AiOutlineLogin className="font-semibold! m-1" />
//                 Login
//               </button>
//               <dialog id="auth_modal" className="modal modal-middle">
//                 <div className="modal-box w-full max-w-2xl p-0">
//                   {view === "login" ? (
//                     <Login switchToSignup={() => setView("signup")} />
//                   ) : (
//                     <Signup switchToLogin={() => setView("login")} />
//                   )}
//                 </div>

//                 <form method="dialog" className="modal-backdrop">
//                   <button>close</button>
//                 </form>
//               </dialog>
//             </div>
//           )}
//         </ul>
//       </div>

//       {/* ================= UNDER NAV SEARCH ================= */}

//       <div
//         ref={wrapperRef}
//         className={`w-full bg-[#F7F7F7] transition-all duration-500 overflow-hidden
//         ${showSearch ? "max-h-[250px] py-4 overflow-visible" : "max-h-0 py-0"}
//         `}
//       >
//         <div className="flex justify-center">
//           <div className="flex w-[550px] relative">
//             {/* SEARCH INPUT */}
//             <input
//               type="text"
//               placeholder="Search For Items"
//               className="border flex-1 rounded-l-md focus:border-2 border-[#64B496] focus:outline-[#64B496] p-2"
//             />

//             {/* CATEGORY DROPDOWN */}
//             <div className="relative">
//               <div
//                 className="flex p-2 border-y border-[#64B496] items-center gap-2 cursor-pointer bg-[#F7F7F7] select-none"
//                 onClick={() => setIsDropDownOpen((prev) => !prev)}
//               >
//                 All Categories
//                 <RiArrowDropDownLine
//                   className={`text-3xl transition-transform duration-300 ${
//                     isDropDownOpen ? "rotate-180" : ""
//                   }`}
//                 />
//               </div>

//               {/* DROPDOWN LIST */}
//               <div
//                 className={`absolute left-0 top-full mt-1 w-[200px] bg-[#F7F7F7] shadow-lg
//                 transition-all duration-300 overflow-auto
//                 ${
//                   isDropDownOpen
//                     ? "max-h-[300px] opacity-100"
//                     : "max-h-0 opacity-0"
//                 }
//                 `}
//               >
//                 {category.map((item) => (
//                   <div
//                     key={item._id}
//                     className="p-2 hover:bg-black/10 cursor-pointer"
//                     onClick={() => {
//                       setIsDropDownOpen(false);
//                     }}
//                   >
//                     {item.name}
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* SEARCH BUTTON */}
//             <button className="btn border-[#64B496] rounded-l-none m-0 h-auto text-white bg-p text-2xl">
//               <IoSearchSharp />
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };
// export default FurniroNav;

// ... (imports remain the same)

const FurniroNav = () => {
  const [view, setView] = useState("login"); // Added state for Auth Modal
  const { data: category = [] } = useFetch("category");
  const { cartState } = useContext(CartContext);
  const { wishlistState } = useContext(WishlistContext);
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    // ১. অত্যন্ত সাবধানে স্টেট চেক করুন
    const stateData = location.state;

    if (stateData && stateData.showModal) {
      const modal = document.getElementById("auth_modal");
      if (modal) {
        setView("login");
        modal.showModal();

        // ২. স্টেট ক্লিয়ার করার জন্য navigate করুন
        // এখানে state: null দিলে 'Location object could not be cloned' এরর আসার কোনো সুযোগ নেই
        navigate("/", { replace: true, state: null });
      }
    }
  }, [location.state, navigate]);

  return (
    <>
      <div className="flex justify-between items-center px-15 py-8 shadow-sm bg-white relative z-50">
        {/* LOGO */}
        <div className="flex gap-2 items-center">
          <Link to={"/"}>
            <img src={logo} alt="logo" />
          </Link>
          <Link to={"/"}>
            <h1 className="capitalize font-bold font-serif text-4xl text-black">
              Furniro
            </h1>
          </Link>
        </div>

        {/* MENU */}
        <ul className="flex gap-9">
          {route.map((item, index) => (
            <NavLink
              key={index}
              to={item.link}
              className={({ isActive }) =>
                isActive ? "text-p font-semibold" : "hover:text-p duration-300"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </ul>

        {/* ICONS */}
        <div className="flex gap-6 text-2xl items-center">
          {user?.email ? (
            <>
              <Link title="Profile" to="/user/myOrder">
                <MdSupervisorAccount size={28} />
              </Link>

              {/* SEARCH MODAL TRIGGER */}
              <button
                title="Search"
                onClick={() =>
                  document.getElementById("search_modal").showModal()
                }
                className="hover:text-[#B88E2F] transition-colors"
              >
                <IoSearchSharp size={28} />
              </button>

              <div className="cursor-pointer relative">
                <Link title="Wishlist" to="/wishlist">
                  <IoMdHeartEmpty size={28} />
                  {wishlistState?.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#B88E2F] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                      {wishlistState.length}
                    </span>
                  )}
                </Link>
              </div>

              {/* CART DRAWER */}
              <div className="drawer drawer-end w-auto">
                <input
                  id="my-drawer-5"
                  type="checkbox"
                  className="drawer-toggle"
                  checked={isDrawerOpen}
                  onChange={(e) => setIsDrawerOpen(e.target.checked)}
                />
                <div className="drawer-content">
                  <label
                    // htmlFor="my-drawer-5"
                    className="cursor-pointer relative"
                    onClick={() => setIsDrawerOpen(true)}
                  >
                    <IoCartOutline size={28} />
                    {cartState?.length > 0 && (
                      <span className="absolute -top-2 -right-2 bg-[#B88E2F] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                        {cartState.length}
                      </span>
                    )}
                  </label>
                </div>
                <div className="drawer-side z-50">
                  <label
                    // htmlFor="my-drawer-5"
                    className="drawer-overlay"
                    onClick={() => setIsDrawerOpen(false)}
                  ></label>
                  <CartDrawer closeDrawer={() => setIsDrawerOpen(false)} />
                </div>
              </div>
            </>
          ) : (
            <button
              onClick={() => {
                setView("login");
                document.getElementById("auth_modal").showModal();
              }}
              className="text-lg flex font-semibold items-center bg-black text-white px-5 py-2 rounded-md hover:bg-gray-800 transition-all"
            >
              <AiOutlineLogin className="mr-2" /> Login
            </button>
          )}
        </div>
      </div>

      {/* SEARCH MODAL */}
      <dialog id="search_modal" className="modal">
        <div className="modal-box max-w-3xl  p-0 flex flex-col overflow-y-auto h-[80vh]">
          {/* ক্লোজ বাটন */}
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-4 top-4 z-50">
              ✕
            </button>
          </form>

          {/* সার্চ পেজ কম্পোনেন্ট */}
          <div className="flex-1 overflow-y-auto">
            <SearchPage />
          </div>
        </div>
        <form
          method="dialog"
          className="modal-backdrop bg-black/40 backdrop-blur-sm"
        >
          <button>close</button>
        </form>
      </dialog>

      {/* AUTH MODAL */}
      <dialog id="auth_modal" className="modal">
        <div className="modal-box w-full max-w-2xl p-0  no-scrollbar overflow-y-auto max-h-[90vh]">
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
      </dialog>
    </>
  );
};

export default FurniroNav;
