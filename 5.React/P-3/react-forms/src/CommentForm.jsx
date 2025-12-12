
import React, { useState } from "react";

export default function CommentsForm({addNewComment}) {

    let [formData, setFormData] = useState({
        userName: "",
        remarks: "",
        rating: 5,
    });


    let handleInputChange = (event) => {
        setFormData((currData) => {
            return {
                ...currData, 
                [event.target.name]: event.target.value,
            }
        });
    }


    let handleSubmit = (event) => {
        
        event.preventDefault();
        console.log(formData);
        // * here we are passing the form data to the function which is in the Comment.jsx file
        addNewComment(formData);
        setFormData({
            userName: "",
            remarks: "",
            rating: 5,
          });
    }


    return (
        <div>
            <h4>Give a comment!</h4>
            <form onSubmit={handleSubmit}>

                <label htmlFor="userName">Username</label>
                <input 
                type="text"
                value={formData.userName}
                onChange={handleInputChange}
                name="userName"
                id="userName"
                />
                <br /><br /> <br /><br /> 

                <label htmlFor="remarks">Remarks</label>
                <textarea 
                value={formData.remarks} onChange={handleInputChange} name="remarks"
                id="remarks"
                >Remarks</textarea>
                <br /><br /> <br /><br />

                <label htmlFor="rating">Rating</label>
                <input 
                placeholder="rating" type="number" 
                min={1} max={5}  
                value={formData.rating} 
                onChange={handleInputChange} name="rating" 
                id="rating"
                />
                <br /><br /> <br /><br />

                <button>Add Comment</button>

            </form>
        </div>
    )

}
