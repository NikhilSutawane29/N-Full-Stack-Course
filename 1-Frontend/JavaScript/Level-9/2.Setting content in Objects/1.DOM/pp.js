
// DOM Manipulation:
/* Ex:1

let para = document.querySelector("p");
undefined
para
<p>​…​</p>​

console.dir(para)
 p
undefined

para.innerText = shows text contained on a screen
'Spider-Man is a superhero appearing in American comic books published by Marvel Comics. Created by writer-editor Stan Lee and artist Steve Ditko, he first appeared in the anthology comic book Amazing Fantasy #15 (August 1962) in the Silver Age of Comic Books. He has been featured in comic books, television shows, films, video games, novels, and plays'

para.innerHTML = shows full text
'\n      <b>Spider-Man</b> is a superhero appearing in American comic books\n      published by\n      <a href="https://www.google.com/search?q=Marvel+Comics">Marvel Comics</a>.\n      Created by writer-editor <b>Stan Lee</b> and artist <b>Steve Ditko</b>, he\n      first appeared in the anthology comic book\n      <a href="https://www.google.com/search?q=Amazing+Fantasy">Amazing Fantasy</a>\n      #15 (August 1962) in the <a href="#">Silver Age of Comic Books</a>. He has\n      been featured in comic books, television shows, films, video games,\n      novels, and plays\n    '

para.textContent = shows full markup
'\n      Spider-Man is a superhero appearing in American comic books\n      published by\n      Marvel Comics.\n      Created by writer-editor Stan Lee and artist Steve Ditko, he\n      first appeared in the anthology comic book\n      Amazing Fantasy\n      #15 (August 1962) in the Silver Age of Comic Books. He has\n      been featured in comic books, television shows, films, video games,\n      novels, and plays\n    '



// INNERTEXT:
[1] para.innerText = "Hi peter";
'Hi peter'

[2] in this innetext it can convert tag and any other attributes into text form:
para.innerText = "Hi peter <b>i am peter</b>";
'Hi peter <b>i am peter</b>'


// INNERHTML:
para.innerHTML = "Hi peter <b>i am peter</b>";
'Hi peter <b>i am peter</b>' -> i am peter changes into [bold]
 
*/







// If we want to underline main Heading:
let heading = document.querySelector("h1");
// undefined

console.log(heading.innerText);
// Spider Man

console.log(heading.innerHTML = "<u>Spider Man</u>");
// underline appear on main heading

console.log(heading.innerHTML = `<u>${heading.innerText}</u>`);
// Spider Man




















// New Topic: 

/* Attributes Manipulation :- we can manipulate id, class, styling, img->src we can change[manipulate].

obj.getAttribute(attr)  ->  getters

obj.setAttribute(attr, val)  ->  setters






// Ex[1]: we cahnge id of image
let img = document.querySelector('img');
undefined

img
<img src=​"assets/​spiderman_img.png" id=​"mainImg">​

img.getAttribute('id')
'mainImg'

-> here we change id of image:
img.setAttribute('id', 'spidermanImg');
undefined







// Ex[2] : we can also change source of an image.
let img = document.querySelector('img');
undefined

img
<img src=​"assets/​spiderman_img.png" id=​"mainImg">​

-> here we change the source of image:
img.setAttribute('src', 'assets/creation_3.jpeg');
undefined






// Ex[3] : if image not have any class but we want to add class:
let img = document.querySelector('img');
undefined

img.getAttribute('class');
null


-> here we can [create] a class for image:
img.setAttribute('class', 'images');
undefined

img.getAttribute('class');
'images'
*/





















// New Topic: 

/*
Manipulating styling:

Ex:1
-> here we can do styling of heading:

let headiing = document.querySelector('h1');
undefined

headiing.style
CSSStyleDeclaration {accentColor: '', additiveSymbols: '', alignContent: '', alignItems: '', alignSelf: '', …}

-> change color of h1
headiing.style.color = 'purple';
'purple'


-> change backgroungColor of h1
heading.style.backgroundColor = 'yellow';
'yellow'

*/


// Ex:1 - we can change the color of anchor tag :
let links = document.querySelectorAll(".box a");

// for(let i = 0; i < links.length; i++) {
//     links[i].style.color = "green";
// }

// OR : we use for Of

for(let link of links) {
    link.style.color = "green";
}



























