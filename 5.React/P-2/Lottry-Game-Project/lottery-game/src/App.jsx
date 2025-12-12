import './App.css'
import Lottery from './Lottery.jsx';
// import TicketNum from './TicketNum.jsx';
import Ticket from './Ticket.jsx';
import { sum } from './helper.js';

function App() {

// Conditions for winning the lottery ticket:
  // 1st Cond:- here we want that sum of the digits of the ticket should be equal to 15 and we can send this function as a prop to the Lottery component
  /*
  let winCondition = (ticket) => {
    return sum(ticket) === 15;
  }
  */


  // 2nd Cond:- here we want all the digits of the ticket should be equal
  /*
  let winCondition = (ticket) => {
    return ticket.every((num) => num === ticket[0]) 
  }
  */


  // 3rd Cond:- here we want that the every ticket's first digit should be equal to 0
  let winCondition = (ticket) => {
    return ticket[0] === 0;
  }
  



  

  return (
    <>
      <Lottery n={3} winCondition={winCondition} />
    </>
  );
}

export default App;
