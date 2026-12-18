/* 商業攝影棚 — interactions */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- reveal + counters ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(n=>io.observe(n));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
  const to=+e.target.dataset.n;let t0=null;const f=t=>{t0=t0||t;const k=Math.min(1,(t-t0)/900);e.target.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.5});
$$('[data-n]').forEach(n=>cio.observe(n));

/* ---------- 01 spotlight ---------- */
const spotImgs=[['hero-cyc.webp','無縫白牆'],['octabox.webp','器材角'],['backdrop.webp','背景紙'],['classzone.webp','教學區']];
const spot=$('#spot'),dim=$('#spotDim'),lit=$('#spotLit'),flash=$('#flash');
const st=$('#spotTabs');
spotImgs.forEach(([src,name],i)=>{const b=el('button','pill'+(i?'':' on'),name);b.onclick=()=>{$$('.pill',st).forEach(x=>x.classList.remove('on'));b.classList.add('on');dim.src=lit.src='img/'+src};st.appendChild(b)});
function setSpot(ev){const r=spot.getBoundingClientRect();const x=ev.clientX-r.left,y=ev.clientY-r.top;
  spot.style.setProperty('--x',x+'px');spot.style.setProperty('--y',y+'px');spot.style.setProperty('--r',Math.max(120,r.width*.17)+'px')}
spot.addEventListener('pointermove',setSpot);
spot.addEventListener('pointerdown',e=>{setSpot(e);flash.classList.remove('go');void flash.offsetWidth;flash.classList.add('go')});
spot.style.setProperty('--x','38%');spot.style.setProperty('--y','48%');spot.style.setProperty('--r','180px');

/* ---------- 02 tour ---------- */
const tours=[
 {k:'器材角',img:'octabox.webp',dots:[
  [69,41,'八角無影罩','150 公分八角柔光罩。把光源變大，光就變軟；內側銀面讓光更集中。'],
  [88,82,'格柵柔光箱','前面加一層蜂巢格柵，光只往前走、不亂漫射，拍人像和產品都能精準控制光的範圍。'],
  [43,76,'背景色紙與紙捲','成捲的色紙和黑白紙，拍靜物時鋪在攝影台上當底，也可以拿來當反光或擋光。'],
  [15,44,'C 型燈架與延伸臂','不鏽鋼 C-Stand 加延伸桿臂，能把燈懸在被攝物正上方，拍俯視靜物很需要。']]},
 {k:'燈架區',img:'gearcorner.webp',dots:[
  [54,55,'閃光棚燈','裝在燈架上的棚燈。搭配觸發器，按下快門時所有燈同步閃光。'],
  [14,56,'反射傘','白色反射傘，把閃燈往傘內打，反彈出柔和、範圍大的光。'],
  [84,74,'燈架收納木箱','各種高度的燈架與腳架分類立在木箱裡，拿取方便，也不會倒。'],
  [86,34,'八角柔光罩','左上角隱約露出的是八角柔光罩，也是人像最常用的主燈配件。']]},
 {k:'背景紙',img:'backdrop.webp',dots:[
  [21,60,'紫色背景紙','一整捲掛在背景架上，需要時往下拉，拍完收回去。換顏色就換氣氛。'],
  [56,60,'藍色背景紙','同一支背景架可同時掛兩種顏色，按需求輪流降下。'],
  [71,40,'升降鏈條','彩色塑膠鏈條用來升降、固定背景紙的高度。']]},
 {k:'腳架堆',img:'stands.webp',dots:[
  [28,34,'三向雲台腳架','相機腳架與雲台。拍靜物、慢速快門和光軌時，相機一動就糊，一定靠它。'],
  [62,30,'燈架','每支燈架上的白色標籤是編號，方便盤點與歸位。'],
  [50,82,'快拆板','藍色的是相機快拆板，換腳架或手持時一扣就卸下。']]}
];
const tt=$('#tourTabs'),tp=$('#tourPhoto'),ti=$('#tourInfo'),timg=$('#tourImg');
let ci=0;
function showTour(i){ci=i;$$('.pill',tt).forEach((b,k)=>b.classList.toggle('on',k===i));tp.src='img/'+tours[i].img;
  $$('.dot',timg).forEach(d=>d.remove());
  tours[i].dots.forEach((d,k)=>{const b=el('button','dot',k+1);b.style.left=d[0]+'%';b.style.top=d[1]+'%';b.onclick=()=>pick(k);timg.appendChild(b)});
  pick(0)}
function pick(k){const d=tours[ci].dots[k];$$('.dot',timg).forEach((x,j)=>x.classList.toggle('on',j===k));
  ti.innerHTML='<div class="tag">'+tours[ci].k+' · '+(k+1)+' / '+tours[ci].dots.length+'</div><h3>'+d[2]+'</h3><p>'+d[3]+'</p>'}
tours.forEach((t,i)=>{const b=el('button','pill',t.k);b.onclick=()=>showTour(i);tt.appendChild(b)});
showTour(0);

/* ---------- 03 before/after ---------- */
(function(){const ba=$('#ba');let drag=false;
 const set=x=>{const r=ba.getBoundingClientRect();let p=Math.max(2,Math.min(98,(x-r.left)/r.width*100));ba.style.setProperty('--p',p+'%')};
 ba.addEventListener('pointerdown',e=>{drag=true;ba.setPointerCapture(e.pointerId);set(e.clientX)});
 ba.addEventListener('pointermove',e=>{if(drag)set(e.clientX)});
 ba.addEventListener('pointerup',()=>drag=false);ba.style.setProperty('--p','55%')})();

