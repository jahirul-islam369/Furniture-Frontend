import React, { useState, useEffect, useRef } from "react";
import { IoCloseCircleOutline, IoSearchSharp } from "react-icons/io5";
import { RiArrowDropDownLine } from "react-icons/ri";
import useFetch from "../../hook/useFetch";
import ProductCart from "./ProductCart";
import { useNavigate } from "react-router";

const SearchPage = () => {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const { data: category = [] } = useFetch("category");
  const [loadingSearch, setLoadingSearch] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  console.log(results);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropDownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ২. মেইন সার্চ বাটনের জন্য ফাংশন
  const executeSearch = (queryTerm, queryCategory) => {
    const params = new URLSearchParams();

    if (queryTerm.trim()) params.set("q", queryTerm.trim());
    if (queryCategory && queryCategory !== "All Categories") {
      params.set("category", queryCategory);
    }

    // navigate করবে /shop?q=iphone&category=Phone স্টাইলে
    navigate(`/shop?${params.toString()}`);

    const modal = document.getElementById("search_modal");
    if (modal) modal.close();

    const mobileModal = document.getElementById("mobile_search_modal");
    if (mobileModal) mobileModal.close();
  };

  const handleSearch = () => {
    if (!searchTerm.trim() && selectedCategory === "All Categories") {
      setError("⚠️ Please enter a keyword or select a category");
      setTimeout(() => setError(""), 3000);
      return;
    }

    executeSearch(searchTerm, selectedCategory);
  };

  const handlePopularSearch = (catName) => {
    setSelectedCategory(catName);
    setSearchTerm("");
    executeSearch("", catName);
  };

  return (
    <div className="p-6 h-full flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800">Search Products</h2>
        <p className="text-gray-500 text-sm">Find what you're looking for</p>
      </div>

      {/* Search Input Group */}
      <div className="flex flex-row items-center w-full border-2 border-p rounded-lg overflow-visible bg-white h-12 md:h-14">
        {/* ১. সার্চ ইনপুট (বড় জায়গা নিবে) */}
        <div className="relative flex-1 flex items-center h-full">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSearch();
              }
            }}
            className="w-full pl-3 pr-8 outline-none text-sm md:text-base bg-transparent"
          />

          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-2 text-gray-400 hover:text-gray-600"
            >
              <IoCloseCircleOutline size={18} />
            </button>
          )}
        </div>

        {/* ২. ক্যাটাগরি সেকশন (মাঝখানে থাকবে এবং নির্দিষ্ট জায়গা নিবে) */}
        <div
          className="relative border-l border-gray-200 h-full flex items-center"
          ref={dropdownRef}
        >
          <button
            type="button"
            onClick={() => setIsDropDownOpen(!isDropDownOpen)}
            className="flex items-center justify-between gap-1 px-2 md:px-4 w-[120px] md:w-[160px] text-gray-700 hover:bg-gray-50 h-full transition-all"
          >
            <span className="truncate text-xs md:text-sm font-medium">
              {selectedCategory === "All Categories"
                ? " All Categories"
                : selectedCategory}
            </span>
            <RiArrowDropDownLine
              className={`text-xl md:text-2xl transition-transform ${isDropDownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Category List Dropdown */}
          {isDropDownOpen && (
            <div className="absolute top-full right-0 w-48 md:w-60 bg-white shadow-2xl border border-gray-100 mt-1 rounded-md z-50 max-h-48 overflow-y-auto animate-in fade-in zoom-in duration-200">
              <div
                className="p-3 text-sm hover:bg-gray-100 cursor-pointer border-b border-gray-50"
                onClick={() => {
                  setSelectedCategory("All Categories");
                  setIsDropDownOpen(false);
                }}
              >
                All Categories
              </div>
              {category.map((item) => (
                <div
                  key={item._id}
                  className="p-3 text-sm hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setSelectedCategory(item.name);
                    setIsDropDownOpen(false);
                  }}
                >
                  {item.name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ৩. সার্চ বাটন (শেষে থাকবে) */}
        <button
          onClick={handleSearch}
          className="bg-p text-white px-4 md:px-6 h-full hover:bg-opacity-90 transition-colors flex items-center justify-center"
        >
          <IoSearchSharp size={20} />
        </button>
      </div>

      {/* এরর মেসেজ ইনপুটের নিচে দেখানোর জন্য */}
      {error && (
        <p className="text-red-500 text-[10px] md:text-xs mt-1 ml-2 animate-pulse">
          {error}
        </p>
      )}

      {/* Suggestions Area */}
      <div className="mt-8 overflow-y-auto">
        <p className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
          Popular Searches
        </p>
        <div className="flex flex-wrap gap-2">
          {category.slice(0, 6).map((item) => (
            <button
              key={item._id}
              onClick={() => {
                handlePopularSearch(item.name);
              }}
              className="px-4 py-1.5 rounded-full bg-gray-100 text-sm text-gray-600 hover:bg-p hover:text-white transition-all"
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* ২. সার্চ রেজাল্ট ডিসপ্লে এরিয়া */}
      <div className="mt-10 flex-1">
        {loadingSearch ? (
          <div className="flex justify-center items-center py-20">
            <span className="loading loading-spinner loading-lg text-p"></span>{" "}
            {/* DaisyUI বা সাধারণ লোডার */}
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* ৩. এখানে ProductCart কম্পোনেন্ট ব্যবহার করা হয়েছে */}
            {results.map((product) => (
              <ProductCart
                key={product._id}
                item={product}
                isViewMode="grid" // সার্চ পেজে সাধারণত গ্রিড ভিউ ভালো দেখায়
              />
            ))}
          </div>
        ) : (
          /* ৪. কিছু খুঁজে না পেলে এই মেসেজটি দেখাবে */
          searchTerm &&
          !loadingSearch && (
            <div className="text-center py-4">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-700">
                No Results Found
              </h3>
              <p className="text-gray-500">
                Try searching with different keywords or categories.
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default SearchPage;
