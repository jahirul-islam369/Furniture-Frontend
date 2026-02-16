// import React, { useContext, useState } from 'react'
// import { Link, Outlet, useNavigate } from 'react-router';
// import { AuthContext } from '../Context/AuthContext';

// const AdminLayout = () => {
//     const { signOutUser } = useContext(AuthContext);
//     const navigate=useNavigate()
//     const [refetch,setRefetch]=useState(false)

//     const handleLogout=async()=>{
//         try {
//       await signOutUser()
//       navigate("/")
//       setRefetch(!refetch)

//     } catch (error) {
//       console.log(error)
//     }
//   }

//   return (
//     <div className="drawer drawer-open">
//       <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />
//       <div className="drawer-content">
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
//             <Link to={"/admin"}>Overview</Link>
//           </li>
//           <li>
//             {" "}
//             <Link to={"/admin/manageProduct"}>MagageProduct</Link>
//           </li>
//           <li>
//             <Link to={"/admin/manageCategory"}>ManageCategory</Link>
//           </li>
//           <li>
//             <Link to={"/admin/manageOrder"}>ManageOrder</Link>
//           </li>
//           <li>
//             <Link to={"/admin/manageUser"}>ManageUser</Link>
//           </li>
//           <li>
//             <a>Sidebar Item 2</a>
//           </li>
//         </ul>
//         <div className="flex justify-between gap-6">
//           <button onClick={() => navigate("/")}>Go to home</button>
//           <button
//             onClick={handleLogout}
//             className="mt-auto active:scale-90 duration-100 text-xl bg-white p-3"
//           >
//             LogOut
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AdminLayout

// import React, { useContext, useState } from "react";
// // import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
// import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
// import { AuthContext } from "../Context/AuthContext";
// import {
//   LayoutDashboard,
//   Box,
//   Grid2X2,
//   ShoppingBag,
//   Users,
//   LogOut,
//   Menu,
//   X,
//   Search,
//   Bell,
//   ExternalLink,
//   ChevronRight,
// } from "lucide-react";

// const AdminLayout = () => {
//   const { signOutUser } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [isSidebarOpen, setSidebarOpen] = useState(true);

//   const handleLogout = async () => {
//     try {
//       await signOutUser();
//       navigate("/");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const menuGroups = [
//     {
//       title: "Main",
//       items: [
//         {
//           name: "Dashboard",
//           path: "/admin",
//           icon: <LayoutDashboard size={20} />,
//         },
//       ],
//     },
//     {
//       title: "Catalog",
//       items: [
//         {
//           name: "Products",
//           path: "/admin/manageProduct",
//           icon: <Box size={20} />,
//         },
//         {
//           name: "Categories",
//           path: "/admin/manageCategory",
//           icon: <Grid2X2 size={20} />,
//         },
//       ],
//     },
//     {
//       title: "Sales",
//       items: [
//         {
//           name: "Orders",
//           path: "/admin/manageOrder",
//           icon: <ShoppingBag size={20} />,
//         },
//         {
//           name: "Customers",
//           path: "/admin/manageUser",
//           icon: <Users size={20} />,
//         },
//       ],
//     },
//   ];

