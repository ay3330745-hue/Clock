let hr = document.getElementById("hour");
let mn = document.getElementById("min");
let sc = document.getElementById("sec");    

function clock() {
    let time = new Date();
    let h = time.getHours();
    let m = time.getMinutes();
    let s = time.getSeconds();

    let hRotation = 30 * h + m / 2;
    let mRotation = 6 * m;
    let sRotation = 6 * s;

    hr.style.transform = `rotate(${hRotation}deg)`;
    mn.style.transform = `rotate(${mRotation}deg)`;
    sc.style.transform = `rotate(${sRotation}deg)`;
}
setInterval(clock, 1000);