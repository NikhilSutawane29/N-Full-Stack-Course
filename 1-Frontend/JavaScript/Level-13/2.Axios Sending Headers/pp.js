
// Axios Sending Headers:


// Ex:1
const url = "https://icanhazdadjoke.com/";

async function getJokes() {
    
    try {
        // we want data in application JSON format, so we can pass this information into header:
        const  config = { headers: {Accept: "application/json"} };

        let res = await axios.get(url, config);

        console.log(res.data);   // here data comes in HTML format, but we want data in application JSON format:
    } catch(err) {
        console.log(err);
    }
}











