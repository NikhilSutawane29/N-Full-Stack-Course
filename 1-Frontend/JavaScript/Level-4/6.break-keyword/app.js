
// break Keyword:

//Ex:1 break number from 3:
/* without using break keyword:

let i=1;
while(i <= 5) {
    console.log(i);
    i++;
}

*/

/* Output: 
 1
 2
 3
 4
 5
*/





//Ex:2 using break keyword
let i=1;
while(i <= 5) {
    if(i == 3) {
        break
    }
    console.log(i);
    i++;
}

console.log("we used break at 3");

/* Output:
 1
 2
 we used break at 3
*/