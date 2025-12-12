
// [1] [let msg = "help!";] convert this string into Uppercase & also trim it.

let msg = "help!";
console.log(msg.trim().toUpperCase());
// Output: HELLO!





// [2]
// slice
let name = "ApnaCollege";
console.log(name.slice(4, 9));
// Output: Colle

// indexOf = find na in a main string
console.log(name.indexOf("na"));
// Output: 2


// Replace
console.log(name.replace("Apna, Our"));
// Output: OurCollege






// [3] Separate the College part in above string & replace "l" with "t" in it
console.log(name.slice(4).replace("l, t"));
// Output: 'Cotlege'



// replace both "l" "l" in a string 
console.log(name.slice(4).replace("l, t").replace("l, t"));