import React, { useState } from "react";

const Crud = () => {
  let [select, setSelect] = useState("");
  let [productName, setProductName] = useState("");
  let [img, setImg] = useState("");
  let [last, setLast] = useState("");
  let [status, setStatus] = useState("Active");
  let [addModal, setAddModal] = useState(false);
  let [productNameE, setProductNameE] = useState("");
  let [imgE, setImgE] = useState("");
  let [lastE, setLastE] = useState("");
  let [statusE, setStatusE] = useState("Active");
  let [editModal, setEditModal] = useState(false);
  let [idx, setIdx] = useState(null);

  let [search, setSearch] = useState("");
  let [data, setData] = useState([
    {
      id: 1,
      productName: "Allosaurus web app",
      img: "https://i.pravatar.cc/40?img=2",
      last: "15 Mar 2021",
      status: true,
    },
    {
      id: 2,
      productName: "E-Commerce Dashboard",
      img: "https://i.pravatar.cc/40?img=2",
      last: "22 Apr 2021",
      status: false,
    },
    {
      id: 3,
      productName: "Finance Mobile App",
      img: "https://i.pravatar.cc/40?img=2",
      last: "03 May 2021",
      status: true,
    }
  ]);

  function deleterUser(id) {
    setData(data.filter((e) => e.id != id));
  }
  function addUser() {
    let newUser = {
      id: Date.now(),
      productName: productName,
      img: img,
      last: last,
      status: status == "Active",
    };
    setData([...data, newUser]);
    setAddModal(false);
    setProductName("");
    setImg("");
    setLast("");
  }

  function editUser() {
    setData(
      data.map((e) =>
        e.id == idx
          ? {
              ...e,
              productName: productNameE,
              img: imgE,
              last: lastE,
              status: statusE === "Active",
            }
          : e,
      ),
    );
    setEditModal(false);
  }
  return (
    <div>
      <div className="min-h-screen bg-gray-50 p-10">
        <div className="flex justify-between items-center mb-8">
          <div className="flex gap-4">
            <select
              value={select}
              onChange={(e) => setSelect(e.target.value)}
              className="border bg-white text-gray-600 px-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All</option>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>

            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search"
                className="pl-10 pr-4 py-2 w-64 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>
          </div>

          <button
            onClick={() => setAddModal(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg shadow-md flex items-center gap-2"
          >
            + New User
          </button>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-500 uppercase text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">IMG</th>
                <th className="px-6 py-4">Project Name</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last update</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>


            <tbody className="divide-y">
              {data
                .filter((e) => e.status.toString().includes(select)).filter((e) =>
                  e.productName.toLowerCase().includes(search.toLowerCase()),
                )
                .map((e,i) => (
                  <tr key={e.i}>
                    <td className="px-6 py-4 text-gray-600">{i+1}</td>

                   
                    <td className="px-6 py-4">
                      <img
                        src={e.img}
                        alt=""
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    </td>
                     <td className="px-6 py-4 font-medium cursor-pointer">
                      {e.productName}
                    </td>


                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-md text-xs font-medium ${
                          e.status
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-500"
                        }`}
                      >
                        {e.status ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-gray-500 flex items-center gap-2">
                      <span className="text-indigo-500">📄</span>
                      {e.last}
                    </td>

                    <td className="px-6 py-4 text-right space-x-4">
                      <button
                        onClick={() => deleterUser(e.id)}
                        className="text-red-500 hover:text-red-600 text-lg"
                      >
                        🗑
                      </button>

                      <button
                        onClick={() => {
                          setEditModal(true);
                          setProductNameE(e.productName);
                          setImgE(e.img);
                          setStatusE(e.status ? "Active" : "Inactive");
                          setLastE(e.last);
                          setIdx(e.id);
                        }}
                        className="text-gray-500 hover:text-indigo-600 text-lg"
                      >
                        ✏️
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {addModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96 space-y-3 shadow-xl">
            <h2 className="text-lg font-semibold">Add Customer</h2>

            <input
              className="input border-2 p-1 w-[300px] rounded-[5px]"
              placeholder="ProductName"
              onChange={(e) => setProductName(e.target.value)}
            />
            <input
              className="input border-2 p-1 w-[300px] rounded-[5px]"
              placeholder="Phone"
              onChange={(e) => setImg(e.target.value)}
            />
            <input
              className="input border-2 p-1 w-[300px] rounded-[5px]"
              placeholder="Description"
              onChange={(e) => setLast(e.target.value)}
            />

            <select
              className="input border-2 p-1 w-[300px] rounded-[5px]"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>


            <button
              onClick={addUser}
              className="bg-blue-600 text-white w-full py-2 rounded-lg hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </div>
      )}
      {editModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-96 space-y-3 shadow-xl">
            <h2 className="text-lg font-semibold">Edit Customer</h2>

            <input
              className="input border-2 p-1 w-[300px] rounded-[5px]"
              placeholder="ProductName"
              value={productNameE}
              onChange={(e) => setProductNameE(e.target.value)}
            />
            <input
              className="input border-2 p-1 w-[300px] rounded-[5px]"
              placeholder="img"
              value={imgE}
              onChange={(e) => setImgE(e.target.value)}
            />
            <input
              className="input border-2 p-1 w-[300px] rounded-[5px]"
              placeholder="last"
              value={lastE}
              onChange={(e) => setLastE(e.target.value)}
            />

            <select
              className="input border-2 p-1 w-[300px] rounded-[5px]"
              value={statusE}
              onChange={(e) => setStatusE(e.target.value)}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button
              onClick={editUser}
              className="bg-blue-600 text-white w-full py-2 rounded-lg hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Crud;
