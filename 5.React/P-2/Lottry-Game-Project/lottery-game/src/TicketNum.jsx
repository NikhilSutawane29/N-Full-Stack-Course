

import "./TicketNum.css";



// This component is used to display the ticket number
// It takes a prop called num which is the number to be displayed
export default function TicketNum({ num }) {

    return (
        <span className="TicketNum">{num}</span>
    )
}
