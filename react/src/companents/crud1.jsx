import React, { useState } from "react";

const Crud = () => {
 
  let [data, setData] = useState([
    {
      id: 1,
      name: "Allosaurus web app",
      img: "https://i.pravatar.cc/40?img=2",
      age: "21",
      status: true,
    },
    {
      id: 2,
      name: "E-Commerce Dashboard",
      img: "https://i.pravatar.cc/40?img=2",
      age: "18",
      status: false,
    },
    {
      id: 3,
      name: "Finance Mobile App",
      img: "https://i.pravatar.cc/40?img=2",
      age: "36",
      status: true,
    }
  ]);



   let [select, setSelect] = useState("");
   let [search, setSearch] = useState("");
   let [nameEdit, setNameEdit] = useState("");
   let [ageEdit, setAgeEdit] = useState("");
   let [imageEdit, setImageEdit] = useState("");
   let [statusEdit, setStatusEdit] = useState(null);
   let [idx, setIdx] = useState(null);

  function deleterUser(id) {
    setData(data.filter((e) => e.id != id));
  }


    const handlSubmitAdd = (e) => {
    e.preventDefault();
    const objj = {
        id:Date.now(),
        name:e.target["name"].value,
        age:e.target["age"].value,
        img:e.target["img"].value,
        status:e.target["status"].value,
    }
    setData([...data,objj])
  }


  const handlSubmitEdit = (e) => {
    e.preventDefault();
    const obj = {
        name:nameEdit,
        age:ageEdit,
        img:imageEdit,
        id:idx,
        status:statusEdit,
    }
    setData(data.map((e) => (e.id == idx ?obj :e)))
  }

  const showEdit = (e) => {
    setNameEdit(e.name)
    setAgeEdit(e.age);
    setImageEdit(e.img);
    setIdx(e.id);
    setStatusEdit(e.status); 
  
}



  return (
    <>
    <div>
      <div className="min-h-screen bg-gray-50 p-10">
        <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" className="border-2 p-1 rounded-[5px] outline-none" placeholder="Seach...." />
        
        <select className="border-2 p-1 rounded-[5px] ml-2" value={select} onChange={(e) => setSelect(e.target.value)}>
            <option value="">All</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
        </select>

        
        <div className="mt-5">
         <form onSubmit={handlSubmitAdd} action="" className="flex gap-2">
            <input name="img" className="border-2 p-1 rounded-[5px]" placeholder="Image" type="text" />
            <input name="name" className="border-2 p-1 rounded-[5px]" placeholder="Name" type="text" />
            <input name="age" className="border-2 p-1 rounded-[5px]" placeholder="Age" type="text" />
            <button className="p-1 border-2 rounded-[5px] w-[50px] bg-blue-500 text-white" type="submit">Save</button>
         </form>
        </div>
                       
        <div className="mt-5">
         <form onSubmit={handlSubmitEdit} action="" className="flex gap-2">
            <input value={imageEdit} onChange={(e) => setImageEdit(e.target.value)} className="border-2 p-1 rounded-[5px]" placeholder="ImageEdit" type="text" />
            <input value={nameEdit} onChange={(e) => setNameEdit(e.target.value)} className="border-2 p-1 rounded-[5px]" placeholder="NameEdit" type="text" />
            <input value={ageEdit} onChange={(e) => setAgeEdit(e.target.value)} className="border-2 p-1 rounded-[5px]" placeholder="AgeEdit" type="text" />
            <button className="p-1 border-2 rounded-[5px] w-[50px] bg-blue-500 text-white" type="submit">Save</button>
         </form>
        </div>
        <div className="bg-white mt-10 rounded-xl shadow overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-500 uppercase text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">IMG</th>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Age</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>


            <tbody className="divide-y">
              {
              data.filter((e) => select == "true" ? e.status : select == "false" ? !e.status : e,)

              .filter((e)=> e.name.toLowerCase().includes(search.trim().toLowerCase()))
              .map((e,i) => (
                  <tr key={e.id}>
                    <td className="px-6 py-4 text-gray-600">{i+1}</td>

                   
                    <td className="px-6 py-4">
                      <img
                        src={e.img}
                        alt=""
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    </td>
                     <td className="px-6 py-4 font-medium cursor-pointer">
                      {e.name}
                    </td>


                 

                    <td className="px-6 py-4 flex items-center gap-2">

                      {e.age}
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

                    <td className="px-6 py-4 text-right space-x-4">
                      <button
                        onClick={() => deleterUser(e.id)}
                        className="text-red-500 hover:text-red-600 text-lg"
                      >
                        🗑
                      </button>

                      <button onClick={() => showEdit(e)} className="text-gray-500 hover:text-indigo-600 text-lg"
                      >
                        ✏️
                      </button>
                     
                      <input 
                        type="checkbox"
                        checked={e.status}
                         onChange={() => 
                          setData(
                            data.map((el)=>
                      el.id == e.id ? {...el, status: !e.status} :el
                      ),
                    )
                    }
                     />

                     </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

     
    
      
          </div>
          </>
        
  );
};

export default Crud;