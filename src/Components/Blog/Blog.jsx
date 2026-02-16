import React from "react";
import { Search, User, Calendar, Tag } from "lucide-react";
import CoverPage from "../Shared/CoverPage";
import Features from "../Shared/Features";
import ScrollToTop from "../scrollTop";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800",
      title: "Going all-in with millennial design",
      admin: "Admin",
      date: "14 Oct 2022",
      category: "Wood",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc. In nulla posuere sollicitudin aliquam ultrices. Morbi blandit cursus risus at ultrices mi tempus imperdiet.",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=800",
      title: "Exploring new ways of decorating",
      admin: "Admin",
      date: "14 Oct 2022",
      category: "Handmade",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc. In nulla posuere sollicitudin aliquam ultrices. Morbi blandit cursus risus at ultrices mi tempus imperdiet.",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800",
      title: "Handmade pieces that took time to make",
      admin: "Admin",
      date: "14 Oct 2022",
      category: "Wood",
      excerpt:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc. In nulla posuere sollicitudin aliquam ultrices. Morbi blandit cursus risus at ultrices mi tempus imperdiet.",
    },
  ];

  const recentPosts = [
    {
      title: "Going all-in with millennial design",
      date: "03 Aug 2022",
      img: "https://placehold.co/80x80",
    },
    {
      title: "Exploring new ways of decorating",
      date: "03 Aug 2022",
      img: "https://placehold.co/80x80",
    },
    {
      title: "Handmade pieces that took time to make",
      date: "03 Aug 2022",
      img: "https://placehold.co/80x80",
    },
    {
      title: "Modern home in Milan",
      date: "03 Aug 2022",
      img: "https://placehold.co/80x80",
    },
    {
      title: "Colorful office redesign",
      date: "03 Aug 2022",
      img: "https://placehold.co/80x80",
    },
  ];

  const categories = [
    { name: "Crafts", count: 2 },
    { name: "Design", count: 8 },
    { name: "Handmade", count: 7 },
    { name: "Interior", count: 1 },
    { name: "Wood", count: 6 },
  ];

  return (
    <div className="">
      <ScrollToTop/>
      <CoverPage title={"Blog"} subTitle1={"Home"} subTitle2={"Blog"} />
      <div className="max-w-7xl mx-auto px-4 py-12 font-sans text-[#000000]">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content - Blog Posts */}
          <div className="lg:w-2/3 space-y-16">
            {blogPosts.map((post) => (
              <div key={post.id} className="group">
                <div className="overflow-hidden rounded-xl mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Meta info */}
                <div className="flex items-center gap-6 text-[#9F9F9F] text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <User size={16} /> {post.admin}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} /> {post.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Tag size={16} /> {post.category}
                  </div>
                </div>

                <h2 className="text-3xl font-semibold mb-4">{post.title}</h2>
                <p className="text-[#9F9F9F] leading-relaxed mb-6 text-justify">
                  {post.excerpt}
                </p>

                <a
                  href="#"
                  className="inline-block border-b-2 border-[#B88E2F] pb-2 font-medium hover:text-[#B88E2F] transition-colors"
                >
                  Read more
                </a>
              </div>
            ))}

            {/* Pagination */}
            <div className="flex justify-center md:justify-end gap-4 pt-10">
              <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#B88E2F] text-white">
                1
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#F9F1E7] hover:bg-[#B88E2F] hover:text-white transition-colors">
                2
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#F9F1E7] hover:bg-[#B88E2F] hover:text-white transition-colors">
                3
              </button>
              <button className="px-6 h-12 flex items-center justify-center rounded-lg bg-[#F9F1E7] hover:bg-[#B88E2F] hover:text-white transition-colors">
                Next
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3 space-y-12">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                className="w-full border border-[#9F9F9F] rounded-lg py-3 px-4 focus:outline-none focus:ring-1 focus:ring-[#B88E2F]"
              />
              <Search
                className="absolute right-4 top-1/2 -translate-y-1/2 text-black"
                size={20}
              />
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-2xl font-semibold mb-8">Categories</h3>
              <ul className="space-y-6">
                {categories.map((cat) => (
                  <li
                    key={cat.name}
                    className="flex justify-between text-[#9F9F9F] hover:text-black cursor-pointer"
                  >
                    <span>{cat.name}</span>
                    <span>{cat.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Posts */}
            <div>
              <h3 className="text-2xl font-semibold mb-8">Recent Posts</h3>
              <div className="space-y-8">
                {recentPosts.map((post, idx) => (
                  <div key={idx} className="flex gap-4 items-center">
                    <img
                      src={post.img}
                      alt=""
                      className="w-20 h-20 rounded-lg object-cover bg-gray-100"
                    />
                    <div>
                      <h4 className="font-semibold text-sm leading-snug mb-1 hover:text-[#B88E2F] cursor-pointer">
                        {post.title}
                      </h4>
                      <span className="text-xs text-[#9F9F9F]">
                        {post.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Features />
    </div>
  );
};

export default Blog;
