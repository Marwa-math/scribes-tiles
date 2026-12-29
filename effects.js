const FX=(()=>{const c=document.getElementById('fx'),g=c.getContext('2d');let P=[],path=[],run=false;
const size=()=>{const r=devicePixelRatio||1;c.width=innerWidth*r;c.height=innerHeight*r;g.setTransform(r,0,0,r,0,0)};addEventListener('resize',size);size();
function loop(){g.clearRect(0,0,innerWidth,innerHeight);if(path.length>1){g.beginPath();path.forEach((p,i)=>i?g.quadraticCurveTo((p.x+path[i-1].x)/2,(p.y+path[i-1].y)/2-14,p.x,p.y):g.moveTo(p.x,p.y));g.strokeStyle='#ffd54a';g.lineWidth=6;g.shadowColor='#ffb300';g.shadowBlur=16;g.stroke();g.shadowBlur=0}
P=P.filter(p=>p.l-->0);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.18;g.globalAlpha=Math.min(1,p.l/20);g.fillStyle=p.col;g.fillRect(p.x,p.y,p.s,p.s)}g.globalAlpha=1;
run=P.length||path.length;if(run)requestAnimationFrame(loop)}
const kick=()=>{if(!run){run=true;requestAnimationFrame(loop)}};
return{burst(el,col='#f2c14e',n=18){const r=el.getBoundingClientRect();for(let i=0;i<n;i++)P.push({x:r.x+r.width/2,y:r.y+r.height/2,vx:Math.random()*6-3,vy:Math.random()*-5,l:25+Math.random()*25,s:2+Math.random()*4,col});kick()},path(p){path=p;kick()},
fly(el){const r=el.getBoundingClientRect(),i=new Image();i.src='assets/scarab.png';i.style.cssText='position:fixed;left:0;top:0;width:48px;z-index:9';document.body.append(i);i.animate([{transform:`translate(0px,${innerHeight}px)`},{transform:`translate(${r.x}px,${r.y}px) rotate(360deg)`}],450).onfinish=()=>i.remove()}}})();
