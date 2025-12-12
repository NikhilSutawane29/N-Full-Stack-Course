
import { useState, useEffect } from "react";
export default function Counter() {
    let [count, setCount] = useState(0);
    
    const incCount = () => {
        setCount((currCount) => {
            return currCount + 1;
        });
    }

    // here we are using the useEffect hook because we want to run the function only when the component is rendered
    // and when the count is changed
    useEffect(function sideEffect() {
        console.log("Count changed to " + count);
    });


    return (
        <div>
            <h1>Count = {count}</h1>
            <button onClick={incCount}>Increment</button>
        </div>
    );
}
