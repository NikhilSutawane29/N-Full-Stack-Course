
// Async Function:

// Ex:1 - async can return promises:
async function greet() {
    throw "some random error";   // we generate error here:
    return "hello";
}

greet()
.then((result) => {
    console.log("promise was resolved");
    console.log("promise was rejected : ", result);
})
.catch((err) => {
    console.log("promise was rejected with err : ", err);
});










// EX:2 - when we call demo they can return promise: 
let demo = async() => {
    return 5;
};