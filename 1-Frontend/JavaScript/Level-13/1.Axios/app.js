

// Note: we use Axios instead of fetch because 
// In fetch we get Response in readable stream but this [response is not in exact JSON data], so in that case we do [parse]
// But in Axios we can [get exact JSON data] response and we cannot do [parse] here in Axios.

// Axios:



// Ex:1 - we do fetch code for understanding :
/*

let url = "https://catfact.ninja/fact";

async function getFacts() {

    try { 
        let res = await fetch(url);
        let data = await res.json();
        console.log(data.fact);
    } catch(err) {
        console.log("error - ", err);
    } 
}

*/

















// Ex:2 ->  Axios.get for Get request:
/*

let url = "https://catfact.ninja/fact";

async function getFacts() {

    try { 
        let res = await axios.get(url);
        console.log(res.data.fact);
    } catch(err) {
        console.log("error - ", err);
    } 
}

*/


/* Output: in this in data we get direct response in Readable format.

Promise {<pending>}
{data: {…}, status: 200, statusText: '', headers: r, config: {…}, …} 


console.log(res.data);
data: {fact: 'Tigers are excellent swimmers and do not avoid water.', length: 53}


console.log(res.data.fact);
When a family cat died in ancient Egypt, family members would mourn by shaving off their eyebrows. They also held elaborate funerals during which they drank wine and beat their breasts. The cat was embalmed with a sculpted wooden mask and the tiny mummy was placed in the family tomb or in a pet cemetery with tiny mummies of mice.

*/


















/*

// EX:3 Activity:

let btn = document.querySelector("button");

// when we click on a button it can wait and it can generate a facts on cats.
btn.addEventListener("click", async () => {
    let fact = await getFacts();
    console.log(fact);

    let p = document.querySelector("#result");
    p.innerText = fact;
});



let url = "https://catfact.ninja/fact";

async function getFacts() {

    try { 
        let res = await axios.get(url);
        return res.data.fact;
    } catch(err) {
        console.log("error - ", err);
        return "No fact found";
    } 
}

*/

















// Ex:4 - Activity we do for Dog api:
let btn = document.querySelector("button");
let url = "https://dog.ceo/api/breeds/image/random";


// when we click on a button it can generate random image:
btn.addEventListener("click", async () => {
   let link = await getImage();

   let img = document.querySelector("#result");
   img.setAttribute("src", link);

   console.log(link);

});


async function getImage() {

    try { 
        let res = await axios.get(url);
        return res.data.message;
    } catch(err) {
        console.log("error - ", err);
        return "/";
    } 
}