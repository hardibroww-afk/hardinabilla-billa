function initRunner(){
  const canvas = document.getElementById('runner');
  const ctx = canvas.getContext('2d');
  let x=50,y=250,vy=0,gravity=1,isJumping=false,score=0,obstacles=[];
  function drawStickman(){ctx.fillStyle='black';ctx.fillRect(x,y,20,50);}
  function drawObstacle(o){ctx.fillStyle='red';ctx.fillRect(o.x,o.y,20,20);}
  function update(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // stickman
    if(isJumping){y+=vy;vy+=gravity;if(y>=250){y=250;isJumping=false;}}
    drawStickman();
    // obstacles
    if(Math.random()<0.02) obstacles.push({x:canvas.width,y:280});
    for(let i=0;i<obstacles.length;i++){let o=obstacles[i];o.x-=5;drawObstacle(o);
      if(x<o.x+20 && x+20>o.x && y+50>o.y){document.getElementById('status').innerText="Game Over! Skor:"+score;return;}}
    obstacles=obstacles.filter(o=>o.x>0);
    score++;document.getElementById('score').innerText="Skor: "+score;
    requestAnimationFrame(update);
  }
  document.addEventListener('keydown',e=>{if(e.code==='Space'&&!isJumping){isJumping=true;vy=-15;}});
  canvas.addEventListener('click',()=>{if(!isJumping){isJumping=true;vy=-15;}});
  update();
}
