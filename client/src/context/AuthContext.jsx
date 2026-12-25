import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { serverUrl } from "../App.jsx";

export const AuthContext = createContext(null)

export const AuthProvider = ({children}) =>{
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)

    useEffect(()=>{
        axios.get(`${serverUrl}/api/me`, {withCredentials: true})
        .then((res)=>setUser(res.data))
        .catch(()=> setUser(null))
        .finally(()=> setLoading(false))
    }, [])

    return (
        <AuthContext.Provider value={{user, setUser, loading}}>
            {children}
        </AuthContext.Provider>
    )
}