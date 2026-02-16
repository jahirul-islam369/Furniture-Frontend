import React from "react";
import { LuFilter } from "react-icons/lu";
import { useSearchParams } from "react-router";

const NoProductFound = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";
  const categoryQuery = searchParams.get("category") || "All Categories";
  return (
    <div>
      {" "}
      <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
        <div className="bg-red-100 p-6 rounded-full mb-4">
          <LuFilter className="text-5xl text-red-500" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          No Products Found!
        </h3>
        <p className="text-gray-500 text-center max-w-md px-4">
          Sorry, we couldn't find any products matching
          <span className="font-semibold text-black">
            {" "}
            "{searchQuery || categoryQuery}"
          </span>
          . Please try a different keyword or adjust your filters.
        </p>
        <button
          onClick={() => (window.location.href = "/shop")} // অথবা ফিল্টার স্টেট রিসেট করার ফাংশন
          className="mt-6 btn bg-p text-white px-8 rounded-full hover:bg-opacity-90 transition-all"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default NoProductFound;
