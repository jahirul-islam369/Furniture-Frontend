import React, { useContext, useState } from "react";
import logo from "../../assets/Layout/logo.png";
import { FaUserLarge } from "react-icons/fa6";
import { IoMdHeartEmpty } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import { IoSearchSharp } from "react-icons/io5";
import { Link } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { MdSupervisorAccount } from "react-icons/md";
import useFetch from "../../hook/useFetch";
import { CartContext } from "../Context/CartContext";



const Nav = () => {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const {data:category,loading, error,refetch}=useFetch("category")
  const {cartState}=useContext(CartContext)

  const { user } = useContext(AuthContext);

  return (
    <div className="container flex items-center justify-between mx-auto  ">
      <div className="flex items-center">
        <Link to={"/"}>
          <img src={logo} alt="logo-image" />
        </Link>
        <div>
          <h2 className="capitalize font-bold font-serif text-2xl">foodzy</h2>
          <p className="text-sm font-semibold">A Treasure of Tastes</p>
        </div>
      </div>


      <div className="flex w-[550px]">
        <input
          type="text"
          placeholder="Sarch For Items"
          className="border flex-1 rounded-l-md focus:border-2 border-[#64B496] focus:outline-[#64B496] p-2 "
        />
        <div className="relative">
          <div
            className="flex p-2  border-y border-[#64B496] items-center gap-2  "
            onClick={() => setIsDropDownOpen((prev) => !prev)}
          >
            All Categories <RiArrowDropDownLine className="text-3xl" />
          </div>
          <div
            className={`absolute bg-white ${
              isDropDownOpen ? "h-[300px] z-100 " : "h-0"
            } duration-500 overflow-auto w-[200px] top-[50px] shadow-md `}
          >
            {category.map((item) => (
              <div
                className=" hover:bg-black/10 p-1 shadow-sm m-2 duration-300 "
                key={item._id}
              >
                {item.name}
              </div>
            ))}
          </div>
        </div>
        <button className="btn border-[#64B496] rounded-l-none m-0 h-auto text-white bg-p outline-offset-0 hover:outline-0">
          <IoSearchSharp />
        </button>
      </div>




      <div>
        <ul className="flex gap-3">
          {user?.email ? (
            <>
              <Link to={"/user/myOrder"}>
                <li className="flex items-center gap-1">
                  {" "}
                  <MdSupervisorAccount /> Account
                </li>
              </Link>
              <Link to={"/wishlist"}>
                <li className="flex items-center gap-1">
                  {" "}
                  <IoMdHeartEmpty className="text-xl" /> WishList
                </li>
              </Link>
              <Link to={"/cart"}>
                <li className="flex  items-center gap-2">
                  <div className="relative">
                    <IoCartOutline />

                    <span className="bg-p px-1 rounded-full font-semibold absolute -top-2 -right-2 text-white text-[10px]">
                      {cartState?.length}
                    </span>
                  </div>
                  Cart{" "}
                </li>
              </Link>
            </>
          ) : (
            <Link to={"/login"}>
              <li className="flex items-center gap-1">
                {" "}
                <FaUserLarge /> Login
              </li>
            </Link>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Nav;
