
// Destructuring: 

// here we can store values of array into multiple variables:

// Ex:1 - In this we want our first name can be winner and second name can store into runnerup variable
let names = ["tony", "bruce", "peter", "steve"];

// let winner = names[0];
// let runnerup = names[1];
// let secondRunnerup = names[2];

// we do Destructuring : we store variables in array format
/* let [winner, runnerup, secondRunnerup] = names;
*/

/* Output:
winner
'tony'

runnerup
'bruce'

secondRunnerup
'peter'
*/












// Ex:2 if we have many names: we want to store this names into another array - we do mix and match destructuring
let name = ["tony", "bruce", "peter", "steve", "abc", "ayx", "pyq"];

let [winner, runnerup, ...others] = names;

/* Output:
others
remainig name can store in others
*/




















// New Topic:
// Destructuring(Objects):

// Ex:1
const student = {
    name: "karan",
    age: 14,
    class: 9,
    subjects: ["hindi", "english", "maths", "science"],
    username: "karan@123",
    password: "abcd",
    city: "Pune"
};

// we do not do this 
// let username = student.username;
// let password = student.password;


// we do Destructuring:
// let {username, password} = student;

/* username
karan@123

password
abcd

*/



// we want our username can use but it can store into another variable
// let {username: user, password} = student;
// username: store its value in user(variable)


// let {username: user, password: secret} = student;
// password: store its value in secret(variable)



// we want city of student which is not in an Object:
// let {username: user, password: secret, city = "Mumbai"} = student;
// we give default city value which is Mumbai



// if we add city in student Object, so we can create a new varible which is [location] and it can store city value
let {username: user, password: secret, city: place = "Mumbai"} = student;