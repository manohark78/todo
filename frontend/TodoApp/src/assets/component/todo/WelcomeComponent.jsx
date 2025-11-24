
import { useParams, Link } from "react-router-dom";

import { useAuth } from "./security/AuthContext";
// import { useState } from "react";
import { HelloWorldApiService } from "./api/HelloWorldApiService";

export default function WelcomeComponent() {
    const { username } = useParams();

    // const [message, setMessage] = useState(null);
    
    const authContext = useAuth();

    function callHello() {
        HelloWorldApiService(authContext.token)
        .then((response) => successResponse(response))
        .catch((error) => errorResponse(error))
        .finally(() => console.log("Cleanup if needed"));
            // .finally (() => console.log("Cleanup if needed"));
    }

    function successResponse(response)
        {
        console.log(response);
        // setMessage(response.data);
        }
    function errorResponse(error)
        {
            console.log(error);
        }

    return (
        <div className="welcome">
            <h1>Welcome {username} to the Todo App!</h1>
            <Link to="/todos">Go to Todos</Link>
            {/* <div>
                <button className="btn btn-success mt-3 " onClick={callHello} >GoTOHello</button>
            </div> */}
            {/* <div className='text-info'>{message}</div> */}
        </div>
    )
}