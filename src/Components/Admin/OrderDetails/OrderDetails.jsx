// import React, { useEffect } from 'react'
// import { useParams } from 'react-router';
// import useFetch from '../../../hook/useFetch';
// import axiosPublic from '../../../Config/axiosPublic';

// const OrderDetails = () => {

//     const { id } = useParams();
//     const { data, refetch } = useFetch(`all-orders/${id}`);

//     useEffect(() => {
//       refetch();
//     }, [id]);

//     console.log(data);

//     const handleClick = () => {
//       axiosPublic.patch(`/order/${id}`).then((res) => {
//         console.log(res.data);
//         refetch();
//       });
//     };

//   return (
//     <div className="p-5">
//       <h2 className="text-xl font-semibold">Order details</h2>

//       <div className="flex gap-10 mt-5 h-[400px] ">
//         <div className="flex-1">
//           <div className="grid mt-10 grid-cols-[150px_1fr]">
//             <p className="font-semibold">First Name : </p>
//             <span>{data.first_name}</span>
//             <p className="font-semibold">Last Name : </p>
//             <span>{data.last_name}</span>
//             <p className="font-semibold">Address : </p>
//             <span>{data.address}</span>
//             <p className="font-semibold">Email : </p>
//             <span>{data.email}</span>
//             <p className="font-semibold">City : </p>
//             <span>{data.city}</span>
//             <p className="font-semibold">Post Code : </p>
//             <span>{data.post_code}</span>
//             <p className="font-semibold">country : </p>
//             <span>{data.country}</span>
//             <p className="font-semibold">Payment Method : </p>
//             <span>{data.paymentMethod}</span>
//             <p className="font-semibold">Payment Status : </p>
//             <span>{data.paymentStatus}</span>
//             <p className="font-semibold">Order Status : </p>
//             <span>{data.orderStatus}</span>
//             <p className="font-semibold">Order ID : </p>
//             <span>{data._id}</span>
//             <p className="font-semibold">Order Date : </p>
//             <span>{new Date(data?.orderDate).toLocaleDateString(0.0)}</span>
//           </div>

//           <button onClick={handleClick} className="btn mt-5 text-white bg-p">
//             Mark As Delivered
//           </button>
//         </div>
//         <div className="flex-3">
//           <table className="table">
//             {/* head */}
//             <thead >
//               <tr>
//                 <th>No.</th>
//                 <th>Name</th>
//                 <th>Category</th>
//                 <th>buying Price</th>
//                 <th>Quantity </th>
//               </tr>
//             </thead>
//             <tbody>
//               {/* row 1 */}

//               {data?.products?.map((item, index) => (
//                 <tr className="bg-base-200">
//                   <th>{index + 1}</th>
//                   <td className="flex h-full  items-center gap-2">
//                     <img className="w-10 h-10 " src={item.imageUrls?.[0]}></img>{" "}
//                     {item.title}
//                   </td>
//                   <td>{item.category}</td>
//                   <td>{item.buyingPrice}</td>
//                   <td>{item.quantity}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default OrderDetails

import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  Package,
  Truck,
  MapPin,
  Mail,
  User,
  CreditCard,
  Calendar,
  CheckCircle,
  Hash,
} from "lucide-react";
import useFetch from "../../../hook/useFetch";
import axiosPublic from "../../../Config/axiosPublic";
import { toast } from "react-hot-toast"; // অপশনাল: টোস্ট মেসেজের জন্য

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, refetch, loading } = useFetch(`all-orders/${id}`);

  useEffect(() => {
    refetch();
  }, [id]);

  const handleMarkAsDelivered = async () => {
    try {
      const res = await axiosPublic.patch(`/order/${id}`);
      if (res.data) {
        toast.success("Order marked as delivered!");
        refetch();
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update order");
    }
  };

  if (loading)
    return (
      <div className="p-10 text-center font-bold">Loading Order Details...</div>
    );
  if (!data) return <div className="p-10 text-center">No order found!</div>;

  return (
    <div className="space-y-6 pb-10">
      {/* 1. Header with Back Button and Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white rounded-full border border-transparent hover:border-slate-200 transition-all shadow-sm bg-white lg:bg-transparent"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                Order Details
              </h2>
              <span
                className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                  data.orderStatus === "Delivered"
                    ? "bg-emerald-100 text-emerald-600"
                    : "bg-amber-100 text-amber-600"
                }`}
              >
                {data.orderStatus}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-500 mt-1 font-medium">
              <span className="flex items-center gap-1">
                <Hash size={14} /> {data._id}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} />{" "}
                {new Date(data?.orderDate).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        {data.orderStatus !== "Delivered" && (
          <button
            onClick={handleMarkAsDelivered}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-200 active:scale-95"
          >
            <CheckCircle size={18} /> Mark As Delivered
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Products Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Package size={18} className="text-blue-500" /> Products Ordered
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-slate-500 text-[11px] uppercase font-bold tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Item Description</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Qty</th>
                    <th className="px-6 py-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {data?.products?.map((item, index) => (
                    <tr
                      key={index}
                      className="hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            className="w-14 h-14 rounded-xl object-cover bg-slate-100 border border-slate-100"
                            src={item.imageUrls?.[0]}
                            alt={item.title}
                          />
                          <span className="text-sm font-bold text-slate-700 max-w-[150px]">
                            {item.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                        {item.category}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        ৳{item.buyingPrice}
                      </td>
                      <td className="px-6 py-4 text-sm font-bold">
                        x{item.quantity}
                      </td>
                      <td className="px-6 py-4 text-sm font-black text-slate-800 text-right">
                        ৳{item.buyingPrice * item.quantity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total Calculation Area */}
            <div className="p-6 bg-slate-50/50 flex flex-col items-end space-y-2">
              <div className="flex justify-between w-48 text-sm text-slate-500">
                <span>Subtotal:</span>
                <span className="font-bold text-slate-800">
                  ৳{data?.totalPrice || "0"}
                </span>
              </div>
              <div className="flex justify-between w-48 text-sm text-slate-500">
                <span>Shipping:</span>
                <span className="font-bold text-slate-800">৳0.00</span>
              </div>
              <div className="flex justify-between w-48 text-lg font-black text-blue-600 border-t border-slate-200 pt-2">
                <span>Grand Total:</span>
                <span>৳{data?.totalPrice || "0"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Customer & Shipping Details */}
        <div className="space-y-6">
          {/* Customer Info Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <User size={18} className="text-blue-500" /> Customer Info
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                  <User size={16} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Full Name
                  </p>
                  <p className="text-sm font-bold text-slate-700">
                    {data.first_name} {data.last_name}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                  <Mail size={16} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Email Address
                  </p>
                  <p className="text-sm font-bold text-slate-700 truncate">
                    {data.email}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping Info Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Truck size={18} className="text-blue-500" /> Shipping Address
            </h3>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                <MapPin size={16} />
              </div>
              <div className="text-sm text-slate-600 leading-relaxed font-medium">
                {data.address} <br />
                {data.city}, {data.post_code} <br />
                {data.country}
              </div>
            </div>
          </div>

          {/* Payment Info Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <CreditCard size={18} className="text-blue-500" /> Payment Details
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Method:</span>
                <span className="font-bold text-slate-700">
                  {data.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-medium">Status:</span>
                <span
                  className={`font-bold ${data.paymentStatus === "Paid" ? "text-emerald-600" : "text-rose-500"}`}
                >
                  {data.paymentStatus}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;