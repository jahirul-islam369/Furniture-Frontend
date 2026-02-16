import React from "react";
import { FaEdit } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { Link, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useFetch from "../../../hook/useFetch";
import axiosPublic from "../../../Config/axiosPublic";

const ManageProduct = () => {
  // const [data, setData] = useState([]);
  // const [refetch,setRefetch]=useState(false)
  const navigate = useNavigate();

  const { data, loading, error, refetch } = useFetch("products");

  const { data: AllProduct } = useFetch("product-all");

  const handleDeleteProduct = async (id) => {
    console.log(id);

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    console.log(result);

    if (result.isConfirmed) {
      try {
        const response = await axiosPublic.delete(
          `/product/${id}`
        );
        console.log(response.data);

        // for best UI........then no need refetch
        // setData((prev) => prev.filter((item) => item._id !== id));

        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });

        refetch();
      } catch (error) {
        console.log(error);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
          footer: '<a href="#">Why do I have this issue?</a>',
        });
      }
    }
  };

  const handleEditProduct = (id) => {
    navigate(`/admin/manageProduct/edit/${id}`);
  };

  return (
    <div className="p-5">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Manage Products</h2>
        <Link to={"/admin/manageProduct/add"}>
          <button className="btn btn-outline text-white bg-p active:scale-95 duration-500">
            {" "}
            <FaPlus className=" font-bold text-xl" /> Add New Product
          </button>
        </Link>
      </div>
      <div>
        {loading ? (
          <p>loading ...</p>
        ) : (
          <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 mt-5">
            <table className="table">
              {/* head */}
              <thead className="bg-gray-300">
                <tr>
                  <th>No.</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Original Price</th>
                  <th>Offered Price </th>
                  <th>Action </th>
                </tr>
              </thead>
              <tbody>
                {/* row 1 */}
                {AllProduct?.products?.map((item, idx) => (
                  <tr key={item._id}>
                    <th>{idx + 1}</th>

                    <td>
                      <div className="flex items-center gap-2">
                        <img
                          src={item.imageUrls?.[0]}
                          className="h-10 w-10 object-cover rounded"
                          alt=""
                        />
                        <span>{item.title}</span>
                      </div>
                    </td>

                    <td>{item.category}</td>
                    <td>{item.originalPrice}</td>
                    <td>{item.offeredPrice}</td>

                    <td className="flex gap-2">
                      <Link to={`/product/${item._id}`}>
                        <button className="btn btn-sm bg-p">
                          View Product
                        </button>
                      </Link>
                      <button
                        onClick={() => handleEditProduct(item._id)}
                        className="btn btn-sm bg-p"
                      >
                        <FaEdit /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(item._id)}
                        className="btn btn-sm bg-p"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageProduct;
