import getJoke from './getJoke.js'
const apiUrl = "https://v2.jokeapi.dev/joke/Miscellaneous,Pun?blacklistFlags=nsfw,racist,sexist,explicit&type=single";

const jokeBtn = document.getElementById('joke-gen-btn');
const jokeText = document.getElementById('joke-text');

async function generateJoke() {
    const jokeData = await getJoke(apiUrl);
    if (jokeData.error = 'false') {
        jokeText.textContent = jokeData.joke;
    } else {
        jokeText.textContent = "Couldn't get the joke."
    }
    
}

jokeBtn.addEventListener('click', generateJoke);