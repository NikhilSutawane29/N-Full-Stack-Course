
// Object Of Objects:
const classInfo = {
    aman: {
        grade: "A+",
        city: "Delhi"
    },
    Nikhil: {
        grade: "B+",
        city: "Baroda"
    },
    Raj: {
        grade: "C",
        city: "Surat"
    }
};

console.log(classInfo.Nikhil); 
// {grade: 'B+', city: 'Baroda'

console.log(classInfo.Raj); 
// {grade: 'C', city: 'Surat'}






// excess city of Nikhil:
console.log(classInfo.Nikhil.city); 
// Baroda





// change city of Nikhil:
console.log(classInfo.Nikhil.city = "Mumbai"); 
// Mumbai

console.log(classInfo.Nikhil); 
// {grade: 'B+', city: 'Mumbai'}
























// New Topic:    Array Of Objects:
const studInfo = [
    { 
        name: "aman",
        grade: "A+",
        city: "Delhi"
    },
    {
        name: "Nikhil",
        grade: "B+",
        city: "Baroda"
    },
    {
        name: "Shradha",
        grade: "A",
        city: "Haryana"
    }
];

console.log(studInfo[0]);
// {name: 'aman', grade: 'A+', city: 'Delhi'}

console.log(studInfo[1]);
// {name: 'Nikhil', grade: 'B+', city: 'Baroda'}

console.log(studInfo[2]);
//  {name: 'Shradha', grade: 'A', city: 'Haryana'}





// print from Nikhil-Obj:
console.log(studInfo[1].name);
// Nikhil
console.log(studInfo[1].grade);
//B+
console.log(studInfo[1].city);
//Haryana



// Update city:
console.log(studInfo[1].city = "Gurgaon");
//'Gurgaon'

console.log(studInfo[1]);
// {name: 'Nikhil', grade: 'B+', city: 'Gurgaon'}