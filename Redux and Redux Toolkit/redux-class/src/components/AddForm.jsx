
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todo/todoSilce';

export default function AddForm() {

    const [task, setTask] = useState("");
    const dispatch = useDispatch();
    // This function will be called when the form is submitted
    // It will prevent the default behavior of the form and log the task to the console
    // In a real application, you would dispatch an action to add the task to the store

    const submitHandler = (e) => {
        e.preventDefault();
        console.log(task);

        // Dispatch the addTodo action with the task as payload
        // This will call the addTodo reducer and add the new todo to the state
        dispatch(addTodo(task));
        setTask(""); // Clear the input field after submitting
    }

    return (
        <>
          <form onSubmit={submitHandler}>
            <input type="text" onChange={(e) => setTask(e.target.value)} />
            <button type="submit">Add Task</button>
          </form>
        </>
    )
}
