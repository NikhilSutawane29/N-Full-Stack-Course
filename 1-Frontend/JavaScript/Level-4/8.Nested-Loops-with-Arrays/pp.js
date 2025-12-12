
// Nested-Loops-with-Arrays:

// Ex:1
let heroes = [
    ["ironman", "spiderman", "thor"],
    ["superman", "wonderwomen", "flash"]
]

// heroes.length = means how many arrays and 
// heroes[i].length = means what's the size of an array
// we can access our index through [j] in this code

for (let i=0; i<heroes.length; i++) {
    console.log(i, heroes[i], heroes[i].length);

    // we print individually of all heroes
    for (let j = 0; j<heroes[i].length; j++) {
        console.log(`j=${i}, ${heroes[i][j]}`);
    }
}

/*    
Output :
 0 (3) ['ironman', 'spiderman', 'thor'] 3
 j=0, ironman
 j=1, spiderman
 j=2, thor
 1 (3) ['superman', 'wonderwomen', 'flash'] 3
 j=0, superman
 j=1, wonderwomen
 j=2, flash
*/






// Ex:2
let student = [["aman", 95], ["Nikhil", 98], ["sakshi", 195]];

for (let i = 0; i < student.length; i++) {
    // console.log(`info of student #${i}`);
    console.log(`info of student #${i+1}`); // we use this #${i+1} for only print


    for (let j = 0; j < student[i].length; j++) {
        console.log(student[i][j]);
    }
}

/*  
info of student #0
 aman
 95
 info of student #1
 Nikhil
 98
 info of student #2
 sakshi
 195

*/