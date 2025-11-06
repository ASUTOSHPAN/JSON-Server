import { useState } from "react";

function UserAdd(){

    const[name,setName]=useState("");
    const[age,setAge]=useState("");
    const[email,setEmail]=useState("");

    const createUser=async()=>{
        console.log(name,age,email);
        const url = "http://localhost:3000/users"
        let response = await fetch(url,{
            method:"Post",
            body:JSON.stringify({name,email,age})
        });
        response = await response.json();
        if(response){
            alert("New User Added")
        }

        }
    return(
        <div>
            <h1>Add New User</h1>
            <input type="text" onChange={(event)=>setName(event.target.value)} placeholder="Enter User Name" />
            <br /><br />
            <input type="text"  onChange={(event)=>setAge(event.target.value)} placeholder="Enter User's Age"/>
            <br /><br />
            <input type="text"  onChange={(event)=>setEmail(event.target.value)} placeholder="Enter Email ID:" />
            <br /><br />
            <button onClick={createUser} >Add User</button>
        </div>
    )
}
export default UserAdd;