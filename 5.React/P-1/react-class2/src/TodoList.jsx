
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';




export default function TodoList() {

    // here we set the initial state of todos to an array with a sample task
    let [ todos, setTodos ] = useState([{ task: "Sample Task", id: uuidv4(), isDone: false }]);


    // here in input those new tasks will be added, here we are using useState
    // to create a new state variable called newTodo
    let [ newTodo, setNewTodo ] = useState("");
 


    // this function will be called when the user clicks the add task button
    let addNewTask = () => {

        // ...todos(means all the previous tasks) and then we change the state of todos :-  { task: newTodo, id: uuidv4(), isDone: false } 
        setTodos([...todos, { task: newTodo, id: uuidv4(), isDone: false }]);
        setNewTodo("");
    };



    // this function will be called when the user types in the input field
    let updateNewTodo = (event) => {
        setNewTodo(event.target.value);
    };



    // this function will be called when the user clicks the delete button
    let deleteTodo = (id) => {
        setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    };





// UPPERCASE all tasks:
    // we want to uppercase all the first letters of the tasks
    let upperCaseAll = () => {
        setTodos((prevTodos) => {
            return prevTodos.map((todo) => {
                return {
                    ...todo,
                    task: todo.task.toUpperCase(),
                }
            });
        });
    };






// UPPERCASE one task:
    // we give upperCase option to each task and when user clicks on UpperCase One(button), then we will uppercase that task using its id
    let upperCaseOne = (id) => {
        setTodos((prevTodos) => {
            return prevTodos.map((todo) => {
                if (todo.id === id) {
                    return {
                        ...todo,
                        task: todo.task.toUpperCase(),
                    }
                } else {
                    return todo;
                }
            });
        });
    };


















// MARK AS DONE for all tasks:
// after value: true, we will show some style which is line-through

    let markAsDoneAll = () => {
        setTodos((prevTodos) => {
            return prevTodos.map((todo) => {
                return {
                    ...todo,
                    isDone: true,
                }
            });
        });
    }




// MARK AS DONE for one task:
    let markAsDoneOne = (id) => {
        setTodos((prevTodos) => {
            return prevTodos.map((todo) => {
                if (todo.id === id) {
                    return {
                        ...todo,
                        isDone: true,
                    }
                } else {
                    return todo;
                }
            });
        });
    };

















    return ( 
        <div>
            <input 
            placeholder="add a task" 
            value={newTodo} 
            onChange={updateNewTodo} />
            <br /><br />
            <button onClick={addNewTask}>Add Task</button>
            <br />
            <br />
            <br />
 
<hr />
            
        <h4>Task Todo</h4>
            <ul>
                {
                    todos.map((todo) => {
                        return <li key={todo.id}>
                        <span 
                        style={todo.isDone ? { textDecoration: "line-through" } : {}}>{todo.task}
                        </span>
                        &nbsp;&nbsp;

                        <button onClick={() => deleteTodo(todo.id)}>delete</button>
                        &nbsp;&nbsp;

                        <button onClick={() => upperCaseOne(todo.id)}>UpperCase One</button>
                        &nbsp;&nbsp;

                        <button onClick={() => markAsDoneOne(todo.id)}>Mark as Done</button>
                        </li>
                    })
                }
            </ul>
            
            
                <button onClick={upperCaseAll}>Uppercase</button>
            <br /><br />

                <button onClick={markAsDoneAll}>Mark All as Done</button>
            
            

        </div>
    )
}





