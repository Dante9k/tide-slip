/* Tide Slip. All shapes, textures and colours are drawn on this device. */
function coast(canvas,palette,seed,moon=false) {
  const g=canvas.getContext('2d'),tau=Math.PI*2, W=900,H=2000;
  const [sky,haze,sun,far,dark,sea,ink,gold]=palette;
  let z=seed;
  function R(){z=(Math.imul(1664525,z)+1013904223)>>>0;return z/4294967296}
  function grad(a,b,colors){let h=g.createLinearGradient(0,a,0,b);colors.forEach((v,i)=>h.addColorStop(i/(colors.length-1),v));return h}
  function disc(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
  function poly(pts,col){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=col;g.fill()}
  g.save();g.scale(canvas.width/W,canvas.height/H);
  const water=1180+(seed%5)*21, cx=380+seed%7*34,cy=748+seed%6*21,rad=120+seed%4*14;
  g.fillStyle=grad(0,water,[sky,far,haze]);g.fillRect(0,0,W,H);
  const halo=g.createRadialGradient(cx,cy,rad*.6,cx,cy,520);
  halo.addColorStop(0,gold+'70');halo.addColorStop(1,gold+'00');
  g.fillStyle=halo;g.fillRect(0,0,W,water);
  for(let i=0;i<200;i++){
    let x=R()*W,y=R()*940,w=R()**4*1.6+.25;
    g.globalAlpha=R()*.8;disc(x,y,w,sun);
    if(w>1.72&&y<615){g.fillStyle=sun;g.fillRect(x-.38,y-6,.76,12);g.fillRect(x-4,y-.38,8,.76)}
  }
  g.globalAlpha=1;
  let dx=moon?rad*.46:0;
  g.save();g.beginPath();g.arc(cx,cy,rad,0,tau);g.clip();
  if(moon){g.moveTo(cx+dx+rad,cy-rad*.32);g.arc(cx+dx,cy-rad*.32,rad,0,tau)}
  g.clip('evenodd');g.fillStyle=grad(cy-rad,cy+rad,[sun,gold]);
  g.fillRect(cx-rad,cy-rad,rad*2,rad*2);g.restore();
  for(let i=0;i<46;i++){
    g.globalAlpha=R()*.115;let u=R()*W,v=630+R()*500;
    let ht=R()*8,len=50+R()*370;
    poly([[u-len,v],[u+len,v-ht*.5],[u+len*.24,v+ht]],sun)
  }
  g.globalAlpha=1;
  function ridge(y,height,phase,base,col,side,tree){
    const pts=[];let jitter=0;
    for(let x=-5;x<=W+5;x+=2){
      const t=side===1?x/W:1-x/W;
      jitter=jitter*.90+(R()-.5)*5;
      let slope=1.18-1.65*t+.17*Math.sin(t*8+phase)+.076*Math.cos(t*18+phase)+.044*Math.sin(t*35+phase);
      const yy=y-height*slope+jitter+Math.sin(x*.085+phase)*3;
      pts.push([x,yy]);
      if(tree&&yy<base&&R()>.30){
        let h=(2+R()**2*tree)*(1-.75*t),w=h*(.10+R()*.10);
        poly([[x-w,yy+4],[x,yy-h],[x+w,yy+5]],col);
        if(h>24)for(let k=2;k<10;k++){
          let aa=k/10,b=w*aa*1.28,top=yy-h+aa*h;
          poly([[x,top-h*.17],[x-b,top+h*.11],[x,top],[x+b,top+h*.12]],col)
        }
      }
    }
    g.save();g.beginPath();g.rect(-10,0,W+20,base);g.clip();
    poly([...pts,[W+5,base+10],[-5,base+10]],col);
    g.restore()
  }
  for(let i=0;i<5;i++){
    g.globalAlpha=.25+i*.11;
    ridge(water-260+66*i,190+R()*168,R()*tau,water,grad(water-400,water,[dark,i<3?haze:sea]),i%2?1:-1,0)
  }
  g.globalAlpha=1;
  g.fillStyle=grad(water,H,[haze,sea,dark,ink]);g.fillRect(0,water,W,H-water);
  for(let i=0;i<4600;i++){
    let f=R(),y=water+f*(H-water),x=R()*W,w=2+R()**3*(15+90*f),h=R()*(.6+f*3);
    g.globalAlpha=.035+R()*.19;
    poly([[x-w,y],[x,y-h],[x+w,y-.35],[x+.2*w,y+h*.42]],R()>.54?sun:dark)
  }
  for(let i=0;i<860;i++){
    const f=R()**1.8,y=water+f*629,x=cx+(R()+R()+R()-1.5)*(54+f*232);
    let w=R()**2*(12+f*59);
    g.fillStyle=R()>.35?gold:sun;g.globalAlpha=(1-f)*(.24+.68*R());
    g.fillRect(x-w,y,w*2,.55+R()*2.6)
  }
  g.globalAlpha=1;
  let a=seed%2?1:-1;
  ridge(water+68,268,1+R(),water+42,dark,a,18);
  ridge(water+135,260,5+R(),water+90,ink,-a,29);
  for(let i=0;i<220;i++){
    let u=(i%2 ? (a===1?1:0) : (a===1?0:1)),x=R()*W*.30,y=water+(i%2?90:42)+R()**2*33;
    g.fillStyle=i%2?ink:dark;g.globalAlpha=R()*.42;
    g.fillRect(u?W-x:x,y,(1+R()*60)*(u?-1:1),R()*1.6+.5);
  }
  g.globalAlpha=1;
  let bx=cx+(seed%2===0?96:-85),by=water+235+(seed%3)*25;
  g.save();g.translate(bx,by);g.scale(a,1);
  poly([[-52,-8],[44,-8],[32,2],[-34,2]],ink);
  poly([[-43,-6],[39,-6],[31,-4],[-31,-4]],gold);
  g.fillStyle=ink;g.fillRect(0,-119,2,113);
  poly([[-4,-112],[-4,-13],[-44,-13]],sun);poly([[6,-87],[33,-13],[6,-13]],gold);
  for(let i=0;i<38;i++){g.globalAlpha=(1-i/38)*R()*.67;g.fillStyle=i<5?ink:sun;g.fillRect(-26+R()*24,i*2.4+4,10+R()*26,1.25)}
  g.restore();
  for(let i=0;i<6;i++){
    let x=cx-a*(124+i*27+R()*15),y=cy+166-17*i+R()*59,s=.46+R()*.8;
    g.save();g.translate(x,y);g.scale(s,s);g.rotate(-.33+R()*.51);
    g.beginPath();g.moveTo(-13,-6);g.quadraticCurveTo(-3,-5,0,0);g.quadraticCurveTo(6,-8,15,-6);
    g.quadraticCurveTo(6,-6,0,3);g.quadraticCurveTo(-5,-4,-13,-6);g.fillStyle=ink;g.fill();g.restore()
  }
  ridge(2070,410,1+R()*1.4,H,ink,a,102);
  ridge(2140,350,2+R(),H,ink,-a,140);
  g.restore();
  const pixels=g.getImageData(0,0,canvas.width,canvas.height),d=pixels.data;
  for(let i=0;i<d.length;i+=4){
    let noise=(R()+R()-1)*10;
    d[i]+=noise;d[i+1]+=noise;d[i+2]+=noise
  }
  g.putImageData(pixels,0,0)
}
const scenes=[
 [['#162845','#ffe9bc','#fffddd','#76bfc4','#195565','#40a49f','#062939','#ffbf60'],32,false],
 [['#0d112e','#d6a6ba','#fffad8','#535e99','#293266','#646aa3','#10162f','#ffd693'],19,true],
 [['#48243f','#ffd3a6','#fff5c3','#e47768','#632f45','#ca5b55','#271629','#ffab53'],42,false]
];
if(typeof module!=='undefined')module.exports={coast,scenes};
