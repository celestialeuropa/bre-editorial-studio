const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
(async()=>{let a={};
for(let n=1;n<=6;n++){
let c=createCanvas(1600,2000),g=c.getContext('2d');g.scale(2,2);
let ink='#F1E9DD',r='#D8B985',gold='#C5A675',p='#171F2B',s='DM Sans',h='Cormorant Garamond';
function rect(x,y,w,b,col){g.fillStyle=col;g.fillRect(x,y,w,b)}
function line(y,x=44,w=712,col='#526173'){rect(x,y,w,1,col)}
function t(v,x,y,z=19,f=s,k=ink,w=712,style=''){g.font=style+' '+z+'px "'+f+'"';g.fillStyle=k;if(g.measureText(v).width>w*1.07)console.log(n,v,g.measureText(v).width,w);g.fillText(v,x,y,w)}
function m(v,x,y,k=r){t(v,x,y,14,'DM Mono',k)}
function head(v,y,z=65,x=44,w=712){for(let [i,b] of v.split('*').entries()){t(b,x,y,z,h,i%2?r:ink,w,i%2?'italic':'');let l=g.measureText(b).width;x+=l;w-=l}}
function img(i,X,Y,W,H,x,y,w){
let ht=Math.round(H*w/W);g.drawImage(a[i],X,Y,W,H,x,y,w,ht);
let im=g.getImageData(x*2,y*2,w*2,ht*2),d=im.data;
for(let j=0;j<d.length;j+=4){
let yy=Y+Math.floor(j/4/(2*w))*H/(2*ht),xx=X+j/4%(2*w)*W/(2*w);
let art=i==6&&yy>=362&&yy<654||i==3&&yy>=375&&yy<669||i==4&&(yy>=382&&yy<676||yy>738&&xx>865)||i==2&&(yy>500&&yy<648||yy>763);
let lum=(d[j]+2*d[j+1]+d[j+2])/4;
if(!art||lum>247){
let z=Math.min(1,(255-lum)/210);
d[j]=23+218*z;d[j+1]=31+202*z;d[j+2]=43+178*z
}
}g.save();g.resetTransform();g.putImageData(im,x*2,y*2);g.restore()}
function para(v,x,y,w,z=19){let b='';g.font=z+'px "'+s+'"';for(let j of v.split(' ')){if(g.measureText(b+' '+j).width>w&&b){t(b,x,y,z,s,ink,w);b='';y+=z*1.32}b+=(b?' ':'')+j}t(b,x,y,z,s,ink,w)}
function hero(i,X,Y,W,H,y){let b=800*H/W;g.drawImage(a[i],X,Y,W,H,0,y,800,b);let q=g.createLinearGradient(0,y,0,y+b);for(let [k,v] of [[0,p],[.17,p+'00'],[.7,p+'00'],[1,p]])q.addColorStop(k,v);rect(0,y-1,800,b+3,q)}function cols(y,arr){let d=712/arr.length;line(y);arr.forEach(([b,v],i)=>{let x=44+i*d+(i?14:0);if(i)rect(x-14,y,1,132,'#526173');t(b,x,y+35,30,h,r,d-24,'italic');para(v,x,y+67,d-26,18)})}
rect(0,0,800,1000,p);line(30,44,712,gold);m('BRE   /   FIELD NOTES',44,54,ink);m('NOTION   ×   DESIGN',329,54);m('HEIDELBERG / 0'+n,616,54,ink);line(66);
line(943,44,712,gold);m('BRE EDITORIAL STUDIO',44,970,ink);m('0'+n+'   /   06',664,970);for(let i=1;i<=6;i++)rect(324+i*19,963,14,3,i==n?r:'#465262');
let pic=async(i,x,y,w)=>{let o=await loadImage('./assets/z'+i+'.jpg');g.drawImage(o,x,y,w,w*o.height/o.width)}
function row(y,b,v,off=268){line(y);t(b,44,y+38,30,h,r,off-56,'italic');para(v,off,y+33,756-off,21)}
function banner(y){a[8]=a[8]||0;hero(8,0,370,1672,562,y)}
let prompts=[
['Choose a reference','Open [gallery] and inspect two designs for [topic]. My reader needs to [task]. Tell me what each layout makes easy to understand. Pick one and explain what you’d leave out.'],
['Test the layout','Use the same copy to sketch a timeline and a side-by-side comparison. Tell me which one makes [decision] easier. Keep the facts and the palette fixed.'],
['Save the revision','I approved [element] for [project]. I rejected [element]. Show me the proposed gallery entry with the preview, source links, reusable prompt and status. Flag anything you couldn’t verify.']]
async function arch(id,x,y,w,src){let o=await loadImage('./assets/z'+id+'.jpg');g.save();g.beginPath();g.arc(x+w/2,y+w/2,w/2,Math.PI,2*Math.PI);g.lineTo(x+w,y+w);g.lineTo(x,y+w);g.closePath();g.clip();g.drawImage(o,...src,x,y,w,w);g.strokeStyle=gold;g.lineWidth=3;g.stroke();g.restore()}
if(n===1){
head('How I teach my agents',157,70);head('to design *with references*',234,67)
await arch(14,44,327,211,[70,40,110,110]);await arch(25,274,268,252,[133,91,119,119]);await arch(35,545,327,211,[256,91,110,110])
m('09   LISBON',88,568);m('20   GRANADA',345,550);m('30   RHINE',602,568)
line(603);head('Inside my *Notion Design Hub*',671,54)
para('I can give an agent three examples I love and still get a design I hate. So I tell it which decision each reference should help it make.',44,723,710,24)
line(848);m('IN THIS GUIDE',44,887);t('Skills   /   Prompts   /   Exact specs   /   Visual review',190,888,21,s,ink,567)}
if(n===2){
head('The *skills* I use',151,69)
para('I separate finding a new direction from reproducing a design I’ve already chosen. Here’s how I’d route three different requests.',44,209,700,23)
for(let [i,[b,v,z]] of [
['design-discovery-lab','“These all look the same.”','Ask for different page structures using the same content. A timeline and a comparison table force different reading paths.'],
['invent-aesthetics','“I want a new visual identity.”','Hold the task constant. Explore the type, illustration style and materials together so I can judge a complete direction.'],
['bre-editorial-studio','“Use my saved references.”','Read my brief, open the relevant Notion gallery and check the project status. Choose one main layout and at most one secondary quality.']].entries()){let y=310+i*204;line(y);m('0'+(i+1)+'   /   '+b,44,y+30);head(v,y+80,37);para(z,44,y+121,700,21)}}
if(n===3){
head('Three *prompts to try*',153,69)
para('Replace the brackets with your brief. Give the agent access to the gallery or attach the reference images.',44,211,711,23)
prompts.forEach(([b,v],i)=>{let y=291+i*215;line(y);t('0'+(i+1),44,y+56,44,h,r,70,'italic');t(b,127,y+52,38,h);para(v,127,y+92,626,21)})
fs.writeFileSync('prompts/briefs.txt',prompts.map(q=>q.join('\n')).join('\n\n'))}
if(n===4){
head('My *anti-AI slop* brief',147,65)
para('Open the original artwork. Name the layout decision you’re borrowing and explain why it fits this reader. Keep the example’s numbers and claims out of my draft.',44,201,708,22)
for(let [i,[id,b,v]] of [[14,'Lisbon Sunshine','Use a grid when readers need to compare parts. Give each part its own diagram. Don’t force eight steps just because Lisbon has eight.'],[35,'Rhine Express','Use a timeline when sequence matters. Show who acted and where the wait happened. Never invent timestamps to fill the page.']].entries()){let x=44+i*365;await pic(id,x+78,310,178);t(b,x,602,35,h,r,345,'italic');para(v,x,645,332,20)}
line(804);m('MY LAST EDIT BEFORE EXPORT',44,838);para('Delete any sentence that could appear in an unrelated guide. Replace it with a decision, an example or a source.',44,880,707,21)}
if(n===5){
head('Exact specs  /  *Amalfi Coast v2*',143,54)
m('FROM MY NOTION GALLERY    /    SOCIAL MEDIA DESIGNS',44,191)
await pic(40,44,235,253)
let y=234;for(let [b,v] of [['Page','1080 × 1350 px. Side margins 62 px. Run a 52 px painted tile strip across the top.'],['Type','Cormorant Garamond Medium at 82 px for headlines and 48 px for subheads. Medium Italic for numerals and emphasis.'],['Body','DM Sans Regular, 31–34 px. Use SemiBold for spaced uppercase labels.'],['Artwork','Paint the coast in gouache. Set lettering separately. Keep the scorecard and checklist free of scenery.']]){line(y,324,432);t(b,324,y+32,31,h,r,430,'italic');para(v,324,y+66,431,19);y+=[150,172,140,160][['Page','Type','Body','Artwork'].indexOf(b)]}
for(let [i,b] of ['#FFFBF2','#101E40','#103FAC','#164194','#8296B5'].entries()){rect(44+i*143,875,135,22,b);m(b,44+i*143,923,ink)}}
if(n===6){
head('Before I save *a new design*',149,59)
para('I ask the agent to render the full set at phone size and flag the first thing it would fix. These are the five checks in my Art Direction & Visual QA page.',44,201,706,22)
for(let [i,[b,v]] of [['Idea','Can I tell what the illustration is explaining without reading the caption?'],['Objects','Do the hands, objects and perspective work together physically?'],['Facts','Check landmarks, geography, flags and lettering against the reference.'],['Medium','Do the light, brushwork and colors belong in the same scene?'],['Phone view','What do I notice first? Can I still read the example without zooming?']].entries())row(310+i*86,'0'+(i+1)+'   '+b,v,249)
line(749);head('What goes back into *Notion*',800,42)
para('Keep approved details fixed. Compare the edit with the original. Save the files in Library, add the preview, prompt and status to the existing gallery, then link one index record.',44,844,707,20)}
fs.writeFileSync('edition/Studio-0'+n+'.png',c.toBuffer('image/png'))}})()