/* ---------- 04 lighting lab ---------- */
const cv=$('#bust'),cx=cv.getContext('2d');
const V=(x,y,z)=>({x,y,z});
function len3(x,y,z){return Math.sqrt(x*x+y*y+z*z)}
function sph(x,y,z,cx_,cy_,cz_,r){return len3(x-cx_,y-cy_,z-cz_)-r}
function ell(x,y,z,cx_,cy_,cz_,rx,ry,rz){const px=x-cx_,py=y-cy_,pz=z-cz_;
  const k0=len3(px/rx,py/ry,pz/rz),k1=len3(px/(rx*rx),py/(ry*ry),pz/(rz*rz));return k0*(k0-1)/(k1||1e-6)}
function smin(a,b,k){const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25}
function smax(a,b,k){return -smin(-a,-b,k)}
function scene(x,y,z){
  const ax=Math.abs(x),sx=x<0?-1:1;
  let d=ell(x,y,z,0,.05,0,.78,1.0,.88);
  d=smin(d,sph(ax,y,z,.40,-.12,.62,.26),.22);            // cheeks
  d=smin(d,ell(x,y,z,0,.28,.70,.52,.09,.2),.16);         // brow
  d=smin(d,sph(x,y,z,0,-.10,.86,.14),.12);                // nose bridge
  d=smin(d,sph(x,y,z,0,-.26,.97,.13),.14);               // nose tip
  d=smin(d,ell(x,y,z,0,-.74,.56,.26,.2,.26),.3);                // chin
  d=smin(d,ell(x,y,z,0,-.47,.80,.17,.04,.08),.08);        // lips
  d=smin(d,ell(ax,y,z,.80,0,-.05,.09,.22,.12),.06);       // ears
  const nk=Math.max(len3(x,0,z+.1)-.40,Math.abs(y+1.4)-.6);
  d=smin(d,nk,.18);
  d=smin(d,ell(x,y,z,0,-2.0,-.1,1.7,.55,.7),.25);         // shoulders
  d=smax(d,-sph(ax,y,z,.29,.13,.92,.105),.12);             // eye sockets
  return d}
const caches={},building={};
function buildAsync(W,H,tok,cb){const k=W+'x'+H;if(caches[k])return cb(caches[k]);
  let B=building[k];if(!B){B=building[k]={hit:new Uint8Array(W*H),P:new Float32Array(W*H*3),N:new Float32Array(W*H*3),j:0}}
  const {hit,P,N}=B,xs=1.3,y0=-1.75,y1=1.5;
  (function pass(){if(tok!==gen)return;const t0=performance.now();
    while(B.j<H&&performance.now()-t0<8){const j=B.j;
      for(let i=0;i<W;i++){const x=(i/(W-1)*2-1)*xs,y=y1-(j/(H-1))*(y1-y0);let t=0,ok=false,z=3;
        for(let s=0;s<70;s++){z=3-t;const d=scene(x,y,z);if(d<.0015){ok=true;break}t+=d;if(t>6)break}
        const idx=j*W+i;if(!ok)continue;hit[idx]=1;P[idx*3]=x;P[idx*3+1]=y;P[idx*3+2]=z;
        const e=.004,nx=scene(x+e,y,z)-scene(x-e,y,z),ny=scene(x,y+e,z)-scene(x,y-e,z),nz=scene(x,y,z+e)-scene(x,y,z-e);
        const l=Math.hypot(nx,ny,nz)||1;N[idx*3]=nx/l;N[idx*3+1]=ny/l;N[idx*3+2]=nz/l}
      B.j++}
    if(B.j<H)setTimeout(pass,0);else{caches[k]={W,H,hit,P,N};delete building[k];cb(caches[k])}})()}
