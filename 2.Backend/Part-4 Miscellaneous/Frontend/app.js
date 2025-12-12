
// for understanding OOPs Concepts : we create this app.js file.

/*

// Student Object:

const stu1 = {
    name: "adam",
    age: 13,
    marks: 78,
    getMarks: function () {
        return this.marks;
    },
};

const stu2 = {
    name: "eve",
    age: 35,
    marks: 56,
    getMarks: function () {
        return this.marks;
    },
};

const stu3 = {
    name: "roy",
    age: 24,
    marks: 98,
    getMarks: function () {
        return this.marks;
    },
};

// In this keys are repeating like - name, age, marks and function - 

// So we create [Template] - means whenever Student Object are made we already know this keys like - name, age and marks and function.

*/
















// New Topic: Object Prototype.

// Ex:1
let arr = [1, 2, 3];
arr.sayHello = () => {
    console.log("hello, I am arr");
}
// this array have sayHello function along with Prototypes functions.

let arr2 = [1, 2, 3];
arr2.sayHello = () => {
    console.log("hello, I am arr2");
}
// this array have sayHello function along with Prototypes functions. Because we created for that, but this is inefficient way to create same function for another arrays.



// But if i want to do this same sayHello function for 1000 array How to do ?
// we define this Function at a single place this is called [Prototype].












// New Topic: Factory Function

// Here we solve the problem, means we create a single function and we can define many person's data based on this function.
function PersonMaker(name, age) {
    const person = {
        name: name,
        age: age,
        talk() {
            console.log(`Hi, my name is ${this.agename}`);
        }
    };

    return person;
}

// we create person's data based on this function:
// let p1 = PersonMaker("adam", 35);
// let p2 = PersonMaker("eve", 24);


// But this Factory function way is not proper:
















// New Topic: New Operator.

// Here we can craete Blueprint as a Constructor and p1 and p2 objects can use those Constructor

// Constructors - it doesn'yt return anything and starts with Capital letter.

function Person(name, age) {
    this.name = name; // when we use new keyword [this] means [p1] for first time using and second is [p2]
    this.age = age;   // when we use new keyword [this] means [p1] for first time using and second is [p2]
}

Person.prototype.talk = function() {
    console.log(`Hi, my name is ${this.name}`)
}

// Create object(instances) for above constructor.
// let p1 = new Person("adam", 24);
// let p2 = new Person("eve", 25);


















// New Topic: Classes in Js

// It can provides a Blueprint to define all objects inside it.

// It starts with Capital letter.

// Here we can define Function or Prototype inside class.

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`Hi, my name is ${this.name}`);
    }
}

let p1 = new Person("adam", 24);
let p2 = new Person("eve", 25); 

// Here p1 and p2 and use or have same Prototype.



















// New Topic: Inheritance

// It allows to create a new classes.


// Ex:1


// Here we create class for some Repeating things like name, age and talk() function from Student and Teacher class.
class Person {
    constructor(name, age) {
        console.log("Person class constructor");
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`Hi, I am ${this.name}`);
    }
}

// After that those things are common from Student and Teacher class we can remove thise things.


// Means we Perform Inheritance - 
// Means we have one Parent class(base class) which is Person class and those Parent class properties can inherite(take it) by Child class(Student and Teacher class).





// Student class:
// Extends keyword means it can inherit something from it's Parent class.
class Student extends Person { 
    constructor(name, age, marks) {

        console.log("Student class constructor");
        
        // Super keyword means we call Parent class constructor.
        super(name, age);   

        this.marks = marks;
    }
}

let stu1 = new Student("Adam", 25, 67);




// Teacher class:
class Teacher extends Person {
    constructor(name, age, marks) {

        console.log("Teacher class constructor");

         // Super keyword means we call Parent class constructor.
        super(name, age);   

        this.sub = subjects;
    }
}

let t1 = new Teacher("Riva", 56, "English");







// Ex:2

// Parent(Base) class:
class Mammal {
    constructor(name) {
        this.name = name;
        this.type = "warm-blooded"
    }

    eat() {
        console.log("I am eating");
    }
}







// Child class:
class Dog extends Mammal {
    constructor(name) {
        super(name);
    }
    
    bark() {
        console.log("wooff..");
    }

    // we can override Parent class's eat() function.
    eat() {
        console.log("dog is eating");
    }
}

let dog1 = new Dog("tuffie");







// Child class:
class Cat extends Mammal {
    constructor(name) {
        super(name);
    }

    meow() {
        console.log("meeow..");
    }
}