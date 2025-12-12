
import React from 'react'
import { createContext } from 'react'
import { useContext } from 'react'
import { authDataContext } from './AuthContext'
import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';

// Create a completely silent axios instance for auth checks
// This will never log any errors to the console
const silentAxios = axios.create();

// Add response interceptor to completely silence all errors
silentAxios.interceptors.response.use(
  response => response,
  error => {
    // Always return a silent rejection that won't log to console
    return Promise.reject({ 
      silenced: true, 
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
      originalError: error 
    });
  }
);

export const userDataContext = createContext();

const UserContext = ({ children }) => {

    let {serverUrl} = useContext(authDataContext);

    let [userData, setUserData] = useState(null);

    // Check if there might be an active session before making API calls
    const checkForPossibleSession = () => {
        // Check for any browser-accessible indicators of a session
        const hasCookies = document.cookie.includes('token') || 
                          document.cookie.length > 0; // Simplified check
        
        // We'll store this to avoid repeated API calls
        return hasCookies;
    };
    
    const getCurrentUser = async (forceCheck = false) => {
        try {
            // Only attempt the API call if we think there might be a session
            // or if forceCheck is true (for login/signup flows)
            if (!forceCheck && !checkForPossibleSession()) {
                // Don't even attempt an API call if we know there's no session
                setUserData(null);
                localStorage.removeItem('isLoggedIn');
                return null;
            }
            
            // Use silentAxios to prevent errors from showing in console
            let result = await silentAxios.get(serverUrl + "/api/user/currentUser", {
                withCredentials: true,
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });
            
            if (result.data && result.data.user) {
                setUserData(result.data);
                localStorage.setItem('isLoggedIn', 'true');
                return result.data;
            } else {
                setUserData(null);
                localStorage.removeItem('isLoggedIn');
                return null;
            }
        } catch (error) {
            // Always set userData to null on error
            setUserData(null);
            localStorage.removeItem('isLoggedIn');
            return null;
        }
    }

    // Track if we've attempted auth
    const [authChecked, setAuthChecked] = useState(false);
    
    useEffect(() => {
        // Only check once when component mounts
        if (!authChecked) {
            // Use the non-forcing version which only calls API if it thinks there's a session
            getCurrentUser(false).finally(() => {
                setAuthChecked(true);
            });
        }
    }, []);

    let value = {
        userData, 
        setUserData,
        // Expose a forcing version for explicit login/signup flows
        getCurrentUser: () => getCurrentUser(true),
        // Regular version for internal components
        checkAuth: () => getCurrentUser(false),
        authChecked
    }

  return (
    <userDataContext.Provider value={value}>
        {children}
    </userDataContext.Provider>
  )
}

export default UserContext
