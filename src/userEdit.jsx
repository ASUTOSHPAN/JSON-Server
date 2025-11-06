
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

function UserEdit() {
    const { id } = useParams();

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        getUserData();
    }, []);
    const getUserData = async () => {
        const url = "http://localhost:3000/users/" + id;
        let response = await fetch(url);
        response = await response.json();
        // console.log(response);
        setName(response.name);
        setAge(response.age);
        setEmail(response.email);
    }
    const updateUserData=async()=>{
        console.log(name,age,email);
        const url = "http://localhost:3000/users/"+id;
        let response = await fetch(url,{
            method:"Put",
            body:JSON.stringify({name,age,email})
        });
        response = await response.json();
        console.log(response);
        if(response){
            alert("user Updated");
            navigate("/");
        }
        
    }
    return (
        <div style={{ textAlign: "center" }}>
            <h2>Edit User Details</h2>
            <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter Name:" />
            <br /><br />
            <input type="text" value={age} onChange={(event) => setAge(event.target.value)} placeholder="Enter Age" />
            <br /><br />
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter Email:" />
            <br /><br />
            <button onClick={updateUserData}>Update User</button>
        </div>
    )
}
export default UserEdit;