let gen=0;
const DEG=Math.PI/180;
function Ldir(az,el){return[Math.sin(az*DEG)*Math.cos(el*DEG),Math.sin(el*DEG),Math.cos(az*DEG)*Math.cos(el*DEG)]}
function shadow(px,py,pz,L,k,steps){let res=1,t=.03;for(let s=0;s<steps;s++){const h=scene(px+L[0]*t,py+L[1]*t,pz+L[2]*t);res=Math.min(res,k*h/t);if(res<.003)return 0;t+=Math.min(Math.max(h,.03),.22);if(t>4)break}return Math.max(0,Math.min(1,res))}
const off=document.createElement('canvas');
const state={az:45,el:45,soft:25,fill:10,fAz:-30,fEl:5,name:'rembrandt'};
function render(W,H,tok,done){buildAsync(W,H,tok,c=>renderWith(c,W,H,tok,done))}
function renderWith(c,W,H,tok,done){const ox=off.getContext('2d');if(off.width!==W)off.width=W;if(off.height!==H)off.height=H;const img=ox.createImageData(W,H),o=img.data;
  const k1=3+Math.pow(1-state.soft/100,2)*60,w=state.soft/100*.45;
  const L1=Ldir(state.az,state.el),L2=Ldir(state.fAz,state.fEl),fi=state.fill/100;
  const steps=W>200?26:18;
  let jj=0;(function pass(){if(tok!==gen)return;const t0=performance.now();
  while(jj<H&&performance.now()-t0<8){const j=jj++;for(let i=0;i<W;i++){const idx=j*W+i,q=idx*4;
    if(!c.hit[idx]){const v=j/H,g=12+v*10,rim=Math.max(0,Math.sin(state.az*DEG))*0+0;
      const dx=(i/W-.5),bg=g+18*Math.exp(-((dx-Math.sin(state.az*DEG)*.35)**2)*6)*Math.max(0,Math.cos(state.el*DEG));
      o[q]=bg;o[q+1]=bg;o[q+2]=bg+2;o[q+3]=255;continue}
    const px=c.P[idx*3],py=c.P[idx*3+1],pz=c.P[idx*3+2],nx=c.N[idx*3],ny=c.N[idx*3+1],nz=c.N[idx*3+2];
    let d1=(nx*L1[0]+ny*L1[1]+nz*L1[2]+w)/(1+w);d1=Math.max(0,d1);
    let s1=d1>0?shadow(px,py,pz,L1,k1,steps):0;
    let d2=0;if(fi>.01){d2=(nx*L2[0]+ny*L2[1]+nz*L2[2]+.25)/1.25;d2=Math.max(0,d2);if(d2>0)d2*=shadow(px,py,pz,L2,Math.max(3,k1*.5),Math.floor(steps*.6))}
    const hx=L1[0],hy=L1[1],hz=L1[2]+1;const hl=Math.hypot(hx,hy,hz)||1;
    const sp=Math.pow(Math.max(0,(nx*hx+ny*hy+nz*hz)/hl),30)*.12*s1;
    const key=d1*s1*1.0,fill=d2*fi*0.9,amb=.03;
    const hairT=Math.max(0,Math.min(1,(py-(.74-Math.max(0,.55-pz)*.95))/.06)),al=1-hairT*.85,spp=sp*(1-hairT*.7);
    let r=al*.84*(amb+key*1.0+fill*.92)+spp,g=al*.78*(amb+key*.97+fill*.96)+spp,b=al*.71*(amb+key*.9+fill*1.0)+spp;
    const tm=x=>{x=x/(1+x*.25);return Math.pow(Math.min(1,x),1/2.2)*255};
    o[q]=tm(r);o[q+1]=tm(g);o[q+2]=tm(b);o[q+3]=255}}
  if(jj<H){setTimeout(pass,0);return}
  ox.putImageData(img,0,0);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(off,0,0,cv.width,cv.height);done&&done()})()}
let pending=0,hq=0;
const HQ=(matchMedia('(pointer:coarse)').matches||innerWidth<700)?[240,300]:[400,500];
function draw(){cancelAnimationFrame(pending);clearTimeout(hq);const tok=++gen;updateMeter();pending=requestAnimationFrame(()=>{render(160,200,tok,()=>{hq=setTimeout(()=>render(HQ[0],HQ[1],tok),140)})})}
function updateMeter(){const f=state.fill/100,st=f>0?Math.log2((1+f*.9)/(f*.9)):null;
  $('#meter').innerHTML='主燈 '+Math.round(state.az)+'° / 高 '+Math.round(state.el)+'°<br>光比 '+(st===null?'無補光':'約 '+st.toFixed(1)+' 級')}

const presets=[
 {id:'passport',n:'證件照',az:45,el:5,soft:85,fill:100,fAz:-45,fEl:5,tag:'ID PHOTO',h:'兩盞等亮，左右對稱',p:'相機與人的視線等高；正前方左右各一盞燈，約 45 度對稱，亮度相同、與相機等高；後方再用一盞燈把背景打亮。畫面不可以有明顯陰影。',how:'作業：證件照（居中、頭正、不靠邊）'},
 {id:'rembrandt',n:'林布蘭光',az:45,el:45,soft:25,fill:10,fAz:-30,fEl:5,tag:'REMBRANDT',h:'暗側臉頰上的小三角',p:'以 17 世紀荷蘭畫家林布蘭命名。受光面的另一側臉頰會出現一塊倒三角形亮區，由臉部陰影與鼻子的陰影共同夾出來。',how:'看點：暗側臉頰有沒有一塊三角形亮部'},
 {id:'split',n:'分割顯瘦光',az:90,el:5,soft:40,fill:0,fAz:-60,fEl:0,tag:'SPLIT',h:'一半亮、一半暗',p:'光從正側面打來，把臉切成明暗兩半，輪廓被收窄，所以有「顯瘦」的效果，戲劇感強。',how:'看點：鼻樑正好是明暗交界線'},
 {id:'loop',n:'環形光',az:35,el:25,soft:55,fill:22,fAz:-35,fEl:15,tag:'LOOP',h:'鼻影小小一撇，不連到臉頰',p:'主光略高於眼睛，與相機約成 30–45 度；對側用反光板補光。鼻子往嘴角留下一小塊陰影，但不能和臉頰的陰影相連，一連起來就變成林布蘭光。三角打燈法就是環形布光，適合鵝蛋臉。',how:'看點：鼻影與臉頰陰影之間有沒有留縫'},
 {id:'butterfly',n:'蝴蝶光',az:0,el:52,soft:55,fill:25,fAz:0,fEl:-28,tag:'BUTTERFLY / PARAMOUNT',h:'鼻子下方的蝴蝶陰影',p:'主燈在鼻頭正上方，在鼻下造出對稱的蝴蝶形陰影，常用來強調高顴骨與美化膚質，也稱派拉蒙光。男性眉骨、顴骨較深，陰影會很重，較少使用。',how:'看點：鼻下陰影左右對稱'},
 {id:'clam',n:'貝殼光',az:0,el:36,soft:88,fill:62,fAz:0,fEl:-30,tag:'CLAMSHELL',h:'上下夾光，陰影被填平',p:'主燈在臉的前上方，下方再放一塊反光板或補光，像貝殼的上下殼把臉夾住，臉部陰影最少，膚質乾淨。講義中也稱鱷魚光、蘋果光。',how:'看點：下巴與眼窩的陰影被補掉'}
];
const pr=$('#presets'),ex=$('#explain');
function apply(p,btn){Object.assign(state,{az:p.az,el:p.el,soft:p.soft,fill:p.fill,fAz:p.fAz,fEl:p.fEl,name:p.id});
  $('#el').value=p.el;$('#soft').value=p.soft;$('#fill').value=p.fill;syncOut();
  $$('.pill',pr).forEach(b=>b.classList.remove('on'));if(btn)btn.classList.add('on');
  ex.innerHTML='<div class="t">'+p.tag+'</div><h3>'+p.n+'：'+p.h+'</h3><p>'+p.p+'</p><div class="how">'+p.how+'</div>';drawTop();draw()}
