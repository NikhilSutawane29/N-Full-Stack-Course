
// Add/Update Values:
// EX:1
const student = {
    name: "Nikhil",
    age: 19,
    marks: 98.8,
    city: "Baroda"
}

// obj.key = any changes you want 


// chnage city:
console.log(student.city);
// Baroda

console.log(student.city = "Mumbai");  // change 
//Mumbai

console.log(student);
// {name: 'Nikhil', age: 19, marks: 98.8, city: 'Mumbai'}





// Add new Property:
console.log(student.gender);
// undefined - because this [gender] property cannot exists in [student Obj]

// Add new Property here:
console.log(student.gender = "Male");
// 'Male'

console.log(student);
// {name: 'Nikhil', age: 19, marks: 98.8, city: 'Mumbai', gender: 'Male'}







// Change the Marks to A:
console.log(student.marks);
//98.8

console.log(student.marks = "A");
// 'A'

console.log(student);
// {name: 'Nikhil', age: 19, marks: 'A', city: 'Mumbai', gender: 'Male'}










// also create an Array:
console.log(student.marks = [99, 89, 78]);
// (3) [99, 89, 78]

console.log(student);
// {name: 'Nikhil', age: 19, marks: Array(3), city: 'Mumbai', gender: 'Male'}









// Delete values: [delete Obj.keyName]
// delete marks of student:
console.log(delete student.marks);
// true

console.log(student)
// {name: 'Nikhil', age: 19, city: 'Mumbai', gender: 'Male'}

