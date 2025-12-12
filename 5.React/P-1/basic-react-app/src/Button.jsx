
function printHello() {
    console.log("Hello, World!");
}

function printBye() {
    console.log("Bye");
}

export  default function Button() {
    return (
        <div>
            <button onClick={printHello}>Click Me</button>
            <p onClick={printBye}>this para is for event demo</p>
        </div>
    );
}


