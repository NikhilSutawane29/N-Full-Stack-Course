
let todo = [];

// we request to user for enter any task:
let req = prompt("please enter your request");

while (true) {
    if (req == "quit") {
        console.log("quitting app");
        break;
    }

    if (req == "list") {
        console.log("--------------");
        for(let i=0; i<todo.length; i++) {
            console.log(i, todo[i]);
        }


        /*
        // we print all list we use here this:-
        for (task of todo) {
            console.log(task);
        } */
        console.log("--------------");

    } else if (req == "add") {
        let task = prompt("please enter the task you want to add");
        todo.push(task);
        console.log("task added");

    } else if(req == "delete") {
        let idx = prompt("please enter the task index");
        todo.splice(idx, 1);
        console.log("task deleted");
        
    } else {
        console.log("wrong request");
    }

    let req = prompt("please enter your request");

}