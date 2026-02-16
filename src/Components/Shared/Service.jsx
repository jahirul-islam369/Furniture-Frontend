import React from "react";
import { GiBoxUnpacking } from "react-icons/gi";
import Title from "./Title"

const Service = () => {
  const features = [
    {
      title: "Product Packing",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
    },
    {
      title: "24x7 Support",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
    },
    {
      title: "Delivery in 5 Days",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
    },
    {
      title: "Payment Secure",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing.",
    },
  ];

  return (
    <div className="mt-20">
      <Title title={" Our Services"}  />
      <div className="grid container mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#F7F7F7] flex flex-col items-center justify-center p-10 space-y-2 rounded-2xl "
          >
            <GiBoxUnpacking className="text-5xl " />
            <h2 className="text-2xl font-semibold mt-3">{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
