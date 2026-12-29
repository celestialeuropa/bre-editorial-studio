const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
(async()=>{let a={};
for(let n=7;n<=7;n++){
let c=createCanvas(1600,2000),g=c.getContext('2d');g.scale(2,2);
let ink='#F1E9DD',r='#D8B985',gold='#C5A675',p='#171F2B',s='DM Sans',h='Cormorant Garamond';
function rect(x,y,w,b,col){g.fillStyle=col;g.fillRect(x,y,w,b)}
function line(y,x=44,w=712,col='#526173'){rect(x,y,w,1,col)}
function t(v,x,y,z=19,f=s,k=ink,w=712,style=''){g.font=style+' '+z+'px "'+f+'"';g.fillStyle=k;if(g.measureText(v).width>w*1.07)console.log(n,v,g.measureText(v).width,w);g.fillText(v,x,y,w)}
function m(v,x,y,k=r){t(v,x,y,14,'DM Mono',k)}
function head(v,y,z=65,x=44,w=712){for(let [i,b] of v.split('*').entries()){t(b,x,y,z,h,i%2?r:ink,w,i%2?'italic':'');let l=g.measureText(b).width;x+=l;w-=l}}
function para(v,x,y,w,z=19){let b='';g.font=z+'px "'+s+'"';for(let j of v.split(' ')){if(g.measureText(b+' '+j).width>w&&b){t(b,x,y,z,s,ink,w);b='';y+=z*1.32}b+=(b?' ':'')+j}t(b,x,y,z,s,ink,w)}
rect(0,0,800,1000,p);line(30,44,712,gold);m('BRE   /   FIELD NOTES',44,54,ink);m('NOTION   ×   DESIGN',329,54);m('HEIDELBERG / 0'+n,616,54,ink);line(66);
head('The *Heidelberg* prompt',150,65)
m('RECONSTRUCTED FROM THE SIX FINISHED PAGES AND THEIR CODE',44,195)
let sections=[
['Brief','Create six 1600 × 2000 PNGs for X about how I use my Notion Design Hub with AI agents. Write in first person. Assume readers already know how to connect Notion. Exclude all private content and navigation.'],
['References','Open Social Media designs, the Production Playbook and Art Direction & Visual QA. Inspect the artwork. Use my saved specs exactly. Label new prompts and never invent evidence or approval.'],
['Art direction','Use midnight #171F2B, ivory #F1E9DD and champagne #D8B985. Set headlines in Cormorant Garamond with selective italics, body in DM Sans and labels in DM Mono. Use 88 px side margins and fine rules.'],
['Sequence','Open with three arches from Lisbon, Granada and Rhine. Then show my three skills, three prompts to try, an anti-slop comparison of Lisbon and Rhine, exact Amalfi Coast v2 specs and my five visual checks.'],
['Final pass','Explain how to save files, add the preview and prompt to the gallery and link one index record. Render at phone size. Fix clipping and preserve approved details. Export the prompts as plain text too.']]
sections.forEach(([b,v],i)=>{let y=228+i*141;line(y);t(b,44,y+36,29,h,r,160,'italic');para(v,220,y+33,536,19)})
line(943,44,712,gold);m('BRE EDITORIAL STUDIO',44,970,ink);m('BONUS   /   07',634,970)
fs.writeFileSync('prompts/heidelberg.txt','HEIDELBERG  /  RECONSTRUCTED PRODUCTION PROMPT\n\n'+sections.map(([b,v])=>b.toUpperCase()+'\n'+v).join('\n\n'))
fs.writeFileSync('edition/Studio-07.png',c.toBuffer('image/png'))}})()
