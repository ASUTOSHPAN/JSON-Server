import { useEffect, useState } from "react";
import "./App.css";
import { useNavigate } from "react-router";

function UserList() {
  const [userData, setUserData] = useState([])
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    setLoading(true);
    getUserData();
  }, []);


  const getUserData = async () => {
    const url = "http://localhost:3000/users";
    let response = await fetch(url);
    response = await response.json();
    console.log(response);
    setUserData(response);
    setLoading(false);
  }
  const deleteUser = async (id) => {
    let url = "http://localhost:3000/users";
    let response = await fetch(url + "/" + id,{
      method:"delete"
    });
    response = await response.json();
    if (response) {
      alert("User Deleted")
      getUserData();
    };
  }
  const editUser=(id)=>{
    navigate("/edit/"+id)
  }
  return (
    <div>
      <ul className="userList">
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>Action</li>
      </ul>
      {
        !loading ?
          userData.map((user) => (
            <ul className="userList">
              <li>{user.name}</li>
              <li>{user.age}</li>
              <li>{user.email}</li>
              <li><button onClick={() => deleteUser(user.id)}>Delete</button>
              <button onClick={()=>editUser(user.id)}>Edit</button></li>
             
            </ul>
          )) : <h2>Loading... Please Wait..</h2>
      }
    </div>
  );
}

export default UserList;
