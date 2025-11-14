import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { auth } from './firebase.init';
export const Authcontext=createContext(null)
const Authprovider = ({children}) => {
    const [user,setuser]=useState(null)
    const [loading,setloading]=useState(true)
    const createUser=(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password)
    }
const logout=()=>{
    return signOut(auth)
}
const login=(email,password)=>{
return signInWithEmailAndPassword(auth,email,password)
}

useEffect(()=>{
    const unsubscribe=onAuthStateChanged (auth, (user) => {
       setuser(user || null); 
      setloading(false);     
    })
    return ()=>unsubscribe
},[])


    const authinfo={
        user,
        createUser,
        logout,
        loading,
        login
    }
    return (
     <Authcontext.Provider value={authinfo}>
     {children}
     </Authcontext.Provider>
    );
};

export default Authprovider;