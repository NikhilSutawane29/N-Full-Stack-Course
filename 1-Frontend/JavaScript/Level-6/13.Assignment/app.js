
// Ex:1 - returns Javascript function larger than a Number.
let arr = [8, 9, 10, 1, 2, 3, 4, 5, 6, 7];
let num = 5;

// elements larger than a number num
function getEelements(arr, num) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > num) {
            console.log(arr[i]);
        }
    }
}

getEelements(arr, num);
/* Output:
 8
 9
 10
 6
 7
*/










// Ex:2 extract unique characters from a string.
let str = "abcdabcdefgggh";

// function to get String with all unique elemnets:
function getUnique(str) {
    let ans = "";

    for (let i = 0; i < str.length; i++) {
        let currCahr = str[i];
        if (ans.indexOf(currCahr) == -1) {
            //if current character is not added, then add it in ans.
            //Otherwise it is a duplicate.
            ans += currCahr;
        }
    }
    return ans;
}

getUnique(str);













// Ex:3 - accepts the list of country names as input and returns the longest country name as output
let country = ["Australia", "Germany", "United States of America"];

function longestName(country) {
    let ansIdx = 0;

    for (let i = 0; i < country.length; i++) {
        let ansLen = country[ansIdx].length;
        let currLen = country[i].length;

        if (currLen > ansLen) {
            ansIdx = i;
        }
    }
    return country[ansIdx];
}

longestName(country);


















// [4] count the number of vowels in a string argument
let str1 = "apnaCollege";

function countVowels(str1) {
    let count = 0;

    for (let i = 0; i < str1.length; i++) {
        if (
            str.charAt(i) == "a" ||
            str.charAt(i) == "e" ||
            str.charAt(i) == "i" ||
            str.charAt(i) == "o" ||
            str.charAt(i) == "u"
        ) {
            count++;
        }
    }
    return count;
}

















// Ex:5 Generate a random number within a range (start, end)
let start = 100;
let end = 200;

function generateRandom(start, end) {
    let diff = end - start;
    return Math.floor(Math.random() * diff) + start;
}