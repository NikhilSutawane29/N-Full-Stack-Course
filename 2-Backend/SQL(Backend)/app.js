
// In this we create Two Routes [1] is Home Route and [2] is Show Route:


const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const { copyFileSync } = require('fs');


// for method-override Package:
app.use(methodOverride("_method"));
// we alreday sending PATCH request inside form, so we get form's data so for parsing that data we do:
app.use(express.urlencoded({ extended: true }));



// For EJS and For Templating:
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

// here we create connection between Node and DataBase:
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: 'Nikhill2'
});



// EX:3      
/*
// Inserting new data:
let q = "INSERT INTO user (id, username, email, password) VALUES ?";


// we enter this (?(id) ?(username) ?(email) ?(password)) in array:
// Data to insert:
let users = [
  ["123b", "123_newuserb", "abc@gmail.comb", "abcb"],
  ["123c", "123_newuserc", "abc@gmail.comc", "abcc"]
];


// Using the connection:
try {
  connection.query(q, [users], (err, result) => {
    if (err) throw err;
    console.log(result);
  });
} catch (err) {
  console.log(err);
}

connection.end();
*/


/* Ex:1 
let getRandomUser = () => {
    return {
      id: faker.string.uuid(),
      username: faker.internet.username(),
      email: faker.internet.email(),
      password: faker.internet.password(),
    };
  }
  console.log(getRandomUser());
*/












//[1] Home Route:
// we create Route, when GET request comes on this - (/):
app.get("/", (req, res) => {
  
  // we create SQL query here:
  let q = `SELECT COUNT(*) FROM user`;

  // we Run our query:
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let count = result[0]["COUNT(*)"];
      res.render("home.ejs", { count });
    });
  } catch (err) {
    console.log(err);
    res.send("some error in Database");
  }
});








// [2] Show Route:
app.get("/user", (req, res) => {
  let q = `SELECT * FROM user`;

   // we Run our query:
   try {
    connection.query(q, (err, users) => {
      if (err) throw err;
      res.render("user", { users: result }); // Send user data to EJS template
    });
  } catch (err) {
    console.log(err);
    res.send("some error in Database");
  }
});









/*
// [3] Edit Route:
// [1] while click on Edit button in user table request come on this - /user/:id/edit
app.get("/user/:id/edit", (req, res) => {
  
  // [2] we find id of user and print id:
  let { id } = req.params;
  // console.log(id);

  // [3] after getting id, we get the user's information based on id for that we write query:
  let q = `SELECT * FROM user WHERE id='${id}'`;

  // [4] we Run our query:
  connection.query(q, (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Some error in Database");
    }

    // If the user is not found:
    if (result.length === 0) {
      return res.status(404).send("User not found");
    }

    // [5] Render the edit page with the user data:
    res.render("edit.ejs", { user: result[0] });
  });
});
  */





// [3] Edit Route:
app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;  // we give quotes because we want id in string like ['${id}']

  // we Run our query:
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      res.render("edit.ejs", { user });
    });
  } catch (err) {
    console.log(err);
    res.send("some error in Database");
  }
});

  







// [4] Update Route: here we can update in DataBase.
app.patch("/user/:id", (req, res) => {
  const { id } = req.params;

  // Extract password and new username from the form body
  const { password: formPass, username: newUsername } = req.body;

  // Query to fetch the user by ID
  const q = `SELECT * FROM user WHERE id='${id}'`;
  
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;

      // Check if the user exists
      if (result.length === 0) {
        return res.send("User not found");
      }

      const user = result[0];

      // Check if the password matches
      if (formPass !== user.password) {
        return res.send("WRONG password");
      }

      // Update the username in the database
      const q2 = `UPDATE user SET username='${newUsername}' WHERE id='${id}'`;
      connection.query(q2, (err, updateResult) => {
        if (err) throw err;

        // Redirect to the user list or send a success message
        res.redirect("/user");
      });
    });
  } catch (err) {
    console.error(err);
    res.send("Some error occurred in the Database");
  }
});

















// Prcatice:
// [1] Route to Render Add User Form
app.get("/add-user", (req, res) => {
  res.render("addUser");
});

// [2] Route to Handle Form Submission and Add User to Database
app.post("/add-user", (req, res) => {
  const{ id, username, email, password } = req.body;

  const q = `INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)`;
  const values = [id, username, email, password];

  try {
    connection.query(q, values, (err, result) => {
      if(err) throw err;
      res.send("User added successfullly");
    });
  } catch(err) {
    console.log(err);
    res.send("Error occurred while adding the user.");
  }
});




// Practice:
// [1] Route to Render Delete User Form
app.get("/delete-user", (req, res) => {
  res.render("deleteUser");
});

// [2] Route to Handle Form Submission and Delete User from Database
app.post("/delete-user", (req, res) => {
  const { email, password } = req.body;

  const q = `SELECT * FROM user WHERE email = ? AND password = ?`;
  const values = [email, password];

  try {
    connection.query(q, values, (err, result) => {
      if (err) throw err;

      if(result.length === 0) {
        return res.send("Invalid email or password");
      }

      const deleteQuery = `DELETE FROM user WHERE email = ?`;
      connection.query(deleteQuery, [email], (err, deleteResult) => {
        if(err) throw err;
        res.send("User deleted successfully");
      });
    });
  } catch(err) {
    console.log(err);
  }
});




// start Server:
app.listen(8080, () => {
  console.log("server is listening to PORT 8080");
});





// EX:2 
/*
let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

// Inserting new data:
let q = "INSERT INTO user (id, username, email, password) VALUES ?";

let data = [];
for(let i = 1; i <= 100; i++) {
  data.push(getRandomUser());  // we got 100 fake users data:
}

// Using the connection:
try {
  connection.query(q, [data], (err, result) => {
    if (err) throw err;
    console.log(result);
  });
} catch (err) {
  console.log(err);
}

connection.end();
*/