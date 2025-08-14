const darkColorsArr = [
    "#2C3E50",
    "#34495E",
    "#2C2C2C",
    "#616A6B",
    "#4A235A",
    "#2F4F4F",
    "#0E4B5A",
    "#36454F",
    "#2C3E50",
    "#800020",
];

function getRandomIndex() {
    const randomNumber = Math.floor(darkColorsArr.length * Math.random());
    return randomNumber;
}

const body = document.querySelector("body");
const bgHexCode = document.querySelector("#hex-code");

function changeBackgroundColor() {
    const color = darkColorsArr[getRandomIndex()];
    bgHexCode.innerText = color;
    body.style.backgroundColor = color;
}

const button1 = document.querySelector(".controls");

button1.onclick = changeBackgroundColor;