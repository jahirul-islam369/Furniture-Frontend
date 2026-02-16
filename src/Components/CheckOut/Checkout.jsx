import { useContext, useState } from "react";
import CheckoutCard from "./CheckouCard";
import { AuthContext } from "../Context/AuthContext";
import { useForm } from "react-hook-form";
import { CartContext } from "../Context/CartContext";
import axiosPublic from "../../Config/axiosPublic";

const Checkout = () => {
  const { cartState, refetch, handleUpdateQuantity } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("COD");
  console.log(selectedPaymentMethod);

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
    <div className="flex flex-col  lg:flex-row container mx-auto p-5 w-full gap-5">
      <div className="flex flex-col md:flex-row lg:flex-col gap-3 w-full lg:w-1/3  ">
        <div className="border border-black/60 p-5 ">
          <h2 className="text-xl font-semibold">Summary</h2>

          <div className="flex mb-2 mt-5 justify-between">
            <p className="text-black/70">sub Total </p>
            <p>$150.00</p>
          </div>
          <div className="flex justify-between">
            <p className="text-black/70">Delivery Charge </p>
            <p>$10.00</p>
          </div>

          <hr className="my-5 text-black/20" />
          <div className="flex justify-between">
            <p className="text-black text-lg font-semibold">Total Amount </p>
            <p>$160.00</p>
          </div>

          <div className="space-y-3 mt-5 h-[400px] flex flex-col overflow-y-auto">
            {cartState?.map((item, index) => (
              <CheckoutCard key={index} item={item} />
            ))}
          </div>
        </div>

        <div className="border lg:mt-5  p-5 border-black/60">
          <h2 className="text-xl font-semibold">Payment Method</h2>
          <p className="text-black/70 my-2">Please select Payment Mehod</p>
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
      </div>
      <div className=" w-full lg:w-2/3 space-y-4 border border-black/60 p-5 ">
        <h2 className="text-xl font-semibold">Billing Information</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex-1">
            <label htmlFor="first_name">
              First Name <span className="text-p">*</span>
            </label>
            <input
              placeholder="Enter your first name"
              id="first_name"
              type="text"
              required
              {...register("first_name", { required: true })}
              className="input mt-2 focus:outline-0 w-full focus:border-2 focus:border-p input-border"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="last_name">Last Name </label>
            <input
              placeholder="Enter your last name"
              id="last_name"
              type="text"
              {...register("last_name", { required: true })}
              className="input mt-2 focus:outline-0 w-full focus:border-2 focus:border-p  input-border"
            />
          </div>

          <div className="flex-1 mt-5">
            <label htmlFor="address">
              Address <span className="text-p">*</span>
            </label>
            <input
              placeholder="Enter your address"
              id="address"
              type="text"
              required
              {...register("address", { required: true })}
              className="input mt-2 focus:outline-0 w-full  focus:border-2 focus:border-p input-border"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="city">City </label>
            <input
              placeholder="Enter your city name"
              id="city"
              type="text"
              {...register("city", { required: true })}
              className="input mt-2 focus:outline-0 w-full focus:border-2 focus:border-p  input-border"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="post_code">Post Code </label>
            <input
              placeholder="Enter your post code"
              id="post_code"
              type="text"
              {...register("post_code", { required: true })}
              className="input mt-2 focus:outline-0 w-full focus:border-2 focus:border-p  input-border"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="country">Country </label>
            <input
              placeholder="Enter Your Country Name"
              id="country"
              type="text"
              {...register("country", { required: true })}
              className="input mt-2 focus:outline-0 w-full focus:border-2 focus:border-p input-border"
            />
          </div>

          <div className="flex justify-end mt-8">
            <button type="submit" className="btn ml-auto  bg-p  text-white">
              Place Order
            </button>
          </div>
          {errors.exampleRequired && <span>This field is required</span>}
        </form>
      </div>
    </div>
  );
};

export default Checkout;
