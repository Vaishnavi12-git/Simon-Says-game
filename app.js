let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "green", "purple"];

let level = 0;
let started = false;

let h2 = document.querySelector("h2");
let div = document.querySelector("div")

document.addEventListener("keydown", function() {
    if(started === false) {
        console.log("Game Started");
        started = true;

        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    let randomIdx = Math.floor(Math.random()*3);
    let randomColor = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log(gameSeq);
    btnFlash(randomBtn);
}

function checkAns(idx) {

    if(userSeq[idx] === gameSeq[idx]) {
        if(userSeq.length === gameSeq.length) {
           setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game over!! Your score was <b>${level}</b>, Press any key to restart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 1000);
        reset();
        }
}

function btnPress() {
    btnFlash(this);
    userColor = this.getAttribute("id");
    userSeq.push(userColor);
    console.log(userSeq);
    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns) {
    btn.addEventListener("click", btnPress);
};

function reset() {
    started = false;
    gameSeq = [];
    level = 0;
    userSeq = [];
}