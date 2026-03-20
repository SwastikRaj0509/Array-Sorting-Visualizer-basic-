let arr = [];

function generateArray() {
    arr = [];
    let container = document.getElementById("array");
    container.innerHTML = "";

    for (let i = 0; i < 20; i++) {
        let value = Math.floor(Math.random() * 100) + 10;
        arr.push(value);

        let bar = document.createElement("div");
        bar.style.height = value + "px";
        bar.classList.add("bar");

        container.appendChild(bar);
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function bubbleSort() {
    let bars = document.getElementsByClassName("bar");

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {

            bars[j].style.background = "red";
            bars[j + 1].style.background = "red";

            await sleep(100);

            if (arr[j] > arr[j + 1]) {
                // swap values
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                // update UI
                bars[j].style.height = arr[j] + "px";
                bars[j + 1].style.height = arr[j + 1] + "px";
            }

            bars[j].style.background = "cyan";
            bars[j + 1].style.background = "cyan";
        }
    }
}

generateArray();