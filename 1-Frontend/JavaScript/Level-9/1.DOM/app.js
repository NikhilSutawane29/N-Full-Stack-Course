
/* 
DOM Introduction: we explain like we write in browser

[1] window
Window {window: Window, self: Window, document: document, name: '', location: Location, …}


[2] console.dir(document) 
 #document


[3] console.dir(document.all);
 HTMLAllCollection(41)    // we select all collection like head, body, p, li,... 41 tags


[4] we access [h1] and its index is [9th] position which give in this (document.all):
console.dir(document.all[9])
 h1


[6] i want value of h1
console.dir(document.all[9].innerText)
 Spider Man


[5] we want to change the value of h1
console.dir(document.all[9].innerText="Ironman")
 Ironman

*/














/* New Topic:  Select Elements by id:
-> here we select Image id:

[1] document.getElementById(mainImg);
null  -> because here it treat can [mainInag] as an [variable] but our mainImg is a not a Variable its an [Id], so we write this type :-


[2] document.getElementById("mainImg");
    <img src="assets/spiderman_img.png" id="mainImg" />

    its an Object how to know? - we store in Variable


[3] let imgObj = document.getElementById("mainImg");
 undefined


[4] imgObj
 <img src="assets/spiderman_img.png" id="mainImg" />


[5] console.dir(imgObj)
img#mainImg     -> here we got object of image


[6] imgObj.src
'http://127.0.0.1:3000/JavaScript/Level-9/1.DOM/assets/spiderman_img.png'

[7] imgObj.tagName
'IMG'


[8] imgObj.id
'mainImg'


// here we can change the source[image or value] 
[9] imgObj.src = "assets/creation_1.png" 
'assets/creation_1.png'




-> here we select paragraph id:

[1] document.getElementById("description")
<p id=​"description">​…​</p>​

-> we want [object form]:
console.dir(document.getElementById("description"))
VM4068:1 p#description

*/















/* New Topic:  Select Elements by Class Name:

[1] document.getElementsByClassName("oldImg")
HTMLCollection(3) [img.oldImg, img.oldImg, img.oldImg]


-> we can access particular images by using its index:
[2] document.getElementsByClassName("oldImg")[0]
<img src=​"assets/​creation_1.png" class=​"oldImg">​

[3] document.getElementsByClassName("oldImg")[1]
<img src=​"assets/​creation_2.jpeg" class=​"oldImg">​
*/















// New Topic - Select Elements by Class Name:
// Ex:1
let smallImg = document.getElementsByClassName("oldImg");

// we want to print all 3 images:
// for(let i = 0; i < smallImg; i++) {
//     console.dir(smallImg[i]);
// }  


// we want all image sources:
// for(let i = 0; i < smallImg; i++) {
//     console.dir(smallImg[i].src);
// }  


// we can change all 3 images link or value:
for(let i = 0; i < smallImg; i++) {
        smallImg[i].src = "assets/spiderman_img.png";
        console.dir(`value of image ${i} is changed`);
    }  
    
 

/* Output: 
smallImg
HTMLCollection(3) [img.oldImg, img.oldImg, img.oldImg]
*/

























// New Topic - Select Elements by Tag Name:
// Ex:1 here we want to select all tag of paragraph:

let para = document.getElementsByTagName("p");

/* Output:
document.getElementsByTagName("p");

HTMLCollection(2) [p, p#description, description: p#description]
0: p
1: p#description 
description: p#description 
length: 2[[Prototype]]: HTMLCollection

*/



// EX:2 -  we can access indevidual vaues of paragraph through its [index] and also change the value of that paragraph by using [innerText]:
document.getElementsByTagName("p")[1].innerText = "abcd";


























// New Topic:  Query Selectors : it can use to select only single element and it can select first element :
console.dir(document.querySelector("p")); // -> in these we have a two paragraph but it can [select first paragraph]

console.dir(document.querySelector("h1"));

console.dir(document.querySelector("#description"));

console.dir(document.querySelector(".oldImg"));



// if we want to select an anchor tag which inside in a div:
console.dir(document.querySelector("div a"));
// it can select first anchor tag




// if we want to select all anchor tag(means we want HTL collection) which inside in a div:
console.dir(document.querySelectorAll("div a"));



