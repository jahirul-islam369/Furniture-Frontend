import React from "react";
import { NavLink } from "react-router";
import { IoCallOutline } from "react-icons/io5";

 export const route = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "About",
    link: "/about",
  },
  {
    name: "Product",
    link: "/product",
  },
  
  {
    name: "FAQ",
    link: "/faq",
  },
];

const TopNav = () => {
  return (
    <div className="flex justify-between items-center  px-15  py-4 shadow-sm ">
      <ul className="flex gap-9">
        {route.map((item, index) => (
          <NavLink
            to={item.link}
            key={index}
            className={({ isActive, isPending }) =>
              isPending
                ? "pending"
                : isActive
                ? "text-primary cursor-pointer hover:scale-110 duration-300 font-semibold "
                : "hover:scale-110 duration-300"
            }
          >
            {item.name}
          </NavLink>
        ))}
      </ul>
      <p className="flex gap-2 items-center">
        <IoCallOutline className="text-lg" /> 01714594161
      </p>
    </div>
  );
};

export default TopNav;
