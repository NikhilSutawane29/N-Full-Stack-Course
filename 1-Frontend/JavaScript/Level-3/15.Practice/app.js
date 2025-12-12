
// Ex:1
let game = [['X',null,'O'], [null,'X', null], ['O', null, 'X']]

console.log(game[0][1]);

game[0][1] = 'O';

console.log(game) 
/*
Output:
(3) [Array(3), Array(3), Array(3)]
0: (3) ['X', 'O', 'O']
1: (3) [null, 'X', null]
2: (3) ['O', null, 'X']
length: 3
[[Prototype]]: Array(0)
*/