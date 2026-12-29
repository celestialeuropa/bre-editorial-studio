const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
(async()=>{let a={};
for(let n=9;n<=9;n++){
let c=createCanvas(1600,2000),g=c.getContext('2d');g.scale(2,2);
let ink='#F1E9DD',r='#D8B985',gold='#C5A675',p='#171F2B',s='DM Sans',h='Cormorant Garamond';
function rect(x,y,w,b,col){g.fillStyle=col;g.fillRect(x,y,w,b)}
function line(y,x=44,w=712,col='#526173'){rect(x,y,w,1,col)}
function t(v,x,y,z=19,f=s,k=ink,w=712,style=''){g.font=style+' '+z+'px "'+f+'"';g.fillStyle=k;if(g.measureText(v).width>w*1.07)console.log(n,v,g.measureText(v).width,w);g.fillText(v,x,y,w)}
function m(v,x,y,k=r){t(v,x,y,14,'DM Mono',k)}
function head(v,y,z=65,x=44,w=712){for(let [i,b] of v.split('*').entries()){t(b,x,y,z,h,i%2?r:ink,w,i%2?'italic':'');let l=g.measureText(b).width;x+=l;w-=l}}
function para(v,x,y,w,z=19){let b='';g.font=z+'px "'+s+'"';for(let j of v.split(' ')){if(g.measureText(b+' '+j).width>w&&b){t(b,x,y,z,s,ink,w);b='';y+=z*1.32}b+=(b?' ':'')+j}t(b,x,y,z,s,ink,w)}
rect(0,0,800,1000,p);line(30,44,712,gold);m('BRE   /   FIELD NOTES',44,54,ink);m('NOTION   ×   DESIGN',329,54);m('HEIDELBERG / 0'+n,616,54,ink);line(66);
head('The art behind *Heidelberg*',143,58)
para('I built the cover from three illustrations I’d already saved in my Notion Design Hub. Here’s where each piece came from.',44,198,710,22)
for(let [i,[id,b,crop,title,copy]] of [
[14,'09   /   COVER + PAGE 04',[70,40,110,110],'Lisbon Sunshine','The yellow tram fills the left arch. The full page shows how I use a grid to teach several ideas at once.'],
[25,'20   /   COVER',[133,91,119,119],'Granada Courtyard','The garden sits in the middle. I borrowed the shape of its doorway for all three windows on the cover.'],
[35,'30   /   COVER + PAGE 04',[256,91,110,110],'Rhine Express','The red train closes the triptych. The original timeline shows when an agent stops for approval.'],
[40,'FIELD MANUAL   /   PAGE 05',[10,37,344,112],'Amalfi Coast v2','The eight-page preview shows how I repeat the tile border while changing the scenery and layout.']
].entries()){
let y=266+i*166;line(y);let o=await loadImage(__dirname+'/assets/z'+id+'.jpg');g.save();g.beginPath();g.arc(114,y+84,66,Math.PI,2*Math.PI);g.lineTo(180,y+150);g.lineTo(48,y+150);g.closePath();g.clip();if(i===3)g.drawImage(o,244,64,74,74,48,y+18,132,132);else g.drawImage(o,...crop,48,y+18,132,132);g.restore();m(b,213,y+28);t(title,213,y+69,38,h,ink);para(copy,213,y+100,540,19)}
line(943,44,712,gold);m('BRE EDITORIAL STUDIO',44,970,ink);m('ARTWORK   /   09',610,970)
fs.writeFileSync('edition/Studio-09.png',c.toBuffer('image/png'))}})()
