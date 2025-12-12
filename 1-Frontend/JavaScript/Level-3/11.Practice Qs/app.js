
// Ex:1
let month = ["january", "july", "march", "august"];
console.log(month.splice(0, 2, "july", "june"));
// we delete ["january", "july",] and add["july", "june"] 
console.log(month);
// Output: ['july', 'june', 'march', 'august']



// Ex:2 Return the index of "javascript" from the givrn array, if it was reversed - we do here [Method Chaining]
let lang = ["c", "c++", "html", "javascript", "python","java", "sql"];
console.log(lang.reverse());
// ['sql', 'python', 'javascript', 'html', 'c++', 'c']
console.log(lang.reverse());
// ['c', 'c++', 'html', 'javascript', 'python', 'sql']

// Do in a single line:
console.log(lang.reverse().indexOf("javascript"));
// Output: 3