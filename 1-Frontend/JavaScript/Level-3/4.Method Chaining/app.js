
// Method Cahining :
// Ex:1 in this ques we create a string and this string we want convert into trim and uppercase
let msg = "  hello ";
/* 
let newMsg = msg.trim();
console.log("after trim : ", newMsg);
newMsg = newMsg.toUpperCase();
console.log("after Uppercase : ", newMsg);
*/
/* 
Output: after trim :  hello
        after Uppercase :  HELLO
*/






// Same code do in one line: and this we called Method Cahining
let newMsg = msg.trim().toUpperCase();
// Output : HELLO in that trim and Uppercase both can happens

