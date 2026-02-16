import React, { useContext, useEffect } from 'react'
import { AuthContext } from '../Context/AuthContext';
import useFetch from '../../hook/useFetch';

const MyOrder = () => {
      const { user } = useContext(AuthContext);

      const { data: orderData, refetch } = useFetch(`myOrders/${user.email}`);

      console.log(orderData);
      useEffect(() => {
        refetch();
      }, [user]);

      console.log(orderData)

  return (
    <div className='space-y-4'>
      <h2 className="text-3xl text-center font-semibold"> My orders</h2>

      {orderData?.map((item) => (
        <div key={item._id} className=" p-5 shadow-md ">
          <div className="flex justify-between">
            <div>
              <h2 className="text-lg ">
                <span className="font-semibold"> Order ID :</span> {item?._id}
              </h2>
              <h2 className="text-lg ">
                <span className="font-semibold"> Payment Method :</span>{" "}
                {item?.paymentMethod}
              </h2>
              <h2 className="text-lg ">
                <span className="font-semibold"> Payment Status :</span>{" "}
                {item?.paymentStatus}
              </h2>
              <h2 className="text-lg ">
                <span className="font-semibold"> Order Date :</span>{" "}
                {new Date(item?.orderDate).toLocaleString()}
              </h2>
            </div>

            <div>
              <p className="bg-p p-2  px-5 rounded-full text-white font-semibold">
                {item?.orderStatus}{" "}
              </p>
            </div>
          </div>

          <div className="space-y-5 mt-4 shadow h-[205px]  overflow-auto">
            {item.products.map((item) => (
              <div className="flex justify-between pr-4">
                <div className="flex gap-3">
                  <img
                    src={item.imageUrls[0]}
                    className="w-23 object-cover  h-23"
                    alt=""
                  />

                  <div>
                    <h2 className="text-xl mb-2 font-semibold ">
                      {item.title}{" "}
                    </h2>
                    <p>Quantity : {item.quantity}</p>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-p text-[28px]">
                    {" "}
                    ${item.buyingPrice}{" "}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default MyOrder
