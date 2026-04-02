import { useReducer, useState } from "react";


const initialState = {
  todos: []
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return { ...state, todos: [...state.todos, action.payload] };

    case "DELETE":
      
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.payload)
      };

    case "EDIT":
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload.id ? { ...action.payload } : t
        )
      };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

 
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); 
  const [currentTodo, setCurrentTodo] = useState({
    id: null,
    title: "",
    image: null,
    status: "active",
    preview: ""
  });

  const openModal = (mode, todo = null) => {
    setModalMode(mode);
    if (todo) {
  
      setCurrentTodo({ ...todo, preview: todo.preview || "" });
    } else {
      setCurrentTodo({
        id: null,
        title: "",
        image: null,
        status: "active",
        preview: ""
      });
    }
    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentTodo((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentTodo((prev) => ({ ...prev, image: file, preview: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!currentTodo.title.trim()) return;

    if (modalMode === "edit") {
      dispatch({ type: "EDIT", payload: currentTodo });
    } else {
      dispatch({ type: "ADD", payload: { ...currentTodo, id: Date.now() } });
    }

    setModalOpen(false);
  };


  const handleDelete = (id) => {
    dispatch({ type: "DELETE", payload: id });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Todo App with Local Images</h1>

      
      <button
        onClick={() => openModal("add")}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Add Todo
      </button>

    
      <table className="w-full border border-gray-300 rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-2 py-1">ID</th>
            <th className="border px-2 py-1">Title</th>
            <th className="border px-2 py-1">Image</th>
            <th className="border px-2 py-1">Status</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {state.todos.map((todo) => (
            <tr key={todo.id} className="hover:bg-gray-50">
              <td className="border px-2 py-1">{todo.id}</td>
              <td className="border px-2 py-1">{todo.title}</td>
              <td className="border px-2 py-1">
                {todo.preview && (
                  <img src={todo.preview} alt="" className="w-16 h-16 object-cover" />
                )}
              </td>
              <td className="border px-2 py-1">{todo.status}</td>
              <td className="border px-2 py-1 space-x-1">
                <button
                  onClick={() => openModal("edit", todo)}
                  className="bg-yellow-400 px-2 py-1 rounded text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  className="bg-red-500 px-2 py-1 rounded text-white"
                >
                  Delete
                </button>
              
                <button
                  onClick={() => openModal("info", todo)}
                  className="bg-green-500 px-2 py-1 rounded text-white"
                >
                  Info
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

     
      {modalOpen && (
        <div
          className={`fixed inset-0 flex justify-center items-center ${
            modalMode === "add" ? "" : "bg-black bg-opacity-40"
          }`}
        >
          <div
            className={`bg-white p-6 rounded shadow max-w-md w-full ${
              modalMode === "add" ? "" : "relative"
            }`}
          >
            {modalMode === "info" ? (
              <>
                <h2 className="text-xl font-bold mb-2">Todo Info</h2>
                <p>
                  <strong>ID:</strong> {currentTodo.id}
                </p>
                <p>
                  <strong>Title:</strong> {currentTodo.title}
                </p>
                <p>
                  <strong>Status:</strong> {currentTodo.status}
                </p>
                {currentTodo.preview && (
                  <img
                    src={currentTodo.preview}
                    alt=""
                    className="w-32 h-32 object-cover mt-2"
                  />
                )}
              </>
            ) : (
              <>
          
                <h2 className="text-xl font-bold mb-2">
                  {modalMode === "edit" ? "Edit Todo" : "Add Todo"}
                </h2>
                <input
                  name="title"
                  value={currentTodo.title}
                  onChange={handleChange}
                  placeholder="Title"
                  className="border p-2 w-full rounded mb-2"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="border p-2 w-full rounded mb-2"
                />
                {currentTodo.preview && (
                  <img
                    src={currentTodo.preview}
                    alt=""
                    className="w-32 h-32 object-cover mb-2"
                  />
                )}
                <select
                  name="status"
                  value={currentTodo.status}
                  onChange={handleChange}
                  className="border p-2 w-full rounded mb-2"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <button
                  onClick={handleSave}
                  className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
                >
                  Save
                </button>
              </>
            )}
            <button
              onClick={() => setModalOpen(false)}
              className="mt-2 bg-gray-300 px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}