
// Extracting Form Data :

// when form submitted then how to access with data?

/*

// Ex:1
let form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();   // we use this when we click on a button we cannot go on action URL:
      
    let inp = document.querySelector("input");
    // console.log(inp);    
    console.dir(inp);    // we want input object.
    // console.dir(inp.innerText);      // by doing this they cannot print the text of input because [innerText is not work for input].
    console.dir(inp.value);    // by doing this they can print the text of input:
})

*/









/*

// Ex:2   if we have multiple inputs in a form
let form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();   // we use this when we click on a button we cannot go on action URL:
      
    let user = document.querySelector("#user");
    let password = document.querySelector("#password");

    console.log(user.value);
    console.log(password.value);

    alert(`Hi ${user.value} you password is set to ${password.value}`);           // it can shows this -> Hi Nikhil you password is set to abc -   when we click on Register{button} 
})


*/

















// Ex:3   if we have many inputs and we can track those inputs through our [form]:
let form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();   // we use this when we click on a button we cannot go on action URL:
    
    console.dir(form);         // form object:
    
    let user = this.elements[0];     // this = form -> form.elements[0]
    let password = this.elements[1];    //  this = form -> form.elements[1]

    console.log(user.value);
    console.log(password.value);

    alert(`Hi ${user.value} you password is set to ${password.value}`);           

})


/* Note:

In this form Object we have elements: HTMLFormCollection(3) -> in this all those things in a form like - input, buttons are available inside this elements Property:


we can access those elements by writing -> form.elements
-> form.elements[0]
<input type=​"text" placeholder=​"username" id=​"user" fdprocessedid=​"do489">​

form.elements[1]
<input type=​"password" placeholder=​"password" id=​"password" fdprocessedid=​"3jndvb">​

form.elements[2]
<button fdprocessedid=​"dqcubf">​Register​</button>​


*/