presets.forEach(p=>{const b=el('button','pill',p.n);b.onclick=()=>apply(p,b);pr.appendChild(b)});
function syncOut(){$('#elO').textContent=Math.round(state.el)+'°';$('#softO').textContent=Math.round(state.soft);$('#fillO').textContent=Math.round(state.fill)+'%'}
$('#el').oninput=e=>{state.el=+e.target.value;unmark();syncOut();drawTop();draw()};
$('#soft').oninput=e=>{state.soft=+e.target.value;unmark();syncOut();draw()};
$('#fill').oninput=e=>{state.fill=+e.target.value;unmark();syncOut();draw()};
function unmark(){$$('.pill',pr).forEach(b=>b.classList.remove('on'))}
/* top view */
const tv=$('#topv');
function drawTop(){const R=62,a=state.az*DEG,kx=Math.sin(a)*R,ky=Math.cos(a)*R*-1;const fa=state.fAz*DEG,fx=Math.sin(fa)*R,fy=-Math.cos(fa)*R;
  tv.innerHTML='<circle r="'+R+'" fill="none" stroke="#33343b" stroke-dasharray="3 4"/><circle r="22" fill="#2b2c33" stroke="#555"/><path d="M-5 -20 L0 -32 L5 -20" fill="#888"/>'
  +'<g transform="translate(0 78)"><rect x="-10" y="-6" width="20" height="12" rx="2" fill="#666"/><circle r="4" fill="#222"/></g>'
  +(state.fill>1?'<g opacity="'+(0.35+state.fill/200)+'"><line x1="0" y1="0" x2="'+fx+'" y2="'+fy+'" stroke="#8fb8ff" stroke-width="1" stroke-dasharray="2 3"/><circle cx="'+fx+'" cy="'+fy+'" r="7" fill="#8fb8ff"/></g>':'')
  +'<line x1="0" y1="0" x2="'+kx+'" y2="'+ky+'" stroke="#ffd45e" stroke-width="1.5"/><circle id="keyDot" cx="'+kx+'" cy="'+ky+'" r="10" fill="#ffd45e" stroke="#fff" stroke-width="2" style="cursor:grab"/>'}
(function(){let drag=false;const mv=e=>{const r=tv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*170-85,y=(e.clientY-r.top)/r.height*170-85;
   let a=Math.atan2(x,-y)/DEG;a=Math.max(-100,Math.min(100,a));state.az=a;
   if(Math.abs(state.fAz)>0.1||state.name==='passport'){state.fAz=-a*.8}
   unmark();drawTop();draw()};
 tv.addEventListener('pointerdown',e=>{drag=true;tv.setPointerCapture(e.pointerId);mv(e)});
 tv.addEventListener('pointermove',e=>{if(drag)mv(e)});tv.addEventListener('pointerup',()=>drag=false)})();
apply(presets[1],$$('.pill',pr)[1]);

