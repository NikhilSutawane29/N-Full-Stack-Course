
// Ex:1   Create a Function that prints the multiplication table of a number:
function printTable(n) {
    for (let i = n; i <= n * 10; i += n) {
        // if we want  table of 3 which is our (n) 
        // for(let i=2; i<=2*10; i = i+2)
        console.log(i);
    }
}

printTable(4);
/* 
  4
  8
  12
  16
  20
  24
  28
  32
  36
  40
*/