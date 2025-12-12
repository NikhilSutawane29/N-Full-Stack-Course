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



const Signup = () => {

    let [show, setShow] = useState(false);
    let navigate = useNavigate();
    let { serverUrl, loading, setLoading } = useContext(authDataContext);
    let { userData, setUserData, getCurrentUser } = useContext(userDataContext);
    let [name, setName] = useState("");
    let [email, setEmail] = useState("");
    let [password, setPassword] = useState("");

    const handleSignup = async(e) => {
        setLoading(true);
        try {
            e.preventDefault();
            
            // Validate inputs on the client side
            if (!name.trim() || !email.trim() || !password.trim()) {
                alert("Please fill all required fields");
                return;
            }
            
            // Ensure email is valid format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.trim())) {
                alert("Please enter a valid email address");
                return;
            }
            
            const userData = {
                name: name.trim(),
                email: email.trim(),
                password: password.trim()
            }; 
            
            console.log("Sending signup data:", userData);
            
            let result = await axios.post(`${serverUrl}/api/auth/signup`, userData, { 
                withCredentials: true,
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            setLoading(false);
            
            // Fetch complete user data with populated listings
            await getCurrentUser();
            
            console.log("Signup success:", result);
            alert("Signup successful!");
            navigate("/");  // Navigate to home page after successful signup
        } catch (err) {
            console.log("Signup error:", err);
            setLoading(false);
            if (err.response) {
                console.log("Error data:", err.response.data);
                console.log("Error status:", err.response.status);
                
                // Show the exact error message from the server
                const errorMessage = err.response.data.message || "Signup failed";
                alert(`Error (${err.response.status}): ${errorMessage}`);
                
                // If user already exists, suggest login
                if (errorMessage === "User already exists") {
                    if (confirm("This email is already registered. Would you like to log in instead?")) {
                        navigate("/login");
                    }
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
    <div className='w-[100vw] h-[100vh] flex items-center justify-center relative'>

        <div onClick={() => navigate('/')} className='w-[50px] h-[50px] cursor-pointer bg-[red] absolute top-[10%] left-[20px] rounded-[50%] flex items-center justify-center'>
            <FaArrowLeftLong className='w-[25px] h-[25px] text-[white]' />
        </div>

        <form action="" className='max-w-[900px] w-[90%] h-[600px] flex items-center justify-center flex-col md:items-start gap-[10px]' onSubmit={handleSignup}>
            <h1 className='text-[30px] text-[black]'>Welcome to Wanderlust</h1>
            <div className='w-[90%] flex items-start justify-start flex-col gap-[10px] mt-[30px]'>
                <label htmlFor="name" className='text-[20px]'>Username</label>
                <input type="text" id="name" className='w-[90%] h-[40px] border-[2px] border-[#555565] rounded-lg text-[18px] px-[20px]' required onChange={(e) => setName(e.target.value)} value={name} />
            </div>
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
            <button className='px-[50px] py-[10px] bg-[red] text-[18px] text-[white] rounded-lg md:px-[100px] mt-[20px]' disabled={loading}>{loading ? "Loading..." : "Sign Up"}</button>
            <p className='text-[18px]'>Already have an account? <span className='text-[19px] text-[red] cursor-pointer' onClick={() => navigate('/login')}>Login</span> </p>
        </form>

    </div>
  )
}

export default Signup