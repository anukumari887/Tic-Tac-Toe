let box = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let win = document.querySelector(".win");
let winner = document.querySelector("#msg");
let newbtn = document.querySelector(".newbtn");

let count = 0;
let turn = true;

const winingPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turn = true;
    count = 0;
    enablebox();
    win.classList.add("hide");
}

const enablebox = () => {
    for(let b of box ) {
        b.disabled = false;
        b.innerText = "";
    }
};

const disablebox = () => {
    for(let b of box ) {
        b.disabled = true;
    }
};

const showWinner = (w) => {
        winner.innerText = (`Congrats,  Winner is ${w}`);
        win.classList.remove("hide");
        disablebox();
}

const checkWinner = () => {
    for (let pattern of winingPattern) {
        // console.log(pattern[0], pattern[1], pattern[2]); // prints elements of array
        // console.log(
        //     box[pattern[0]].innerText,
        //     box[pattern[1]].innerText,
        //     box[pattern[2]].innerText,
        // );

        let pos0 =  box[pattern[0]].innerText;
        let pos1 =  box[pattern[1]].innerText;
        let pos2 =  box[pattern[2]].innerText;

        if(pos0 != "" && pos1 != "" && pos2 != ""){
         if(pos0 === pos1 && pos1 === pos2){
        // console.log("Winner", pos0);
        showWinner(pos0);
        return true;
    }
}

    }

    return false;
};

const draw = () => {
    if(count === 9 && !checkWinner()){
         winner.innerText = "Game Draw";
        win.classList.remove("hide");
    } 
};

box.forEach((b) => {
    b.addEventListener("click", () => {
        if(turn) {
            b.innerText = "O";
            turn = false;
            console.log(count);
        }
        else {
            b.innerText = "X";
            turn = true;
            console.log(count);
        }
        count++;
        b.disabled = true;
        let isWinner = checkWinner();

        if (!isWinner) {
            draw();
        }
    })
});


newbtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);

