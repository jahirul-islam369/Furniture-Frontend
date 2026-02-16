import React, { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { FaChevronDown, FaThLarge, FaList } from "react-icons/fa";
import { LuFilter } from "react-icons/lu";
import { RiDeleteBin5Fill } from "react-icons/ri";
import ReactRangeSliderInput from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";

import useFetch from "../../hook/useFetch";
import ProductCart from "../Shared/ProductCart";
import CoverPage from "../Shared/CoverPage";
import Features from "../Shared/Features";
import ScrollToTop from "../scrollTop";
import NoProductFound from "./NoProductFound";

const Product = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false); // Default sidebar open
  const [isViewMode, setIsViewMode] = useState("grid");

  // --- ১. URL থেকে স্টেট পড়া (Professional Standard) ---
  const q = searchParams.get("q") || "";
  const selectedCats = searchParams.get("category")
    ? searchParams.get("category").split(",")
    : [];
  const sort = searchParams.get("sort") || "newest";
  const page = parseInt(searchParams.get("page")) || 1;
  const minPrice = searchParams.get("minPrice") || 0;
  const maxPrice = searchParams.get("maxPrice") || 5000;

  const itemsPerPage = 12;

  // --- ২. ডায়নামিক এপিআই এন্ডপয়েন্ট ---
  const endpoint = `products?q=${encodeURIComponent(q)}&category=${encodeURIComponent(selectedCats.join(","))}&sort=${sort}&page=${page}&limit=${itemsPerPage}&minPrice=${minPrice}&maxPrice=${maxPrice}`;
  const { data: productData, loading } = useFetch(endpoint);

  // ক্যাটাগরি এবং সব প্রোডাক্টের ডাটা (কাউন্টিং এর জন্য)
  const { data: filterCategory = [] } = useFetch("category");
  const { data: categoryStats = [] } = useFetch("category-counts"); // টোটাল কাউন্ট দেখানোর জন্য সব প্রোডাক্ট

 
  const updateURL = (newParams) => {
    const params = new URLSearchParams(searchParams);

    Object.keys(newParams).forEach((key) => {
      const value = newParams[key];

      // যদি ভ্যালু খালি স্ট্রিং, ০ (প্রাইসের ক্ষেত্রে), বা ডিফল্ট ক্যাটাগরি হয় তবে প্যারামিটার রিমুভ করো
      if (
        value === "" ||
        value === "All Categories" ||
        (key === "minPrice" && value === 0) ||
        (key === "maxPrice" && value === 5000)
      ) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    setSearchParams(params);
  };

  const handleCategoryToggle = (catName) => {
    let newCats = [...selectedCats];
    if (newCats.includes(catName)) {
      newCats = newCats.filter((c) => c !== catName);
    } else {
      newCats.push(catName);
    }
    updateURL({ category: newCats.join(","), page: 1 });
  };

  const clearAllFilters = () => {
    setSearchParams({});
    setPriceRange([0, 5000]);
  };


  const [priceRange, setPriceRange] = useState([
    minPrice || 0,
    maxPrice || 5000,
  ]);

  // ২. যখন URL-এর minPrice/maxPrice চেঞ্জ হবে তখন স্টেট আপডেট করুন (যাতে ক্লিয়ার ফিল্টার কাজ করে)
  useEffect(() => {
    setPriceRange([Number(minPrice), Number(maxPrice)]);
  }, [minPrice, maxPrice]);

  const handlePriceFilter = () => {
    const params = new URLSearchParams(searchParams);

    // ১. যদি minPrice ০ এর বেশি হয় তবেই ইউআরএল-এ যোগ করো, নাহলে ডিলিট করো
    if (priceRange[0] > 0) {
      params.set("minPrice", priceRange[0]);
    } else {
      params.delete("minPrice");
    }

    // ২. যদি maxPrice ৫০০০ এর কম হয় তবেই ইউআরএল-এ যোগ করো, নাহলে ডিলিট করো
    if (priceRange[1] < 5000) {
      params.set("maxPrice", priceRange[1]);
    } else {
      params.delete("maxPrice");
    }

    params.set("page", "1"); // ফিল্টার করলে সবসময় ১ নম্বর পেজে যাবে
    setSearchParams(params);
  };

  const categoriesWithCount = filterCategory.map((cat) => {
    // ব্যাকএন্ডের স্ট্যাটস থেকে মিল খুঁজে বের করা
    const stat = categoryStats.find((s) => s._id === cat.name);
    return {
      ...cat,
      count: stat ? stat.total : 0, // যদি কাউন্ট না পাওয়া যায় তবে ০ দেখাবে
    };
  });

  // --- ৫. প্যাজিনেশন লজিক ---
  const totalPages = productData?.totalPages || 1;
  const renderPagination = () => {
    let pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => {
            updateURL({ page: i });
            window.scrollTo(0, 400);
          }}
          className={`join-item btn btn-md ${page === i ? "bg-p text-white" : "bg-white"}`}
        >
          {i}
        </button>,
      );
    }
    return pages;
  };

  useEffect(() => {
    const min = searchParams.get("minPrice");
    const max = searchParams.get("maxPrice");

    // যদি ইউআরএল-এ ভ্যালু থাকে তবে সেটি সেট করো, নাহলে ডিফল্ট ০ এবং ৫০০০
    setPriceRange([min ? Number(min) : 0, max ? Number(max) : 5000]);
  }, [searchParams]); // searchParams চেঞ্জ হলেই এটি কাজ করবে

  return (
    <div className="bg-gray-50 min-h-screen">
      <ScrollToTop />
      <CoverPage title={"Shop"} subTitle1={"Home"} subTitle2={"Shop"} />

      <div className="container mx-auto py-10 px-4 flex flex-col md:flex-row gap-8">
        {/* --- SIDEBAR FILTER --- */}
        <aside
          className={`${isFilterOpen ? "w-full md:w-1/4" : "w-0 hidden"} transition-all duration-300`}
        >
          <div className="bg-[#F9F1E7] p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Filters</h2>
              <button
                onClick={clearAllFilters}
                className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm font-medium"
              >
                <RiDeleteBin5Fill /> Clear All
              </button>
            </div>

            {/* Category Filter */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-700 mb-4 border-b pb-2">
                Product Category
              </h3>
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {categoriesWithCount.map((cat) => (
                  <label
                    key={cat._id}
                    className="flex justify-between items-center cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedCats.includes(cat.name)}
                        onChange={() => handleCategoryToggle(cat.name)}
                        className="checkbox checkbox-p checkbox-sm rounded"
                      />
                      <span
                        className={`text-sm ${selectedCats.includes(cat.name) ? "text-p font-bold" : "text-gray-600"}`}
                      >
                        {cat.name}
                      </span>
                    </div>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-500 group-hover:bg-p group-hover:text-white transition-all">
                      {cat.count}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-700 mb-4 border-b pb-2">
                Filter By Price
              </h3>
              <div className="px-2">
                <ReactRangeSliderInput
                  min={0}
                  max={5000}
                  step={10}
                  value={priceRange} // এখন লোকাল স্টেট ব্যবহার হবে
                  onInput={(val) => setPriceRange(val)} // স্লাইড করার সময় শুধু স্টেট আপডেট হবে
                />
                <div className="flex justify-between mt-4 text-sm font-bold text-gray-700">
                  <span>Min: ${priceRange[0]}</span>
                  <span>Max: ${priceRange[1]}</span>
                </div>
                <button
                  onClick={handlePriceFilter}
                  className="btn bg-p btn-sm w-full mt-4 text-white shadow-md"
                >
                  Apply Filter
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* --- MAIN PRODUCT AREA --- */}
        <main className="flex-1">
          {/* Top Control Bar */}
          <div className="bg-[#F9F1E7] p-4 rounded-xl shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4 border border-gray-100">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`p-2 rounded-lg border ${isFilterOpen ? "bg-p text-white" : "bg-gray-50 text-gray-600"}`}
              >
                <LuFilter size={20} />
              </button>
              <div className="hidden md:flex gap-2 border-l pl-4">
                <button
                  onClick={() => setIsViewMode("grid")}
                  className={`p-2 rounded ${isViewMode === "grid" ? "text-p bg-orange-50" : "text-gray-400"}`}
                >
                  <FaThLarge />
                </button>
                <button
                  onClick={() => setIsViewMode("list")}
                  className={`p-2 rounded ${isViewMode === "list" ? "text-p bg-orange-50" : "text-gray-400"}`}
                >
                  <FaList />
                </button>
              </div>
              <p className="text-sm text-gray-500 font-medium">
                {q ? `Results for "${q}"` : "All Products"} | Found{" "}
                {productData?.totalItems || 0} items
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-500">
                Sort By:
              </span>
              <select
                value={sort}
                onChange={(e) => updateURL({ sort: e.target.value, page: 1 })}
                className="select select-bordered select-sm focus:outline-none border-gray-200"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-80 bg-gray-200 animate-pulse rounded-xl"
                ></div>
              ))}
            </div>
          ) : productData?.products?.length > 0 ? (
            <>
              <div
                className={`grid gap-3 ${
                  isViewMode === "list"
                    ? "grid-cols-1"
                    : isFilterOpen
                      ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                      : "grid-cols-2 md:grid-cols-4 lg:grid-cols-6"
                }`}
              >
                {productData.products.map((item) => (
                  <div key={item._id} className="h-full">
                    <ProductCart item={item} isViewMode={isViewMode} />
                  </div>
                ))}
              </div>

              {/* Professional Pagination */}
              <div className="flex justify-center mt-12">
                <div className="join border-none shadow-md rounded-xl overflow-hidden">
                  <button
                    disabled={page === 1}
                    onClick={() => updateURL({ page: page - 1 })}
                    className="join-item btn btn-md bg-white border-gray-100"
                  >
                    «
                  </button>
                  {renderPagination()}
                  <button
                    disabled={page === totalPages}
                    onClick={() => updateURL({ page: page + 1 })}
                    className="join-item btn btn-md bg-white border-gray-100"
                  >
                    »
                  </button>
                </div>
              </div>
            </>
          ) : (
            <NoProductFound />
          )}
        </main>
      </div>
      <Features />
    </div>
  );
};

export default Product;
