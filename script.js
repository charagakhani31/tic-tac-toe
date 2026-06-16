let buttons = document.querySelectorAll(".box");
let heading = document.querySelector("h1");
let resetBtn = document.querySelector("#reset");

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5], 
    [6, 7, 8], 

    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8], 

    [0, 4, 8], 
    [2, 4, 6]  
];

let turn = "O";
let gameover = false;
buttons.forEach(function(btn) {
btn.addEventListener("click", function() {
    if(btn.innerText !== "" || gameover) {
        return;
    }
    if(turn === "O") {
        btn.innerText = "O";
        turn = "X";
    }
    else{
        btn.innerText = "X";
        turn = "O"; 
    }
    checkWinner();
});
});
reset();

function checkWinner() {
winPatterns.forEach(function(patterns) {
    let first = buttons[patterns[0]].innerText;
    let second = buttons[patterns[1]].innerText;
    let third = buttons[patterns[2]].innerText;
    
    if (first !== "" && first === second && second === third) {
    heading.innerText = `${first} is winner`;
    gameover = true;
}
});

    let filled = true;

    buttons.forEach(function(btn) {
        if (btn.innerText === "") {
            filled = false;
        }
    });

if(!gameover && filled) {
  heading.innerText = "Match is tie!";  
}

}

function reset() {
    resetBtn.addEventListener("click", () => {
        buttons.forEach(function(btn) {
            btn.innerText = "";
    });
    heading.innerText = "";
    turn = "O";
    gameover = false;
});
}