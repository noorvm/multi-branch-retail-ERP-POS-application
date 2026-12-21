import { FaRegUserCircle } from "react-icons/fa";
import { TbLockPassword } from "react-icons/tb";
import { useState } from "react";
import Admin from "../user/Admin";
import Staff from "../user/Staff";
import "./Login.css"

function Login( ){
    const [user, setUser] = useState("");

    return(
        <div className="Container">
            {user ==="admin" ? (<Admin />) : user==="staff" ? (<Staff/>) : (
                <>
            <div className="header">
                <div className="text">User Login </div>
                <div className="underline"></div>
            </div>
            <div className="inputs">
                <div className="input">
                    <span> <FaRegUserCircle /></span>
                    <input 
                        type="text"
                        placeholder="Enter Your Mail" 
                        value={user}
                        onChange={(e)=>setUser(e.target.value)}
                    />
                </div>
                <div className="input">
                    <span><TbLockPassword /></span>
                    <input 
                        type="password"
                        placeholder="Enter the Password"
                    />
                </div>
                </div>
                <div className="submit-container">
                    <button className="submit">Login</button>
                </div>
                </>  
            )}           
        </div>
    );
}

export default Login;