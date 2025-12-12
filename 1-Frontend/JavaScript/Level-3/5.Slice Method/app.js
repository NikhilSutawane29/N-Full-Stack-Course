
// Slice Method : slice( starting[index], ending[index] )

// Note : in this we must give our [ending Index +1]

// If we want last string of "apnaCollege" in this we want only "college" so, give (4, mess.length);   OR  you can also give only starting index like(4)



// Ex:1
let msg = "hello";
console.log(msg.slice(0, 4))
// msg.slice(0, 4) : This means we want only (hell) , so starting index of (hell) is index[0] and ending index of (hell) is (index[3] but we gave index[3++] mens gave index[4])

// Output : hell








// Ex:2
let mess = "apnacollege";
console.log(mess.slice(4, 11));

// we want only college:
console.log(mess.slice(4, msg.length));

// OR: we want all last string(college)
console.log(mess.slice(4));









// Ex:3  Use Negative in Slice Method:
let msg1 = "Cricketer";
console.log(msg.slice(-1));
// Total string length is 8 (but we can assum +1 which is 9) so this [msg.slice(-1)] can convert into 9-1 => 8 : 
// Means we can pass only [r because it's index is on [8]]

// Output: r



// If we pass (-2)
console.log(msg.slice(-2));
// Total string length is 8 (but we can assum +1 which is 9) so this [msg.slice(-1)] can convert into 9-2 => 7 : 
// Means we can pass only [e because it's index is on [7]]

// Output: er