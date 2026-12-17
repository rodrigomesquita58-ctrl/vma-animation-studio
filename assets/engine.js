/* VMA Animation Studio — browser + Node canvas, deterministic time-based renderer. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.VMA=api;})(typeof globalThis==='object'?globalThis:this,function(){
"use strict";
function createRenderer(makeCanvas,project){
const W=1280,H=720,PI=Math.PI,worldCanvas=makeCanvas(W,H),c=worldCanvas.getContext('2d');
const [OW,OH]=project.resolution || ({'9:16':[720,1280],'16:9':[1280,720],'1:1':[1080,1080]}[project.aspect||'9:16']);
const canvas=makeCanvas(OW,OH), pc=canvas.getContext('2d');
const scenes=project.scenes, starts=[0];for(const s of scenes)starts.push(starts.at(-1)+s.duration);
const total=starts.at(-1);
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)},out=v=>1-(1-clamp(v))**3,mix=(a,b,v)=>a+(b-a)*v,lerp=(a,b,t)=>mix(a,b,smooth(t));
function gradient(x,y,x2,y2,...colors){let g=c.createLinearGradient(x,y,x2,y2);colors.forEach((co,i)=>g.addColorStop(i/(colors.length-1),co));return g}function rad(x,y,r,...colors){let g=c.createRadialGradient(x,y,0,x,y,r);colors.forEach((co,i)=>g.addColorStop(i/(colors.length-1),co));return g}
function rect(x,y,w,h,r,f){r=Math.min(Math.abs(w)/2,Math.abs(h)/2,r);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fillStyle=f;c.fill()}
function ell(x,y,rx,ry,f){c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,PI*2);c.fillStyle=f;c.fill()}function poly(p,f){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()}function line(p,f,w=4){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}function text(s,x,y,z=30,f='#fff',weight=700,align='left'){c.font=`${Math.round(weight/100)*100} ${z}px Arial`;c.textAlign=align;c.textBaseline='alphabetic';c.fillStyle=f;c.fillText(s,x,y)}function shadow(x,y,r,h){ell(x,y,r,h,'#10182655');ell(x,y,r*.74,h*.7,'#10182644')}
function box(x,y,w,h,d,a,b,e){poly([[x,y],[x+d,y-d*.55],[x+w+d,y-d*.55],[x+w,y]],b);poly([[x+w,y],[x+w+d,y-d*.55],[x+w+d,y+h-d*.55],[x+w,y+h]],e);rect(x,y,w,h,2,a)}
function limb(x,y,len,w,ang,col,hand){c.save();c.translate(x,y);c.rotate(ang);rect(-w/2,0,w,len,w*.48,gradient(-w/2,0,w/2,len,col,'#263142'));if(hand)ell(0,len,17,20,hand);else ell(7,len,24,12,'#202a34');c.restore()}
function actor(x,y,scale,q,o={}){const {shirt='#be7852',skin='#dba27c',hair='#51342d',mood='neutral',walk=0,gesture=0,gray=false,flip=1}=o;const stride=Math.sin(q*8)*walk;shadow(x,y+2,scale*76,scale*15);c.save();c.translate(x,y-Math.abs(Math.sin(q*8))*walk*10*scale+Math.sin(q*3.2)*2);c.scale(scale*flip,scale);limb(-25,-100,97,33,stride*.60,'#46576b');limb(25,-100,97,33,-stride*.60,'#46576b');limb(-49,-220,98,33,-.24-stride*.6,shirt,skin);rect(-58,-242,116,150,43,gradient(-59,-240,60,-94,shirt,'#37495e'));poly([[-23,-242],[0,-215],[23,-242],[0,-255]],'#e4e8de');limb(48,-220,93,33,.22+stride*.65-gesture,shirt,skin);rect(-18,-269,36,39,13,skin);c.save();c.translate(Math.sin(q*1.6)*3,-310);c.rotate(Math.sin(q*1.5)*.055);ell(-60,3,15,22,skin);ell(60,3,15,22,skin);ell(0,0,65,73,gradient(-64,-65,65,70,'#ffdbb1',skin,'#a7644f'));c.beginPath();c.moveTo(-61,-7);c.bezierCurveTo(-81,-102,82,-108,65,-5);c.bezierCurveTo(43,-44,-14,-60,-53,-6);c.closePath();c.fillStyle=gradient(-45,-80,55,-10,gray?'#e9e8dc':hair,gray?'#8e8b84':'#302328');c.fill();if(gray){ell(0,37,57,33,gradient(-45,15,30,65,'#e9e8dc','#8e8b84'));ell(0,22,25,16,skin)}let blink=(q%3.4)<.14?.10:1;for(let k of [-1,1]){let ex=k*25;ell(ex,-5,17,19*blink,'#fff9ed');ell(ex+Math.sin(q*1.6)*5,-4,9,12*blink,'#483e35');if(blink>.5)ell(ex+3+Math.sin(q*1.6)*5,-10,3.5,4,'#fff');line([[ex-13,-31+(mood==='worry'?k*4:0)],[ex+13,-30-(mood==='worry'?k*4:0)]],gray?'#c4bfb5':hair,6)}ell(0,17,11,12,gradient(-10,10,12,28,'#f4c3a0',skin));let m=mood==='worry'?-1:1;if(gesture>0.4)ell(0,42,15,6+Math.abs(Math.sin(q*5))*6,'#6b4239');else{c.beginPath();c.moveTo(-17,42);c.quadraticCurveTo(0,42+15*m,17,42);c.strokeStyle='#754439';c.lineWidth=5;c.stroke()}c.restore();c.restore()}
function background(s,q,i){c.fillStyle=gradient(0,0,W,H,s.colors[0],s.colors[1]);c.fillRect(-160,-120,1600,1000);c.fillStyle=rad(940,110,670,'#fff2bc66','#fff0');c.fillRect(-100,-100,1500,950);for(let k=0;k<20;k++){let x=(k*167+q*(5+k%4))%1450-80,y=35+(k*71)%375;ell(x,y,2+k%5,2+k%5,'#fff3')}poly([[-200,483],[1450,445],[1450,900],[-200,900]],gradient(0,440,0,750,'#50606a','#182832'));for(let k=-5;k<14;k++)line([[640+k*80,465],[640+k*235,800]],'#ffffff12',1);for(let k=0;k<8;k++)line([[-200,485+k*k*8],[1450,450+k*k*8]],'#ffffff0d',2)}

function coin(x,y,r,q=0){let a=.18+.82*Math.abs(Math.cos(q));c.save();c.translate(x,y);c.scale(a,1);ell(5,5,r,r*.76,'#9a622d');ell(0,0,r,r*.76,gradient(-r,-r,r,r,'#fff1aa','#e5b654','#9e682d'));ell(0,0,r*.75,r*.54,'#e7bb62');text('R$',0,r*.22,r*.69,'#875722',850,'center');c.restore()}
function stack(x,y,n,r){for(let j=0;j<n;j++)coin(x,y-j*r*.26,r)}
// Generic props and environments; each scene can be laid out with distinct cast and objects.
function paper(x,y,a=0,scale=1,label=''){c.save();c.translate(x,y);c.rotate(a);c.scale(scale,scale);
 rect(0,0,120,150,8,gradient(0,0,120,150,'#fff9e6','#c0c5b9'));if(label)text(label,60,28,17,'#52616a',700,'center');
 for(let j=0;j<5;j++)rect(12,43+j*17,96-j%2*20,5,2,'#a7aea9');c.restore();}
function phone(x,y,scale,label){c.save();c.translate(x,y);c.scale(scale,scale);
shadow(0,180,88,12);rect(-73,-136,146,278,24,gradient(-73,-136,73,142,'#566b86','#131e2c'));rect(-65,-125,130,248,19,gradient(-65,-125,65,125,'#c7e6e6','#94b8c8'));
rect(-44,-92,88,15,5,'#35536a');for(let i=0;i<3;i++)rect(-45,-59+i*34,90,22,7,['#e7f3ed','#f5d090','#c5deee'][i]);ell(0,133,14,4,'#93a6bf');if(label)text(label,0,67,21,'#253744',850,'center');c.restore();}
function cart(x,y,q){shadow(x+65,y+90,115,15);line([[x-50,y-50],[x,y-15],[x+155,y-15],[x+125,y+50],[x+13,y+50],[x,y-15]],'#a9bdc4',8);for(let j=0;j<6;j++)line([[x+5+j*25,y-12],[x+17+j*20,y+50]],'#b6c7c9',3);ell(x+27,y+68,14,14,'#29333b');ell(x+121,y+68,14,14,'#29333b');for(let j=0;j<5;j++){let f=out((q-j*.12)/.16);if(f>0){let px=x+15+j*28,py=mix(y-170,y-34-(j%2)*12,f)-Math.sin(f*PI)*65;ell(px,py,21,19,gradient(px-15,py-15,px+15,py+15,'#fff0ab',['#c9583f','#d7a046','#78a34b'][j%3],'#765033'));line([[px,py-16],[px+4,py-25]],'#527542',4)}}}
function scenery(s,q,p){
switch(s.set){
 case 'city':
  for(let j=0;j<10;j++){let x=-40+j*145,hh=115+(j*79)%260;box(x,490-hh,112,hh,23,['#7e9aa1','#a5aaa1','#9b977d'][j%3],'#e7d4a7','#496872');for(let a=0;a<Math.floor(hh/48);a++)for(let b=0;b<2;b++)rect(x+12+b*47,505-hh+a*48,32,24,2,(a+b+j)%3?'#f0d99b':'#486570')}
  for(let j=0;j<3;j++){let x=((q*120+j*420)%1550)-170;rect(x,490,125,43,12,['#9f5e4e','#6794a1','#d0ad6d'][j]);rect(x+23,463,68,34,8,'#bfd6d5');ell(x+25,533,13,13,'#26323c');ell(x+98,533,13,13,'#26323c')}break;
 case 'shop':
  for(let j=0;j<3;j++){let y=145+j*125;box(90,y,1100,16,25,'#9e7955','#d4b48a','#624d42');for(let k=0;k<19;k++){let x=115+k*56,col=['#cfa25a','#bf6249','#83a163','#b8aa87'][k%4];rect(x,y-78,38,73,7,gradient(x,y-78,x+38,y,col,'#6b6654'));rect(x+4,y-48,30,21,3,'#e8d9b1')}}break;
 case 'office':
  box(380,425,690,95,55,'#805b4a','#d3ab88','#553f38');for(let j=0;j<4;j++)paper(480+j*115,310+Math.sin(q+j)*6,j%2?.1:-.14,.75);break;
 case 'home':
  rect(140,115,410,270,16,'#a6c9d3');rect(155,130,380,240,10,gradient(0,130,0,370,'#b4e1ec','#e7d4a1'));line([[345,130],[345,370]],'#e3e1d2',12);line([[155,250],[535,250]],'#e3e1d2',12);
  box(720,365,340,145,32,'#8d7560','#c7b197','#675950');rect(745,305,298,92,28,'#bcb98c');break;
 case 'stage':
 default: rect(230,130,820,340,30,'#00000018');ell(640,450,480,95,'#ffffff09');break;
}}
function drawChart(o,q){let v=o.values||[],labels=o.labels||v.map((_,i)=>String(i+1));if(!v.length)return;let max=Math.max(...v,1),x=o.x??670,y=o.y??554,bw=Math.min(170,480/v.length-15);
 line([[x-285,y],[x+285,y]],'#e7d9aa',4);
 v.forEach((n,i)=>{let xx=x+(i-(v.length-1)/2)*(bw+24),h=260*out(q*1.6-i*.09)*Math.max(0,n)/max;if(h>0)box(xx-bw/2,y-h,bw,h,23,['#6e9fa2','#d39262','#87a86c','#9b8ab4'][i%4],'#edcf9f','#3b565c');if(q>.6)text(String(n)+(o.unit||''),xx,y-h-20,31,'#fff5db',800,'center');text(labels[i]||'',xx,y+30,20,'#eee4d1',700,'center')});}
function prop(o,q,p){
 let x=lerp(o.from?.[0]??o.x??640,o.to?.[0]??o.x??640,clamp((p-(o.delay||0))/(o.travel||.55))),y=lerp(o.from?.[1]??o.y??400,o.to?.[1]??o.y??400,clamp((p-(o.delay||0))/(o.travel||.55)));
 if(o.motion==='bounce')y-=Math.abs(Math.sin(q*3))*25;
 if(o.motion==='float')y+=Math.sin(q*2)*15;
 let a=o.pop?out((p-(o.delay||0))*6):1;if(a<=0)return;
 c.save();c.translate(x,y);c.scale((o.scale||1)*a,(o.scale||1)*a);
 if(o.motion==='rotate')c.rotate(q*.8);
 switch(o.type){
 case 'phone':phone(0,0,1,o.label||'');break;
 case 'cart':cart(0,0,clamp((p-(o.delay||0))*2));break;
 case 'paper':paper(-60,-70,Math.sin(q)*.12,1,o.label||'');break;
 case 'coins':for(let j=0;j<(o.count||5);j++)stack((j-((o.count||5)-1)/2)*64,30,Math.max(1,Math.floor(out(p*1.7-j*.07)*(4+j))),39);break;
 case 'coin':coin(0,0,55,q*4);break;
 case 'chart':drawChart({...o,x:0,y:0},p);break;
 case 'check':ell(0,0,71,71,'#589875');line([[-32,-1],[-9,23],[38,-31]],'#fff0cb',13);break;
 case 'arrow':poly([[-100,18],[25,18],[25,52],[105,0],[25,-52],[25,-18],[-100,-18]],o.color||'#f6ce83');break;
 case 'package':box(-85,-80,170,145,35,'#b28b65','#e0c498','#845d46');rect(-9,-80,18,145,2,'#ecd19c');if(o.label)text(o.label,0,36,21,'#523f31',800,'center');break;
 case 'card':rect(-120,-82,240,164,16,gradient(-120,-82,120,82,'#fce5a8','#b97b59'));if(o.label)text(o.label,0,6,28,'#233445',800,'center');break;
 default:break;
 }c.restore();}
function drawWorld(s,local,i){
 let p=clamp(local/s.duration), q=local;
 c.clearRect(0,0,W,H);c.save();let zoom=1.015+(s.camera?.zoom??.04)*smooth(p),pan=(s.camera?.pan??16)*Math.sin(p*PI);
 c.translate(640+pan,360);c.scale(zoom,zoom);c.translate(-640,-360);background(s,q,i);scenery(s,q,p);
 // Props with layer back appear behind cast; others in front. Use painter order.
 (s.props||[]).filter(o=>o.layer==='back').forEach(o=>prop(o,q,p));
 for(let j=0;j<(s.cast||[]).length;j++){
  const a=s.cast[j],style=(project.characters||{})[a.id]||{};let u=clamp((p-(a.delay||0))/(a.travel||.55)),xy=a.position||[640,575],from=a.from||xy,to=a.to||xy,x=lerp(from[0],to[0],u),y=lerp(from[1],to[1],u);
  let walking=(a.action==='walk'||a.from)&&u>0&&u<1;
  let gesture=a.action==='gesture'?1.15+.27*Math.sin(q*2.4):a.action==='react'?1.55*out(p*3):0;
  actor(x,y,a.scale||1,q+j*.79,{...style,mood:a.mood||style.mood||'neutral',walk:walking?1:0,gesture,flip:a.flip||1});
 }
 (s.props||[]).filter(o=>o.layer!=='back').forEach(o=>prop(o,q,p));c.restore();
}
function pg(x1,y1,x2,y2,...colors){let g=pc.createLinearGradient(x1,y1,x2,y2);colors.forEach((co,i)=>g.addColorStop(i/(colors.length-1),co));return g;}
function pt(str,x,y,sz,weight=700,color='#fff',align='left'){pc.font=Math.round(weight/100)*100+' '+sz+'px Arial';pc.fillStyle=color;pc.textAlign=align;pc.textBaseline='alphabetic';pc.fillText(String(str),x,y);}
function wrap(str,width,sz,weight=700){pc.font=Math.round(weight/100)*100+' '+sz+'px Arial';let a=[],b='';for(let w of String(str||'').split(/\s+/)){let n=b?b+' '+w:w;if(pc.measureText(n).width>width&&b){a.push(b);b=w}else b=n}if(b)a.push(b);return a;}
function fit(str,width,sz,min,maxLines,weight=700){let lines=wrap(str,width,sz,weight);while(sz>min&&(lines.length>maxLines||lines.some(l=>pc.measureText(l).width>width))){sz--;lines=wrap(str,width,sz,weight)}return {lines,sz};}
function rr(x,y,w,h,r,fill){pc.beginPath();pc.roundRect(x,y,w,h,r);pc.fillStyle=fill;pc.fill();}
function render(t,subtitles=true){
 t=clamp(t,0,total-.000001);let i=starts.findIndex((v,j)=>j>0&&t<v)-1;if(i<0)i=scenes.length-1;
 let s=scenes[i],q=t-starts[i],p=q/s.duration;drawWorld(s,q,i);
 const vert=OH>OW,square=OH===OW,logicalW=vert?720:square?1080:1280,logicalH=vert?1280:square?1080:720,accent=project.accent||'#f6ce83',m=vert?42:54;
 pc.setTransform(OW/logicalW,0,0,OH/logicalH,0,0);
 pc.fillStyle=pg(0,0,logicalW,logicalH,'#0a1421',s.colors[0],'#101a28');pc.fillRect(0,0,logicalW,logicalH);
 let focus=s.camera?.focus??640,crop=s.camera?.crop??(vert?1030:1280),sy=vert?315:square?250:0,sh=vert?600:square?590:720;
 if(vert||square){
  let sw=clamp(crop,720,1280),sx=clamp(focus-sw/2,0,W-sw),ih=logicalW*720/sw,iy=sy+(sh-ih)/2;
  pc.save();pc.beginPath();pc.rect(0,sy,logicalW,sh);pc.clip();
  pc.save();pc.globalAlpha=.45;pc.filter='blur(24px)';pc.drawImage(worldCanvas,0,sy,logicalW,sh);pc.restore();
  pc.drawImage(worldCanvas,sx,0,sw,720,0,iy,logicalW,ih);
  pc.fillStyle=pg(0,sy,0,sy+85,'#111c2a','#111c2a00');pc.fillRect(0,sy,logicalW,85);
  pc.fillStyle=pg(0,sy+sh-100,0,sy+sh,'#101a2800','#101a28');pc.fillRect(0,sy+sh-100,logicalW,100);pc.restore();
 }else{pc.drawImage(worldCanvas,0,0,logicalW,logicalH);pc.fillStyle=pg(0,0,0,225,'#07101de8','#07101d00');pc.fillRect(0,0,logicalW,225);pc.fillStyle=pg(0,525,0,720,'#07101d00','#07101ddb');pc.fillRect(0,525,logicalW,195)}
 if(project.title)pt(project.title.toUpperCase(),m,vert?57:47,vert?17:18,800,accent);
 let bw=(logicalW-m*2-(scenes.length-1)*5)/scenes.length;
 for(let j=0;j<scenes.length;j++)rr(m+j*(bw+5),vert?77:62,bw,4,2,j<=i?accent:'#ffffff35');
 if(s.label)pt(s.label.toUpperCase(),m,vert?130:104,vert?17:19,700,'#e9ccb0');
 let headline=fit(s.title||'',logicalW-2*m,vert?54:square?58:51,vert?31:30,vert?3:2,800);
 headline.lines.forEach((l,j)=>pt(l,m,(vert?192:154)+j*(headline.sz+7),headline.sz,800,'#fff8e5'));
 if(s.stat){let stat=fit(s.stat,logicalW-2*m,vert?75:65,32,1,800),y=vert?966:square?865:575;
  if(vert||square)stat.lines.forEach(l=>pt(l,logicalW/2,y,stat.sz,800,accent,'center'));
  else{rr(m,210,Math.min(530,Math.max(260,pc.measureText(s.stat).width+70)),90,11,'#111c2ce8');pt(s.stat,m+14,268,45,800,accent)}
  if(s.detail)pt(s.detail,vert||square?logicalW/2:m+14,vert||square?y+30:290,vert?20:19,650,'#d9e4e6',vert||square?'center':'left');
 }else if(s.detail&&(vert||square)){let lines=fit(s.detail,logicalW-2*m,vert?25:30,17,2,650);lines.lines.forEach((l,j)=>pt(l,logicalW/2,(vert?956:860)+j*(lines.sz+4),lines.sz,650,'#e6dbca','center'));}
 let beats=s.beats||[],beat=beats.find(b=>q>=b.start&&q<b.end),caption=beat?.caption||'';
 if(subtitles&&caption){let maxw=logicalW-2*m-30,f=fit(caption,maxw,vert?28:square?32:29,vert?19:20,vert?4:3,700),lineH=f.sz+8,h=f.lines.length*lineH+24,top=vert?1020:square?logicalH-70-h:logicalH-50-h;
 rr(m,top,logicalW-2*m,h,12,'#080f1de8');f.lines.forEach((l,j)=>pt(l,logicalW/2,top+f.sz+12+j*lineH,f.sz,700,'#fff','center'));}
 // A short fade uses absolute seconds, not normalized scene progress.
 let fade=Math.max(0,1-q/.22,(q-(s.duration-.18))/.18);if(fade>0){pc.fillStyle='rgba(6,10,17,'+Math.min(.58,fade*.58)+')';pc.fillRect(0,0,logicalW,logicalH);}
 return canvas;
}
return {canvas,total,starts,render};
}
return {createRenderer};
});
