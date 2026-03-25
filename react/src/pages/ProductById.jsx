import React from "react";
import { useParams } from "react-router";

const ProductById = () => {
  const { productId } = useParams();

  const courses = [
  {
    id: 1,
    title: "HTML & CSS",
    desc: "Learn HTML5 and CSS3 step by step",
    image: "https://cdn-icons-png.flaticon.com/512/732/732212.png",
  },
  {
    id: 2,
    title: "JavaScript",
    desc: "Master the language of the web",
    image: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
  },
  {
    id: 3,
    title: "React",
    desc: "Build modern UI with React",
    image: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png",
  },
  {
    id: 4,
    title: "Design",
    desc: "Create beautiful UI/UX designs",
    image: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
  },
  {
    id: 5,
    title: "C++",
    desc: "Start programming with C++",
    image: "https://cdn-icons-png.flaticon.com/512/6132/6132222.png",
  },
  {
    id: 6,
    title: "Python",
    desc: "Learn powerful Python language",
    image: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
  },
];
  const course = courses.find((e) => e.id == productId);

  if (!course) return <h1 className="text-white p-10">Not Found</h1>;

  return (
    <div className="bg-[#020817] text-white min-h-screen p-10">
      
      {/* TOP */}
      <div className="flex justify-between items-center">
        
        {/* LEFT */}
        <div className="max-w-[600px]">
          <h1 className="text-5xl font-bold text-cyan-400 mb-5">
            {course.title}
          </h1>

          <p className="text-gray-300 leading-7 mb-8">
            {course.desc}
          </p>

          <button className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-full hover:bg-cyan-400 hover:text-black transition">
            Sign up for a course →
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="bg-[#111827] p-10 rounded-3xl shadow-lg">
          <img src={course.image} alt="" className="w-[150px]" />
        </div>
      </div>

      {/* INFO */}
      <div className="grid grid-cols-4 gap-6 mt-16">
        
        <div className="bg-[#111827] p-5 rounded-xl text-center">
          📅 5 April
        </div>

        <div className="bg-[#111827] p-5 rounded-xl text-center">
          ⏱ 6 classes per week
        </div>

        <div className="bg-[#111827] p-5 rounded-xl text-center">
          📚 3 portfolio projects
        </div>

        <div className="bg-[#111827] p-5 rounded-xl text-center">
          👥 Group of 10–12 people
        </div>

        <div className="bg-[#111827] p-5 rounded-xl text-center col-span-2">
          💺 8 seats left
        </div>

        <div className="bg-[#111827] p-5 rounded-xl text-center col-span-2">
          🏅 Certificate upon completion
        </div>

      </div>
    </div>
  );
};

export default ProductById;