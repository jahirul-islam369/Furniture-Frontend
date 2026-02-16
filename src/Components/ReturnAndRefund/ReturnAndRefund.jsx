import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  HelpCircle,
  Upload,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Undo2,
  PhoneCall,
} from "lucide-react";
import Swal from "sweetalert2";

const ReturnAndRefund = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    orderId: "",
    reason: "",
    details: "",
  });

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Request Initiated!",
      text: "Our concierge team will review your request and arrange a premium pickup.",
      icon: "success",
      confirmButtonColor: "#18181b",
    });
  };

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-zinc-900 font-sans antialiased">
      {/* --- Breadcrumb & Header --- */}
      <div className="max-w-7xl mx-auto px-6 pt-12">
        <nav className="flex items-center gap-2 text-sm text-zinc-400 mb-6">
          <span>Account</span> <ArrowRight size={12} />{" "}
          <span className="text-zinc-900">Return Center</span>
        </nav>

        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-zinc-200 pb-10">
          <div className="max-w-xl">
            <h1 className="text-5xl font-serif font-medium tracking-tight mb-4">
              Return Center
            </h1>
            <p className="text-zinc-500 text-lg leading-relaxed">
              We stand by our craftsmanship. If your piece isn't perfect, we'll
              make it right with our concierge return service.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 border border-zinc-200 rounded-full hover:bg-zinc-50 transition font-medium">
              <HelpCircle size={18} /> View Policy
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition font-medium">
              <PhoneCall size={18} /> Call Support
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* --- Left Column: Guidance --- */}
          <div className="lg:col-span-4 space-y-10">
            <section>
              <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-zinc-400 mb-6">
                Our Promise
              </h3>
              <div className="space-y-6">
                {[
                  {
                    icon: <ShieldCheck className="text-zinc-900" />,
                    title: "30-Day Evaluation",
                    desc: "Take your time to feel the comfort of our furniture.",
                  },
                  {
                    icon: <Truck className="text-zinc-900" />,
                    title: "White-Glove Pickup",
                    desc: "Our team will pack and pick up the item for you.",
                  },
                  {
                    icon: <Undo2 className="text-zinc-900" />,
                    title: "Seamless Refunds",
                    desc: "Refunds processed within 5 business days.",
                  },
                ].map((item, idx) => (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={idx}
                    className="flex gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-sm transition group"
                  >
                    <div className="mt-1 p-2 bg-zinc-100 rounded-lg group-hover:bg-white transition">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900">{item.title}</h4>
                      <p className="text-sm text-zinc-500 mt-1">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Support Widget */}
            <div className="bg-[#18181b] text-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-zinc-400 text-sm mb-2 font-medium italic italic">
                  "Quality is our priority"
                </p>
                <h4 className="text-xl font-medium mb-6 leading-snug">
                  Need help deciding if a return is right?
                </h4>
                <button className="text-sm font-bold border-b-2 border-white pb-1 hover:text-zinc-300 transition">
                  Talk to an Interior Designer
                </button>
              </div>
              <div className="absolute -bottom-6 -right-6 opacity-10">
                <CheckCircle2 size={120} />
              </div>
            </div>
          </div>

          {/* --- Right Column: Interactive Form --- */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-zinc-100 overflow-hidden">
              {/* Stepper Header */}
              <div className="flex border-b">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`flex-1 py-6 text-center text-xs font-bold tracking-widest uppercase transition-colors
                    ${step === s ? "text-zinc-900 border-b-2 border-zinc-900" : "text-zinc-300"}`}
                  >
                    Step 0{s}
                  </div>
                ))}
              </div>

              <div className="p-10 md:p-16">
                <form onSubmit={(e) => e.preventDefault()}>
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8"
                      >
                        <div className="space-y-2">
                          <h2 className="text-3xl font-serif font-medium">
                            Verify your order
                          </h2>
                          <p className="text-zinc-500">
                            Enter your details to retrieve your purchase
                            history.
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-zinc-400">
                              Order Reference
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. LUX-88291"
                              className="w-full bg-zinc-50 border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-zinc-900 outline-none transition"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-zinc-400">
                              Purchase Date
                            </label>
                            <input
                              type="date"
                              className="w-full bg-zinc-50 border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-zinc-900 outline-none transition text-zinc-400"
                            />
                          </div>
                        </div>
                        <button
                          onClick={nextStep}
                          className="w-full bg-zinc-900 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition shadow-lg shadow-zinc-200"
                        >
                          Search Order <ArrowRight size={18} />
                        </button>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-8"
                      >
                        <div className="space-y-2">
                          <h2 className="text-3xl font-serif font-medium">
                            Tell us more
                          </h2>
                          <p className="text-zinc-500">
                            This helps us improve our collection.
                          </p>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase text-zinc-400">
                            Reason for return
                          </label>
                          <select className="w-full bg-zinc-50 border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-zinc-900 outline-none transition appearance-none">
                            <option>Select a reason</option>
                            <option>Doesn't fit in the room</option>
                            <option>Comfort level not as expected</option>
                            <option>Item arrived with damage</option>
                            <option>Color difference in person</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase text-zinc-400">
                            Upload Visuals
                          </label>
                          <div className="border-2 border-dashed border-zinc-200 rounded-2xl p-8 flex flex-col items-center justify-center bg-zinc-50 group hover:border-zinc-400 transition cursor-pointer">
                            <Upload
                              className="text-zinc-400 group-hover:text-zinc-900 transition mb-2"
                              size={32}
                            />
                            <p className="text-sm font-medium">
                              Drop images here
                            </p>
                            <p className="text-xs text-zinc-400 mt-1">
                              Help us see the issue for faster approval
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-4">
                          <button
                            onClick={prevStep}
                            className="flex-1 border border-zinc-200 py-5 rounded-2xl font-bold hover:bg-zinc-50 transition"
                          >
                            Back
                          </button>
                          <button
                            onClick={nextStep}
                            className="flex-[2] bg-zinc-900 text-white py-5 rounded-2xl font-bold hover:bg-zinc-800 transition shadow-lg shadow-zinc-200"
                          >
                            Continue
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-center space-y-8"
                      >
                        <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                          <CheckCircle2 size={40} />
                        </div>
                        <div className="space-y-2">
                          <h2 className="text-3xl font-serif font-medium">
                            Ready to submit
                          </h2>
                          <p className="text-zinc-500 max-w-sm mx-auto">
                            By submitting, you agree to our 7-day white-glove
                            pickup policy.
                          </p>
                        </div>
                        <div className="bg-zinc-50 p-6 rounded-2xl text-left space-y-4">
                          <div className="flex justify-between text-sm">
                            <span className="text-zinc-400">
                              Refund Method:
                            </span>{" "}
                            <span className="font-bold">
                              Original Bank Card
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-zinc-400">
                              Pickup Location:
                            </span>{" "}
                            <span className="font-bold">Home Address</span>
                          </div>
                        </div>
                        <button
                          onClick={handleSubmit}
                          className="w-full bg-zinc-900 text-white py-5 rounded-2xl font-bold hover:bg-zinc-800 transition shadow-lg shadow-zinc-200"
                        >
                          Confirm Return Request
                        </button>
                        <button
                          onClick={prevStep}
                          className="text-zinc-400 font-bold text-sm underline"
                        >
                          Modify Details
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReturnAndRefund;
