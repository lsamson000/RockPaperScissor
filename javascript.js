console.log("hello world")

let humanChoice, computerChoice;

let humanScore = 0;
let computerScore = 0;

let rock = document.querySelector("#Rock");
let scissor = document.querySelector("#Scissor");
let paper = document.querySelector("#Paper");
let div = document.querySelector("div");

document.body.addEventListener("click", (e) => {if(e.target = "button"){playRound(e)}} )
// rock.addEventListener("click", (e) => playRound(e));
// scissor.addEventListener("click", (e) => playRound(e));
// paper.addEventListener("click", (e) => playRound(e));

function getComputerChoice(){
    let x = Math.floor(Math.random()*3+1,0);
    if(x==1){console.log("Paper"); return "Paper";}
    else if(x==2){console.log("Scissor"); return "Scissor";}
    else if(x==3){console.log("Rock"); return "Rock";};
}

function getHumanChoice(e){
    return e.target.id;
}

function updateScore(){
    if(humanChoice=="Rock"){
        if(computerChoice=="Rock"){;}
        else if(computerChoice=="Paper"){computerScore++;}
        else if(computerChoice=="Scissor"){humanScore++;}
}
    else if(humanChoice=="Paper"){
        if(computerChoice=="Rock"){humanScore++;}
        else if(computerChoice=="Paper"){;}
        else if(computerChoice=="Scissor"){computerScore++;}
}
    else if(humanChoice=="Scissor"){
        if(computerChoice=="Rock"){computerScore++;}
        else if(computerChoice=="Paper"){humanScore++;}
        else if(computerChoice=="Scissor"){;}
}
}

function playRound(e){
    computerChoice = getComputerChoice();
    humanChoice = getHumanChoice(e);
    updateScore();
    div.textContent="human choice: "+humanChoice+ " computer choice: "+ computerChoice+ " human score: "+ humanScore+ " computer score: "+ computerScore;
    if(humanScore>4) decideWinner();
}

function decideWinner(){
    if(humanScore>computerScore){div.textContent="Winner is: human"}
    else if(humanScore<computerScore){div.textContent="Winner is: computer"}
}