
// Nested for loop:

// Ex:1
for(let i=1; i<=3; i++) {
    console.log(`outer loop ${i}`);
    for(let j=1; j<=3; j++) {
        console.log(j);
    }
}

/* 
outer loop 1
app.js:8 1
app.js:8 2
app.js:8 3
app.js:6 outer loop 2
app.js:8 1
app.js:8 2
app.js:8 3
app.js:6 outer loop 3
app.js:8 1
app.js:8 2
app.js:8 3
*/