//   return (
//     <div className="flex h-screen bg-slate-50 font-sans">
//       {/* --- Sidebar --- */}
//       <aside
//         className={`${
//           isSidebarOpen ? "w-64" : "w-0 -ml-64"
//         } lg:w-64 lg:ml-0 bg-slate-900 text-slate-300 transition-all duration-300 ease-in-out fixed lg:relative z-50 h-full flex flex-col shadow-xl`}
//       >
//         {/* Brand Logo */}
//         <div className="p-6 flex items-center gap-3 border-b border-slate-800">
//           <div className="bg-blue-600 p-2 rounded-lg">
//             <ShoppingBag className="text-white" size={24} />
//           </div>
//           <span className="text-xl font-bold text-white tracking-tight">
//             Admin<span className="text-blue-500">Pro</span>
//           </span>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-8 custom-scrollbar">
//           {menuGroups.map((group, idx) => (
//             <div key={idx}>
//               <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
//                 {group.title}
//               </p>
//               <ul className="space-y-1">
//                 {group.items.map((item) => (
//                   <li key={item.path}>
//                     <NavLink
//                       to={item.path}
//                       end={item.path === "/admin"}
//                       className={({ isActive }) =>
//                         `flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group ${
//                           isActive
//                             ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
//                             : "hover:bg-slate-800 hover:text-white"
//                         }`
//                       }
//                     >
//                       <div className="flex items-center gap-3">
//                         {item.icon}
//                         <span className="text-sm font-medium">{item.name}</span>
//                       </div>
//                       <ChevronRight
//                         size={14}
//                         className="opacity-0 group-hover:opacity-100 transition-opacity"
//                       />
//                     </NavLink>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </nav>

//         {/* Sidebar Footer */}
//         <div className="p-4 border-t border-slate-800 space-y-2">
//           <button
//             onClick={() => navigate("/")}
//             className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
//           >
//             <ExternalLink size={18} /> Visit Store
//           </button>
//           <button
//             onClick={handleLogout}
//             className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
//           >
//             <LogOut size={18} /> Logout
//           </button>
//         </div>
//       </aside>

//       {/* --- Main Content Area --- */}
//       <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
//         {/* Header */}
//         <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => setSidebarOpen(!isSidebarOpen)}
//               className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors"
//             >
//               {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
//             </button>

//             {/* Search Bar - Hidden on Mobile */}
//             <div className="hidden md:flex items-center bg-slate-100 px-3 py-1.5 rounded-full border border-transparent focus-within:border-blue-500 focus-within:bg-white transition-all w-64">
//               <Search size={18} className="text-slate-400" />
//               <input
//                 type="text"
//                 placeholder="Search anything..."
//                 className="bg-transparent border-none focus:ring-0 text-sm w-full ml-2"
//               />
//             </div>
//           </div>

//           <div className="flex items-center gap-2 lg:gap-5">
//             <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
//               <Bell size={20} />
//               <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
//             </button>

//             <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>

//             <div className="flex items-center gap-3 pl-2 cursor-pointer hover:bg-slate-50 py-1 px-2 rounded-lg transition-colors">
//               <div className="hidden text-right lg:block">
//                 <p className="text-sm font-bold text-slate-700 leading-none">
//                   Admin User
//                 </p>
//                 <p className="text-xs text-slate-500 mt-1">Super Admin</p>
//               </div>
//               <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold border-2 border-white shadow-sm">
//                 A
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
//           <div className="max-w-7xl mx-auto">
//             {/* Breadcrumb / Page Title */}
//             <div className="mb-8">
//               <h1 className="text-2xl font-bold text-slate-800 capitalize">
//                 {location.pathname === "/admin"
//                   ? "Dashboard Overview"
//                   : location.pathname
//                       .split("/")
//                       .pop()
//                       .replace("manage", "Manage ")}
//               </h1>
//               <p className="text-slate-500 text-sm">
//                 Welcome back! Here's what's happening today.
//               </p>
//             </div>

//             {/* Outlet for dynamic pages */}
//             <div className="animate-in fade-in duration-500">
//               <Outlet />
//             </div>
//           </div>
//         </main>
//       </div>

//       {/* Mobile Overlay */}
//       {!isSidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black/20 z-40 lg:hidden"
//           onClick={() => setSidebarOpen(true)}
//         ></div>
//       )}
//     </div>
//   );
// };

// export default AdminLayout;

import React, { useContext, useState } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import {
  LayoutDashboard,
  Box,
  Grid2X2,
  ShoppingBag,
  Users,
  LogOut,
  Menu,
  X,
  Search,
  Bell,
  ExternalLink,
  ChevronRight,
  User,
} from "lucide-react";
import axiosPublic from "../../Config/axiosPublic";

