import { Link } from "react-router";
import { useEffect, useState } from "react";
import "./Header.css";
import { useNavigate } from "react-router";
function User() {
  // const userData = [
  //   { id: 1, name: "Hemanth" },
  //   { id: 2, name: "Rohit" },
  //   { id: 3, name: "Suresh" },
  //   { id: 4, name: "Anil" },
  //   { id: 5, name: "Vijay" },
  // ];
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const url = "http://localhost:3000/users";
  const navigate = useNavigate();
  useEffect(() => {
    setLoading(true);
    getUserData();
  }, []);
  async function getUserData() {
    // const url = "https://dummyjson.com/users";

    let response = await fetch(url);
    response = await response.json();
    console.log(response);
    setUserData(response);
    setLoading(false);
  }

  const deleteUser = async (id) => {
    let response = await fetch(url + "/" + id, {
      method: "DELETE",
    });
    response = await response.json();
    if (response) {
      alert("User Deleted Successfully");
      getUserData();
    }
  };
  const editUser = (id) => {
    navigate("/UserEdit/" + id);
  }
  return (
    <>
      <h1>User Page</h1>

      {/* {userData.map((item) => (
        <div key={item.id}>
          <h4><Link to={`/user/${item.id}`}>{item.name}</Link></h4>
        </div>
      ))} */}

      <h1>Fetch Data from API</h1>
      {loading ? (
        <h2>Loading...</h2>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {(userData || []).map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
                <td>
                   <button
                    className="button"
                    onClick={() => editUser(user.id)}
                  > Edit
                  </button>
                  <button
                    className="button"
                    onClick={() => deleteUser(user.id)}
                  > Delete
                  </button>
                 
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export default User;
