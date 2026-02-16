// import React, { useContext, useState } from "react";
// import { Link, Outlet, useNavigate } from "react-router";
// import { AuthContext } from "../Context/AuthContext";

// const UserLayout = () => {
//   const { signOutUser } = useContext(AuthContext);
//   const navigate=useNavigate()
//    const [refetch,setRefetch]=useState(false)

//   const handleLogout=async()=>{
//     try {
//       await signOutUser()
//        setRefetch(!refetch);
//       navigate("/")
      
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   return (
//     <div className="drawer drawer-open">
//       <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />
//       <div className="drawer-content p-5">
//         <Outlet />

//         <label htmlFor="my-drawer-1" className="btn lg:hidden drawer-button">
//           Open drawer
//         </label>
//       </div>
//       <div className="drawer-side">
//         <label
//           htmlFor="my-drawer-1"
//           aria-label="close sidebar"
//           className="drawer-overlay"
//         ></label>
//         <ul className="menu bg-base-200 min-h-full w-80 p-4">
//           {/* Sidebar content here */}
//           <li>
//             <Link to={"/user/myOrder"}>My Orders</Link>
//           </li>
//           <li>
//             <a>Return And Refunds</a>
//           </li>
//           <li>
//             <Link to={"/user"}>Update Profile </Link>
//           </li>
//           <li>
//             <a>WishList </a>
//           </li>
//           <li>
//             <a> Cart </a>
//           </li>
//           <li>
//             <a> Ratings & reviews</a>
//           </li>
//           <div className="mt-auto flex gap-4 justify-between font-semibold">
//             <button
//                onClick={() => {
//               navigate("/");
//             }}
//               className=" active:scale-90 duration-100 text-xl bg-white p-3"
//             >
//               Go to Home
//             </button>
//             <button
//               onClick={handleLogout}
//               className=" active:scale-90 duration-100 text-xl bg-white p-3"
//             >
//               LogOut
//             </button>
//           </div>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default UserLayout;

import React, { useContext } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import {
  User,
  Package,
  Heart,
  ShoppingCart,
  Star,
  RefreshCcw,
  LogOut,
  Home,
  Menu,
} from "lucide-react";
import axiosPublic from "../../Config/axiosPublic";

const UserLayout = () => {
  const { signOutUser, user,setUser } = useContext(AuthContext); // user data context থেকে নেওয়া
  const navigate = useNavigate();

  // const handleLogout = async () => {
  //   try {
  //     await signOutUser();
  //     navigate("/");
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
   const handleLogout = async () => {
     try {
       //  Firebase logout
       await signOutUser();

       //  Backend logout (cookie clear)
       await axiosPublic.post("/log-out");

       setUser(null); // 🔥 force clear

       //  Redirect
       navigate("/");
     } catch (error) {
       console.error("Logout error:", error);
     }
   };

  const navItems = [
    { name: "Update Profile", path: "/user", icon: <User size={20} /> },
    { name: "My Orders", path: "/user/myOrder", icon: <Package size={20} /> },
    { name: "Wishlist", path: "/user/wishlist", icon: <Heart size={20} /> },
    { name: "My Cart", path: "/user/cart", icon: <ShoppingCart size={20} /> },
    {
      name: "Return & Refunds",
      path: "/user/returns",
      icon: <RefreshCcw size={20} />,
    },
    {
      name: "Ratings & Reviews",
      path: "/user/reviews",
      icon: <Star size={20} />,
    },
  ];

  return (
    <div className="drawer lg:drawer-open bg-gray-50 min-h-screen">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      {/* Page Content */}
      <div className="drawer-content flex flex-col p-6">
        {/* Mobile Navbar */}
        <div className="flex items-center justify-between lg:hidden mb-6">
          <label htmlFor="my-drawer-2" className="btn btn-ghost drawer-button">
            <Menu />
          </label>
          <h1 className="text-xl font-bold text-slate-800">My Account</h1>
        </div>

        {/* Dynamic Content */}
        <div className="bg-white rounded-2xl shadow-sm  min-h-[80vh]">
          <Outlet />
        </div>
      </div>

      {/* Sidebar */}
      <div className="drawer-side z-50 overflow-y-auto no-scrollbar">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>

        <div className="menu p-6 w-80 min-h-full bg-white text-base-content border-r flex flex-col overflow-y-auto no-scrollbar">
          {/* User Profile Summary */}
          <div className="flex flex-col items-center mb-8 border-b pb-6">
            <div className="avatar online mb-3">
              <div className="w-20 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img
                  src={
                    user?.photoURL ||
                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="User"
                />
              </div>
            </div>
            <h2 className="text-lg font-bold text-slate-800">
              {user?.displayName || "Guest User"}
            </h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 ml-4">
              Account Dashboard
            </p>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/user"}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                    isActive
                      ? "bg-slate-900 text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-100"
                  }`
                }
              >
                {item.icon}
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Bottom Actions */}
          <div className="mt-10 border-t pt-6 space-y-3">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-4 w-full px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-xl transition-all font-medium"
            >
              <Home size={20} />
              Go to Home
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-4 w-full px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-all font-medium"
            >
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLayout;




