import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const AuthContext=createContext();

function AuthProvider({children}){
    const[user, setUser]=useLocalStorage("username", "Adya Utsahi");
    function login(){
        if(user===""){
            setUser("Adya Utsahi")
        }
    }

    function logout(){
        setUser("")
    }

    return(
        <AuthContext.Provider
        value={{user, login, logout}}
        >
            {children}

        </AuthContext.Provider>
    )
}

export default AuthProvider;