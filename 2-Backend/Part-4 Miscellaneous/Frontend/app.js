// New Topic (OOPs):

/*
Ex:1
const stu1 = {
    name:"nikhill",
    age: 25,
    marks: 95,
    getMarks: function() {
        return this.marks;
    },
};

const stu2 = {
    name:"eve",
    age: 25,
    marks: 85,
    getMarks: function() {
        return this.marks;
    },
};

const stu3 = {
    name:"casey",
    age: 22,
    marks: 89,
};
*/






/*
// Ex:2
let arr = [1, 2, 3];
arr.sayHello = () => {
    console.log("Hello i am arr");
}

let arr2 = [1, 2, 3];
arr2.sayHello = () => {
    console.log("Hello i am arr");
}
*/












// New Topic: Factory Functions:

/*
// Ex:1
function PersonMaker(name, age) {
    // we create object:
    const person = {
        name: name,
        age: age,
        talk() {
            console.log(`Hi, my name is ${this.name}`);
        },
    }; 

    return person;
}


let p1 = PersonMaker("adam", 42);
let p2 = PersonMaker("eve", 30);
*/










/*
// New Topic: Constructors - doesn't return anything and start with Captial letters:
function Person(name, age) {
    this.name = name;
    this.age = age;

    // we create a new Prototype property for this Constructor(Person):
    Person.prototype.talk = function() {
        console.log(`Hi my name is ${this.name}`);
    };
    
}

let p1 = new Person("nikhill", 19);
let p2 = new Person("sakshi", 17);

*/



























/*
// New Topic : Classes to aachieve same thing:
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    talk() {
        console.log(`Hi my name is ${this}`);
    }
}

// we create objects here:
let p1 = new Person("nikhill", 19);
let p2 = new Person("sakshi", 17);
*/
















// New Topic: Inheritance
// Ex:1 in this topic we create two classes for Student and for Teacher:

// we create another class for common things in both classes:Parent class
class Person {
    constructor(name, age, marks) {
        console.log("person class constructor");
        this.name = name;
        this.age = age;
    }

    talk() {
        console.log(`Hi, I am ${this.name}`);
    }
}

// class for student:
class Student extends Person {
    constructor(name, age, marks) {
        
        console.log("student class constructor");
        super(name, age); // we call our parent class(Person) Constructor:
        this.marks = marks;
    }
}

let stu1 = new Student("nikhill", 19, 98);





// class for teacher:
class Teacher extends Person {
    constructor(name, age, subject) {
        
        console.log("teacher class constructor");
        super(name, age); // we call our parent class(Person) Constructor:
        this.subject = subject;
    }
}









// Ex:2 of inheritance:
class Mammal { //parent class
    constructor(name) {
        this.name = name;
        this.type = warm-blooded;
    }

    eat() {
        console.log("I am eating");
    }
}

class Dog extends Mammal { // child class 
    constructor(name) {

        super(name);
    }

    // we create Dog's personal Function:
    bark() {
        console.log("woff.....");
    }

    // we can overwrite our eat() method and its High priority:
    eat() {
        console.log("dog is eating");
    }
}

let dog1 = new Dog("Arjun");


class Cat extends Mammal {// child class 
    constructor(name) {

        super(name);
    }

    meow() {
        console.log("woff.....");
    }
}

