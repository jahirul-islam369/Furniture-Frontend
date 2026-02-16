import React from "react";
import { useNavigate } from "react-router";

const SuccessPage = () => {
  const navigate=useNavigate()
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <svg
              className="w-16 h-16 text-green-500 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              ></path>
            </svg>
          </div>
        </div>

        {/* Text Content */}
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Payment Successful!
        </h2>
        <p className="text-gray-600 mb-8">
          Thank you for your purchase. Your order has been confirmed and is
          being processed.
        </p>

        {/* Order Summary Card */}
        <div className="bg-gray-50 rounded-lg p-4 mb-8 text-left">
          <div className="flex justify-between mb-2">
            <span className="text-gray-500 text-sm font-medium">
              Order Number:
            </span>
            <span className="text-gray-900 text-sm font-bold">#STR-99231</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 text-sm font-medium">
              Amount Paid:
            </span>
            <span className="text-gray-900 text-sm font-bold">$49.00</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate("/user/myOrder")}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
          >
            Go to Dashboard
          </button>

          <button
            onClick={() => window.print()}
            className="w-full bg-white text-gray-700 border border-gray-200 py-3 rounded-xl font-semibold hover:bg-gray-50 transition duration-300"
          >
            Download Receipt
          </button>
        </div>

        {/* Footer Support Link */}
        <p className="mt-8 text-sm text-gray-500">
          Having trouble?{" "}
          <a href="#" className="text-indigo-600 hover:underline">
            Contact Support
          </a>
        </p>
      </div>
    </div>
  );
};

export default SuccessPage;
