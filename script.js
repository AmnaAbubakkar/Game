console.log("Welcome to Tic Tac Toe!");

// let music = new Audio("beep sound.mpeg");
let audioTurn = new Audio("beep sound.mpeg");
let gameover = new Audio("victory.mpeg");

let turn = "X";
let isGameOver = false;

// Change Turn
const changeTurn = () => {
    return turn === "X" ? "O" : "X";
};


// Check Win
const checkWin = () => {

    let boxtext = document.getElementsByClassName("textbox");

    let wins = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    wins.forEach(e => {

        if (
            boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[1]].innerText === boxtext[e[2]].innerText &&
            boxtext[e[0]].innerText !== ""
        ) {

            document.querySelector(".info").innerText =
                boxtext[e[0]].innerText + " Won";

            gameover.play();
            isGameOver = true;

            document.querySelector(".imge img").style.width = "200px";
        }

    });

};

// Game Logic
let boxes = document.getElementsByClassName("box");

Array.from(boxes).forEach(element => {

    let boxtext = element.querySelector(".textbox");

    element.addEventListener("click", () => {

        if (boxtext.innerText === "" && !isGameOver) {

            boxtext.innerText = turn;

            audioTurn.play();

            checkWin();

            if (!isGameOver) {
                turn = changeTurn();
                document.querySelector(".info").innerText =
                    "Turn for " + turn;
            }

        }

    });

});

// Reset Button
let reset = document.getElementById("reset");

reset.addEventListener("click", () => {

    let boxtexts = document.querySelectorAll(".textbox");

    Array.from(boxtexts).forEach(element => {
        element.innerText = "";
    });

    turn = "X";
    isGameOver = false;

    document.querySelector(".info").innerText = "Turn for X";

    document.querySelector(".imge img").style.width = "0px";
});