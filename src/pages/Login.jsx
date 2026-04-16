import {useState} from "react";
import api from "../api/api";


export default function Login(){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleLogin = async () => {
        try{
            const res= await api.post("/users/login", {
                email,
                password
            });

            localStorage.setItem("token", res.data.token);
            alert("Login successful");
        }
        catch(err){
            alert("Login Failed" + err);
        }

    };

    return(
        <div>
             <input onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
             <input onChange={(e) => setPassword(e.target.value)} placeholder="Password"></input>
             <button onClick={handleLogin}>Login</button>
        </div>
    );

}