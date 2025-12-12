
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input"); 


btn.addEventListener("click", function() {
    let item = document.createElement("li");  // here we create a new element(text or task) for printing a text on a screen
    item.innerText = inp.value;


    // we want to add delete button for all task
    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");  // here we give (class="delete") to all (newly created delete buttons")

    // add delete button : in this item is our (li) and inside this (li) we have text(task) and we want to add a delete button as a childElement
    item.appendChild(delBtn);


    ul.appendChild(item);      // [ul.appendChild(item)] Means we want to store an new item(text or task) inside an <ul>
    console.log(inp.value);
    inp.value = "";
});



// We apply Event Delegation for [Button]
// here we want whenever we click on [delete button], so all task can be deleted and in this code we [access] all those buttons(delete buttons) who have a (delete class)
/* let delBtns = document.querySelectorAll(".delete") */

// we can get all [delBts buttons which is (delBtn)]
/* for (let delBtn of delBtns) {
    delBtn.addEventListener("click", function() {
        console.log("element deleted");   */

        // here we want to delete whole task : So here we can access those buttons which have [delete class]
        // But we want to delete button's parent:
        // let par = this.parentElement;  // here [this] means those button we click on a screen
    //     console.log(par);
    //     par.remove();
    // });
// } // But this code can not work for [Newly added Elements]
// Ex: we create a new element and we already create an [Event Listener] for a same type of that element so it cannot work for new elements









// NEw TOPIC : we use Event Bubbling
// when we want to apply our [old Elements eventListeners], so we use :-
//  Event Delegation :
// we want to [Trigger our child Element and also ] means we add same [eventListener to parent element instead of child element] means when [event] occurs for child element it can automatically triggers [parent element] 




// Event Delegation :
// We apply Event Delegation for [list item or (ul)] beacuse list item can be a parent of buttons
ul.addEventListener("click", function (event) {
    // console.dir(event.target.nodeName);  
    /* [event.target] shows which thing we can press(click) means Because of whome the [event] is getting organized
    [nodeName] : means whome can trigger [event] like p,button,li , so here BUTTON can trigger
    By doing this we can know by clicking on a [button and a list item]
     */
    /*
    if(event.target.nodeName == "BUTTON") {
        console.log("delete");
    } else {
        console.log("don't delete")
    }
    */

    // we actually delete a button so we need a parent of [.target]
    if(event.target.nodeName == "BUTTON") {
        let listItem = event.target.parentElement;
        listItem.remove();
        // console.log(listItem);
        console.log("deleted");
    }


    // here we want to delete when we click on a [button] and so its [nodeName == BUTTON]
    // console.log("button clicked");
});