import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";



function Home(){
    const{user, login, logout}=useContext(AuthContext)
return(
    <div>
         {
            user===""?
            <button onClick={login} >Logout</button>
           : 
           <>
           <p>Welcome, {user}</p>
            <button onClick={logout} >Logout</button>
            </>
         }
    </div>
)
}

export default Home;