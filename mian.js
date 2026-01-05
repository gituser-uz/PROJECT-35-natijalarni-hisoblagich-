const input = document.getElementById("scoreInput");
const list = document.getElementById("list");

const avgEl = document.getElementById("avg");
const maxEl = document.getElementById("max");
const minEl = document.getElementById("min");
const statusEl = document.getElementById("status");

let scores = [];

function addScore() {
    let value = Number(input.value);

    if (value < 0 || value > 100 || input.value === "") {
        alert("0 dan 100 gacha ball kiriting");
        return;
    }

    scores.push(value);

    const li = document.createElement("li");
    li.innerText = value;
    list.appendChild(li);

    calculate();
    input.value = "";
}

function calculate() {
    let sum = scores.reduce((a, b) => a + b, 0);
    let avg = (sum / scores.length).toFixed(1);

    avgEl.innerText = avg;
    maxEl.innerText = Math.max(...scores);
    minEl.innerText = Math.min(...scores);

    statusEl.innerText = avg >= 60 ? "O‘TDI ✅" : "YIQILDI ❌";
}
