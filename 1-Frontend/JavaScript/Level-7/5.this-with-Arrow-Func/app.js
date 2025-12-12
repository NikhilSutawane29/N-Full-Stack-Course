
// Arrow Function with this[keyword]:

// here arrow function is Lexical scope[Nested Scope] and it can see its [parent]

// Ex:1
const student = {
    name: "aman",
    marks: 98,
    prop: this,   // global scope and its scope is [window]
    getName: function() {
        console.log(this);
        return this.name;       // this - value is calling Obj which is[student]
    },
    // getMarks: () => {
    //     console.log(this);      
    //     return this.marks;       // here for Arrow func [this] will be not calling Obj its [this] will be parents Scope which is Obj[const] and Obj's scope is [window] we see in previous and in this we called [Lexical Scope]
    // },

    getInfo1: function() {
        setTimeout(() => {
            console.log(this)  // student[this] here we can use Arrow function it can access its parent Obj which is[function] and its scope is [student]
        }, 2000);
    },
    getInfo2: function() {
        setTimeout(function() {
            console.log(this)   // window[this] here we can use Normal function it can access its calling Obj which is[setTimeout] and its scope is [window] because 
        }, 2000);
    },

}