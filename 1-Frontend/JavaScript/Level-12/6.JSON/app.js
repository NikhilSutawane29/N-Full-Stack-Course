
// JSON = JavaScript Object Notation - www.json.org

// JSON data is similar to Javascript Objects, because it has key:value pairs.

// But in JSON all keys are strings:

// Ex:1 JSOn data are in string format:
let jsonRes = '{"fact":"A cats whiskers are thought to be a kind of radar, which helps a cat gauge the space it intends to walk through.","length":113}';

// we remove this string format we use -> JSON.parse(data) -> this Method is use parse a string data into javascript Object.

console.log(jsonRes);
// print this ->  {"fact":"A cats whiskers are thought to be a kind of radar, which helps a cat gauge the space it intends to walk through.","length":113}

// if we want to go on fact like:-
console.log(jsonRes.fact);
// undefined -> because we can deal with [JSON data] not [Js Object]



// we convert this data into valid format:
let validRes = JSON.parse(jsonRes);
console.log(validRes);   // Now this is Js object:
// print this -> {fact: 'A cats whiskers are thought to be a kind of radar,…a cat gauge the space it intends to walk through.', length: 113}














// Ex:2  JSON.stringify(json) Method -> To parse Js Object data into JSOn.

let student = {
    name: "Nikhil",
    marks: 93
};

// we can convert this JS object into JSON(string).
console.log(JSON.stringify(student));
// '{"name": "Nikhil", "marks":93} '
