import { useState } from "react";
import api from "../api/api";

export default function Register(){
    const [name, setRole] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async () =>
    {
        try
        {
            await api.post("/users/register",
                {
                    name,
                    email,
                    password,
                });

                alert("Registered Successfully");
        }
        catch(err){
            alert("error");
        }
    }


    return (
        <div>
            <input onChange={(e) => setRole(e.target.value)} placeholder="Role"></input>
            <input onChange={(e) => setEmail(e.target.value)} placeholder="Email"></input>
            <input onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="Password"></input>
            <button onClick={handleRegister}>Register</button>
        </div>
    );
}