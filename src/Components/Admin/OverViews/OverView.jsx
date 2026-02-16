import React from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { useNavigate } from "react-router";
import useFetch from "../../../hook/useFetch";
import { Link } from "react-router";

const OverViews = () => {
  const navigate = useNavigate();
  const { data: OrderData, loading } = useFetch("all-orders");
  console.log(OrderData);
  // ডাটা সর্ট করা (নতুন তারিখ সবার আগে)
  const sortedOrders = OrderData
    ? [...OrderData].sort((a, b) => {
        return new Date(b.orderDate) - new Date(a.orderDate);
      })
    : [];

  const calculateTotalPrice = (products) => {
    console.log(products[0].buyingPrice);
    return products.reduce((acc, cv) => acc + parseFloat(cv.buyingPrice), 0);
  };

  // ১. Sales Report Data (গত ৭ দিনের বিক্রয় রিপোর্ট)
  const salesData = [
    { name: "Mon", sales: 4000 },
    { name: "Tue", sales: 3000 },
    { name: "Wed", sales: 5000 },
    { name: "Thu", sales: 2780 },
    { name: "Fri", sales: 1890 },
    { name: "Sat", sales: 2390 },
    { name: "Sun", sales: 3490 },
  ];

  const { data } = useFetch("order-stats");
  const { delivered, pending, total } = data;

  console.log(delivered);
  // ২. Order Status Pie Chart Data
  const orderStatusData = [
    { name: "Delivered", value: delivered, color: "#10b981" }, // Green
    { name: "Pending", value: pending, color: "#f59e0b" }, // Amber
    { name: "Canceled", value: 1, color: "#ef4444" }, // Red
  ];

  const { data: productData } = useFetch("products");
  const totalProduct = productData?.totalItems;
  const { data: userData } = useFetch("user");
  const totalCustomers = userData.length;
  const { data: allOrders } = useFetch("all-orders");
  const totalOrders = allOrders.length;

  console.log(totalOrders);

  // ৩. Stats Cards Configuration
  const stats = [
    {
      id: 1,
      label: "Total Sales",
      value: delivered,
      icon: <DollarSign size={24} />,
      trend: "+12.5%",
      color: "blue",
    },
    {
      id: 2,
      label: "Total Orders",
      value: totalOrders,
      icon: <ShoppingCart size={24} />,
      trend: "+8.2%",
      color: "emerald",
    },
    {
      id: 3,
      label: "Total Customers",
      value: totalCustomers,
      icon: <Users size={24} />,
      trend: "+5.4%",
      color: "purple",
    },
    {
      id: 4,
      label: "Total Products",
      value: totalProduct,
      icon: <Package size={24} />,
      trend: "Stable",
      color: "orange",
    },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Top Section: Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-start">
              <div
                className={`p-3 rounded-2xl bg-${item.color}-50 text-${item.color}-600`}
              >
                {item.icon}
              </div>
              <span
                className={`text-xs font-bold px-2 py-1 rounded-lg ${item.trend.includes("+") ? "bg-green-100 text-green-600" : "bg-slate-100 text-slate-600"}`}
              >
                {item.trend}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-slate-500 text-sm font-medium">{item.label}</p>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                {item.value}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Middle Section: Sales Report & Order Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Report (Area Chart) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-800">Sales Report</h3>
            <select className="select select-sm select-bordered rounded-xl text-xs">
              <option>Last 7 Days</option>
              <option>Last Month</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "16px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorSales)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status (Pie Chart) */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">
            Order Status
          </h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={orderStatusData}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {orderStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend
                  iconType="circle"
                  wrapperStyle={{ fontSize: "12px", fontWeight: "600" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Target Completion</span>
              <span className="font-bold text-slate-800">85%</span>
            </div>
            <progress
              className="progress progress-primary w-full h-2"
              value="85"
              max="100"
            ></progress>
          </div>
        </div>
      </div>

      {/* Bottom Section: Recent Orders */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Recent Orders</h3>
          <button
            onClick={() => navigate("/admin/manageOrder")}
            className="btn btn-ghost btn-sm text-blue-600 font-bold"
          >
            View All Orders
          </button>
        </div>

       
        <div className="overflow-y-auto max-h-[600px] mt-5">
          <table className="table w-full">
            {/* head */}
            <thead className='bg-slate-50 sticky top-0 z-50"'>
              <tr>
                <th>No.</th>
                <th>Order date</th>
                <th>Order ID</th>
                <th>Customer Name </th>
                <th>Customer email</th>
                <th>Product count</th>
                <th>Total Price </th>
                <th>Order Status </th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody className="h-[600px]">
              {/* row 1 */}

              {sortedOrders.map((item, i) => (
                <tr className="bg-base-200">
                  <th>{i + 1}</th>
                  <th>{new Date(item?.orderDate).toDateString()}</th>
                  <td>{item._id}</td>
                  <td>
                    {" "}
                    {item.first_name} {item.last_name}
                  </td>
                  <td>{item.email}</td>
                  <td>{item.products.length}</td>
                  <td>${calculateTotalPrice(item.products)}</td>
                  <td>{item.orderStatus}</td>
                  <td>
                    <Link
                      to={`/admin/manageOrder/${item._id}`}
                      className="btn bg-p p-2"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OverViews;
