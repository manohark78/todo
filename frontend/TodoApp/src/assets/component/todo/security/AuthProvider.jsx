import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { apiClient } from "../api/apiClient";
import { executeJwtAuthenticationService } from "../api/AuthenicationApiService.js";

export default function AuthProvider({ children }) {


    // const [number, setNumber] = useState(30);

   // setInterval( () =>  setNumber(number + 1), 5000);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [username, setUsername] = useState(null);

    const [token, setToken] = useState(null);

    // function login(username, password) {
    //         if (username === 'Manohar' && password === '123456') {
    //             setIsAuthenticated(true);
    //             setUsername(username);
    //             console.log('LOGIN SUCCESS');
    //             return true;
    //         }
    //         else {
    //             setIsAuthenticated(false);
    //             setUsername(null)
    //             return false;
    //         // navigate('/error'); // Navigate to the error page
    //         }
    // }

    // async function login(username, password) {

    //     const baToken = 'Basic ' + window.btoa(username + ":" + password);

    //     try{
    //     const response = await executeBasicAuthenticationService(baToken)
    //     if (username === 'Manohar' && password === '123456') {
    //         setIsAuthenticated(true);
    //         setUsername(username);
    //         setToken(baToken);
    //         console.log('LOGIN SUCCESS');
    //         apiClient.interceptors.request.use(
    //             (config) => {
    //                 config.headers.Authorization = baToken;
    //                 return config;
    //             },
    //         )
    //         return true;
    //     }
    //     else {
    //         logout();
    //         return false;
    //         }
    //     } catch (error) {
    //         logout();
    //         return false;
    //     }
    // }

     async function login(username, password) {

        try{
        const response = await executeJwtAuthenticationService(username, password)
            if (username === 'Manohar' && password === '123456') {
              const jwtToken = 'Bearer ' + response.data.token;
            setIsAuthenticated(true);
            setUsername(username);
            setToken(jwtToken);
            console.log('LOGIN SUCCESS');
            apiClient.interceptors.request.use(
                (config) => {
                    config.headers.Authorization = jwtToken;
                    return config;
                },
            )
            return true;
        }
        else {
            logout();
            return false;
            }
        } catch (error) {
            logout();
            return false;
        }
    }


    function logout() {
        setIsAuthenticated(false);
        setUsername(null);
        setToken(null);
    }

    return (
        <AuthContext.Provider value={ { isAuthenticated,login, logout, username, token} }>
            {children}
        </AuthContext.Provider>

    );
};