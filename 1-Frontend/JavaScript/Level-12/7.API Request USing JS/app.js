
// Our First Request:
// Using Fetch(url): 

// we do this API calls Using JavaScript and this call can be asynchronous - [asynchronous]means JS cannot wait for its resolve.


/* Ex:1
let url = "https://catfact.ninja/fact";

fetch(url);

// Response comes:
//  { "fact": "Cats have individual preferences for scratching surfaces and angles. Some are horizontal scratchers while others exercise their claws vertically.",     "length": 145 }


*/











// Ex:2
// Note: Our [Fetch(url)] <- This function can [returns Promise], So we can [use our Promise methods] like -> then and catch.
/*

let url = "https://catfact.ninja/fact";

fetch(url)
.then((res) => {
    console.log(res);
}). catch((err) => {
    console.log("ERROR = ", err);
});

*/

/* when our code can execute:
Response {type: 'cors', url: 'https://catfact.ninja/fact', redirected: false, status: 200, 

Response: which we cannot read in front :
{"fact":"A cat will tremble or shiver when it is extreme pain.","length":53}

*/















// EX:3 for make the response available and readeble we do:-
/*

let url = "https://catfact.ninja/fact";

fetch(url)
.then((res) => {
    console.log(res);

    //for read any data we use:
    res.json()
    .then((data) => {
        console.log(data);
    });

}). catch((err) => {
    console.log("ERROR = ", err);
});

*/

/* Output:
Response {type: 'cors', url: 'https://catfact.ninja/fact', redirected: false, status: 200, ok: true, …}
body: (...)
bodyUsed: true 
headers: Headers {}
ok: true
redirected: false
status: 200
statusText: ""
type: "cors"
url: "https://catfact.ninja/fact"
[[Prototype]]: Response


// Data readable:
 {fact: 'Mountain lions are strong jumpers, thanks to muscu… hind legs that are longer than their front legs.', length: 102}

*/















// Ex:4 Refactoring same code: 
/*

let url = "https://catfact.ninja/fact";

fetch(url)
.then((res) => {
    console.log(res);
    return res.json();
})
.then((data) => {
    // we can only print fact of that data:
    console.log(data.fact);
})
. catch((err) => {
    console.log("ERROR = ", err);
});

*/


/* Output:
Response {type: 'cors', url: 'https://catfact.ninja/fact', redirected: false, status: 200, ok: true, …}


-> we can print only fact of that data -> by using this -> console.log(data.fact): 
A cat's normal pulse is 140-240 beats per minute, with an average of 195.

*/



















// Ex:5  // we want to send another request using same url:
let url = "https://catfact.ninja/fact";

fetch(url)
    .then((res) => {
        return res.json();
    })
    .then((data) => {
        // we can only print fact of that data:
        console.log("data1 = ", data.fact);


        // we want to send another request using same url:
        return fetch(url);    // they can return promise:
    })
    // [then] for second request and they catch second response:
    .then((res) => {
        return res.json();  // they can return promise:
    }).then((data2) => {
        console.log("data2 = ", data2.fact);
    })

    .catch((err) => {
        console.log("ERROR = ", err);
    });


    // // we do this API calls Using JavaScript and this call can be asynchronous - [asynchronous]means JS cannot wait for its resolve[exexution]. like:-
    console.log("I am happy");   // this can first print

/* Output:

I am happy

data1 =  Heat occurs several times a year and can last anywhere from 3 to 15 days.

data2 =  Cats lap liquid from the underside of their tongue, not from the top.

*/