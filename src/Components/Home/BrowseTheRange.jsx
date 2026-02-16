import React from "react";
import Title from "../Shared/Title";
import product1 from "../../assets/Home/BrowseTheRange1.png";
import product2 from "../../assets/Home/BrowseTheRange2.png";
import product3 from "../../assets/Home/BrowseTheRange3.png";

const data = [
  // বানান ঠিক করা হয়েছে (dada -> data)
  {
    name: "Dining",
    image: product1,
  },
  {
    name: "Living",
    image: product2,
  },
  {
    name: "Bedroom",
    image: product3,
  },
];

const BrowseTheRange = () => {
  return (
    <section className="py-12 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Title Section */}
        <Title
          title={"Browse The Range"}
          subTitle={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore lacus vel facilisis."
          }
        />

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
          {data.map((item, idx) => (
            <div key={idx} className="group cursor-pointer text-center">
              {/* Image Container with Hover Effect */}
              <div className="overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Name */}
              <h2 className="mt-6 text-xl md:text-2xl font-bold text-[#333333] transition-colors duration-300 group-hover:text-primary">
                {item?.name}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrowseTheRange;
