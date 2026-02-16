import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ThumbsUp,
  Camera,
  Filter,
  CheckCircle2,
  ChevronDown,
  Plus,
  Image as ImageIcon,
} from "lucide-react";

const RatingAndReviews = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const reviews = [
    {
      id: 1,
      name: "Arif Rahman",
      initials: "AR",
      rating: 5,
      date: "Oct 12, 2023",
      title: "Beyond my expectations",
      comment:
        "সোফাটা খুবই আরামদায়ক এবং কাপড়টা প্রিমিয়াম কোয়ালিটির। আমাদের লিভিং রুমের লুক পুরো পাল্টে গেছে। সেটিং করাও সহজ ছিল।",
      images: [
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=200",
      ],
      helpful: 12,
      verified: true,
    },
    {
      id: 2,
      name: "Sumi Akter",
      initials: "SA",
      rating: 4,
      date: "Sept 28, 2023",
      title: "Sturdy and Elegant",
      comment:
        "বিল্ড কোয়ালিটি অনেক মজবুত। কালারটা ছবির চেয়ে একটু হালকা মনে হয়েছে, তবে রোদে খুব সুন্দর দেখায়। ডেলিভারি টিম খুব হেল্পফুল ছিল।",
      images: [],
      helpful: 5,
      verified: true,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 bg-[#FDFAF8] text-zinc-900">
      {/* --- Section Header --- */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-serif font-medium tracking-tight mb-4">
            Guest Impressions
          </h2>
          <p className="text-zinc-500 text-lg">
            Honest feedback from our community about their experience with this
            piece.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-zinc-900 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 shadow-xl shadow-zinc-200"
        >
          <Plus size={20} /> Write a Review
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* --- Left Column: Analytics --- */}
        <div className="lg:col-span-4 space-y-12">
          {/* Main Score */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-zinc-100 text-center">
            <h3 className="text-sm uppercase tracking-[0.2em] font-bold text-zinc-400 mb-6">
              Average Rating
            </h3>
            <div className="text-7xl font-serif font-medium mb-4">4.8</div>
            <div className="flex justify-center gap-1 text-amber-500 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  fill={i < 4 ? "currentColor" : "none"}
                  size={22}
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <p className="text-zinc-500 font-medium">
              98% of customers recommend this
            </p>
          </div>

          {/* Product Specific Metrics */}
          <div className="space-y-8 px-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-zinc-400">
              Design Attributes
            </h4>
            {[
              { label: "Comfort", value: 98 },
              { label: "Durability", value: 92 },
              { label: "Assembly", value: 85 },
            ].map((attr) => (
              <div key={attr.label} className="space-y-3">
                <div className="flex justify-between text-sm font-bold uppercase tracking-wider">
                  <span>{attr.label}</span>
                  <span className="text-zinc-400">{attr.value}%</span>
                </div>
                <div className="h-[2px] w-full bg-zinc-200">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${attr.value}%` }}
                    className="h-full bg-zinc-900"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* User Photos Preview */}
          <div className="px-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-zinc-400 mb-6">
              Customer Gallery
            </h4>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-zinc-200 rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition"
                >
                  <img
                    src={`https://images.unsplash.com/photo-15${i}5041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=200`}
                    alt="user"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- Right Column: Reviews Feed --- */}
        <div className="lg:col-span-8">
          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between gap-6 mb-10 pb-6 border-b border-zinc-200">
            <div className="flex gap-4">
              {["All", "With Photos", "Verified"].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`text-sm font-bold px-5 py-2 rounded-full transition ${activeFilter === f ? "bg-zinc-900 text-white" : "bg-white text-zinc-500 hover:bg-zinc-100"}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-400 cursor-pointer">
              <span>Sort by: Newest</span>
              <ChevronDown size={16} />
            </div>
          </div>

          {/* Review List */}
          <div className="space-y-12">
            {reviews.map((review, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                key={review.id}
                className="group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center font-bold text-zinc-600">
                      {review.initials}
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900">{review.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        {review.verified && (
                          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                            <CheckCircle2 size={12} /> Verified Buyer
                          </span>
                        )}
                        <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
                          • {review.date}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex text-amber-500 gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        fill={i < review.rating ? "currentColor" : "none"}
                        size={14}
                      />
                    ))}
                  </div>
                </div>

                <div className="pl-16">
                  <h5 className="text-xl font-bold mb-3">{review.title}</h5>
                  <p className="text-zinc-600 leading-relaxed mb-6 text-lg italic">
                    "{review.comment}"
                  </p>

                  {review.images.length > 0 && (
                    <div className="flex gap-4 mb-6">
                      {review.images.map((img, i) => (
                        <div
                          key={i}
                          className="w-32 h-32 rounded-2xl overflow-hidden border border-zinc-100 shadow-sm"
                        >
                          <img
                            src={img}
                            alt="review"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 transition">
                      <ThumbsUp size={14} /> Helpful ({review.helpful})
                    </button>
                    <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-900 transition">
                      Report
                    </button>
                  </div>
                </div>
                {idx !== reviews.length - 1 && (
                  <div className="h-px w-full bg-zinc-100 mt-12" />
                )}
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-16 text-center">
            <button className="px-10 py-4 border-2 border-zinc-900 rounded-full font-bold hover:bg-zinc-900 hover:text-white transition-all">
              Load More Reviews
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingAndReviews;
