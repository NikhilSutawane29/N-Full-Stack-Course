
import { useState } from 'react';

export default function LudoBoard() {

    let [moves, setMoves] = useState({ blue: 0, red: 0, green: 0, yellow: 0 });

    let updateBlue = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, blue: prevMoves.blue + 1 };
        });
    }

    let updateRed = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, red: prevMoves.red + 1 };
        });
    }

    return (
        <div>
            <p>Game Begins</p>

            <div className="board">
                <p>Blue moves = {moves.blue}</p>
                <button style={{ backgroundColor: 'blue' }} onClick={updateBlue}>
                    +1
                </button>
                <p>Red moves = {moves.red}</p>
                <button style={{ backgroundColor: 'red' }} onClick={updateRed}>
                    +1
                </button>
                <p>Green moves = {moves.green}</p>
                <button style={{ backgroundColor: 'green' }}>
                    +1
                </button>
                <p>Yellow moves = {moves.yellow}</p>
                <button style={{ backgroundColor: 'yellow' }}>
                    +1
                </button>

            </div>
        </div>
    );
}










   



/*
 Let's Explain some code logic in very simple way:-

 export default function LudoBoard() {

    let [moves, setMoves] = useState({ blue: 0, red: 0, green: 0, yellow: 0 });

    let updateBlue = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, blue: prevMoves.blue + 1 };
        });
    }

    let updateRed = () => {
        setMoves((prevMoves) => {
            return { ...prevMoves, red: prevMoves.red + 1 };
        });
    }



    - So in this code, we are using React's useState hook to manage the state of the moves for each player (blue, red, green, yellow). The initial state is set to zero for all players.

    - we use callback function(because new values are dependent on the previous values and the old and new values are like:- old = 0, new = 1
    - So we are using the callback function to get the previous value and then we are updating the new value by adding 1 to the previous value.


    setMoves((prevMoves) => {
            return { ...prevMoves, blue: prevMoves.blue + 1 };
        });     
        - this part of code is used to update the state of the moves for the blue player using the spread operator because we cannot seen the object value directly, so we always pass a copy of the object and then we update the value of the blue player by adding 1 to the previous value of the blue player.

        ...prevMoves, blue: prevMoves.blue + 1
        - Means of this ....prevMoves is the spread operator which is used to copy the previous values of the object and blue: prevMoves.blue + 1 - this is used to update the value of the blue player by adding 1 to the previous value of the blue player.


        - here prevMoves is the previous value of the object and prevMoves.blue is the previous value of the blue player and prevMoves.red is the previous value of the red player and so on.


*/


