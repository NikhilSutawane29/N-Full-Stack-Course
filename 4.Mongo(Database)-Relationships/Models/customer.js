
// (1) we import the mongoose library
const mongoose = require("mongoose");

// (2) we require the schema 
const { Schema } = mongoose;

main()
.then(() => console.log("connection successful"))
.catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/relationDemo');
}



// (2) we create a schema for the order model
const orderSchema = new Schema({
    item: String,
    price: Number,
});



// (3) we craete a customer schema - means customer have multiple orders
const customerSchema = new Schema({
    name: String,
    orders: [
        {
            // How we can define object id as a type? - So we can use the Schema.Types.ObjectId for storing object ids as a type in a Subdocument or Child Document. And here child document is orders and parent document is customer.
            type: Schema.Types.ObjectId, 

            ref: 'Order', // here we use ref for defining these object ids is come from which colection? - so we use the name of the model which is Order
        }
    ]
});









// (6) Mongoose Middleware :- 
// Note :- in Schema we use for customer because we trigger the pre and post middleware for the customer schema - because we want to perform some action before and after saving the data in the database.


// (i) we use Pre Middleware - it is used to perform some action before saving the data in the database.
/*
customerSchema.pre("findOneAndDelete", async () => {
    console.log("PRE MIDDLEWARE");
});
*/



// (ii) we create a post middleware for the order schema - it is used to perform some action after saving the data in the database.
customerSchema.post("findOneAndDelete", async (customer) => {
    
    // here we check if the customer has any orders or not - if yes then we delete the order from the database.
    if(customer.orders.length > 0) {

        let res = await Order.deleteMany({ _id: { $in: customer.orders } }) // here we use $in operator to delete the orders which are in the customer schema.

        console.log(res);
    }
});













// (2) we create model for the order schema
const Order = mongoose.model("Order", orderSchema);

// (3) we create model for the customer schema
const Customer = mongoose.model("Customer", customerSchema);












// (2) for adding data in a order schema we create a function
/*
const addOrders = async () => {
    
    let res = await Order.insertMany([
        { item: "Samosa", price: 10 },
        { item: "Burger", price: 20 },
        { item: "Pizza", price: 30 },
    ]);
    
    console.log(res);
};

addOrders();
*/




// (3) for adding data in a customer schema we create a function
const findCustomer = async () => {

    /*
    let cust1 = new Customer({

        name: "Rahul Kumar",

    });


    // we extract the object id of the order and push it to the customer schema
    let order1 = await Order.findOne({ item: "Samosa" });
    let order2 = await Order.findOne({ item: "Burger" });

    cust1.orders.push(order1);
    cust1.orders.push(order2);
*/



    let result = await Customer.find({}).populate("orders"); // here we use populate method to join the two collections - customer and order - and get the data from order collection
    console.log(result[1]); 

};

findCustomer();








// (4) we create Two functions, which 1st func can add a customer inside database and also create a new order for that customer and push the order id to the customer schema.
// and 2nd func can delete a customer from database.
const addCust = async () => {

    let newCust = new Customer({
        name: "Karan Arjun"
});

    let newOrder = new Order({
        item: "Sandwich",
        price: 50,
    });


    // we save the order in the database and then push the order id to the customer schema
    await newOrder.save();
    newCust.orders.push(newOrder);
    await newCust.save();


    console.log("Customer added successfully");

};



// (5) we create a function to delete a customer from the database
const delCust = async () => {
    
    let data = await Customer.findByIdAndDelete("64f1b0c4d2e3f8a4f8b8b8b8"); // here we use the id of the customer which we want to delete from the database
    console.log(data);
};



// addCust();

delCust();


















// New Method 
// Populate Method - It is used to join two collections in MongoDB. It is used to populate the data from one collection to another collection. 
// like:- we want replace the object id with the actual data from the order collection.
// So we use the populate method to join the two collections.

/* 
when we find something and we call .populate method on it with the specified field name which we use as a reference.
like:-
Customer.find({}).populate("orders").then((result) => {
    console.log(result);
});

// This will replace the object id with the actual data from the order collection.
 



// We study Adbout new Approach  - one to Squillion 

- In previous approach we store reference

*/