/* ---------- 05 assignment demos ---------- */
const works=[
 {k:'手錶',tag:'WATCH',draw:'watch',items:[['構圖優美',1],['色調／色溫準確',1],['要有高光',1],['錶盤資訊清楚',1],['要有漸變（白→灰→黑）',1],['手錶乾淨無塵',1]],fine:'關鍵：用大面積柔光做漸變背景，再補一條硬邊光把錶殼的金屬邊緣勾出來。'},
 {k:'飲料',tag:'BEVERAGE',draw:'bottle',items:[['直幅',1],['色調／色溫準確',1],['標籤明亮清晰',1],['瓶罐邊緣乾淨硬朗',1],['要有漸變（白→灰→黑）',1],['瓶罐乾淨無塵',1]],fine:'關鍵：瓶身左右各放一條長條柔光箱，邊緣就會出現兩道乾淨的硬邊亮線。'},
 {k:'鞋子',tag:'SHOE',draw:'shoe',items:[['橫幅',1],['色調／色溫準確',1],['LOGO 明亮清晰',1],['鞋下有影子',1],['鞋帶飄浮空中',1],['鞋帶有創意',1]],fine:'關鍵：鞋帶多半靠細線或手持再後製拿掉，這是光影及創意構圖的重點課。'},
 {k:'高速快門',tag:'FREEZE',draw:'freeze',items:[['橫幅',1],['色調／色溫準確',1],['人須離地',0],['人須拋擲物件',0],['人及物件不可模糊',1],['人臉清晰可見',0]],fine:'此圖以「杯子丟水」示意凍結：只有人物版的三項在這張圖不適用。關鍵：閃燈閃光時間極短，才能把水珠凍住。'},
 {k:'慢速快門',tag:'LIGHT PAINTING',draw:'trail',items:[['快門 20 秒以上',1],['色調／色溫準確',1],['主體不可晃動',0],['背景全黑',1],['有清楚光軌',1],['光軌構圖優美',1]],fine:'關鍵：腳架固定相機、關燈，光源在空中「畫」出軌跡。按下方按鈕重播曝光過程。'}
];
const wt=$('#workTabs'),art=$('#art'),chk=$('#check');
let anim=0;
const arts={
 bottle:()=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs>
  <linearGradient id="bgb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2f2f2"/><stop offset=".45" stop-color="#7d7f84"/><stop offset="1" stop-color="#050506"/></linearGradient>
  <linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#0b2a1c"/><stop offset=".5" stop-color="#103c28"/><stop offset="1" stop-color="#06180f"/></linearGradient>
  <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="bc"><path d="M178 38h44v38c0 14 22 22 22 46v132c0 10-8 16-18 16h-52c-10 0-18-6-18-16V122c0-24 22-32 22-46z"/></clipPath></defs>
  <rect width="400" height="300" fill="url(#bgb)"/>
  <rect y="268" width="400" height="32" fill="#000" opacity=".35"/>
  <g transform="translate(0 536) scale(1 -1)" opacity=".18"><path d="M178 38h44v38c0 14 22 22 22 46v132c0 10-8 16-18 16h-52c-10 0-18-6-18-16V122c0-24 22-32 22-46z" fill="#0f3a26"/></g>
  <path d="M178 38h44v38c0 14 22 22 22 46v132c0 10-8 16-18 16h-52c-10 0-18-6-18-16V122c0-24 22-32 22-46z" fill="url(#gl)"/>
  <g clip-path="url(#bc)"><rect x="150" y="30" width="7" height="260" fill="#fff" opacity=".92"/><rect x="243" y="30" width="7" height="260" fill="#fff" opacity=".85"/><rect x="165" y="30" width="3" height="260" fill="#fff" opacity=".25"/>
   <rect x="150" y="150" width="100" height="88" fill="#f6f3e8"/><rect x="150" y="150" width="100" height="6" fill="#c63a2c"/><rect x="150" y="232" width="100" height="6" fill="#c63a2c"/>
   <text x="200" y="197" text-anchor="middle" font-family="Noto Serif TC,serif" font-weight="900" font-size="26" fill="#12372a">SODA</text><text x="200" y="215" text-anchor="middle" font-family="Noto Sans TC,sans-serif" font-size="9" letter-spacing="3" fill="#12372a">SPARKLING</text>
   <path d="M165 40h70v90h-70z" fill="url(#fl)" opacity=".25"/></g>
  <rect x="177" y="28" width="46" height="14" rx="3" fill="#c9ccd1"/><rect x="177" y="28" width="46" height="4" rx="2" fill="#fff" opacity=".8"/>
  <ellipse cx="200" cy="274" rx="60" ry="5" fill="#000" opacity=".55"/></svg>`,
 watch:()=>{let ticks='';for(let i=0;i<60;i++){const a=i*6*DEG,big=i%5===0,r1=big?64:70,r2=76;ticks+=`<line x1="${200+Math.sin(a)*r1}" y1="${150-Math.cos(a)*r1}" x2="${200+Math.sin(a)*r2}" y2="${150-Math.cos(a)*r2}" stroke="${big?'#f4efe2':'#8a8d92'}" stroke-width="${big?3:1}"/>`}
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs>
  <linearGradient id="bgw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset=".4" stop-color="#8b8d92"/><stop offset="1" stop-color="#040405"/></linearGradient>
  <linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#9ba0a8"/><stop offset=".55" stop-color="#e9ebee"/><stop offset=".8" stop-color="#555a62"/><stop offset="1" stop-color="#cfd2d6"/></linearGradient>
  <radialGradient id="dl" cx=".35" cy=".3"><stop offset="0" stop-color="#1d2a38"/><stop offset="1" stop-color="#070b10"/></radialGradient></defs>
  <rect width="400" height="300" fill="url(#bgw)"/>
  <rect x="172" y="-10" width="56" height="75" rx="10" fill="#1a1a1d"/><rect x="172" y="235" width="56" height="75" rx="10" fill="#141417"/>
  <circle cx="200" cy="150" r="100" fill="#000" opacity=".35" transform="translate(6 10)"/>
  <circle cx="200" cy="150" r="96" fill="url(#mt)"/><circle cx="200" cy="150" r="86" fill="#c9ccd1"/><circle cx="200" cy="150" r="82" fill="url(#dl)"/>
  ${ticks}
  <text x="200" y="192" text-anchor="middle" font-family="Noto Serif TC,serif" font-size="9" letter-spacing="3" fill="#f4efe2">AUTOMATIC</text>
  <rect x="226" y="143" width="22" height="14" fill="#f4efe2" rx="1"/><text x="237" y="154" text-anchor="middle" font-size="10" font-family="Noto Sans TC" fill="#111" font-weight="700">18</text>
  <g stroke="#f4efe2" stroke-linecap="round"><line x1="200" y1="150" x2="168" y2="118" stroke-width="6"/><line x1="200" y1="150" x2="236" y2="108" stroke-width="4"/></g><line x1="200" y1="162" x2="200" y2="86" stroke="#e0702f" stroke-width="1.5"/><circle cx="200" cy="150" r="5" fill="#e9ebee"/>
  <path d="M130 112a82 82 0 0 1 80-50" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  <path d="M128 100l8-6 6 8-8 6z" fill="#fff" opacity=".8"/><circle cx="302" cy="150" r="0"/><rect x="292" y="142" width="14" height="16" rx="3" fill="url(#mt)"/></svg>`},
 shoe:()=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs>
  <linearGradient id="bgs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f1f1"/><stop offset=".5" stop-color="#8c8e93"/><stop offset="1" stop-color="#0a0a0b"/></linearGradient>
  <linearGradient id="up" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a4a"/><stop offset="1" stop-color="#c5301a"/></linearGradient>
  <filter id="bl"><feGaussianBlur stdDeviation="6"/></filter></defs>
  <rect width="400" height="300" fill="url(#bgs)"/>
  <ellipse cx="205" cy="252" rx="130" ry="11" fill="#000" opacity=".55" filter="url(#bl)"/>
  <path d="M62 232c0-8 6-12 14-12h238c28 0 36 6 36 14 0 10-14 14-34 14H88c-18 0-26-6-26-16z" fill="#f7f7f4"/>
  <path d="M62 224h288l-2 8H64z" fill="#d7d7d0"/>
  <path d="M70 220v-52c0-10 6-18 20-20l52-12c14-4 20-14 28-22 8-8 20-8 28-2l30 22c38 6 70 30 90 70 4 8 2 16-6 16z" fill="url(#up)"/>
  <path d="M286 190c30 4 52 14 60 28H252c22-4 32-14 34-28z" fill="#fff" opacity=".92"/>
  <path d="M84 168c14 14 44 24 80 20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
  <path d="M150 136l30-6 14 20-30 8z" fill="#e24c30"/>
  <text x="130" y="206" font-family="Noto Sans TC" font-weight="700" font-size="14" fill="#fff" letter-spacing="2">STRIDE</text>
  <path d="M176 134c10-34 30-60 60-74M196 138c16-30 40-46 70-52M184 142c-6-30-4-56 10-78" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <path d="M176 134c10-34 30-60 60-74M196 138c16-30 40-46 70-52" fill="none" stroke="#f0c040" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1 9" opacity=".8"/>
  <rect x="232" y="54" width="14" height="8" rx="3" fill="#fff" transform="rotate(-30 232 54)"/><rect x="264" y="80" width="14" height="8" rx="3" fill="#fff" transform="rotate(-18 264 80)"/><rect x="186" y="58" width="14" height="8" rx="3" fill="#fff" transform="rotate(60 186 58)"/></svg>`,
 freeze:()=>{let s='',seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  for(let i=0;i<70;i++){const t=i/69,x=70+t*260,y=210-Math.sin(t*Math.PI)*130+Math.sin(i*1.7)*10*rnd();const r=2+rnd()*5*(1-Math.abs(t-.5));
   s+=`<circle cx="${x+(rnd()-.5)*40}" cy="${y+(rnd()-.5)*34}" r="${r}" fill="url(#dr)"/>`}
  for(let i=0;i<24;i++){s+=`<circle cx="${70+rnd()*270}" cy="${70+rnd()*150}" r="${1+rnd()*1.6}" fill="#cfe9ff" opacity=".8"/>`}
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs>
  <radialGradient id="bgf" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#2a3a4c"/><stop offset="1" stop-color="#05070a"/></radialGradient>
  <radialGradient id="dr" cx=".32" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#9fd2ff" stop-opacity=".75"/><stop offset="1" stop-color="#3a78b5" stop-opacity=".5"/></radialGradient></defs>
  <rect width="400" height="300" fill="url(#bgf)"/>
  <path d="M50 262h300" stroke="#1a2430" stroke-width="2"/>
  <path d="M312 230l8 34h32l8-34z" fill="#b8d8ff" opacity=".18" stroke="#cfe6ff" stroke-width="1.5" transform="translate(-290 0)"/>
  <path d="M40 210q10-32 70-40q80-10 150 20" fill="none" stroke="#9fd2ff" stroke-width="10" stroke-linecap="round" opacity=".28"/>
  ${s}
  <path d="M40 226h-6l-8 36h52l-8-36z" fill="#b8d8ff" opacity=".22" stroke="#e7f3ff"/><ellipse cx="55" cy="266" rx="32" ry="4" fill="#000" opacity=".5"/></svg>`},
 trail:()=>`<canvas id="trail" width="800" height="600"></canvas><div class="tagline" id="trailT"></div>`
};
function drawWork(i){const w=works[i];cancelAnimationFrame(anim);
  art.innerHTML=arts[w.draw]()+(w.draw==='trail'?'':'<div class="tagline">網頁繪製示意 · '+w.tag+'</div>');
  chk.innerHTML='<div class="tg">'+w.tag+'</div><h3>'+w.k+'：驗收條件</h3><ul>'+w.items.map(x=>'<li data-ok="'+x[1]+'"><i>'+(x[1]?'✓':'–')+'</i>'+x[0]+(x[1]?'':'（此圖不適用）')+'</li>').join('')+'</ul><div class="fine">'+w.fine+'</div>'+(w.draw==='trail'?'<button class="pill" id="replay" style="margin-top:12px">▶ 重播 25 秒曝光</button>':'');
  $$('li',chk).forEach((li,k)=>setTimeout(()=>li.classList.add('ok'),reduce?0:180+k*170));
  if(w.draw==='trail'){initTrail();$('#replay').onclick=initTrail}}
