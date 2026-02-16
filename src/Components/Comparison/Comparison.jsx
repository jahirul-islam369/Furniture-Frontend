import React from "react";
import CoverPage from "../Shared/CoverPage";
import Features from "../Shared/Features";
import image1 from "../../assets/Product Comparison/Asgaard sofa 3.png"
import image2 from "../../assets/Product Comparison/Outdoor sofa set 1.png"

const Comparison = () => {
  const products = [
    {
      id: 1,
      name: "Asgaard Sofa",
      price: "Rs. 250,000.00",
      rating: 4.7,
      reviews: 204,
      image: image1,
      specs: {
        General: {
          "Sales Package": "1 sectional sofa",
          "Model Number": "TFCBLIQUBLESSH1G",
          "Secondary Material": "Solid Wood",
          Configuration: "L-shaped",
          "Upholstery Material": "Fabric + Cotton",
          "Upholstery Color": "Bright Grey & Lion",
        },
        Product: {
          "Filling Material": "Foam",
          "Finish Type": "Bright Grey & Lion",
          "Adjustable Headrest": "No",
          "Maximum Load Capacity": "280 KG",
          "Origin of Manufacture": "India",
        },
        Dimensions: {
          Width: "265.32 cm",
          Height: "76 cm",
          Depth: "167.76 cm",
          Weight: "45 KG",
          "Seat Height": "41.52 cm",
          "Leg Height": "5.48 cm",
        },
        Warranty: {
          "Warranty Summary": "1 Year Manufacturing Warranty",
          "Warranty Service Type":
            "For Warranty Claims or Any Product Related issues Please Email at operations@trexfurniture.com",
          "Covered in Warranty": "Warranty Against Manufacturing Defect",
          "Not Covered in Warranty":
            "The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage.",
          "Domestic Warranty": "1 Year",
        },
      },
    },
    {
      id: 2,
      name: "Outdoor Sofa Set",
      price: "Rs. 224,000.00",
      rating: 4.2,
      reviews: 145,
      image: image2,
      specs: {
        General: {
          "Sales Package": "1 Three Seater, 2 Single Seater",
          "Model Number": "DTUBUGRBLS502",
          "Secondary Material": "Solid Wood",
          Configuration: "L-shaped",
          "Upholstery Material": "Fabric + Cotton",
          "Upholstery Color": "Bright Grey & Lion",
        },
        Product: {
          "Filling Material": "Matte",
          "Finish Type": "Bright Grey & Lion",
          "Adjustable Headrest": "Yes",
          "Maximum Load Capacity": "300 KG",
          "Origin of Manufacture": "India",
        },
        Dimensions: {
          Width: "265.32 cm",
          Height: "76 cm",
          Depth: "167.76 cm",
          Weight: "65 KG",
          "Seat Height": "41.52 cm",
          "Leg Height": "5.48 cm",
        },
        Warranty: {
          "Warranty Summary": "1.2 Year Manufacturing Warranty",
          "Warranty Service Type":
            "For Warranty Claims or Any Product Related issues Please Email at support@xyz.com",
          "Covered in Warranty":
            "Warranty of the product is limited to manufacturing defects only.",
          "Not Covered in Warranty":
            "The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage.",
          "Domestic Warranty": "3 Months",
        },
      },
    },
  ];

  const sections = Object.keys(products[0].specs);

  return (
    <div className="mt-26">
      <CoverPage
        title={"Product Comparison"}
        subTitle1={"Home"}
        subTitle2={"Comparison"}
      />
      <div className="max-w-7xl mx-auto px-4 py-12 font-sans text-[#000000] ">
        {/* Header Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-gray-200 pb-8 gap-8">
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-medium leading-tight mb-4">
              Go to Product page for more Products
            </h2>
            <a
              href="#"
              className="text-gray-500 underline underline-offset-4 decoration-gray-400 hover:text-black transition-colors"
            >
              View More
            </a>
          </div>

          {products.map((product) => (
            <div key={product.id} className="space-y-4">
              <div className="bg-[#F9F1E7] rounded-lg overflow-hidden flex items-center justify-center p-4 h-48">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-w-full max-h-full object-contain mix-blend-multiply"
                />
              </div>
              <h3 className="text-xl font-medium">{product.name}</h3>
              <p className="font-semibold">{product.price}</p>
              <div className="flex items-center gap-1">
                <span className="font-medium mr-1">{product.rating}</span>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={
                        i < Math.floor(product.rating)
                          ? "fill-current"
                          : "text-gray-300"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-xs text-gray-400 border-l border-gray-300 pl-2 ml-1">
                  {product.reviews} Reviews
                </span>
              </div>
            </div>
          ))}

          <div className="flex flex-col justify-start pt-4">
            <h3 className="text-lg font-semibold mb-3">Add A Product</h3>
            <button className="bg-[#B88E2F] text-white py-2 px-4 rounded-md flex justify-between items-center text-sm">
              Choose a Product
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Comparison Rows */}
        <div className="mt-8 overflow-x-auto">
          <div className="min-w-[800px]">
            {sections.map((section) => (
              <div key={section} className="mb-10">
                {/* Section Title */}
                <div className="grid grid-cols-4 py-4">
                  <h4 className="text-xl font-bold uppercase tracking-wider">
                    {section}
                  </h4>
                  <div className="border-l border-gray-200"></div>
                  <div className="border-l border-gray-200"></div>
                  <div className="border-l border-gray-200"></div>
                </div>

                {/* Attributes */}
                {Object.keys(products[0].specs[section]).map((attr) => (
                  <div key={attr} className="grid grid-cols-4 py-4 text-sm">
                    <div className="pr-4">{attr}</div>
                    <div className="px-4 border-l border-gray-200 text-gray-800">
                      {products[0].specs[section][attr]}
                    </div>
                    <div className="px-4 border-l border-gray-200 text-gray-800">
                      {products[1].specs[section][attr]}
                    </div>
                    <div className="px-4 border-l border-gray-200"></div>
                  </div>
                ))}
              </div>
            ))}

            {/* Action Row */}
            <div className="grid grid-cols-4 pt-4 border-t border-gray-100">
              <div></div>
              <div className="px-4 border-l border-gray-200">
                <button className="bg-[#B88E2F] text-white py-3 px-8 text-sm hover:bg-[#a07b26] transition-colors">
                  Add To Cart
                </button>
              </div>
              <div className="px-4 border-l border-gray-200">
                <button className="bg-[#B88E2F] text-white py-3 px-8 text-sm hover:bg-[#a07b26] transition-colors">
                  Add To Cart
                </button>
              </div>
              <div className="px-4 border-l border-gray-200"></div>
            </div>
          </div>
        </div>
      </div>

      <Features />
    </div>
  );
};

export default Comparison;
