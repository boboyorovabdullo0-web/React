import React, { useState } from 'react'
import { useNavigate } from 'react-router'

const Home = () => {
  const courses = [
  {
    id: 1,
    title: "HTML & CSS",
    desc: "Learn the building blocks of the web",
    duration: "1 month",
    category: "Frontend",
    color: "from-red-500/40 to-orange-400/30 border-red-400",
  },
  {
    id: 2,
    title: "JavaScript",
    desc: "Master programming fundamentals with JavaScript",
    duration: "2 months",
    category: "Frontend",
    color: "from-yellow-500/40 to-orange-300/30 border-yellow-400",
  },
  {
    id: 3,
    title: "React",
    desc: "Build interactive UIs with React",
    duration: "3 months",
    category: "Frontend",
    color: "from-blue-500/40 to-cyan-300/30 border-blue-400",
  },
  {
    id: 4,
    title: "Design",
    desc: "Create beautiful digital experiences",
    duration: "4 months",
    category: "Design",
    color: "from-green-500/40 to-lime-300/30 border-green-400",
  },
  {
    id: 5,
    title: "C++",
    desc: "Start your programming journey",
    duration: "1 month",
    category: "Backend",
    color: "from-indigo-500/40 to-blue-300/30 border-indigo-400",
  },
  {
    id: 6,
    title: "Python",
    desc: "Learn one of the most versatile languages",
    duration: "4 months",
    category: "Backend",
    color: "from-teal-500/40 to-green-300/30 border-teal-400",
  },
];

  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  const filtered = filter === "All" ? courses : courses.filter(e => e.category === filter);

  const filters = ["All", "Frontend", "Backend", "Design"];

  return (
    <div className="px-10">
      <div className="flex gap-3 mb-8">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-full ${filter === f ? "bg-black text-white" : "bg-[#1E293B] text-gray-300"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {filtered.map((e) => (
          <div
            key={e.id}
            onClick={() => navigate(`/product/${e.id}`)}
            className={`cursor-pointer p-6 rounded-2xl border bg-gradient-to-br ${e.color} hover:scale-105 transition duration-300 relative`}
          >
            <h1 className="text-2xl font-bold mb-3">{e.title}</h1>
            <p className="text-gray-200 text-sm">{e.desc}</p>

            <div className="flex justify-between mt-6 items-center">
              <span className="bg-black/30 px-3 py-1 rounded-full text-sm">⏱ {e.duration}</span>
              <span className="text-gray-300 text-sm">{e.category}</span>
            </div>

            <div className="absolute top-5 right-5 w-12 h-12 bg-white/20 rounded-full"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home