// New Topic: 
/*
Manipulating styling: using classList

classList: obj.classList

classList can show any elemnts have any class or not


Ex:1
// we add classes to heading:
let heading1 = document.querySelector('h1');
undefined

heading1.classList
DOMTokenList [value: '']length: 0value: ""[[Prototype]]: DOMTokenList

-> we add class to heading
heading1.classList.add("abcd");
undefined

heading1.classList
DOMTokenList ['abcd', value: 'abcd']//



Ex:2
let heading = document.querySelector('h1');
undefined

heading.classList;
DOMTokenList [value: '']

-> we add class to heading
heading.classList.add("green");
undefined

heading.classList;
DOMTokenList ['green', value: 'green'] //





classLsit.Remove class:  -> to remove class:
heading.classList.remove("green");



classLsit.contains : -> to check if class exists or not:
heading.classList.contains("green");
-> true

heading.classList.contains("green");
-> false



classLsit.toggle : -> to toggle between add & remove:

heading.classList
DOMTokenList [value: '']length: 0value: ""[[Prototype]]: DOMTokenList

// heading not exists green class so it can add green class
heading.classList.toggle("green");
true







// Ex[3] we can change the color of Box:
let box = document.querySelector('.box');
undefined

box.classList
DOMTokenList ['box', value: 'box']

box.classList.add("yellowBg");
undefined

box.classList;
DOMTokenList(2) ['box', 'yellowBg', value: 'box yellowBg']


*/
































/* New Topic:

 Navigation: parent, children, previousElementSibling / nextElementSibling

Ex:1 - we can print h4's parent Element
let h4 = document.querySelector('h4');
undefined

h4.parentElement
<div class=​"box">​…​</div>​

h4.children
HTMLCollection []  -> h4 has no child

-> we access box 
let box = document.querySelector('.box');
undefined

box.children
HTMLCollection(2) [h4, ul]

box.childElementCount
2






Ex:2  previousElementSibling / nextElementSibling:
let ul = document.querySelector('ul');
undefined

ul
<ul>​…​</ul>​

ul.children
HTMLCollection(3) [li, li, li]

ul.children[0]
<li>​…​</li>​

ul.children[1]
<li>​…​</li>​

ul.children[2]
<li>​…​</li>​

// we print siblings for ul.children[1]
undefined

ul.children[1].previousElementSibling
<li>​…​</li>​

ul.children[1].nextElementSibling
<li>​…​</li>​








Ex:3 -> we can change the color of heading and we can access heading in the form image, means image's previousElementSibling is Heading:

let img = document.querySelector('img');
undefined

img.previousElementSibling;
<h1>​<u>​Spider Man​</u>​</h1>​

img.previousElementSibling.style.color = "green";
'green'

*/


























/* New Topic: 

Adding elements on a page:  document.createElement('p');

// Ex:1 create a new paragraph:
document.createElement('p');
<p>​</p>​

let newP = document.createElement('p');
undefined

console.dir(newP);
 p
undefined

newP.innerText = "Hi I am a new P";
'Hi I am a new P'

console.dir(newP);
 p
undefined





// Ex:2 we can insert this created an element  on a page: By using [append] means add anything in [last].
// we see first appendChild - select first its parent

-> we want to insert paragraph into body tag:
let body = document.querySelector("body");
-> undefined

body.appendChild(newP)
<p>Hi, i am p</p>

newP
<p>Hi, i am p</p>

let box = document.querySelector('.box');
undefined

box.appendChild(newP);
<p>Hi, i am p</p>

// we create a button
let btn = doument.createElemt('button');
undefined

console.dir('btn');
btn
undefined

console.dir(btn)
button
undefined

btn.innerText = "clicke me!";
'click me'

box.appendChild(btn);
<button>Click me!</button>
















// New Topic - Append: we can append in that element which we want to add:

- Previous we can create a newP but we want to add somemore text in that paragraph.

newP.append("this is new text");



- we add button inside paragraph:

newp.append(btn)



















// New Topic - Preppend: we can add something in starting:

box.preppend(newP);















// New Topic - insertAdjacentElement: where do we want to add any element: we wrte in noteBook please see there:

let btn = document.quesrySelector('button');

btn.innerHTML = "NEW BUTTON!!";

-> where to add this button: we add this button into paragraph:

let p = document.quesrySelector('p');

p.insertAdjacentElement('beforebegin', btn);  -> button can in starting of paragraph























// New Topic - Removing Elements:

- removeChild(element)

- remove(element)


=> we want to remove NEW BUTTON!!

let body = document.querySelector('body');

body.removeChild(btn);




=> diractly remove 

btn.remove()





*/














