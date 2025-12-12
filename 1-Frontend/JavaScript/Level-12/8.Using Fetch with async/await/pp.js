
// Using Fetch with async and await:

// Ex:1
/*

let url = "https://catfact.ninja/fact";

async function  getFacts() {
    let res = fetch(url);
    console.log(res);
}

*/
/* Output: this happens beacuse JavaScript can be synchronous and it cannot be wait for its response:

PromiseSatate - pending
undefined

*/









// Ex:2
/*

let url = "https://catfact.ninja/fact";

async function getFacts() {

    try {
        // we use await beacuse of asynchrnous call :- By doing this JS can wait for this asynchrnous call:
        let res = await fetch(url);

        // why we do await for this -> res.json() because it can be asynchrnous and can also be return promise
        let data = await res.json();
        console.log(data.fact);
    } catch(err) {
        console.log("error - ", err);
    } 

}

*/













// Ex:3 we doing chaining here:
let url = "https://catfact.ninja/fact";

async function getFacts() {

    try { 
        let res = await fetch(url);
        let data = await res.json();
        console.log(data.fact); 

        let res2 = await fetch(url);
        let data2 = await res2.json();
        console.log(data2.fact);

    } catch(err) {
        console.log("error - ", err);
    } 

}




/* Output:

The first cat show was organized in 1871 in London. Cat shows later became a worldwide craze.

A cat lover is called an Ailurophilia (Greek: cat+lover).

*/