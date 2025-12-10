import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext();

/* Create Function :- */  //Value lekr jaayega.
const AuthProvider = ({children}) => {    // Provider value ko send krta he.

         const [auth, setAuth] =  useState({
            user: null,
            token: "",
            refreshToken: ""
         })

         useEffect(()=>{
                const authUser = JSON.parse(localStorage.getItem('auth'))
                authUser && setAuth(authUser)
         },[])

         return <AuthContext.Provider value={[auth,setAuth]}>
                {children}
              </AuthContext.Provider>
         

}

export default AuthProvider;


export const useAuth = () => useContext(AuthContext) // <---ye argument value ko recieve karega.







