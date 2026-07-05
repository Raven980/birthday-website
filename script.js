const msg="May your year be filled with laughter, adventure, success, love, and unforgettable memories. Wishing you the happiest birthday ever! ❤️";
let i=0;
(function type(){ if(i<msg.length){typeEl.textContent+=msg[i++]; setTimeout(type,35);} })();
const typeEl=document.getElementById('type');

for(let i=0;i<250;i++){
 let s=document.createElement('div');
 s.className='star';
 s.style.left=Math.random()*100+'vw';
 s.style.top=Math.random()*100+'vh';
 s.style.animationDelay=Math.random()*2+'s';
 stars.appendChild(s);
}

function floatThing(kind){
 const e=document.createElement('div');
 e.className=kind;
 e.style.left=Math.random()*100+'vw';
 if(kind==='balloon'){
   e.style.background=`hsl(${Math.random()*360},80%,60%)`;
 } else {
   e.textContent='❤️';
 }
 document.body.appendChild(e);
 let y=0;
 const id=setInterval(()=>{
   y+=2;
   e.style.transform=`translateY(${-y}px)`;
   if(y>window.innerHeight+150){clearInterval(id);e.remove();}
 },16);
}
setInterval(()=>floatThing('balloon'),700);
setInterval(()=>floatThing('heart'),1000);

const c=document.getElementById('fx');
const ctx=c.getContext('2d');
function resize(){c.width=innerWidth;c.height=innerHeight}
resize();onresize=resize;
let p=[];
function boom(x,y){
 for(let i=0;i<180;i++){
  p.push({x,y,vx:(Math.random()-.5)*8,vy:(Math.random()-.5)*8,l:90,col:`hsl(${Math.random()*360},100%,60%)`});
 }
}
(function anim(){
 ctx.clearRect(0,0,c.width,c.height);
 p.forEach((o,n)=>{
  ctx.fillStyle=o.col;
  ctx.beginPath();ctx.arc(o.x,o.y,2.5,0,6.28);ctx.fill();
  o.x+=o.vx;o.y+=o.vy;o.vy+=.05;o.l--;
  if(o.l<0)p.splice(n,1);
 });
 requestAnimationFrame(anim);
})();

gift.onclick=()=>{
 for(let i=0;i<8;i++)setTimeout(()=>boom(Math.random()*c.width,Math.random()*c.height/2),i*350);
 gift.textContent='🎉 Have an Amazing Birthday! 🎉';
};
onclick=e=>boom(e.clientX,e.clientY);
