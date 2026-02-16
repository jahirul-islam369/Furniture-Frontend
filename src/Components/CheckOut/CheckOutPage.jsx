import React, { useContext, useState } from "react";
import { ChevronDown } from "lucide-react";
import CoverPage from "../Shared/CoverPage";
import Features from "../Shared/Features";
import { CartContext } from "../Context/CartContext";
import { AuthContext } from "../Context/AuthContext";
import { useForm } from "react-hook-form";
import axiosPublic from "../../Config/axiosPublic";

const CheckoutPage = () => {
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("COD");
 const { user } = useContext(AuthContext);
  const { cartState, refetch, handleUpdateQuantity, error } =
      useContext(CartContext);
    console.log(cartState);
  
    const SubtotalPrice = cartState?.reduce(
      (acc, item) => acc + item.productInfo.originalPrice * item.quantity,
      0,
    );
  
    const totalPrice = cartState?.reduce(
      (acc, item) => acc + item.productInfo.offeredPrice * item.quantity,
      0,
    );

     const {
       register,
       handleSubmit,
       watch,
       formState: { errors },
     } = useForm();

     const onSubmit = async (data) => {
       const payload = {
         ...data,
         cartData: cartState,
         email: user.email,
         paymentMethod: selectedPaymentMethod,
       };
       console.log(payload);

    

       try {
         const result = await axiosPublic.post("/order", payload);
         if (result.data.url) {
           window.location.href = result.data.url;
         }
         console.log(result.data);
       } catch (error) {
         console.log(error);
       }
     };
     console.log(watch("example"));

  return (
    <div className="mt-26">
      <CoverPage title={"Checkout"} subTitle1={"Home"} subTitle2={"Checkout"} />
      <div className="max-w-7xl mx-auto px-4 py-16 font-sans text-black">
        <form className="space-y-8" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Left Side: Billing Details Form */}
            <section>
              <h2 className="text-4xl font-semibold mb-10">Billing details</h2>

              {/* First & Last Name */}
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <label
                    htmlFor="first_name"
                    className="block font-medium mb-4"
                  >
                    First Name
                  </label>
                  <input
                    placeholder="Enter your first name"
                    id="first_name"
                    type="text"
                    required
                    {...register("first_name", { required: true })}
                    className="w-full border border-[#9F9F9F] rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-p"
                  />
                </div>
                <div className="flex-1">
                  <label htmlFor="last_name" className="block font-medium mb-4">
                    Last Name
                  </label>
                  <input
                    placeholder="Enter your last name"
                    id="last_name"
                    type="text"
                    required
                    {...register("last_name", { required: true })}
                    className="w-full border border-[#9F9F9F] rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-p"
                  />
                </div>
              </div>

              {/* Company Name */}
              <div>
                <label
                  htmlFor="company_name"
                  className="block font-medium mb-4"
                >
                  Company Name (Optional)
                </label>
                <input
                  placeholder="Enter your company name"
                  id="company_name"
                  type="text"
                  {...register("company_name")}
                  className="w-full border border-[#9F9F9F] rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-p"
                />
              </div>

              {/* Country / Region */}
              <div className="relative">
                <label htmlFor=" country" className="block font-medium mb-4">
                  Country / Region
                </label>
                <select
                  placeholder="Enter your Country / Region "
                  id="country"
                  {...register("country")}
                  className="w-full border border-[#9F9F9F] rounded-lg p-4 appearance-none focus:outline-none focus:ring-1 focus:ring-p text-[#9F9F9F] "
                >
                  <option>Sri Lanka</option>
                  <option>Bangladesh</option>
                  <option>India</option>
                </select>
                <ChevronDown
                  className="absolute right-4 bottom-5 text-[#9F9F9F]"
                  size={20}
                />
              </div>

              {/* Street Address */}
              <div>
                <label
                  htmlFor="street_address"
                  className="block font-medium mb-4"
                >
                  Street address
                </label>
                <input
                  placeholder="Enter your street address"
                  id="street_address"
                  type="text"
                  required
                  {...register("street_address", { required: true })}
                  className="w-full border border-[#9F9F9F] rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-p"
                />
              </div>

              {/* Town / City */}
              <div>
                <label htmlFor="Town_city" className="block font-medium mb-4">
                  Town / City
                </label>
                <input
                  placeholder="Enter your Town city"
                  id="Town_city"
                  type="text"
                  required
                  {...register("Town_city", { required: true })}
                  className="w-full border border-[#9F9F9F] rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-p"
                />
              </div>

              {/* Province */}
              <div className="relative">
                <label htmlFor="province" className="block font-medium mb-4">
                  Province
                </label>
                <select
                  placeholder="Enter your province"
                  id="province"
                  required
                  {...register("provinc", { required: true })}
                  className="w-full border border-[#9F9F9F] rounded-lg p-4 appearance-none focus:outline-none focus:ring-1 focus:ring-p text-[#9F9F9F]"
                >
                  <option>Western Province</option>
                  <option>Central Province</option>
                </select>
                <ChevronDown
                  className="absolute right-4 bottom-5 text-[#9F9F9F]"
                  size={20}
                />
              </div>

              {/* ZIP code */}
              <div>
                <label htmlFor="zip_code" className="block font-medium mb-4">
                  ZIP code
                </label>
                <input
                  placeholder="Enter your zip code"
                  id="zip_code"
                  type="text"
                  required
                  {...register("zip_code", { required: true })}
                  className="w-full border border-[#9F9F9F] rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-p"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block font-medium mb-4">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="Enter your phone number"
                  {...register("phone", { required: true })}
                  className="w-full border border-[#9F9F9F] rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-p"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block font-medium mb-4">
                  Email address
                </label>
                <input
                  placeholder="Enter your email"
                  id="email"
                  type="email"
                  required
                  {...register("Billing_email", { required: true })}
                  className="w-full border border-[#9F9F9F] rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-p"
                />
              </div>

              {/* Additional Info */}
              <div className="pt-4">
                <label
                  htmlFor="Additional_info"
                  className="block font-medium mb-4"
                >
                  Additional information
                </label>
                <input
                  type="text"
                  id="Additional_info"
                  placeholder="Additional information"
                  {...register("Additional_info", { required: true })}
                  className="w-full border border-[#9F9F9F] rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-p"
                />
              </div>
            </section>

            {/* Right Side: Order Summary & Payment */}
            <section className="py-10">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center text-2xl font-medium">
                  <span>Product</span>
                  <span>Subtotal</span>
                </div>

                {/* Item Row */}
                {cartState.map((item) => (
                  <div
                    key={item._id}
                    className="flex justify-between items-center"
                  >
                    <span className="text-[#9F9F9F]">
                      {item.productInfo.title}
                      <span className="text-black font-medium ml-2">
                        X {item.quantity}
                      </span>
                    </span>
                    <span className="font-light">
                      USD. {item.productInfo.originalPrice * item.quantity}
                    </span>
                  </div>
                ))}

                {/* Subtotal Row */}
                <div className="flex justify-between items-center">
                  <span>Subtotal</span>
                  <span className="font-light font-semibold">
                    USD. {SubtotalPrice}
                  </span>
                </div>

                {/* Total Row */}
                <div className="flex justify-between items-center pt-2">
                  <span>Total</span>
                  <span className="text-p text-2xl font-bold">
                    USD. {totalPrice}
                  </span>
                </div>
              </div>

              <hr className="my-8 border-gray-200" />

              {/* Payment Methods */}
              {/* <div className="space-y-4">
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "bank-transfer"}
                    onChange={() => setPaymentMethod("bank-transfer")}
                    className="w-4 h-4 accent-black"
                  />
                  <span
                    className={
                      paymentMethod === "bank-transfer"
                        ? "text-black"
                        : "text-[#9F9F9F]"
                    }
                  >
                    Direct Bank Transfer
                  </span>
                </label>
                {paymentMethod === "bank-transfer" && (
                  <p className="text-[#9F9F9F] text-sm leading-relaxed text-justify font-light">
                    Make your payment directly into our bank account. Please use
                    your Order ID as the payment reference. Your order will not
                    be shipped until the funds have cleared in our account.
                  </p>
                )}
              </div>

              <label className="flex items-center gap-3 text-[#9F9F9F] cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  onChange={() => setPaymentMethod("bank-transfer-2")}
                  className="w-4 h-4 accent-black"
                />
                <span>Direct Bank Transfer</span>
              </label>

              <label className="flex items-center gap-3 text-[#9F9F9F] cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  onChange={() => setPaymentMethod("cod")}
                  className="w-4 h-4 accent-black"
                />
                <span>Cash On Delivery</span>
              </label>
            </div> */}
              <div className=" ">
                <h2 className="text-xl font-semibold">Payment Method</h2>
                <p className="text-black/70 my-2">
                  Please select Payment Mehod
                </p>
                <div className="mt-5">
                  <input
                    type="radio"
                    name="radio-10"
                    onChange={() => setSelectedPaymentMethod("COD")}
                    className="radio mr-2 radio-error"
                    defaultChecked
                  />
                  Cash On Delivery
                </div>
                <div>
                  <input
                    type="radio"
                    name="radio-10"
                    onChange={() => setSelectedPaymentMethod("Stripe")}
                    className="radio mr-2 mt-2 radio-error"
                  />{" "}
                  Payment with Stripe
                </div>
                <div className="flex">
                  <input
                    type="radio"
                    name="radio-10"
                    onChange={() => setSelectedPaymentMethod("SSL")}
                    className="radio mr-2 mt-2 radio-error"
                  />{" "}
                  Payment with SSLCOMMERZ
                </div>
              </div>

              {/* Policy Text */}
              <p className="mt-8 text-black leading-relaxed text-justify font-light">
                Your personal data will be used to support your experience
                throughout this website, to manage access to your account, and
                for other purposes described in our{" "}
                <span className="font-bold cursor-pointer">privacy policy</span>
                .
              </p>

              {/* Place Order Button */}
              <div className="mt-10 flex justify-center">
                <button
                  type="submit"
                  className="border border-black rounded-xl py-4 px-20 text-xl hover:bg-black hover:text-white transition-all duration-300"
                >
                  Place order
                </button>
              </div>
            </section>
          </div>
          {errors.exampleRequired && <span>This field is required</span>}
        </form>
      </div>
      <Features />
    </div>
  );
};

export default CheckoutPage;
