
// 'this - Keyword in Js' :

// Ex:1 - here 'this' means our [student Obj]
const student = {
    name: "Nikhil",
    age: 19,
    eng: 95,
    maths: 93,
    phy: 97,
    getAvg() {
        console.log(this); // this can print
        let avg = (this.eng + this.maths + this.phy) / 3;
        console.log(`${this.name} got avg marks = ${avg}`);
    }
}

/*
 Output:
 we call = student.getAvg();
 Nikhil got avg marks = 95
*/






// if we create getAvg() outside:
function getAvg() {
    console.log(this);
}

/*
 Output:
 we call = getAvg();
Window {window: Window, self: Window, document: document, name: '', location: Location, …}
*/