import React from 'react'
import { IoEye } from "react-icons/io5";
import { IoMdEyeOff } from "react-icons/io";
import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { FaArrowLeftLong } from "react-icons/fa6";
import axios from 'axios';
import { useContext } from 'react';
import { authDataContext } from '../Context/AuthContext';
import { userDataContext } from '../Context/UserContext';



function Login() {
    let [show, setShow] = useState(false);
    let { serverUrl, loading, setLoading } = useContext(authDataContext);
    let { userData, setUserData, getCurrentUser } = useContext(userDataContext);
    let [email, setEmail] = useState("");
    let [password, setPassword] = useState("");
    let navigate = useNavigate();

    const handleLogin = async(e) => {
        setLoading(true);
        try {
            e.preventDefault();
            console.log("Sending login data:", { email, password });
            
            // Basic validation
            if (!email || !password) {
                alert("Please enter both email and password");
                return;
            }
            
            let result = await axios.post(`${serverUrl}/api/auth/login`, {
                email,
                password
            }, { 
                withCredentials: true,
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            setLoading(false);
            // Store user data in context
            await getCurrentUser();
            // Set logged in flag in localStorage
            localStorage.setItem('isLoggedIn', 'true');
            console.log("Login success:", result);
            alert("Login successful!");
            navigate("/");
        } catch (err) {
            
            console.log("Login error:", err);
            if (err.response) {
                console.log("Error data:", err.response.data);
                console.log("Error status:", err.response.status);
                
                const errorMessage = err.response?.data?.message || "Login failed";
                
                // Show more user-friendly messages based on the error
                if (errorMessage === "Invalid credentials") {
                    alert("The password you entered is incorrect. Please try again.");
                } else if (errorMessage === "User does not exist") {
                    if (confirm("This email is not registered. Would you like to sign up?")) {
                        navigate("/signup");
                    } else {
                        alert("Please check your email and try again.");
                    }
                } else {
                    alert(`Error: ${errorMessage}`);
                }
            } else if (err.request) {
                console.log("No response received:", err.request);
                alert("No response from server. Please check your connection.");
            } else {
                console.log("Error setting up request:", err.message);
                alert("Error: " + err.message);
            }
        }
    }


  return (
    <div className='text-[30px]'>
        <div className='w-[100vw] h-[100vh] flex items-center justify-center relative'>

            <div onClick={() => navigate('/')} className='w-[50px] h-[50px] cursor-pointer bg-[red] absolute top-[10%] left-[20px] rounded-[50%] flex items-center justify-center'>
                <FaArrowLeftLong className='w-[25px] h-[25px] text-[white]' />
            </div>

                <form action="" className='max-w-[900px] w-[90%] h-[600px] flex items-center justify-center flex-col md:items-start gap-[10px]' onSubmit={handleLogin}>
                    <h1 className='text-[30px] text-[black]'>Welcome to Wanderlust</h1>
                    <div className='w-[90%] flex items-start justify-start flex-col gap-[10px]'>
                        <label htmlFor="email" className='text-[20px]'>Email</label>
                        <input type="email" id="email" className='w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px]' required onChange={(e) => setEmail(e.target.value)} value={email} />
                    </div>
                    <div className='w-[90%] flex items-start justify-start flex-col gap-[10px] relative'>
                        <label htmlFor="password" className='text-[20px]'>Password</label>
                        <input type={show ? "text" : "password"} id="password" className='w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px]' required onChange={(e) => setPassword(e.target.value)} value={password} />
                        {!show && <IoEye className='w-[22px] h-[22px] absolute right-[12%] bottom-[10px] cursor-pointer' onClick={() => setShow(prev => !prev)} />}
                        {show && <IoMdEyeOff className='w-[22px] h-[22px] absolute right-[12%] bottom-[10px] cursor-pointer' onClick={() => setShow(prev => !prev)} />}
                    </div>

                    <button className='px-[50px] py-[10px] bg-[red] text-[18px] text-[white] rounded-lg md:px-[100px]' disabled={loading}>{loading ? "Loading..." : "Login"}</button>
                    <p className='text-[18px]'>Create new account? <span className='text-[19px] text-[red] cursor-pointer' onClick={() => navigate('/signup')}>SignUp</span> </p>
                </form>
                
            </div>
    </div>
  )
}

export default Login