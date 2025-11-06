import { useState } from "react";

function Input() {
    const [name, setName] = useState("")
    const [nameErr, setNameErr] = useState();
    const handleName = (event) => {
        console.log(event.target.value);
        if (event.target.value.length > 5){
            setNameErr("Name should be under 5 character")
        }else{
            setNameErr("");
        }
    }
    return (
        <div>
            <h1>Simple Validation on input fields</h1>
            <input type="text" onChange={handleName} placeholder="Enter Your Name" />
            <span>{nameErr && nameErr}</span>
            <br /><br />
            <input type="password" placeholder="Enter Password" />
            <br /><br />
            <button>Login</button>
        </div>
    )
}
export default Input;