import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from "react-icons/fa";
import CoverPage from "../Shared/CoverPage";
import Features from "../Shared/Features";
import ScrollToTop from "../scrollTop";


const ContactSection = () => {
  return (
    <div className="">
      <ScrollToTop/>
      <CoverPage title={"Contact"} subTitle1={"Home"} subTitle2={"Contact"} />
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-black mb-4">
            Get In Touch With Us
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base">
            For More Information About Our Product & Services. Please Feel Free
            To Drop Us An Email. Our Staff Always Be There To Help You Out. Do
            Not Hesitate!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 pt-4">
          {/* Left Side: Contact Information */}
          <div className="space-y-10 lg:col-span-1 flex flex-col items-center md:items-start pl-0 lg:pl-20">
            {/* Address */}
            <div className="flex gap-4">
              <FaMapMarkerAlt className="text-black text-xl mt-1 shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-black">Address</h4>
                <p className="text-sm text-gray-800 leading-relaxed mt-1">
                  238 5th St Avenue, New <br /> York NY10000, United <br />{" "}
                  States
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <FaPhoneAlt className="text-black text-xl mt-1 shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-black">Phone</h4>
                <p className="text-sm text-gray-800 mt-1">
                  Mobile: +(84) 546-6789 <br />
                  Hotline: +(84) 456-6789
                </p>
              </div>
            </div>

            {/* Working Time */}
            <div className="flex gap-4">
              <FaClock className="text-black text-xl mt-1 shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-black">Working Time</h4>
                <p className="text-sm text-gray-800 mt-1">
                  Monday-Friday: 9:00 - <br /> 22:00 <br />
                  Saturday-Sunday: 9:00 - <br /> 21:00
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-2">
            <form className="space-y-6 max-w-xl mx-auto md:mx-0">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-bold text-black mb-3"
                >
                  Your name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Abc"
                  className="w-full border border-gray-300 rounded-lg p-4 focus:ring-1 focus:ring-[#B88E2F] focus:outline-none placeholder-gray-400"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-bold text-black mb-3"
                >
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Abc@def.com"
                  className="w-full border border-gray-300 rounded-lg p-4 focus:ring-1 focus:ring-[#B88E2F] focus:outline-none placeholder-gray-400"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-bold text-black mb-3"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  placeholder="This is an optional"
                  className="w-full border border-gray-300 rounded-lg p-4 focus:ring-1 focus:ring-[#B88E2F] focus:outline-none placeholder-gray-400"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-bold text-black mb-3"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows="3"
                  placeholder="Hi! I'd like to ask about"
                  className="w-full border border-gray-300 rounded-lg p-4 focus:ring-1 focus:ring-[#B88E2F] focus:outline-none placeholder-gray-400 resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#B88E2F] text-white py-3 px-16 rounded-md hover:bg-[#a07b26] transition-colors font-medium text-sm"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Features/>
    </div>
  );
};

export default ContactSection;
