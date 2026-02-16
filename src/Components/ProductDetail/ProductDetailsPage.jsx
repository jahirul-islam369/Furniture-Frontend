// import React, { useState } from "react";
// import { Facebook, Linkedin, Twitter, Star, Minus, Plus } from "lucide-react";
// import ProductCart from "../Shared/ProductCart";
// import ProductData from "../../Data/ProductData";
// import Title from "../Shared/Title";
// import PageName from "../Shared/PageName";
// import useFetch from "../../hook/useFetch";

// const SingleProductPage = () => {
//   const [quantity, setQuantity] = useState(1);
//   const [activeTab, setActiveTab] = useState("description");
//   const [selectedSize, setSelectedSize] = useState("L");
//   const [selectedColor, setSelectedColor] = useState("purple");
//     const { data: productData } = useFetch("product");

//   const images = [
//     "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600",
//     "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600",
//     "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600",
//     "https://images.unsplash.com/photo-1550226844-27ceaa53a68c?q=80&w=600",
//   ];

//   return (
//     <div>
//       <PageName />
//       <div className="max-w-7xl mx-auto px-4 py-8 font-sans text-black">
//         {/* Top Section: Product Gallery & Details */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
//           {/* Left: Image Gallery */}
//           <div className="flex flex-col md:flex-row gap-6">
//             {/* Thumbnails */}
//             <div className="flex flex-row md:flex-col gap-4 order-2 md:order-1">
//               {images.map((img, i) => (
//                 <div
//                   key={i}
//                   className="w-20 h-20 bg-[#F9F1E7] rounded-lg overflow-hidden cursor-pointer"
//                 >
//                   <img
//                     src={img}
//                     alt="thumb"
//                     className="w-full h-full object-cover mix-blend-multiply"
//                   />
//                 </div>
//               ))}
//             </div>
//             {/* Main Image */}
//             <div className="flex-1 bg-[#F9F1E7] rounded-xl overflow-hidden order-1 md:order-2 h-[500px]">
//               <img
//                 src={images[0]}
//                 alt="Asgaard sofa"
//                 className="w-full h-full object-contain mix-blend-multiply"
//               />
//             </div>
//           </div>

//           {/* Right: Product Details */}
//           <div className="flex flex-col">
//             <h1 className="text-4xl font-medium mb-2">Asgaard sofa</h1>
//             <p className="text-2xl text-[#9F9F9F] font-medium mb-4">
//               Rs. 250,000.00
//             </p>

//             {/* Rating */}
//             <div className="flex items-center gap-4 mb-4">
//               <div className="flex text-yellow-400">
//                 {[...Array(4)].map((_, i) => (
//                   <Star key={i} size={18} fill="currentColor" />
//                 ))}
//                 <Star
//                   size={18}
//                   className="text-yellow-400"
//                   fill="currentColor"
//                   fillOpacity={0.5}
//                 />
//               </div>
//               <span className="text-[#9F9F9F] text-sm border-l border-[#D9D9D9] pl-4">
//                 5 Customer Review
//               </span>
//             </div>

//             <p className="text-sm leading-relaxed mb-6 max-w-md">
//               Setting the bar as one of the loudest speakers in its class, the
//               Kilburn is a compact, stout-hearted hero with a well-balanced
//               audio which boasts a clear midrange and extended highs for a
//               sound.
//             </p>

//             {/* Size Selection */}
//             <div className="mb-6">
//               <span className="text-[#9F9F9F] text-sm block mb-3">Size</span>
//               <div className="flex gap-3">
//                 {["L", "XL", "XS"].map((size) => (
//                   <button
//                     key={size}
//                     onClick={() => setSelectedSize(size)}
//                     className={`w-8 h-8 rounded-md text-xs transition-colors ${selectedSize === size ? "bg-[#B88E2F] text-white" : "bg-[#F9F1E7] text-black hover:bg-[#B88E2F] hover:text-white"}`}
//                   >
//                     {size}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Color Selection */}
//             <div className="mb-8">
//               <span className="text-[#9F9F9F] text-sm block mb-3">Color</span>
//               <div className="flex gap-3">
//                 {[
//                   { name: "purple", class: "bg-[#816DFA]" },
//                   { name: "black", class: "bg-black" },
//                   { name: "gold", class: "bg-[#B88E2F]" },
//                 ].map((color) => (
//                   <button
//                     key={color.name}
//                     onClick={() => setSelectedColor(color.name)}
//                     className={`w-8 h-8 rounded-full ${color.class} ${selectedColor === color.name ? "ring-2 ring-offset-2 ring-gray-400" : ""}`}
//                   />
//                 ))}
//               </div>
//             </div>

