


let btn = document.querySelector("button");

// means when we click on button text of h3 changes and update color's value which is (r, g, b) between 0 - 255 range:
btn.addEventListener("click", function () {
    let h3 = document.querySelector("h3");
    let randomColor = getRandomColor();    // we call our getRandomColor() and store its value in a randomColor variable:
    h3.innerText = randomColor;

    
    // we access div and t can changes its color according to the randomColor value :
    let div = document.querySelector("div");
    div.style.backgroundColor = randomColor;

    console.log("color updated");
});



// Generate a random color: we want (rgb) -> red, green, blue(R, G, B) value. which is in (0 - 255)
function getRandomColor() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    let color = `rgb(${red}, ${green}, ${blue})`;
    return color;  // print color
}