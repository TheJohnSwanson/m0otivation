//Author: John Swanson
//Date: 4/27/26
//Description: This program returns motivational quotes (I used a bit of AI to push it to git)
const axios = require('axios');
axios.get('https://zenquotes.io/api/random')
    .then(response => {
        const data = response.data
        getQuote(data)
    })
    .catch(error => {
        console.error('Error fetching data:', error);
    });


function getQuote(data){
    console.log(`\nHere is a motivational quote for you:\n"${data[0].q}" -${data[0].a}\n`)
}