//             {/* Actions */}
//             <div className="flex flex-wrap gap-4 pb-12 border-b border-[#D9D9D9] mb-8">
//               <div className="flex items-center border border-[#9F9F9F] rounded-xl px-4 py-3">
//                 <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
//                   <Minus size={16} />
//                 </button>
//                 <span className="mx-8 font-medium">{quantity}</span>
//                 <button onClick={() => setQuantity(quantity + 1)}>
//                   <Plus size={16} />
//                 </button>
//               </div>
//               <button className="border border-black rounded-xl px-12 py-3 hover:bg-black hover:text-white transition-all">
//                 Add To Cart
//               </button>
//               <button className="border border-black rounded-xl px-12 py-3 hover:bg-black hover:text-white transition-all">
//                 + Compare
//               </button>
//             </div>

//             {/* Metadata */}
//             <div className="space-y-3 text-[#9F9F9F] text-base">
//               <div className="flex gap-4">
//                 <span className="w-20">SKU</span> <span>: SS001</span>
//               </div>
//               <div className="flex gap-4">
//                 <span className="w-20">Category</span> <span>: Sofas</span>
//               </div>
//               <div className="flex gap-4">
//                 <span className="w-20">Tags</span>{" "}
//                 <span>: Sofa, Chair, Home, Shop</span>
//               </div>
//               <div className="flex gap-4 items-center">
//                 <span className="w-20">Share</span>
//                 <span className="flex gap-4 text-black">
//                   : <Facebook size={20} className="cursor-pointer" />
//                   <Linkedin size={20} className="cursor-pointer" />
//                   <Twitter size={20} className="cursor-pointer" />
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Section: Tabs */}
//         <div className="border-t border-[#D9D9D9] pt-12">
//           <div className="flex justify-center gap-12 mb-10 text-xl md:text-2xl">
//             <button
//               onClick={() => setActiveTab("description")}
//               className={
//                 activeTab === "description"
//                   ? "text-black font-medium"
//                   : "text-[#9F9F9F]"
//               }
//             >
//               Description
//             </button>
//             <button
//               onClick={() => setActiveTab("info")}
//               className={
//                 activeTab === "info"
//                   ? "text-black font-medium"
//                   : "text-[#9F9F9F]"
//               }
//             >
//               Additional Information
//             </button>
//             <button
//               onClick={() => setActiveTab("reviews")}
//               className={
//                 activeTab === "reviews"
//                   ? "text-black font-medium"
//                   : "text-[#9F9F9F]"
//               }
//             >
//               Reviews [5]
//             </button>
//           </div>

//           <div className="max-w-5xl mx-auto space-y-8 text-[#9F9F9F] leading-relaxed text-justify">
//             <p>
//               Embodying the raw, wayward spirit of rock 'n' roll, the Kilburn
//               portable active stereo speaker takes the unmistakable look and
//               sound of Marshall, unplugs the chords, and takes the show on the
//               road.
//             </p>
//             <p>
//               Weighing in under 7 pounds, the Kilburn is a lightweight piece of
//               vintage styled engineering. Setting the bar as one of the loudest
//               speakers in its class, the Kilburn is a compact, stout-hearted
//               hero with a well-balanced audio which boasts a clear midrange and
//               extended highs for a sound that is both articulate and pronounced.
//               The analogue knobs allow you to fine tune the controls to your
//               personal preferences while the guitar-influenced leather strap
//               enables easy and stylish travel.
//             </p>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
//               <div className="bg-[#F9F1E7] rounded-xl overflow-hidden h-80">
//                 <img
//                   src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600"
//                   alt="sofa detail"
//                   className="w-full h-full object-cover mix-blend-multiply"
//                 />
//               </div>
//               <div className="bg-[#F9F1E7] rounded-xl overflow-hidden h-80">
//                 <img
//                   src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=600"
//                   alt="sofa detail"
//                   className="w-full h-full object-cover mix-blend-multiply"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div>
//         <Title title={"Related Products"} />

//         <div className="col-span-2 grid  md:grid-cols-4 gap-1 md:gap-2 ">
//           {productData.slice(0, 4).map((item, idx) => (
//             <ProductCart key={idx} item={item} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SingleProductPage;
