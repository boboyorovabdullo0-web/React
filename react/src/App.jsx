import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  const url = "http://37.27.29.18:8001/api/categories";

  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  async function getData() {
    try {
      let { data } = await axios.get(url);
      setData(data.data);
    } catch (error) {
      console.error(error?.response?.data?.error);
    }
  }

  async function addData() {
    if (!name.trim()) return;
    try {
      await axios.post(url, { name });
      setName("");
      getData();
    } catch (error) {
      console.error(error?.response?.data?.error);
    }
  }

  async function deleteData(id) {
    try {
      await axios.delete(`${url}/${id}`);
      getData();
    } catch (error) {
      console.error(error?.response?.data?.error);
    }
  }

  function startEdit(item) {
    setName(item.name);
    setEditId(item.id);
  }

  async function saveEdit() {
    if (!name.trim()) return;
    try {
      await axios.put(`${url}/${editId}`, { name });
      setName("");
      setEditId(null);
      getData();
    } catch (error) {
      console.error(error?.response?.data?.error);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">Categories CRUD</h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          />

          {editId ? (
            <button
              onClick={saveEdit}
              className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600"
            >
              Save
            </button>
          ) : (
            <button
              onClick={addData}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600"
            >
              Add
            </button>
          )}
        </div>

        <div className="space-y-3">
          {data.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-xl shadow-sm"
            >
              <h3 className="font-medium">{item.name}</h3>

              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(item)}
                  className="bg-yellow-400 px-3 py-1 rounded-lg hover:bg-yellow-500"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteData(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
