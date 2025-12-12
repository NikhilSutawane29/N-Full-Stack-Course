
// Object-Literals:

// Ex:1 
let arr = [];
typeof(arr);
// 'Object'





// Ex:2 - Create an object literal for the properties of thread/twitter post which includes - username, content, likes, reposts, tags.
const post = {
    username: "@nikhil",
    content: "this is my #firstPost",
    likes: 130,
    reposts: 7,
    tags: ["@nikhil", "@apnaCollege"]
};









// New Topic : Get Values



// Ex:3    Get values: using previous code
console.log(post["content"]);
//  this is my #firstPost

console.log(post["likes"]);
// 130


// OR Other mwthod of using Get Values:

console.log(post.content);
// this is my #firstPost

console.log(post.username);
// '@nikhil'








// Ex:4   use variables using previous code
let property = "reposts";
console.log(post[property]);
// 7
























// Js Automatically converts [Objects keys] into [strings] :
// Ex:1
const obj = {
    1: "a",
    2: "b",
    true: "c",
    null: "d",
    undefined: "e"
};

console.log(obj[1]);   // 1 is not a index here
// 'a'

console.log(obj[true]);
// 'c'

console.log(obj[null]);
// 'd'

console.log(obj[undefined]);
// 'e'
