

// (1) We require or use (Faker)pakage to generate random data for our database.
const { faker } = require('@faker-js/faker');


// (4) We require mysql2 package to connect backend(Node) with SQL database.
const mysql = require('mysql2');



// (9) We require express package to create a server.
const express = require('express');
const app = express();





// (9) We require our path package.
const path = require("path");


// (9) We require ejs package to use ejs file.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));



// (9) 3rd Route - step-2 = We require method-override package to send PATCH request.
const methodOverride = require("method-override");

app.use(methodOverride("_method")); 

// * also we send PATCH request from edit.ejs file - then we get forms data, So to (parse) we write:-
app.use(express.urlencoded({ extended: true }));





// (9) We require uuid package to generate unique id for our users.
const { v4: uuidv4 } = require('uuid');













// (2) For generating random data we use the following code.
let getRandomUser = () => {

     // (8) New: Here we generate random 100 users data.
    return [
        faker.string.uuid(),
        faker.internet.username(), // before version 9.1.0, use userName()faker.internet.email(),
        faker.internet.email(),
        faker.internet.password(),
    ];
};



// console.log(getRandomUser());
// Output: - It generates random data for the user.
// $ node index.js
// {
//   userId: 'df5a9d6a-ae2e-405b-866a-61dc79bb3621',
//   username: 'Leila.Simonis9',
//   email: 'Eleazar30@hotmail.com',
//   avatar: 'https://avatars.githubusercontent.com/
// u/60354184',
//   password: 'SdJNuE0lg7IWPag',
// }








// (3) Ex: We want SQL data for that we use four parameters which is  userId, username, email, and password.
// - We use the following code to generate SQL data.









// (4) New: We Have CLient Side and Server Side - means Client can send data to server and server can send data to client. - But we want to store data in database. - So for that we want when Client send data to server then server can store data in database. - So for that we use SQL database.
// - So for that we use SQL and Connect SQL with Backend(Node) - with the MySQL2 package.
// - We use the following code to connect SQL with Backend(Node).
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'delta_app', // here we write our database name which we create in our SQL database(workbench).
    password: 'Nikhil2',  // here we write our those password which we set in our SQL database(workbench).
});
// Finally we connect our SQL with Backend(Node) by using the above code.









// (6) Here we write our query in any variable and then we run that query in our SQL database - in previous we write our query in these => connection.query("SHOW TABLES", (err, results) => { }.
// let q = "SHOW TABLES";





// (7') Now here we write our query to insert data in our user table.
// - Here we use placeholders(?) in our query.
// we ? in VALUES(?, ?, ?, ?, ?) - we write these ? for the values which we don't know.
// let q = "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)";

// Here we want to pass single user data together in our query - so we write only one ? in VALUES(?) - and then we pass that data in an array.
// let q = "INSERT INTO user (id, username, email, password) VALUES ?";

// let users = [
//     ["123b", "123_newuserb", "abc@gmail.comb", "abcb"],
//     ["123c", "123_newuserc", "abc@gmail.comc", "abcc"],
// ];











// (8') New: Here we generate random 100 users data. - By using loop.

/*
let q = "INSERT INTO user (id, username, email, password) VALUES ?";

let data = [];
for (let i = 1; i <= 100; i++) {
    data.push(getRandomUser());   // Here we push all the data in an array - in that array there are 100 fake users data - These data we enter in our SQL database - means here:- 

    // connection.query(q, [data],  (err, results)) - in this we pass data in an array.
}
*/












// (5) New: Now how we can use this connection to store or changes data in our SQL database.
// Here it can run the query in our SQL database.

// connection.query(q, [data],  (err, results) => {
//     if (err) {
//         console.error(err);
//     } else {
//         console.log(results);


        // console.log(results.length);
        // console.log(results[0]);
        // console.log(results[1]);

        /* Output: - It shows all the tables in our database.
        $ node index.js
        [ { Tables_in_delta_app: 'temp' }, { Tables_in_de
        lta_app: 'user' } ]
        2
        { Tables_in_delta_app: 'temp' }
        { Tables_in_delta_app: 'user' }
 */
//     }
// });

// Stop connection
// connection.end();

















// (7) New: How INSERT Data in our User Table.
// - For that we use placeholder(?) in our query.
// - placeholders means, when we write any query, so in that query there is some values which we don't know, so for that we use placeholders(?) and then we pass those values in an array.














