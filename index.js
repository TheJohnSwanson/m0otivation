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
        const topGQuotes = ["Success is not a destination, its a journey.", "Dont let failures define you, use them to motivate you.", "Stop being a victim, start being a winner.", "Success isnt owned, its leased. And rent is due every day.", "Success is not about being lucky, its about creating opportunities for yourself.", "Dont let your past mistakes define your future potential.", "Success is not for the weak-hearted.", "Winners never quit, and quitters never win.", "Dont let anyone tell you that you cant achieve your dreams, prove them wrong.", "You have to be willing to make mistakes and learn from them if you want to grow.", "You're poor", "What color is your Bugatti?", "Breathe air, you don't need a vape!"];
        getTateQuote(topGQuotes)
    });


function getQuote(data){
    console.log(`\nHere is a motivational quote for you:\n"${data[0].q}" -${data[0].a}\n`)
}

function getTateQuote(topGQuotes){
    let i = Math.floor(Math.random() * topGQuotes.length);
    console.log(`\n"${topGQuotes[i]}" -Andrew Tate\n`)
}
