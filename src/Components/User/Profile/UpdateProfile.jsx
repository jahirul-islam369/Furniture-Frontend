// import React, { useState } from 'react';
// import { 
//   User, Package, Heart, MapPin, LogOut, 
//   Settings, ShoppingBag, Clock, CheckCircle 
// } from 'lucide-react';

// const Profile = () => {
//   const [activeTab, setActiveTab] = useState('dashboard');

//   // Dummy Data
//   const user = {
//     name: "Ariful Islam",
//     email: "ariful@example.com",
//     image: "https://ui-avatars.com/api/?name=Ariful+Islam&background=d4a373&color=fff",
//     joined: "January 2024"
//   };

//   const recentOrders = [
//     { id: "#FUR-8821", product: "Velvet Sofa", date: "2 Feb, 2024", price: "$850", status: "In Transit", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100" },
//     { id: "#FUR-7712", product: "Oak Dining Table", date: "25 Jan, 2024", price: "$1200", status: "Delivered", img: "https://images.unsplash.com/photo-1581641841257-e194661966bb?w=100" },
//   ];

//   return (
//     <div className="min-h-screen bg-stone-50 py-10 px-4 md:px-10">
//       <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        
//         {/* Sidebar Navigation */}
//         <aside className="w-full md:w-1/4 bg-white rounded-3xl shadow-sm border border-stone-200 p-6 h-fit">
//           <div className="flex flex-col items-center border-b border-stone-100 pb-6 mb-6">
//             <img src={user.image} alt="Profile" className="w-24 h-24 rounded-full border-4 border-stone-100 mb-4" />
//             <h2 className="text-xl font-bold text-stone-800">{user.name}</h2>
//             <p className="text-sm text-stone-500">Member since {user.joined}</p>
//           </div>

//           <nav className="space-y-2">
//             {[
//               { id: 'dashboard', label: 'Dashboard', icon: User },
//               { id: 'orders', label: 'My Orders', icon: ShoppingBag },
//               { id: 'wishlist', label: 'Wishlist', icon: Heart },
//               { id: 'address', label: 'Address Book', icon: MapPin },
//               { id: 'settings', label: 'Settings', icon: Settings },
//             ].map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => setActiveTab(item.id)}
//                 className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${
//                   activeTab === item.id 
//                   ? 'bg-amber-600 text-white shadow-md shadow-amber-200' 
//                   : 'text-stone-600 hover:bg-stone-100'
//                 }`}
//               >
//                 <item.icon size={20} />
//                 <span className="font-medium">{item.label}</span>
//               </button>
//             ))}
            
//             <button className="w-full flex items-center space-x-3 p-3 rounded-xl text-red-500 hover:bg-red-50 transition-all mt-4">
//               <LogOut size={20} />
//               <span className="font-medium">Logout</span>
//             </button>
//           </nav>
//         </aside>

//         {/* Main Content Area */}
//         <main className="flex-1 space-y-6">
          
//           {/* Top Stats */}
//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//             <StatCard icon={<Package className="text-amber-600" />} label="Total Orders" value="12" />
//             <StatCard icon={<Clock className="text-blue-600" />} label="Pending" value="02" />
//             <StatCard icon={<CheckCircle className="text-green-600" />} label="Completed" value="10" />
//           </div>

//           {/* Conditional Rendering based on Tab */}
//           <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
//             <div className="p-6 border-b border-stone-100 flex justify-between items-center">
//               <h3 className="text-lg font-bold text-stone-800">Recent Furniture Orders</h3>
//               <button className="text-amber-600 font-semibold text-sm hover:underline">View All</button>
//             </div>
            
//             <div className="overflow-x-auto">
//               <table className="w-full text-left">
//                 <thead className="bg-stone-50">
//                   <tr>
//                     <th className="p-4 text-xs uppercase text-stone-500 font-bold">Item</th>
//                     <th className="p-4 text-xs uppercase text-stone-500 font-bold">Order ID</th>
//                     <th className="p-4 text-xs uppercase text-stone-500 font-bold">Price</th>
//                     <th className="p-4 text-xs uppercase text-stone-500 font-bold">Status</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-stone-100">
//                   {recentOrders.map((order, idx) => (
//                     <tr key={idx} className="hover:bg-stone-50/50 transition-colors">
//                       <td className="p-4 flex items-center space-x-3">
//                         <img src={order.img} className="w-12 h-12 rounded-lg object-cover" alt="product" />
//                         <span className="font-medium text-stone-800">{order.product}</span>
//                       </td>
//                       <td className="p-4 text-sm text-stone-600">{order.id}</td>
//                       <td className="p-4 font-bold text-stone-800">{order.price}</td>
//                       <td className="p-4">
//                         <span className={`px-3 py-1 rounded-full text-xs font-bold ${
//                           order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
//                         }`}>
//                           {order.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Address Preview Section */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="font-bold text-stone-800">Default Shipping Address</h3>
//                 <MapPin size={18} className="text-stone-400" />
//               </div>
//               <p className="text-sm text-stone-600 leading-relaxed">
//                 House #24, Road #05, Block-C <br />
//                 Banani, Dhaka - 1213 <br />
//                 Phone: +880 1712 345678
//               </p>
//               <button className="mt-4 text-amber-600 text-sm font-bold hover:text-amber-700">Edit Address</button>
//             </div>