// (8) Now here we study how to insert our data in Bulk using faker.
// And by using Faker package we generate random 100 users data and then we insert that data in our SQL database.
// For that we go into getRandomUser() function and then we return array and inside this there are all values of Object.











// (4) New:
// Using SQL from CLI - Command Line Interface.
// means we can use SQL from our terminal.
// we run this command in our terminal. :- mysql -u root -p
// - Then it ask for password then we enter our password.


















// (9) Routing:
/* 
We creat a Route(path) - Means we create a a type of System that we have 100 users Data in our SQL database 
- So For that we create a Route - GET /  -> To show no. of users in Database.


* We Create a RESTful API - Means we create a API which is used to get data from our SQL database.
  1st Route -  /user -> GET -> To get all users data(email, id, username) from our SQL database :- For that we create a [EJS file] and then we use that file to show data in our browser.


 2nd Route -   /user/:id -> PATCH -> To update a user data(username) according to those users id which we pass in our URL.


 3rd Route -   /user -> POST(Add) -> To add a new user in our SQL database.


 4th Route -   /user/:id -> DELETE -> To delete a user data according to those users id which we pass in our URL. - But before deleting we want users password to delete that user data.

*/


// At first we require express package to create a server.


// (9) We start our server.
app.listen(8080, () => {
    console.log("Sever is running at port 8080"); 
});



// (9) (1) We create a 1stRoute(path) - 1st Route -  /user -> GET -> To Fetch and Show total number of users on our app :- For that we create a [EJS file] and then we use that file to show data in our browser. We create a Route(path) - Means we create a a type of System that we have 100 users Data in our SQL database  - HOME ROUTE:
app.get("/", (req, res) => {
    let q = `SELECT count(*) FROM user`;

    // try {
    //     connection.query(q, (err, results) => {
    //         if (err) throw err; 

    //             let count = results[0]["count(*)"];

    //             res.render("home.ejs", { count });
    //     });
    // } catch (error) {
    //     console.error(error);
    //     res.send("Something went wrong");
    // }
    
        
    // res.send("Welcome to home page");
});









// (9) (2) We create a 2ndRoute(path) - 2nd Route -  /user -> GET -> To get all users data(email, id, username) from our SQL database :- For that we create a [EJS file] and then we use that file to show data in our browser - SHOW ROUTE:
app.get("/user", (req, res) => {

    // We want to get all data from our user table.
    let q = `SELECT * FROM user`;
    // after running this query we get all data from our user table aand then we can store in a Template EJS file.

    try {
        connection.query(q, (err, users) => {
            if (err) throw err; 


                // Means here we get all data from our user table and then we store that data in a Template EJS file and then we show that data in our browser and send users data to our EJS file.
                res.render("showusers.ejs", { users });
        });
    } catch (error) {
        console.error(error);
        res.send("Something went wrong");
    }

    
});













// (9) (3) We create a 3rdRoute(path) - Edit Route :- we create in Two steps :
// 1st Step - we give edit button to user to edit his data.
// 2nd Step - When user clicks on edit button then we show a form to edit his username and this form opens on the basis of user id.

app.get("/user/:id/edit", (req, res) => {
    let { id } = req.params;

    // Query to find the user by id
    let q = `SELECT * FROM user WHERE id='${id}'`;

    try {
        connection.query(q, (err, results) => {
            if (err) throw err;

            // Ensure user exists before rendering
            if (results.length === 0) {
                return res.send("User not found");
            }

            let user = results[0];
            res.render("edit.ejs", { user });
        });
    } catch (error) {
        console.error(error);
        res.send("Something went wrong");
    }
});

// Step-2 - Update Route: Handles the PATCH request to update user data.
app.patch("/user/:id", (req, res) => {
    let { id } = req.params;
    let { password: formPass, username: newUsername } = req.body;

    // Ensure required fields are provided
    if (!formPass || !newUsername) {
        return res.send("Password and username are required");
    }

    // Query to find the user by id
    let q = `SELECT * FROM user WHERE id=?`;

    connection.query(q, [id], (err, results) => {
        if (err) return res.send("Database error");

        // Check if user exists
        if (results.length === 0) {
            return res.send("User not found");
        }

        let user = results[0];

        // Compare passwords
        if (formPass !== user.password) {
            return res.send("Password is incorrect");
        }

        // Update username
        let q2 = `UPDATE user SET username=? WHERE id=?`;
        connection.query(q2, [newUsername, id], (err) => {
            if (err) return res.send("Failed to update username");
            res.redirect("/user");
        });
    });
});



























