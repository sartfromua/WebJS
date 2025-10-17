const API="https://jsonplaceholder.typicode.com/posts/"

const output = document.getElementById("output");

function delay(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(resolve, ms)
    });
}

async function getData(number) {
    await delay(1500)
    const response = await fetch(API + "/" + number,{method:"GET"})

    if (response.status === 200){
        const data = JSON.parse(await response.text())
        return data.title
    }
}

async function doWork(numbers) {
    for (const idx of numbers) {
        const title = await getData(idx);
        console.log(title);
        output.textContent += title + "\n";
    }
}