function initTrail(){const c=$('#trail'),g=c.getContext('2d'),T=$('#trailT');cancelAnimationFrame(anim);
  g.fillStyle='#000';g.fillRect(0,0,800,600);g.globalCompositeOperation='lighter';
  const N=1500;let n=0;const col=t=>`hsl(${(190+t*170)%360} 100% ${55+20*Math.sin(t*20)}%)`;
  const pt=t=>{const a=t*Math.PI*2*7,R=60+t*210,x=400+Math.cos(a)*R*(1+.18*Math.sin(t*40)),y=300+Math.sin(a)*R*.78;return[x,y]};
  const t0=performance.now();
  (function step(now){const done=Math.min(N,Math.floor(((now||t0)-t0)/(reduce?1:3600)*N)+(reduce?N:0));
    while(n<done){const t=n/N,[x,y]=pt(t),[x2,y2]=pt((n+1)/N);
      g.strokeStyle=col(t);g.lineWidth=9;g.globalAlpha=.07;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();
      g.lineWidth=3;g.globalAlpha=.55;g.stroke();g.lineWidth=1;g.globalAlpha=1;g.strokeStyle='#fff';g.stroke();n++}
    T.textContent='快門 '+Math.min(25,Math.round(n/N*25))+' s · ISO 100 · f/8 · 腳架固定';
    if(n<N)anim=requestAnimationFrame(step)})(t0)}
