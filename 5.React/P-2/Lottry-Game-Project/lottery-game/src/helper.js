
// (1) here we create a random number between 0 and 9

    function genTicket(n) {
        let arr = new Array(n);
        for (let i = 0; i < n; i++) {
            arr[i] = Math.floor(Math.random() * 10);
        }
        return arr;
    }


// (2) here we create a function that calculates the sum of the digits of the ticket
    function sum(arr) {
        return arr.reduce((sum, curr) => sum + curr, 0);
    }

    export { genTicket, sum };

