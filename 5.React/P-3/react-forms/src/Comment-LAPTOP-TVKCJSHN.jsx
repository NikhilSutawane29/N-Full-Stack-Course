
import './Comment.css';
import React, { useState } from "react";
import CommentForm from './CommentForm.jsx';


export default function  Comment() { 

    let [comments, setComments] = useState([
        {
            userName: "John",
            remarks: "Great post!",
            rating: 5
        },
    ]);





    // * here in this file(Comment.jsx) we attch the form(CommentForm.jsx file) data to the comments array - so for that we can create a function which can change our state variable and after that we can use the function in the form(CommentForm.jsx file) component
    // * here we can add a new comment(newComment) instead of current comment(currComments) and after that it can re-render the Comment component(Comment.jsx file) and show the new comment
    let addNewComment = (newComment) => {
        setComments((currComments) => {
            return [...currComments, newComment];
        });
    }









    return (
        <>
        <div>
            <h3>All Comments</h3>
            {
                comments.map((comment, index) => (
                    <div className="comment" key={index}>
                        <span>{comment.remarks}</span>
                        &nbsp;
                        <span>rating = {comment.rating}</span>
                        <p>- {comment.userName}</p>
                    </div>
                ))
            }
        </div>
        <hr />
        <CommentForm addNewComment={addNewComment} />  
        </>
        
    )
}







// Code explanation: in very easy way

/*
<span>{comments[0].remarks}</span>
              &nbsp;
              <span>rating = {comments[0].rating}</span>
              <p>- {comments[0].userName}</p>  => Meaning of that code is:

<CommentForm addNewComment={addNewComment} />   - here we are passing the function to the CommentForm.jsx file and that function is used to add a new comment to the comments array

*/