// 4th Route -   
// /user/:id -> DELETE -> To delete a user data according to those users id which we pass in our URL. - But before deleting we want users password to delete that user data.

/* - * -  We get someinformation from submitted form which is new password, new username and id of user, 
-  So in our Database we our user's information like id, username, email, password - How we can know this Database information because we run query based on id and then we get all information of that user.
- Because id is same cannot ask to user for id because our system provide id to user.

- So firstly those id we get and then we search correct user in our database.

*/


// Step1 - Search user in our database based on id.



/* Step2 - If user is found then check password is correct or not - if correct then we update user data.

- Correct password means - we get password from user and then we compare that password with our database password.

- check if form password is equal to user password in database.
*/



/* Step3 - For Update user data - we run Update Query which is 

- ex: we want to update username of user - so i say - Remove the username from database and then add new username in database.

*/








// Step1 - Search user in our database based on id.
app.get("/user/:id/edit", (req, res) => {

    // we find id of user which we want to edit.
    let { id } = req.params; 


/* Step2 - If user is found then check password is correct or not - if correct then we update user data.

- Correct password means - we get password from user and then we compare that password with our database password.

- check if form password is equal to user password in database.
*/
let { password: formPass, username: newUsername } = req.body;



    // If we have id and we want to find user inside our database = for that this query is used.
    let q = `SELECT * FROM user WHERE id='${id}'`;

    try {
        connection.query(q, (err, results) => {
            if (err) throw err; 
            let user = results[0];

            // step2 - If user is found then check password is correct or not - if correct then we update user data.
            if(formPass != user.password) {
                res.send("Password is incorrect");
            } else {

                
                // step3 - For Update user data - we run Update Query which is
                let q2 = `UPDATE user SET username="${newUsername}" WHERE id="${id}"`;
                connection.query(q2, (err, results) => {
                    if (err) throw err;
                    res.redirect("/user");
                });
            }
        }); 
    } catch (error) {
        console.error(error);
        res.send("Something went wrong");
    }
});














// Home work Tasks:-
// 1. Create Form to Add a new user to the database.
// 2. Create Form to Delete a user from the database if they enter the correct password or email.



// 1 - Create Form to Add a new user to the database - POST Route - but for that firstly we create a form in our EJS file - name newuser.ejs.
app.get("/user/new", (req, res) => {
    res.render("newuser.ejs");
});

// POST Route to add new user
app.post("/user/new", (req, res) => {
    let { username, email, password } = req.body;

    let id = uuidv4();

    // Query to insert new user
    let q = `INSERT INTO user (id, username, email, password) VALUES ('${id}', '${username}', '${email}', '${password}')`;

    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            console.log("added new user");

            // Redirect to /user - means after adding new user we redirect to /user page.
            res.redirect("/user");
        });
    } catch (error) {
        console.error(error);
        res.send("Something went wrong");
    }
});







// 2 - Create Form to Delete a user from the database if they enter the correct password or email.
// - For that we create a EJS file - deleteuser.ejs - and then we create a Route for that.
app.get("/user/:id/delete", (req, res) => {
    let { id } = req.params;
    res.render("deleteuser.ejs", { id });
});


// POST Route to delete user
app.post("/user/:id/delete", (req, res) => {
    let { id } = req.params;
    let { password } = req.body;

    // Query to find the user by id
    let q = `SELECT * FROM user WHERE id='${id}'`;

   try {
    connection.query(q, (err, result) => {
        if (err) throw err;

        let user = result[0];

        if (user.password != password) {
            return res.send("Password is incorrect");
        } else {
            let q2 = `DELETE FROM user WHERE id='${id}'`;
            connection.query(q2, (err, result) => {
                if (err) throw err;
                else {
                    console.log(result);
                    console.log("User deleted");
                    res.redirect("/user");
                }
            });
    } 
   });
    } catch (error) {
        res.send ("some error occured");
    }
});










