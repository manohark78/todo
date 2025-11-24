

import {useState} from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./security/AuthContext";



export default function UserLoginComponent() {

    const [username, setUsername] = useState("Manohar");

    const [password, setPassword] = useState("");

    // const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    const [showErrorMessage, setShowErrorMessage] = useState(false);

    const navigate = useNavigate();

    const authContext = useAuth();

    function handleUsernameChange(event) {
        setUsername(event.target.value);
    }

    function handlePasswordChange(event) {
        setPassword(event.target.value);
    }

    async function handleSubmit(event) {
        event.preventDefault();
        // if (username === 'Manohar' && password === '123456') {
        if (await authContext.login(username, password)) {
            // authContext.setIsAuthenticated(true);
            // // setShowSuccessMessage(true);
            // setShowErrorMessage(false);
            navigate(`/welcome/${username}`);
        }
        else {
            // setShowSuccessMessage(false);
            setShowErrorMessage(true);
            // navigate('/error'); // Navigate to the error page
        }
    }

    return (

        <div className="user-login">
             {/* {showSuccessMessage && <div className="success-message"> Authentication Successful </div>} */}
             {showErrorMessage && <div className="error-message"> Authentication Failed! </div>}

            <h1>Login Form</h1>
                <form>
                    <label>Name</label>
                    <input type="text" placeholder="username" value={username} onChange={handleUsernameChange} required />
                    <label>Password</label>
                    <input type="password" placeholder="password" value={password} onChange={handlePasswordChange} required />
                    <button type="button" onClick={handleSubmit}>Login</button>
                </form>
         </div>
    );
}