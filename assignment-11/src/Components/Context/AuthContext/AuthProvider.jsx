import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { auth } from '../../Firebase/Firebase.init';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';

const AuthProvider = ({children}) => {
    const [user,setUser]=useState(null);
    const[loading,setLoading]=useState(true);

    const creatUser=(email,password)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password)
    }

    const signInUser=(email,password)=>{
       setLoading(true);
       return signInWithEmailAndPassword(auth,email,password)
    }

    const signOutUser=()=>{
        setLoading(true);
        console.log('sign')
        return signOut(auth)
    }

    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
            console.log(currentUser)
            setUser(currentUser);
            setLoading(false)
        })
        return()=>{
            unsubscribe();
        }
    },[])
    const authInfo={
        user,
        loading, 
        creatUser,
        signInUser,
        signOutUser,
    }
    return (
        <div>
           <AuthContext value={authInfo}>
            {children}
            </AuthContext> 
        </div>
    );
};

export default AuthProvider;