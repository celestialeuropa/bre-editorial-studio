const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
(async()=>{let a={};
for(let n=8;n<=8;n++){
let c=createCanvas(1600,2000),g=c.getContext('2d');g.scale(2,2);
let ink='#F1E9DD',r='#D8B985',gold='#C5A675',p='#171F2B',s='DM Sans',h='Cormorant Garamond';
function rect(x,y,w,b,col){g.fillStyle=col;g.fillRect(x,y,w,b)}
function line(y,x=44,w=712,col='#526173'){rect(x,y,w,1,col)}
function t(v,x,y,z=19,f=s,k=ink,w=712,style=''){g.font=style+' '+z+'px "'+f+'"';g.fillStyle=k;if(g.measureText(v).width>w*1.07)console.log(n,v,g.measureText(v).width,w);g.fillText(v,x,y,w)}
function m(v,x,y,k=r){t(v,x,y,14,'DM Mono',k)}
function head(v,y,z=65,x=44,w=712){for(let [i,b] of v.split('*').entries()){t(b,x,y,z,h,i%2?r:ink,w,i%2?'italic':'');let l=g.measureText(b).width;x+=l;w-=l}}
function para(v,x,y,w,z=19){let b='';g.font=z+'px "'+s+'"';for(let j of v.split(' ')){if(g.measureText(b+' '+j).width>w&&b){t(b,x,y,z,s,ink,w);b='';y+=z*1.32}b+=(b?' ':'')+j}t(b,x,y,z,s,ink,w)}
rect(0,0,800,1000,p);line(30,44,712,gold);m('BRE   /   FIELD NOTES',44,54,ink);m('NOTION   ×   DESIGN',329,54);m('HEIDELBERG / 0'+n,616,54,ink);line(66);
const urls=["github.com/nodejs/node","github.com/Brooooooklyn/canvas","github.com/google/fonts","github.com/pbakaus/impeccable","github.com/ibelick/skills","github.com/heygen-com/hyperframes","github.com/getopenscreen/openscreen","www.notion.com","chatgpt.com"]
const rows=[['Node.js','Runs the JavaScript that builds each page.'],['@napi-rs/canvas','Draws the text, crops the art and exports PNGs.'],['Google Fonts','Cormorant Garamond, DM Sans and DM Mono.'],['Impeccable','Critique a layout and flag generic UI patterns.'],['extract-taste','Identify the type and colors in a reference.'],['HyperFrames','Build a video composition in HTML.'],['OpenScreen','Record a walkthrough of a working product.'],['Notion','Organize references and record design decisions.'],['ChatGPT','Draft the brief and revise the rendering code.']]
head('My *design* toolkit',145,67)
let html='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Heidelberg · Design toolkit</title><style>body{background:#171f2b;color:#f1e9dd;max-width:740px;margin:5vh auto;padding:0 6%;font:17px/1.5 system-ui}h1{font:48px Georgia}h2{font:14px monospace;letter-spacing:1px;color:#d8b985;margin-top:3em}a{color:#d8b985;display:block;font:25px Georgia}p{border-top:1px solid #526173;padding:16px 0;margin:0}small{display:block;overflow-wrap:anywhere;color:#b8c5d6}</style><h1>My design toolkit</h1>'
let y=193
rows.forEach(([b,v],i)=>{
let label=({0:'01   /   OPEN SOURCE USED FOR HEIDELBERG',3:'02   /   SAVED IN MY DESIGN HUB FOR OTHER PROJECTS',7:'03   /   WORKSPACE & AI TOOLS'})[i]
if(label){m(label,44,y);html+='<h2>'+label+'</h2>';y+=16}
line(y);t(b,44,y+30,26,h,r,198);t(v,248,y+28,18,s,ink,508);t(urls[i],248,y+53,15,'DM Mono','#b8c5d6',508)
html+='<p><a href="https://'+urls[i]+'">'+b+'</a>'+v+'<small>'+urls[i]+'</small></p>';y+=i===2||i===6?100:72})
line(943,44,712,gold);m('BRE EDITORIAL STUDIO',44,970,ink);m('BONUS   /   08',634,970)
fs.writeFileSync('Heidelberg-Links.html',html)
fs.writeFileSync('edition/Studio-08.png',c.toBuffer('image/png'))}})()
