let gameSeq = [];
let userSeq = [];

let colors = ['one', 'two', 'three', 'four'];

let start = false;
let level = 0;

let h2 = document.querySelector('h2');

document.addEventListener('keypress', function () {
    if (start == false) {
        start = true;

        levelUp();
    }
});

function gameflash(btn) {
    btn.classList.add('flash');
    setTimeout(() => {
        btn.classList.remove('flash');
    }, 250);
}


function userflash(btn) {
    btn.classList.add('userflash');
    setTimeout(() => {
        btn.classList.remove('userflash');
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randInd = Math.floor(Math.random() * 3);
    let randColor = colors[randInd];
    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);

    gameflash(randBtn);
}

function checkAns(idx) {
    if (gameSeq[idx] === userSeq[idx]) {
        if (gameSeq.length == userSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game over! <b>${level}</b> <br> press any Key to start`;
        let body = document.querySelector('body');
        body.style.backgroundColor = 'red';
        setTimeout(function () {
            body.style.backgroundColor = 'white';
        }, 500);
        reset();
    }

}

function btnPress() {
    let btn = this;
    userflash(btn);

    userColor = btn.getAttribute('id');
    userSeq.push(userColor)

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll('.btn');
for (const btn of allBtns) {
    btn.addEventListener('click', btnPress);
}

function reset() {
    start = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
}