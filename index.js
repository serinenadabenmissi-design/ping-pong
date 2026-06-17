const game=document.querySelector("#game");
const ctx=game.getContext("2d");
const score=document.querySelector("#score");
const reset=document.querySelector("#reset");
const widthgame=game.width;
const heightgame=game.height;
const gamecolor="lightgreen";
const paddle1color="red";
const paddle2color="blue";
const paddlebordercolor="black";
const ballcolor="yellow";
const ballbordercolor="black";
const ballradius=12.5;
const paddlespeed=50;
let ballspeed=1;
let interval;
let ballx=widthgame/2;
let bally=heightgame/2;
let ballxdire=0;
let ballydire=0;
let score1=0;
let score2=0;
let paddle1={
    width:25,
    height:100,
    x:0,
    y:0
};
let paddle2={
    width:25,
    height:100,
    x:widthgame-25,
    y:heightgame-100
}
window.addEventListener("keydown",changedirection);
reset.addEventListener("click",resetgame);
startgame();


function startgame(){
    createball();
    nexttick();
}
function nexttick(){
    interval=setTimeout(()=>{
        clearboard();
        createpaddle();
        moveball();
        drawball(ballx,bally);
        checkgame();
        nexttick();
    },10);
}
function createball(){
 ballspeed=1;
 ballx = widthgame / 2;
  bally = heightgame / 2;

 if(Math.round(Math.random())==1){
    ballxdire=1;
 }else{
    ballxdire=-1;
 }
 if(Math.round(Math.random())==1){
    ballydire=1;
 }else{
    ballydire=-1;
 }
 drawball(ballx,bally);
}
function drawball(ballx,bally){
    ctx.strokeStyle=ballbordercolor;
    ctx.fillStyle=ballcolor;
    ctx.lineWidth=5;
    ctx.beginPath();
    ctx.arc(ballx,bally,ballradius,0, 2*Math.PI);
    ctx.stroke();
    ctx.fill();
}
function moveball(){
    ballx+=(ballspeed*ballxdire);
    bally+=(ballspeed*ballydire);
}
function createpaddle(){
    ctx.fillStroke=paddlebordercolor;
    ctx.fillStyle=paddle1color;
    ctx.fillRect(paddle1.x,paddle1.y,paddle1.width,paddle1.height);
    ctx.strokeRect(paddle1.x,paddle1.y,paddle1.width,paddle1.height);


    ctx.fillStroke=paddlebordercolor;
    ctx.fillStyle=paddle2color;
    ctx.fillRect(paddle2.x,paddle2.y,paddle2.width,paddle2.height);
    ctx.strokeRect(paddle2.x,paddle2.y,paddle2.width,paddle2.height)
}
function changedirection(event){
    const key =event.keyCode;
   const paddle2up=38;
   const paddle2down=40;
   const paddle1up=87;
   const paddle1down=83;
  switch(key){
    case (paddle1up):
        if(paddle1.y>0){
            paddle1.y-=paddlespeed;
        }
        break;
    case (paddle1down):
        if(paddle1.y<heightgame-paddle1.height){
            paddle1.y+=paddlespeed;
        }
        break;
     case (paddle2up):
        if(paddle2.y>0){
            paddle2.y-=paddlespeed;
        }
        break;
     case (paddle2down):
        if(paddle2.y<heightgame-paddle2.height){
            paddle2.y+=paddlespeed;
        }
        break;
  
}
}
function clearboard(){
    ctx.fillStyle=gamecolor;
    ctx.fillRect(0,0,widthgame,heightgame);
}
function checkgame(){
    if(bally<=0+ballradius){
        ballydire*=-1;
    }
    if(bally>=heightgame-ballradius){
        ballydire*=-1;
    }
    if(ballx+ballradius<=0){
        score2+=1;
        updatescore();
        createball();
        return;
    }
    if(ballx-ballradius>=widthgame){
        score1+=1;
        updatescore();
        createball();
        return;
    }
    if(ballx<=(paddle1.x+paddle1.width+ballradius)){
        if(bally>paddle1.y && bally<paddle1.y+paddle1.height){
            ballx = paddle1.x + paddle1.width+ ballradius; 
            ballxdire*=-1;
            ballspeed++;
        }
    }
    if(ballx>=(paddle2.x-ballradius)){
        if(bally>paddle2.y && bally<paddle2.y+paddle2.height){
            ballx=paddle2.x-ballradius;
            ballxdire*=-1;
            ballspeed++;
        }
    }
}
function updatescore(){
    score.textContent=`${score1} : ${score2}`;
}
function resetgame(){
    score1=0;
    score2=0;
    paddle1={
        width:25,
        height:100,
        x:0,
        y:0
    };
   paddle2={
        width:25,
        height:100,
        x:widthgame-25,
        y:heightgame-100
    }
   ballspeed=1;
   ballx=0;
   bally=0;
   ballxdire=0;
   ballydire=0;
   updatescore();
   clearInterval(interval);
    clearboard();
    startgame();
}