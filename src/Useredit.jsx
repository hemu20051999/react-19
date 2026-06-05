import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import "./header.css";
function UserEdit() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const url = "http://localhost:3000/users/" + id;
  useEffect(() => {
    getUserData();
  }, []);
  async function getUserData() {
    let response = await fetch(url);
    response = await response.json();
    setName(response.name);
    setAge(response.age);
    setEmail(response.email);
  }
  async function editUser() {
    console.log(name, age, email);
    let response = await fetch(url, {
      method: "PUT",
      body: JSON.stringify({
        name,
        age,
        email,
      }),
    });
    response = await response.json();
    if (response) {
      alert("User Edited Successfully");
      navigate("/user");
    }
  }
  
  return (
    <div>
      <h1>Edit User</h1>
      <form>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          onChange={(event) => setName(event.target.value)}
          placeholder="Name"
          value={name}
        />
        <br />
        <br />
        <label htmlFor="age">Age:</label>
        <input
          type="text"
          id="age"
          onChange={(event) => setAge(event.target.value)}
          placeholder="Age"
          value={age}
        />
        <br />
        <br />
        <label htmlFor="email">Email:</label>
        <input
          type="text"
          id="email"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          value={email}
        />
        <br />
        <br />
        <button type="button" className="button" onClick={editUser}>
          Edit User
        </button>
      </form>
    </div>
  );
}
export default UserEdit;
