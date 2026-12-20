import { FaRegUserCircle } from "react-icons/fa";
import { TbLockPassword } from "react-icons/tb";
import "./Login.css"

function Login(){

    return(
        <div className="Container">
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
        </div>
    );
}

export default Login;