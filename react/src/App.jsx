import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Modal, Input, Select, Switch } from "antd";
import { DeleteOutlined, EditOutlined ,InfoCircleOutlined } from "@ant-design/icons";

let url = "http://localhost:3001/data";

const App = () => {
  let [users, setUsers] = useState([]);
  let [info, setInfo] = useState(null);
  let [search, setSearch] = useState("");
  let [filterStatus, setFilterStatus] = useState("");

  let [isModalOpen, setIsModalOpen] = useState(false);
  let [isModalOpenE, setIsModalOpenE] = useState(false);
  let [isModalOpenI, setIsModalOpenI] = useState(false);

  let [idx, setIdx] = useState(null);
  let [inpNameE, setInpNameE] = useState("");
  let [inpAvatarE, setInpAvatarE] = useState("");
  let [inpCityE, setInpCityE] = useState("");



  async function get() {
    let { data } = await axios.get(url);
    setUsers(data);
  }

  useEffect(() => {
    get();
  }, []);

  async function deleteUser(id) {
    await axios.delete(`${url}/${id}`);
    get();
  }



  async function infoUser(id) {
    try {
      let {data} = await axios.get(`${url}/${id}`)
      setInfo(data)
    } catch (error) {
      console.error(error);
      
    }
  }

  async function addUser(e) {
    e.preventDefault();
    await axios.post(url, {
      fullname: e.target.inpName.value,
      avatar: e.target.inpAvatar.value,
      city: e.target.inpCity.value,
      status: true,
    });
    setIsModalOpen(false);
    get();
  }

  async function editUser() {
    await axios.put(`${url}/${idx}`, {
      fullname: inpNameE,
      avatar: inpAvatarE,
      city: inpCityE,
      status: true,
    });
    setIsModalOpenE(false);
    get();
  }

  async function cheked(user) {
    await axios.put(`${url}/${user.id}`, {
      ...user,
      status: !user.status,
    });
    get();
  }


  return (
    <>
     <div
  style={{
    display: "flex",
    gap: "50px",
    marginBottom: "20px",
    padding: "15px",
    borderRadius: "12px"
  }}
>
  <Button type="primary" shape="round" onClick={() => setIsModalOpen(true)}>
    + Add User
  </Button>
  <Input
    placeholder="Search........"
    value={search}
    style={{width:"200px",border:"1px solid black"}}
    onChange={(e) => setSearch(e.target.value)}
  />

  <Select
    style={{width:"200px", border:"1px solid black"}}
    value={filterStatus}
    onChange={(value) => setFilterStatus(value)}
    options={[
      { value: "", label: "All" },
      { value: "true", label: "Active" },
      { value: "false", label: "Inactive" },
    ]}
  />

</div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead style={{ background: "#1677ff", color: "white" }}>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th style={{ padding: "10px" }}>City</th>
            <th>Status</th>
            <th>Check</th>
            <th>Actions</th>
          </tr>
        </thead>

       <tbody>
  {users
    .filter((e) =>
      e.fullname.toLowerCase().includes(search.toLowerCase())
    )
    .filter((e) =>
      filterStatus === ""
        ? true
        : e.status.toString() === filterStatus
    )
    .map((user,i) => (
      <tr key={user.id} style={{ borderBottom: "1px solid #eee" }}>
        <td>{i+1}</td>
        <td style={{ padding: "10px" }}>
 <img src={user.avatar} width={60} style={{ borderRadius: "50%", }} />
        </td>

        <td>{user.fullname}</td>
        <td>{user.city}</td>

        <td>
          {user.status ? (
            <p style={{color:"green"}}>Active</p>
          ) : (
            <p style={{color:"red"}}>Inactive</p>
          )}
        </td>

        <td>
          <Switch
            checked={user.status}
            onChange={() => cheked(user)}
          />
        </td>

        <td>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
            <Button
              danger
              shape="round"
              icon={<DeleteOutlined />}
              onClick={() => deleteUser(user.id)}
            />

            <Button
              style={{color:"blue"}}
              shape="circle"
              icon={<EditOutlined />}
              onClick={() => {
                setIsModalOpenE(true);
                setIdx(user.id);
                setInpNameE(user.fullname);
                setInpAvatarE(user.avatar);
                setInpCityE(user.city);
              }}
            />

            <Button
              shape="circle"
              icon={<InfoCircleOutlined />}  
              onClick={() => {
              infoUser(user.id)
              setIsModalOpenI(true);
            }}
           
            />
         
              
          </div>
        </td>
      </tr>
    ))}
</tbody>
      </table>

      <Modal open={isModalOpen} onCancel={() => setIsModalOpen(false)} >
        <form onSubmit={addUser}>
          <Input name="inpAvatar" placeholder="Avatar" />
          <Input name="inpName" placeholder="Name" />
          <Input name="inpCity" placeholder="City" />
          <button type="submit">Save</button>
        </form>
      </Modal>

      <Modal open={isModalOpenE} onCancel={() => setIsModalOpenE(false)}>
        <Input value={inpAvatarE} onChange={(e) => setInpAvatarE(e.target.value)} />
        <Input value={inpNameE} onChange={(e) => setInpNameE(e.target.value)} />
        <Input value={inpCityE} onChange={(e) =>  setInpCityE(e.target.value)} />
        <button onClick={editUser}>Save</button>
      </Modal>

       <Modal open={isModalOpenI} onCancel={() => setIsModalOpenI(false)}>
        {info && (
          <>
            <img src={info.avatar} width={100} />
            <h2>{info.fullname}</h2>
            <h2>{info.city}</h2>
            <h2>{info.status}</h2>
          </>
        )}
      </Modal>
     
    </>
  );
};

export default App;