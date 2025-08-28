const ball = document.getElementById("ball"); // use the same name consistently
const area=document.getElementById("container");
const base=document.getElementById("base");
const hole=document.getElementById("hole");

// stop the ball at the initial position
let ispaused=false;
const button=document.getElementById("button");
button.addEventListener("click",() =>{
ispaused=!ispaused;
});
document.addEventListener("keydown", (e)=> {
  if(e.code==="Space"){
   ispaused=!ispaused;
  }
});

// initial position and the speed of the ball
let x = 50, y = 50;
let Speed=5;
let angle=Math.random() * 2 * Math.PI;
 dx= Speed*Math.cos(angle);
 dy= Speed*Math.sin(angle);

    // giving the actual values
    const ballSize = ball.offsetWidth; // gives the actual sizee of the ball
    const containerWidth = container.clientWidth; // gives the inside width of the div
    const containerHeight = container.clientHeight; // gives the inside height of the div

// initial value of the paddle
let baseX=250;
const basewidth= base.offsetWidth;
const baseheight= base.offsetHeight;
const basespeed=30;

// when the ball is outside the container
let freeMode=false;

// gives the value of the hole
const holeX=hole.offsetLeft;
const holewidth=hole.offsetWidth;
const holeheight=hole.offsetHeight;

// when clicking the arrow button
document.addEventListener("keydown", (e) => {
  if(e.key==="ArrowLeft"){
    baseX-=basespeed;
  if(baseX <0) baseX=0;
}
else if(e.key==="ArrowRight")
{
  baseX += basespeed;
  if(baseX + basewidth> containerWidth)
    baseX=containerWidth-basewidth;
}
base.style.left=baseX +"px";
});
  



function moveBall() {
  if(!ispaused){
    if(!freeMode){
      // inside the containers
      
      x += dx;
      y += dy;
      ball.style.left = x + "px";
      ball.style.top = y + "px";
          
            
            if (x <= 0 || x + ballSize >= containerWidth) { // whenever the ball touches on the left or right border
              dx = -dx; 
            }
            
            if (y<=0) { // whenever the ball touches on the top or bottom border
              dy = -dy; 
            }  
            // paddle bounce
            if (
                  y + ballSize >= containerHeight - baseheight && // ball touches base line
                  x + ballSize >= baseX && // ball within base’s left edge
                  x <= baseX + basewidth // ball within base’s right edge
                ) {
                      y = containerHeight - baseheight - ballSize - 1;
                      const randAngle = Math.random() * 2 * Math.PI;
                      dx = Speed * Math.cos(randAngle);
                      dy = Speed * Math.sin(randAngle);

                      const r=Math.floor(Math.random()*256);
                      const g=Math.floor(Math.random()*256);
                      const b=Math.floor(Math.random()*256);
                      ball.style.backgroundColor=`rgb(${r},${g},${b})`;
                   }

                      

                // Ball fell below base → reset
                if (y + ballSize >= containerHeight)
                   {
                            alert("Game Over!");
                          x = 50;
                          y = 50;
                            angle=Math.random() * 2 * Math.PI;
                            dx= Speed*Math.cos(angle);
                            dy= Speed*Math.sin(angle);
                            ball.style.backgroundColor="white";
                            window.location.reload();
                    }

                    //collision of hole and ball
// const ballRect = ball.getBoundingClientRect();
// const holeRect = hole.getBoundingClientRect();

if (
        x + ballSize > hole.offsetLeft &&
        x < hole.offsetLeft + hole.offsetWidth &&
        y + ballSize > hole.offsetTop &&
        y < hole.offsetTop + hole.offsetHeight
      ) {
        freeMode = true;

        

        // set ball position to absolute window coordinates
         const ballRect = ball.getBoundingClientRect();
        x = ballRect.left ;
        y = ballRect.top; 

        // move ball to window
        ball.style.position = "absolute";
        document.body.appendChild(ball);

        // recalc dx/dy to maintain direction & speed
        const speed = Speed;
        const angle = Math.atan2(dy, dx);
        dx = speed * Math.cos(angle);
        dy = speed * Math.sin(angle);
      }
    } else {
      // FREE MODE — bounce on window edges
      x += dx;
      y += dy;

      
      if (x <= 0 || x + ball.offsetWidth >= window.innerWidth) dx *= -1;
      if (y <= 0 || y + ball.offsetHeight >= window.innerHeight) dy *= -1;

      // const containerRect = container.getBoundingClientRect();
      // if (x <= containerRect.left || x + ball.offsetWidth >= containerRect.right) dx *= -1;
      // if (y <= containerRect.top || y + ball.offsetHeight >= containerRect.bottom) dy *= -1;
          
      

      ball.style.left = x + "px";
      ball.style.top = y + "px";
    }
  }

    requestAnimationFrame(moveBall);
  }
moveBall();

// let milliseconds=0;
let seconds=0;
let minutes=0;
let timeInterval=null;


function startTimer(){
  timeInterval=setInterval(() => {
    seconds++;

    // if(milliseconds>=1000){
      // seconds++;
      // milliseconds=0;
    // }
      if(seconds===60){
        minutes++;
        seconds=0;
      }
      
      const displayMinutes= minutes <10 ? "0" + minutes : minutes;
    const displaySeconds= seconds <10 ? "0" + seconds : seconds;
    // const displayMilliseconds= milliseconds <100 ? (milliseconds < 10 ? "0" + milliseconds : milliseconds) : milliseconds;
    
 document.getElementById("timer").textContent = `${displayMinutes}:${displaySeconds}`;
  }, 1000);
}

startTimer(); // call this at the end of your script

function stoptimer(){
    clearInterval(timeInterval);
    timeInterval=null;
}

// document.getElementById("startBtn").addEventListener("click", starTimer);
// document.getElementById("stopBtn").addEventListener("click", stoptimer);