works.forEach((w,i)=>{const b=el('button','pill'+(i?'':' on'),w.k);b.onclick=()=>{$$('.pill',wt).forEach(x=>x.classList.remove('on'));b.classList.add('on');drawWork(i)};wt.appendChild(b)});
drawWork(0);

/* ---------- 06 course ---------- */
const weeks=[['1','課程介紹'],['2','商業攝影的規劃與設置'],['3','燈光與佈光'],['5','拍攝設置／三角打燈法'],['6','人像：同學'],['7','期中作品拍攝'],['9','期中作品補拍（繳交相片）'],['10','打燈法：光比'],['12','靜物：身上的裝飾物'],['13','瓶罐：飲料'],['14','光影及創意構圖：鞋子'],['15','快門運用：動作凝結或慢速快門'],['16','期末作品拍攝：靜物與瓶罐'],['17','期末作品拍攝：光影與快門運用']];
const cols=['#1f6f8b','#e0702f','#6a4c93','#2e8b57','#c0392b','#b8860b'];
const cg=$('#courseGrid');weeks.forEach((w,i)=>{const d=el('div','wk','<small>WEEK '+w[0]+'</small><b>'+w[1]+'</b>');d.style.setProperty('--c',cols[i%cols.length]);cg.appendChild(d)});

