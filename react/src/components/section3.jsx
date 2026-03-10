import React from "react";

const jobs = [
  {
    id: 1,
    title: "ВОДИТЕЛЬ ЛЕСОВОЗА",
    salary: "З.п. от 50 000 ₽",
    desc: "Оборудование предприятия поставляется от мировых лидеров в сфере деревообработки."
  },
  {
    id: 2,
    title: "ВОДИТЕЛЬ ЛЕСОВОЗА",
    salary: "З.п. от 50 000 ₽",
    desc: "Оборудование предприятия поставляется от мировых лидеров."
  },
  {
    id: 3,
    title: "ВОДИТЕЛЬ ЛЕСОВОЗА",
    salary: "З.п. от 50 000 ₽",
    desc: "Оборудование предприятия поставляется от мировых лидеров."
  },
  {
    id: 4,
    title: "ВОДИТЕЛЬ ЛЕСОВОЗА",
    salary: "З.п. от 50 000 ₽",
    desc: "Оборудование предприятия поставляется от мировых лидеров."
  }
];

const Jobs = () => {
  return (
    <section className="bg-gray-100 py-16 px-10">
      
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-gray-700">
          АКТУАЛЬНЫЕ ВАКАНСИИ
        </h2>

        <div className="flex gap-3">
          <button className="border px-4 py-2">◀</button>
          <button className="border px-4 py-2">▶</button>
        </div>
      </div>

    
      <div className="grid md:grid-cols-4 gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-gray-200 p-6 rounded transition"
          >
            <h3 className="font-semibold text-gray-700 mb-2">
              {job.title}
            </h3>

            <p className="text-green-600 font-semibold mb-3">
              {job.salary}
            </p>

            <p className="text-gray-600 text-sm mb-6">
              {job.desc}
            </p>

            <button className="text-green-600 font-medium flex items-center gap-2">
              Подробнее →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Jobs;