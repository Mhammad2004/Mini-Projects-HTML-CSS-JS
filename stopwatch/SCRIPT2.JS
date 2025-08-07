var second = 0;
var min = 0;
var timer;
function start() {
    if (!timer) {
        timer = setInterval(() => {
            second++;
            min = Math.floor(second / 60);
            document.querySelector(".display").innerHTML = `${min} min ${second} sec`;
        }, 100);
    }
}
document.querySelector(".start").addEventListener("click", function () {
    start();
})

function stop() {
    clearInterval(timer);
    timer = null;
}
document.querySelector(".stop").addEventListener("click", function () {
    stop();
})

document.querySelector(".reset").addEventListener("click", function () {
    document.querySelector(".display").innerHTML = 0;
    second = 0;
    stop();
})