const AdminLayout = () => {
  // AuthContext থেকে ইউজার ডাটা নেওয়া হচ্ছে
  const { signOutUser, user,setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(true);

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

  const menuGroups = [
    {
      title: "Main",
      items: [
        {
          name: "Dashboard",
          path: "/admin",
          icon: <LayoutDashboard size={20} />,
        },
      ],
    },
    {
      title: "Catalog",
      items: [
        {
          name: "Products",
          path: "/admin/manageProduct",
          icon: <Box size={20} />,
        },
        {
          name: "Categories",
          path: "/admin/manageCategory",
          icon: <Grid2X2 size={20} />,
        },
      ],
    },
    {
      title: "Sales",
      items: [
        {
          name: "Orders",
          path: "/admin/manageOrder",
          icon: <ShoppingBag size={20} />,
        },
        {
          name: "Customers",
          path: "/admin/manageUser",
          icon: <Users size={20} />,
        },
      ],
    },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* --- Sidebar --- */}
      <aside
        className={`${
          isSidebarOpen ? "w-72" : "w-0 -ml-72"
        } lg:w-72 lg:ml-0 bg-slate-900 text-slate-300 transition-all duration-300 ease-in-out fixed lg:relative z-50 h-full flex flex-col shadow-xl`}
      >
        {/* Brand Logo */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-blue-600 p-2 rounded-lg shadow-lg shadow-blue-900/20">
            <ShoppingBag className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold text-white tracking-tight uppercase tracking-[2px]">
            Admin<span className="text-blue-500">Pro</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-8 custom-scrollbar">
          {menuGroups.map((group, idx) => (
            <div key={idx}>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[2px] mb-4 px-2">
                {group.title}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === "/admin"}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                          isActive
                            ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                            : "hover:bg-slate-800 hover:text-white"
                        }`
                      }
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                      <ChevronRight
                        size={14}
                        className={`transition-opacity ${location.pathname === item.path ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                      />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Sidebar Footer (Visit Store & Logout) */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            <ExternalLink size={18} /> Visit Store
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* --- Main Content Area --- */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-xl text-slate-600 transition-colors"
            >
              {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-xl border border-transparent focus-within:border-blue-500 focus-within:bg-white transition-all w-72">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search analytics..."
                className="bg-transparent border-none focus:ring-0 text-sm w-full ml-2"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 lg:gap-6">
            <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="h-10 w-[1px] bg-slate-200 mx-1"></div>

            {/* Admin Profile Info Section */}
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="hidden text-right lg:block">
                <p className="text-sm font-bold text-slate-800 leading-tight">
                  {user?.displayName || "Admin User"}
                </p>
                <p className="text-xs text-slate-500 font-medium truncate max-w-[150px]">
                  {user?.email || "admin@eshop.com"}
                </p>
              </div>

              <div className="relative">
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="Admin"
                    className="w-11 h-11 rounded-xl object-cover border-2 border-slate-100 group-hover:border-blue-500 transition-all shadow-sm"
                  />
                ) : (
                  <div className="w-11 h-11 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center font-bold border-2 border-blue-50 group-hover:border-blue-500 transition-all shadow-sm">
                    {user?.displayName ? (
                      user.displayName.charAt(0).toUpperCase()
                    ) : (
                      <User size={20} />
                    )}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-10 bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
            {/* dynamic Title based on Route */}
            <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight capitalize">
                  {location.pathname === "/admin"
                    ? "Dashboard Overview"
                    : location.pathname
                        .split("/")
                        .pop()
                        .replace("manage", "Manage ")}
                </h1>
                <p className="text-slate-500 mt-1 font-medium">
                  Hello, {user?.displayName || "Admin"}! monitor your store
                  progress here.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold bg-white border px-4 py-2 rounded-xl shadow-sm text-slate-600">
                  Today:{" "}
                  {new Date().toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            {/* Outlet for dynamic pages */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Outlet />
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {!isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(true)}
        ></div>
      )}
    </div>
  );
};

export default AdminLayout;