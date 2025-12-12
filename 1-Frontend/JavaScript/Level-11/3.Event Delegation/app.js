
// here we can only listen only one event:

let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");


btn.addEventListener("click", () => {
    // we add our task on a browser page in the form of list - we create new list item for - inp.value:
    let item = document.createElement("li");
    item.innerText = inp.value;

    // after that we add this [li element] as a [child] inside ul:
    ul.appendChild(item);

    console.log(inp.value);  // first we print inp.value - means text we write in a input this can print on a console firstly :

    // we want to remove our input text automatically after add :
    inp.value = "";





    // we create a delete button for all elemnts and delete those task also:
    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete");  // we give new class for delete button


    // after that we add this [delete button] as a [child] inside li:
    item.appendChild(delBtn);
    





    // we Do Event Delegation :
    //  [on its parent which is list item or also do with ul] -> means we use [Event Bubbling]:
    ul.addEventListener("click", (event) => {
      //   console.dir(event.target.nodeName);   (event.target) they defines on which button we clicked. nodeName - defines which tag can triggers when we clicked and events like button, div, etc.

        // here we want to delete our button when we click on a button:
        // if (event.target.nodeName == "BUTTON") {
        //     console.log("delete");
        // } else {
        //     console.log("don't delete");
        // }


        // for Actually delete button - we want parent of [event.target] and store in [ListItem]:
        if (event.target.nodeName == "BUTTON") {
            let listItem = event.target.parentElement;
            

            // we delete whole [listItem]:
            listItem.remove();
            console.log("deleted")
        }
    })






/* 

    // here we want when we click on a delete button then our task can be deleted:
    let delBtns = document.querySelectorAll(".delete");
    for(delBtn of delBtns) {
        delBtn.addEventListener("click", () => {
            // here we can delete parent of delete button which is list[li]:
            let par = this.parentElement;  
            console.log(par);
            par.remove();       // we reove[delete] parent element which is li => but these cannot work for new elements means new task  =>   for that we use [Event Delegation] see upwards:
         })
    }
    */
})













// New:
//  Event.target :- means which thing should be clicked, means this event can trigger for those element which we can clicked. And in this they have a Property - [nodeName] - nodeName can show which thing event can trigeer like it can be a button, div, paragraph, etc.