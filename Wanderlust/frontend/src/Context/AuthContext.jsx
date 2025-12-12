import React, { createContext, useState } from 'react'

export const authDataContext = createContext();

const AuthContext = ({children}) => {

    let serverUrl = "http://localhost:5000";  // Updated to match your backend port in .env

    let [loading, setLoading] = useState(false);

    let value = {
      serverUrl,
      loading, setLoading
    };

  return (
    <authDataContext.Provider value={value}>
        {children}  
    </authDataContext.Provider>
  )
}

export default AuthContext