/* ---------- 07 gear ---------- */
const gh=$('#gearHero');[['honeycomb','蜂巢格柵'],['dish','雷達罩'],['barn','四葉遮片'],['rocket','Rocket 閃燈電源'],['meter','測光表'],['snoot','聚光筒'],['shark','Shark 300 閃燈'],['spot','聚光投射器']].forEach(([f,n])=>{const fg=el('figure','','<img loading="lazy" src="img/gear-'+f+'.webp" alt="'+n+'"><figcaption>'+n+'</figcaption>');gh.appendChild(fg)});
const gear=[
 ['flash','FOMEX E-600 閃光棚燈',8,'2023、2024','全鋁合金外殼，閃燈功率 600W，1/64 出力調整，1.2 秒全光回電。'],
 ['flash','FOMEX E-600 閃光棚燈（早期批次）',2,'2015','600W，模擬燈 250W 可調，色溫約 5500K。'],
 ['flash','Keystone Shark-300 閃光棚燈',1,'2015','300W，模擬燈 100W，色溫約 5600K。'],
 ['flash','閃光燈 G-400',1,'2007',''],
 ['flash','Lowel D2-94 聚焦燈組',4,'2011','直立式可伸縮高低聚焦持續燈，500W × 4，附攜行箱。'],
 ['flash','COMPAC 200C LED 補光燈',2,'2024','200W，亮度 4751 lux。'],
 ['flash','聚光投射器 AFE415',1,'2012','FALCON EYES，光學聚光投射器。'],
 ['mod','八角無影罩 150cm',1,'2005','LBO150S，大面積柔光。'],
 ['mod','雷達罩',1,'2015','Keystone 41cm。'],
 ['mod','蜂巢濾片組／四葉遮片',1,'2015','Mettle，控制光的方向與範圍。'],
 ['stand','KUPO CS-40M C 型燈架',2,'2008、2015','不鏽鋼 C-Stand。'],
 ['stand','中型延伸二節燈架 FELB-36M',1,'2015',''],
 ['stand','氣壓式燈架 SLS-LS96HAB',1,'2008',''],
 ['stand','延伸桿臂 C-Boom 640M',1,'2015','把燈懸在被攝物上方。'],
 ['stand','TERIS TCE-CF PLUS 腳架',2,'2024','最大承重 7kg，俯仰角度 −75°／＋90°，附水平儀。'],
 ['stand','攝影棚相機座架 RECAL',1,'2006',''],
 ['meter','SEKONIC L-398A 測光表',2,'2023','入射式與反射式測光。'],
 ['meter','電子測光錶 POLARIS',1,'2003',''],
 ['trig','NiceFoto AC 閃燈觸發器',6,'2023','適用 Canon／Nikon，同步速度最高 1/320s，距離達 100m。'],
 ['table','FALCON EYES AFE203 攝影台',1,'2012','可升降，台面 100×200cm Plastic Board。'],
 ['table','迷你摺疊式攝影台 TOKINA FST-1',1,'2007',''],
 ['table','攝影檯 Tred7373',1,'2005',''],
 ['class','APPLE iMac 21.5 吋',1,'2010','教學與看圖用。'],
 ['class','投影銀幕 70"×70"',1,'2006',''],
 ['class','折合桌 H 型',5,'2005','拍靜物或當工作桌。'],
 ['class','塑鋼折疊椅',17,'2005','']
];
const cats=[['all','全部'],['flash','燈具'],['mod','控光配件'],['stand','燈架與腳架'],['meter','測光'],['trig','觸發器'],['table','攝影台'],['class','教學設備']];
const gt=$('#gearTabs'),gl=$('#gearList');
function showGear(c){$$('.pill',gt).forEach((b,i)=>b.classList.toggle('on',cats[i][0]===c));gl.innerHTML='';gear.filter(g=>c==='all'||g[0]===c).forEach(g=>gl.appendChild(el('div','g','<div class="top"><b>'+g[1]+'</b><span class="n">×'+g[2]+'</span></div>'+(g[4]?'<p>'+g[4]+'</p>':'')+'<div class="y">購置 '+g[3]+'</div>')))}
cats.forEach(([k,n])=>{const b=el('button','pill',n);b.onclick=()=>showGear(k);gt.appendChild(b)});showGear('all');


/* case: real shoot series */
{
const cats=[
{k:'全貌平拍',d:'先把所有東西擺進同一個畫面，交代這組商品有什麼。',f:['c01','c02','c03']},
{k:'包裝外觀',d:'盒面與紙質是設計的重點，用低角度與斜角讓版面反光、露出質感。',f:['c04','c05','c06','c07','c08']},
{k:'開箱',d:'打開之後的層次：上層、抽屜、配件，擺出被打開的順序。',f:['c09','c10','c11','c12']},
{k:'情境擺設',d:'把單品放進場景，用方向性的光拉出長影，畫面才有故事。',f:['c13','c14','c15','c16','c17','c18','c19','c20']},
{k:'單品細節',d:'最後逐一貼近拍：材質、刻字、排列，背景分別用黑與白。',f:['c21','c22','c23','c24','c25']}];
const tabs=$('#caseTabs'),im=$('#caseImg'),cnt=$('#caseCount'),tag=$('#caseTag'),ttl=$('#caseTitle'),dsc=$('#caseDesc'),strip=$('#caseStrip');
if(!tabs)return;
let ci=0,ii=0;
cats.forEach((c,i)=>{const b=document.createElement('button');b.className='pill';b.textContent=(i+1)+' '+c.k;b.onclick=()=>{ci=i;ii=0;cDraw()};tabs.appendChild(b)});
function cDraw(){const c=cats[ci];
 $$('.pill',tabs).forEach((b,k)=>b.classList.toggle('on',k===ci));
 tag.textContent='STEP '+(ci+1)+' / '+cats.length;ttl.textContent=c.k;dsc.textContent=c.d;
 strip.innerHTML='';c.f.forEach((f,k)=>{const b=document.createElement('button');b.setAttribute('aria-label','第'+(k+1)+'張');const t=document.createElement('img');t.src='img/case/'+f+'.webp';t.alt='';t.loading='lazy';b.appendChild(t);b.onclick=()=>{ii=k;cShow()};strip.appendChild(b)});
 cShow()}
function cShow(){const c=cats[ci];im.style.opacity=.2;const n=new Image();n.onload=()=>{im.src=n.src;im.style.opacity=1};n.src='img/case/'+c.f[ii]+'.webp';
 cnt.textContent=(ii+1)+' / '+c.f.length;$$('button',strip).forEach((b,k)=>b.classList.toggle('on',k===ii))}
function cStep(d){const c=cats[ci];ii+=d;if(ii>=c.f.length){ci=(ci+1)%cats.length;ii=0;cDraw();return}if(ii<0){ci=(ci+cats.length-1)%cats.length;ii=cats[ci].f.length-1;cDraw();return}cShow()}
$('#cPrev').onclick=()=>cStep(-1);$('#cNext').onclick=()=>cStep(1);
cDraw();
}
})();
