import React, { useState } from "react";
import {
  Globe,
  MoveRight,
  PenTool,
  ShieldCheck,
  Star,
  Users,
  Leaf,
  Heart,
  Award,
  ChevronDown,
  CheckCircle2,
  Mail,
} from "lucide-react";
import aboutp1 from "../../assets/Home/about-p2.jpg"
import ScrollToTop from "../scrollTop";

const AboutUs = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      q: "Do you offer custom furniture design?",
      a: "Yes. Our designers work with you to create pieces tailored to your specific space and style.",
    },
    {
      q: "What is your warranty policy?",
      a: "We provide a 10-year structural warranty and a lifetime guarantee against wood-boring insects.",
    },
  ];

  return (
    <div>
      <ScrollToTop/>
      <div className=" overflow-x-hidden">
        <div className="bg-[#FCFAFA] text-slate-900 font-sans">
          {/* --- Section 1: REFINED HERO --- */}
          <section className="relative pt-5 pb-5 lg:pt-5 lg:pb-5 overflow-hidden">
            <div className="container mx-auto px-6">
              <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="w-full lg:w-2/3 relative z-10">
                  <span className="inline-block text-amber-600 text-xs font-bold uppercase tracking-[0.4em] mb-6">
                    Since 2012 • Premium Craftsmanship
                  </span>

                  <h1 className="leading-[1.1] mb-10">
                    <span className="block text-slate-400 text-2xl md:text-3xl font-light italic mb-2">
                      Defining
                    </span>
                    <span className="block text-5xl md:text-7xl lg:text-8xl font-serif text-slate-900">
                      The Art of <br />
                      <span className="relative">
                        Living Well
                        <span className="absolute bottom-4 left-0 w-full h-[2px] bg-amber-200 -z-10 hidden md:block"></span>
                      </span>
                    </span>
                  </h1>

                  <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mt-12">
                    <p className="max-w-md text-slate-500 text-lg leading-relaxed border-l-2 border-slate-200 pl-6">
                      We believe furniture is the soul of a home. Our pieces are
                      designed to bring harmony, comfort, and timeless beauty to
                      your living spaces.
                    </p>
                    <button className="bg-slate-900 text-white px-10 py-5 rounded-full hover:bg-amber-600 transition-all duration-300 flex items-center gap-3 group shadow-xl uppercase text-xs font-bold tracking-widest">
                      View Gallery{" "}
                      <MoveRight
                        size={16}
                        className="group-hover:translate-x-2 transition-transform"
                      />
                    </button>
                  </div>
                </div>

                {/* Decorative Side Image (Fix: Added Reliable Image URL) */}
                <div className="w-full lg:w-1/3 relative">
                  <div className="aspect-[3/4] rounded-t-full overflow-hidden shadow-2xl border-[12px] border-white bg-slate-200">
                    <img
                      src={aboutp1}
                      alt="Premium Sofa Design"
                      className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/600x800?text=Premium+Furniture"; // ইমেজ না আসলে এটি দেখাবে
                      }}
                    />
                  </div>

                  {/* Floating Badge */}
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-lg rounded-xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                      <Star size={24} fill="currentColor" />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-tighter">
                        Award Winner
                      </p>
                      <p className="text-xs text-slate-400">
                        Design Excellence 2023
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Background Text */}
            <div className="absolute top-1/2 -right-20 transform -translate-y-1/2 text-[15rem] font-serif font-bold text-slate-100/30 -z-10 select-none hidden lg:block">
              LUXURY
            </div>
          </section>

          {/* --- Section 2: Core Values --- */}
          <section className="py-24 bg-white border-y border-slate-100">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  title: "Eco-Conscious Sourcing",
                  desc: "We only use wood from certified sustainable forests, ensuring every tree is part of a regenerative cycle.",
                },
                {
                  title: "Heirloom Quality",
                  desc: "Our construction methods follow centuries-old traditions, making every piece strong enough for generations.",
                },
                {
                  title: "Human Centric Design",
                  desc: "Beauty is nothing without comfort. We test every curve to ensure it fits the human form perfectly.",
                },
              ].map((val, i) => (
                <div key={i} className="space-y-4">
                  <div className="w-12 h-[1px] bg-amber-600 mb-6"></div>
                  <h3 className="text-xl font-serif italic text-slate-800">
                    {val.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* --- Section 3: The Process --- */}
          <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-6">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div className="max-w-xl">
                  <h2 className="text-4xl md:text-5xl font-serif mb-4">
                    Mastery in Every Grain.
                  </h2>
                  <p className="text-slate-500 text-lg">
                    From the first sketch to the final polish, our process is a
                    labor of love.
                  </p>
                </div>
                <a
                  href="#"
                  className="text-sm font-bold uppercase tracking-widest border-b-2 border-amber-600 pb-1 hover:text-amber-600 transition-colors"
                >
                  Explore Our Process
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    title: "Sourcing",
                    icon: <Leaf size={20} />,
                    desc: "A-grade seasoned timber selection.",
                  },
                  {
                    title: "Design",
                    icon: <PenTool size={20} />,
                    desc: "Ergonomic & aesthetic drafting.",
                  },
                  {
                    title: "Crafting",
                    icon: <ShieldCheck size={20} />,
                    desc: "Precision joinery by master hands.",
                  },
                  {
                    title: "Finishing",
                    icon: <Star size={20} />,
                    desc: "Hand-rubbed organic oil polish.",
                  },
                ].map((step, idx) => (
                  <div
                    key={idx}
                    className="group p-8 bg-white hover:bg-slate-900 hover:text-white transition-all duration-500 shadow-sm border border-slate-100 rounded-sm"
                  >
                    <div className="text-amber-600 mb-6 group-hover:text-amber-400">
                      {step.icon}
                    </div>
                    <h4 className="font-bold mb-2 uppercase tracking-tighter text-lg">
                      {step.title}
                    </h4>
                    <p className="text-slate-500 group-hover:text-slate-400 text-sm">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* --- Section 4: FAQ (Accordion) --- */}
          <section className="py-24 bg-white">
            <div className="container mx-auto px-6 max-w-3xl">
              <h2 className="text-3xl font-serif text-center mb-12">
                Client Care
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-slate-100">
                    <button
                      onClick={() =>
                        setActiveFaq(activeFaq === index ? null : index)
                      }
                      className="w-full flex justify-between items-center py-6 text-left"
                    >
                      <span className="font-bold text-slate-700 tracking-tight">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`transition-transform duration-300 text-amber-600 ${activeFaq === index ? "rotate-180" : ""}`}
                      />
                    </button>
                    {activeFaq === index && (
                      <div className="pb-6 text-slate-500 animate-in fade-in slide-in-from-top-1">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* --- Section 5: CTA (Newsletter) --- */}
          <section className="py-24 bg-white">
            <div className="container mx-auto px-6 text-center">
              <div className="max-w-5xl mx-auto py-20 px-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                    Ready to transform <br /> your space?
                  </h2>
                  <p className="text-slate-400 mb-10 text-lg">
                    Download our digital catalog or visit our showroom.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-amber-600 text-white px-10 py-4 rounded-full font-bold hover:bg-amber-500 transition-colors shadow-lg">
                      Download Catalog
                    </button>
                    <button className="border border-slate-700 text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-slate-900 transition-all">
                      Find a Showroom
                    </button>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-80 h-80 bg-amber-600/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
