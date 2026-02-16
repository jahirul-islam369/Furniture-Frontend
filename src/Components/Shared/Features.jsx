import React from "react";
import { Trophy, ShieldCheck, Package, Headset } from "lucide-react";

const Features = () => {
  const featureList = [
    {
      icon: <Trophy size={40} strokeWidth={1.5} />,
      title: "High Quality",
      desc: "crafted from top materials",
    },
    {
      icon: <ShieldCheck size={40} strokeWidth={1.5} />,
      title: "Warranty Protection",
      desc: "Over 2 years",
    },
    {
      icon: <Package size={40} strokeWidth={1.5} />,
      title: "Free Shipping",
      desc: "Order over 150 $",
    },
    {
      icon: <Headset size={40} strokeWidth={1.5} />,
      title: "24 / 7 Support",
      desc: "Dedicated support",
    },
  ];

  return (
    <section className="bg-[#FAF3EA] py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
        {featureList.map((item, index) => (
          <div key={index} className="flex items-center gap-3">
            {/* Icon Container */}
            <div className="text-black shrink-0">{item.icon}</div>

            {/* Text Container */}
            <div className="flex flex-col">
              <h3 className="text-[#242424] font-bold text-lg md:text-xl leading-tight">
                {item.title}
              </h3>
              <p className="text-[#898989] font-medium text-sm md:text-base">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
