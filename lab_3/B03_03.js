const API="https://api.imgflip.com/get_memes"

const nameLabel = document.getElementById("meme-name");
const memeImage = document.getElementById("meme-image");

function getRandomIdx(length) {
    return Math.floor(Math.random() * length);
}

function getRandomMeme() {
    fetch(API)
        .then(data => data.json())
        .then(res => {
            const memes = res.data.memes
            const meme = memes[getRandomIdx(memes.length)]
            nameLabel.textContent = meme.name
            memeImage.src = meme.url
        })
}

function doYourWork() {
    getRandomMeme()
    setTimeout(doYourWork, 10000);
}

doYourWork()
