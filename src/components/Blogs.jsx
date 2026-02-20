import React from "react";
import { Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "5 Fat-Loss Mistakes Busy Men Make",
    excerpt:
      "Avoid these common pitfalls that prevent fat loss even when you’re training consistently.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI_2dBeerIMaPk-u3R5blLVfj5fqNkfEYcaILu47NvxA&s=10",
    link: "/blog/1",
  },
  {
    id: 2,
    title: "The Ultimate Guide to Eating Out While Losing Fat",
    excerpt:
      "Learn how to enjoy your meals at restaurants without sabotaging your fat-loss goals.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk8O_Sjmp0320PNC8WTT9L07ObJsUoYOT6SKQX2JaIJA&s=10",
    link: "/blog/2",
  },
  {
    id: 3,
    title: "Quick 20-Minute Workouts for Busy Schedules",
    excerpt:
      "Short on time? These quick workouts are designed for maximum fat loss in minimum time.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaIGoip7FK9aWhVWQkQ-p8PNRiaTgVPTJ_KV6Dc3XP9g&s=10",
    link: "/blog/3",
  },
];

export default function Blogs() {
  return (
    <section className="w-full bg-black text-white px-6 py-16">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-4">
          Fat Loss & Fitness Insights
        </h2>
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
          Tips, guides, and strategies to help busy men lose fat without extreme diets or long hours in the gym.
        </p>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Link
              key={blog.id}
              to={blog.link}
              className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-orange-500/50 transition"
            >
              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
                <p className="text-gray-400 mb-4">{blog.excerpt}</p>
                <span className="text-orange-500 font-semibold flex items-center gap-1">
                  Read More <span>&rarr;</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}