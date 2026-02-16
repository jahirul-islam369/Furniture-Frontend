import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#adacaf55] p-5 md:px-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand & Address */}
          <div className="flex flex-col gap-8">
            <h2 className="text-2xl font-bold text-black">Funiro.</h2>
            <div className="text-gray-400 text-sm leading-relaxed max-w-[200px]">
              400 University Drive Suite 200 Coral Gables, <br />
              FL 33134 USA
            </div>
          </div>

          {/* Column 2: Links */}
          <div className="flex flex-col">
            <h3 className="text-gray-400 font-medium mb-10">Links</h3>
            <nav className="flex flex-col gap-8 font-bold text-black">
              <a href="#" className="hover:text-gray-600 transition-colors">
                Home
              </a>
              <a href="#" className="hover:text-gray-600 transition-colors">
                Shop
              </a>
              <a href="#" className="hover:text-gray-600 transition-colors">
                About
              </a>
              <a href="#" className="hover:text-gray-600 transition-colors">
                Contact
              </a>
            </nav>
          </div>

          {/* Column 3: Help */}
          <div className="flex flex-col">
            <h3 className="text-gray-400 font-medium mb-10">Help</h3>
            <nav className="flex flex-col gap-8 font-bold text-black">
              <a href="#" className="hover:text-gray-600 transition-colors">
                Payment Options
              </a>
              <a href="#" className="hover:text-gray-600 transition-colors">
                Returns
              </a>
              <a href="#" className="hover:text-gray-600 transition-colors">
                Privacy Policies
              </a>
            </nav>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col">
            <h3 className="text-gray-400 font-medium mb-10">Newsletter</h3>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="border-b border-black text-sm py-1 outline-none w-full sm:w-auto focus:placeholder-transparent placeholder:text-gray-400"
              />
              <button className="border-b border-black text-sm font-bold pb-1 uppercase tracking-wider hover:text-gray-600 transition-colors shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8 mt-12">
          <p className="text-black text-sm">2023 furino. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
