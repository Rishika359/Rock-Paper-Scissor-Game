let userScore=0;
let compScore=0;

let choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");

const gameDraw=()=>{
    console.log("Its a DRAW");
    msg.innerText="GAME DRAW";
    msg.style.backgroundColor="black";

}

const genCompChoice=()=>{
    let options=["rock","paper","scissor"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];

}
const showWinner=()=>{
    if(userWin){
        console.log("YOU WIN");
        msg.innerText="YOU WIN";
        msg.style.backgroundColor="green";
    }else{
        console.log("YOU LOSE");
        msg.innerText="YOU LOSE";
        msg.style.backgroundColor="red";
    }
    
}

const playGame=(userChoice)=>{
    const compChoice=genCompChoice();
    
    if(userChoice===compChoice){
        gameDraw();
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
            //paper,scissor
            userWin= compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            //rock,scissor
            userWin= compChoice==="scissor"?false:true;
        }
        else{
            //rock,paper
             userWin=compChoice==="rock"?false:true;   

        }
        showWinner(userWin);

    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    })
})