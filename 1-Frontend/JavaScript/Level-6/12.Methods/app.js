
// Methods: those function we define inside the function this we called Methods and we deifine thpose methods by using [Key : value]

// Ex:1
const calculator = {
    num: 55,
    add: function(a, b) {
        return a + b;
    },
    sub: function(a, b) {
        return a - b;
    },
    mul: function(a, b) {
        return a * b;
    }
};

/* 
Output:

calculator.num
-> 55

calculator.add(1, 2)
-> 3

calculator.sub(7, 2)
-> 5

calculator.mul(8, 2)
-> 16

*/











// Ex:2 - Methods (Shorthand):
const calculator1 = {
    num: 55,
    add(a, b) {
        return a + b;
    },
    sub(a, b) {
        return a - b;
    },
    mul(a, b) {
        return a * b;
    }
};

/* 
Output:

calculator.num
-> 55

calculator.add(1, 2)
-> 3

calculator.sub(7, 2)
-> 5

calculator.mul(8, 2)
-> 16

*/