
// Axios Updating Query String: means we want to update any Query string inside an Url:

// Ex:1
// https://universities.hipolabs.com/search?name=nepal 

/*
// Here our Query String is this -> name=nepal 

let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
    let country = document.querySelector("input").value;
    console.log(country);  // we print country name:

    // here we want this country colleges:
    let colArr = await getColleges(country);
    console.log(colArr);

    show(colArr);
});

// we want to print each college name:
function show(colArr) {
    let list = document.querySelector("#list");


    for(col of colArr) {
        console.log(col.name);   // we print individual college name

    // first we create a list item and then we add this individual college name into list:
    let li = document.createElement("li");
    li.innerText = col.name;
    list.appendChild(li);

    }
}


// let country = "nepal";

// we define country as an argument:
async function getColleges(country) {
    try {
        let res = await axios.get(url + country);
        return res.data;
    } catch (e) {
        console.log("error : ", e);
        return [];
    }
}

*/



























// Activity: Home work return all state college name and name=India is fixed: means when user can search college on the basis state:


let url2 = "http://universities.hipolabs.com/search?country=India&state=";   // Fixed country as India.
let btn = document.querySelector("button");


// Add click event to the button
btn.addEventListener("click", async () => {
    let state = document.querySelector("input").value;    // Get state name from input
    console.log(state); 

    let colArr = await getColleges(state);  // Fetch colleges based on state
    console.log(colArr);

    show(colArr);  // Display the list of colleges
});

// Function to display the colleges in the <ul> list.
function show(colArr) {
    let list = document.querySelector("#list");
    list.innerHTML = "";  // Clear the list before showing new results.


    for(col of colArr) {
        console.log(col.name);   // Log collges name to console

    let li = document.createElement("li"); // Create a new <li> element.
        li.innerText = col.name; // Set the text to the college name.
        list.appendChild(li); // Add <li> to the <ul> list.
    }
}


// Function to fetch colleges using the API.
async function getColleges(country) {
    try {
        let res = await axios.get(url2 + country);
        return res.data;
    } catch (e) {
        console.log("error : ", e);  // if errors occurs we cna catch here.
        return [];  
    }
}

