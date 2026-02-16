import React from "react";
import useFetch from "../../../hook/useFetch";
import { Link } from "react-router";

const ManageOrder = () => {
  const { data, loading } = useFetch("all-orders");

  console.log(data);

  const calculateTotalPrice = (products) => {
    console.log(products[0].buyingPrice);
    return products.reduce((acc, cv) => acc + parseFloat(cv.buyingPrice), 0);
  };
  return (
    <div className="p-5">
      <h2 className="text-xl font-semibold">Manage Order</h2>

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

            {data.map((item, i) => (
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
                  <Link to={`${item._id}`} className="btn bg-p">
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageOrder;
