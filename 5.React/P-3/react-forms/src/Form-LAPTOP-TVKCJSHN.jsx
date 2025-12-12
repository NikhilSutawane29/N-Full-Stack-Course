
import React, { useState } from "react";

export default function form() {
    
    let [formData, setFormData] = useState({
        fullName: "",
        userName: "",
        password: "",
    });



    let handleInputChange = (event) => {
        setFormData((currData) => {
            return {
                ...currData,  // Spread operator to keep existing data
                [event.target.name]: event.target.value,
            }
        });
    }


    let handleSubmit = (event) => {
        event.preventDefault();
        console.log("Form submitted");
        console.log(formData);
        setFormData({
            fullName: "",
            userName: "",
            password: "",
          });
    }










    
    return (
        <form> 
            <label htmlFor="fullName">Full Name</label>
            <input  
            placeholder="enter full name" 
            type="text" 
            value={formData.fullName}
            onChange={handleInputChange}
            id="fullName"
            name="fullName"
            />

            <label htmlFor="userName">User Name</label>
            <input
            placeholder="enter user name" 
            type="text" 
            value={formData.userName}
            onChange={handleInputChange}
            id="userName"
            name="userName"
            />

            <label htmlFor="password">Password</label>
            <input
            placeholder="enter password" 
            type="password" 
            value={formData.password}
            onChange={handleInputChange}
            id="password"
            name="password"
            />
            <button>Submit</button>
        </form>
    )
}