//             <div className="bg-amber-900 p-6 rounded-3xl shadow-lg text-white relative overflow-hidden group">
//                <div className="relative z-10">
//                   <h3 className="font-bold text-lg mb-2">Premium Member Benefit</h3>
//                   <p className="text-stone-300 text-sm mb-4">You get free assembly and 10% off on your next purchase!</p>
//                   <button className="bg-white text-amber-900 px-4 py-2 rounded-xl text-sm font-bold transition-transform group-hover:scale-105">
//                     Claim Discount
//                   </button>
//                </div>
//                {/* Decorative Circle */}
//                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-amber-800 rounded-full opacity-50"></div>
//             </div>
//           </div>

//         </main>
//       </div>
//     </div>
//   );
// };

// // Sub-component for Stats
// const StatCard = ({ icon, label, value }) => (
//   <div className="bg-white p-5 rounded-3xl shadow-sm border border-stone-200 flex items-center space-x-4">
//     <div className="p-3 bg-stone-50 rounded-2xl">{icon}</div>
//     <div>
//       <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">{label}</p>
//       <p className="text-2xl font-black text-stone-800">{value}</p>
//     </div>
//   </div>
// );

// export default Profile;

import React, { useContext, useState } from "react";

import { Camera, User, Mail, Phone, MapPin, Save, Loader2 } from "lucide-react";
import Swal from "sweetalert2"; 
import { AuthContext } from "../../Context/AuthContext";

const UpdateProfile = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    displayName: user?.displayName || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    address: "", // ফার্নিচার সাইটের জন্য গুরুত্বপূর্ণ
    photoURL: user?.photoURL || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // এখানে আপনার Firebase বা Backend update logic বসবে
      // উদাহরণ: await updateProfile(auth.currentUser, { displayName, photoURL })

      console.log("Updated Data:", formData);

      // Success Notification
      Swal.fire({
        icon: "success",
        title: "Profile Updated!",
        text: "Your information has been saved successfully.",
        confirmButtonColor: "#0f172a",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Account Settings</h2>
        <p className="text-gray-500">
          Update your personal information and delivery address.
        </p>
      </div>

      <form onSubmit={handleUpdate} className="space-y-8">
        {/* Profile Picture Section */}
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-slate-100">
              <img
                src={
                  formData.photoURL ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <label className="absolute bottom-1 right-1 bg-slate-800 p-2 rounded-full text-white cursor-pointer hover:bg-slate-700 transition-colors shadow-lg">
              <Camera size={18} />
              <input type="file" className="hidden" />
            </label>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-800">
              Profile Photo
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              JPG, GIF or PNG. Max size of 2MB
            </p>
            <button
              type="button"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Remove photo
            </button>
          </div>
        </div>

        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b pb-2">
              Personal Details
            </h3>
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium flex items-center gap-2">
                <User size={16} /> Full Name
              </span>
            </label>
            <input
              type="text"
              name="displayName"
              value={formData.displayName}
              onChange={handleChange}
              placeholder="John Doe"
              className="input input-bordered focus:input-primary w-full bg-gray-50"
            />
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium flex items-center gap-2">
                <Mail size={16} /> Email Address
              </span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              disabled
              className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
            />
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-medium flex items-center gap-2">
                <Phone size={16} /> Phone Number
              </span>
            </label>
            <input
              type="text"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="+880 1XXX XXXXXX"
              className="input input-bordered focus:input-primary w-full bg-gray-50"
            />
          </div>

          <div className="form-control w-full md:col-span-2">
            <label className="label">
              <span className="label-text font-medium flex items-center gap-2">
                <MapPin size={16} /> Delivery Address
              </span>
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="House #12, Road #5, Sector #10, Uttara, Dhaka"
              className="textarea textarea-bordered focus:textarea-primary w-full bg-gray-50 h-24"
            ></textarea>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button type="button" className="btn btn-ghost px-8">
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn bg-slate-900 hover:bg-slate-800 text-white px-8 rounded-xl flex items-center gap-2"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <Save size={18} />
            )}
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateProfile;
