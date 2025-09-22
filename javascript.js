console.log("hello world")

let humanChoice, computerChoice;

let humanScore = 0;
let computerScore = 0;

playRound();
playRound();
playRound();
decideWinner();



function getComputerChoice(){
    let x = Math.floor(Math.random()*3+1,0)
    console.log("rand is ",x);
    if(x==1){console.log("Paper"); return "Paper";}
    else if(x==2){console.log("Scissor"); return "Scissor";}
    else if(x==3){console.log("Rock"); return "Rock";};
}

function getHumanChoice(){
    x=prompt("input choice");
    x=x[0].toUpperCase()+x.slice(1).toLowerCase();
    return x;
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

function playRound(){
    computerChoice = getComputerChoice();
    humanChoice = getHumanChoice();
    console.log("HC: ",humanChoice, "CC: ", computerChoice)
    updateScore();
    console.log("HS:", humanScore, " CS", computerScore)
}

function decideWinner(){
    if(humanScore>computerScore){console.log("Winner is: human")}
    else if(humanScore<computerScore){console.log("Winner is: computer")}
    else{console.log("Equals")}
}