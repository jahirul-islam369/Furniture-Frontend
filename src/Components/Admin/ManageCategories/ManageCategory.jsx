import axios from "axios";
import React, { use, useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { GiCrossedSabres } from "react-icons/gi";
import { Link } from "react-router";
import useFetch from "../../../hook/useFetch";
import axiosPublic from "../../../Config/axiosPublic";

const ManageCategory = () => {
  // const [data, setData] = useState([]);
  // const [refetch, setRefetch] = useState(false);
  const {data,loading,error,refetch}=useFetch("category")
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const image = e.target.image.value;
    const obj = { name, image };
    console.log(obj);

    try {
      const response = await axiosPublic.post("/category", obj);
      const data = response.data;
      // " response.json() ".... ei format use kore Fetch api theke server e data pawa jay..... BUT axios e (response.data) ei formate e data get korte hoy...bz axios is faster api
      console.log(data);
      refetch()

      e.target.reset()

      document.getElementById("my_modal_2").close();
    } catch (error) {
      console.log(error);
    }
  };


const handleDeleteCategory = async (item) => {
  try {
    const response = await axiosPublic.delete(
      `/category/${item._id}`
    );

    console.log(response.data);
    if(response?.data?.acknowledged){
      refetch()

    }
    
  } catch (error) {
    console.log(error);
  }
}

  return (
    <div className="p-5">
      {" "}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Manage Category</h2>

        <button
          onClick={() => document.getElementById("my_modal_2").showModal()}
          className="btn btn-outline text-white bg-p active:scale-95 duration-500"
        >
          {" "}
          <FaPlus className=" font-bold text-xl" /> Add New Category
        </button>
      </div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <dialog id="my_modal_2" className="modal">
        <div className="modal-box">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Enter your category Name"
              name="name"
              required
              className="w-full outline-0 border p-2"
            />
            <input
              type="url"
              placeholder="Enter your image URL"
              name="image"
              required
              className="w-full outline-0 border p-2"
            />
            <button type="submit" className="bg-p w-full p-2">
              Submit
            </button>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
      <div className="grid gap-5 mt-10 grid-cols-8">
        {data.map((item, idx) => (
          <div key={idx} className="border relative border-black p-5 ">
            <div className="h-[150px] flex items-center">
              <img src={item?.image} alt="" className="w-full" />
            </div>
            <h2 className="text-xl line-clamp-2 text-center font-semibold">
              {item?.name}
            </h2>
            <p>
              <button
                onClick={() => handleDeleteCategory(item)}
                className="absolute top-2 right-2 text-red-700"
              >
                <GiCrossedSabres />
              </button>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageCategory;
