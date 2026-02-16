import React from "react";
import { Link } from "react-router-dom";
import { XCircle, ArrowLeft, RefreshCcw, HelpCircle } from "lucide-react";

const PaymentFailed = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] px-6 py-12">
      <div className="max-w-md w-full bg-white border border-gray-100 shadow-2xl rounded-3xl p-10 text-center transform transition-all hover:scale-[1.01]">
        {/* Error Header */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-50 p-4 rounded-full">
            <XCircle className="text-red-500 w-16 h-16 stroke-[1.5]" />
          </div>
        </div>

        {/* Content Section */}
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">
          Payment Failed
        </h1>
        <p className="text-gray-500 leading-relaxed mb-8">
          We couldn't process your transaction. This might be due to
          insufficient funds, an expired card, or a temporary connection issue
          with your bank.
        </p>

        {/* Security Message */}
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-8">
          <p className="text-sm text-amber-700">
            <strong>Note:</strong> If any amount was deducted from your account,
            it will be automatically refunded within 5-7 business days.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4">
          <Link
            to="/checkoutPage"
            className="flex items-center justify-center gap-2 w-full bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-95"
          >
            <RefreshCcw size={18} />
            Try Payment Again
          </Link>

          <Link
            to="/"
            className="flex items-center justify-center gap-2 w-full bg-white border-2 border-gray-200 hover:border-gray-900 text-gray-700 hover:text-gray-900 font-bold py-4 rounded-xl transition-all"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>

        {/* Support Section */}
        <div className="mt-10 pt-8 border-t border-gray-100">
          <p className="text-gray-400 text-sm flex items-center justify-center gap-1">
            <HelpCircle size={14} />
            Need help with your order?
          </p>
          <a
            href="mailto:support@yourdomain.com"
            className="text-blue-600 hover:text-blue-700 font-semibold text-sm underline decoration-2 underline-offset-4"
          >
            Contact Customer Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailed;
