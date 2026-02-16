import banner from "../../assets/Home/fruniture-background.svg";
import { Link } from "react-router";

const Banner = () => {
  return (
    <section
      className="relative w-full h-[500px] md:h-[600px] lg:h-[85vh] bg-cover bg-center bg-no-repeat flex items-center justify-center md:justify-end"
      style={{ backgroundImage: `url('${banner}')` }}
    >
      {/* Content Box */}
      <div className="bg-[#FFF3E3] mx-4 md:mx-0 md:mr-10 lg:mr-20 p-6 md:p-10 lg:p-14 max-w-full md:max-w-[550px] lg:max-w-[643px] rounded-md shadow-lg transition-all duration-300">
        <h6 className="text-sm md:text-base font-semibold tracking-[3px] text-gray-800 font-poppins mb-2 md:mb-4">
          New Arrival
        </h6>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-p leading-tight font-poppins">
          Discover Our <br className="hidden sm:block" /> New Collection
        </h1>

        <p className="text-gray-700 text-sm md:text-base lg:text-lg mt-4 mb-6 md:mb-8 font-medium leading-relaxed">
          Stylish, durable furniture for every home. Explore modern sofas,
          tables, beds, and decor to create comfort, elegance, and lasting
          quality.
        </p>

        <div className="flex justify-start">
          <Link to="/shop">
            <button className="bg-p text-white px-8 md:px-12 py-3 md:py-4 uppercase text-sm md:text-base font-bold hover:bg-opacity-90 transition-all duration-300 transform active:scale-95 shadow-md rounded-full">
              Buy Now
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Banner;
