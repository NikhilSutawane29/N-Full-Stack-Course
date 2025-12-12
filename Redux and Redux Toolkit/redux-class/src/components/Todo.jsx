

import { useSelector } from "react-redux" 
// after using useSelector, we can access the state of the store and this useSelector hook will return the state of the store and this useSelector it comes from react-redux library

import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../features/todo/todoSilce"; // Import the actions from the todoSlice
import { markAsDone } from "../features/todo/todoSilce"; // Import the actions from the todoSlice




export default function Todo() {

    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();


    const clickHandler = (id) => {
        console.log("Button clicked", id);
        // Use dispatch here instead of calling useDispatch() again
        dispatch(deleteTodo(id)); // Dispatch the deleteTodo action with the id
    };

    const handleMarkAsDone = (id) => {
        console.log("Mark as done clicked", id);
        dispatch(markAsDone(id)); // Dispatch the markAsDone action with the id
    }




   

    return (
        <>
            <AddForm />
            <h2>Todo List</h2>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        {todo.task}
                        <button onClick={() => clickHandler(todo.id)}>Delete</button>
                        
                        {/* here we create a button for MarkAsDone if our task is done so we create a linethrough */}
                        <button onClick={() => handleMarkAsDone(todo.id)}>
                            {todo.done ? "Undo" : "Done"}
                        </button>
                    </li>
                ))}
            </ul>
        </>
    )
}
