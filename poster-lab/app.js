(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const M=n=>'img/mine/m'+String(n).padStart(2,'0')+'.webp', S=n=>'img/stu/s'+n+'.webp';

/* hero generative poster */
(function(){
const c=$('#hero'),g=c.getContext('2d'),W=c.width,H=c.height;
const pals=[['#f4efe4','#e0452f','#16161a','#ffd45e'],['#16161a','#ffd45e','#f4efe4','#3aa6c9'],['#1f6f8b','#f4efe4','#e0702f','#16161a'],['#e8c9d4','#16161a','#c2185b','#f4efe4'],['#2e6b3a','#f4efe4','#ffd45e','#16161a']];
let pi=0,tx=.5,ty=.5,x=.5,y=.5,pp=pals[0].map(h=>h);
function mix(a,b,t){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=(v,s)=>(v>>s)&255;let o=0;for(const s of[16,8,0])o=(o<<8)|Math.round(r(pa,s)+(r(pb,s)-r(pa,s))*t);return'#'+o.toString(16).padStart(6,'0')}
let cur=pals[0].slice();
function draw(){
 x+=(tx-x)*.08;y+=(ty-y)*.08;const tgt=pals[pi];cur=cur.map((c,i)=>mix(c,tgt[i],.12));
 g.fillStyle=cur[0];g.fillRect(0,0,W,H);
 g.fillStyle=cur[1];g.beginPath();g.arc(W*.5+(x-.5)*120,H*.4+(y-.5)*80,150+(y-.5)*50,0,7);g.fill();
 g.save();g.translate(W*.5,H*.4);g.rotate((x-.5)*1.6);g.fillStyle=cur[2];g.fillRect(-260,-14+(y-.5)*120,520,28);g.restore();
 g.fillStyle=cur[3];g.beginPath();const tx0=W*.2+(.5-x)*140;g.moveTo(tx0,H*.78);g.lineTo(tx0+130,H*.78);g.lineTo(tx0+65,H*.58+(y-.5)*60);g.closePath();g.fill();
 g.fillStyle=cur[2];g.font='900 84px "Noto Serif TC",serif';g.textBaseline='alphabetic';g.fillText('POSTER',34+(x-.5)*30,H-70);
 g.font='700 14px "JetBrains Mono",monospace';g.fillText('LAB — 70 × 100 CM',36,H-36);
 g.fillRect(36,28,60,4);
 requestAnimationFrame(draw)}
const mv=e=>{const r=c.getBoundingClientRect();const p=e.touches?e.touches[0]:e;tx=Math.min(1,Math.max(0,(p.clientX-r.left)/r.width));ty=Math.min(1,Math.max(0,(p.clientY-r.top)/r.height))};
c.addEventListener('mousemove',mv);c.addEventListener('touchmove',mv,{passive:true});
c.addEventListener('click',()=>{pi=(pi+1)%pals.length});
if(matchMedia('(prefers-reduced-motion:reduce)').matches){x=tx;y=ty}
draw();
})();

/* rail highlight */
const links=$$('#rail a'),secs=links.map(a=>$(a.getAttribute('href')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-40% 0px -55% 0px'});
secs.forEach(s=>s&&io.observe(s));

/* 01 topics */
const topics=[
{k:'水',s:'WATER IS BLOOD',h:'一滴藍色的水，一滴紅色的血，並排放著，只換了顏色。',i:M(26)},
{k:'教育',s:'THE KEY TO THEIR FUTURE',h:'鉛筆、書、鑰匙，合成同一個物件：知識打開未來。',i:M(19)},
{k:'戰爭',s:'BABY DEATH BOOM',h:'奶嘴接在手榴彈上。嬰兒用品與武器，只差一個零件。',i:M(3)},
{k:'網路',s:'The Dislike Scream',h:'吶喊的臉，兩隻眼睛換成倒讚。',i:M(22)},
{k:'自由',s:'失去自由，無法飛翔',h:'玻璃罩下的鳥，身體是一顆大腦。（學生作品）',i:S(2)},
{k:'差異',s:'UNITED BY DIFFERENCE',h:'剪刀要兩片刀刃相反，才剪得動。',i:M(24)}];
const tw=$('#topics');
topics.forEach((t,i)=>{const b=document.createElement('button');b.className='pill';b.textContent=t.k;b.onclick=()=>setT(i);tw.appendChild(b)});
function setT(i){const t=topics[i];$$('.pill',tw).forEach((b,k)=>b.classList.toggle('on',k===i));$('#bSent').textContent=t.s;$('#bHow').textContent=t.h;const im=$('#bImg');im.style.opacity=0;setTimeout(()=>{im.src=t.i;im.style.opacity=1},160)}
setT(0);

/* 02 reactor */
const combos=[
{a:'桌球拍',b:'無限符號',n:'兩個圓形球拍的拍面，連成「∞」：一來一往的對話，沒有終點。',i:M(1)},
{a:'水滴',b:'安全帽',n:'水滴戴上安全帽，水變成需要被保護的人。',i:M(17)},
{a:'地球',b:'拉鍊',n:'地球被拉鍊拉開，拉鍊的另一端長出一棵樹。',i:M(29)},
{a:'擊劍',b:'橄欖枝',n:'劍身變成橄欖枝：比賽的規則，把攻擊換成了接觸。',i:M(28)},
{a:'書本',b:'鳥',n:'一階一階的書頁往上走，最上面變成一隻鳥。',i:M(11)},
{a:'樹',b:'肺',n:'人形的胸口長出一棵樹；樹倒下，呼吸也跟著倒下。',i:M(16)}];
const cw=$('#combos');let ci=0;
combos.forEach((c,i)=>{const b=document.createElement('button');b.className='pill';b.textContent=c.a+' × '+c.b;b.onclick=()=>setC(i);cw.appendChild(b)});
function setC(i){ci=i;const c=combos[i];$$('.pill',cw).forEach((b,k)=>b.classList.toggle('on',k===i));$('#oA').textContent=c.a;$('#oB').textContent=c.b;$('#res').classList.remove('on');$('#reactor').classList.remove('merge');$('#rNote').textContent='按「融合」看結果。'}
$('#go').onclick=()=>{const c=combos[ci],r=$('#res');$('#reactor').classList.add('merge');$('#resImg').src=c.i;setTimeout(()=>{r.classList.remove('flash');void r.offsetWidth;r.classList.add('flash','on');$('#rNote').textContent=c.n},550)};
setC(0);

/* students */
const stu=[
{n:1,t:'We Are All Human',p:['#8e3040','#ecbba0','#f2f2f2','#3c6bd6','#e59ab0'],d:'同一個小人圖示重複幾十次，只靠膚色與細節的差異說話。一個圖示撐起整張海報。',tag:'STATION 03 · 05'},
{n:2,t:'失去自由，無法飛翔',p:['#e35a5d','#f7b1a6','#e9c7b1','#2b2b2b','#4aa3a8'],d:'玻璃罩下的鳥，身體是一顆大腦；罩頂的尖角像一個對話框。紅色底，一句話標語。',tag:'STATION 01 · 02'},
{n:3,t:'See the truth behind your remarks.',p:['#8c8a76','#d8d6c4','#4a4944','#b83a3a','#f0efe6'],d:'牆上的影子是自由女神，本人卻是手持叉子的惡魔：話語背後的真相，藏在影子裡。',tag:'STATION 04'},
{n:4,t:'擁抱不同，發現美。',p:['#5d5d5d','#c7c3bd','#d9b79a','#3b8f9e','#2b2b2b'],d:'把不同的臉切成方塊重新拼貼，主標語放在右下角，留給畫面呼吸。',tag:'STATION 04 · 05'},
{n:5,t:'EYE CAN HUG YOU',p:['#000000','#e9a93a','#e45c8a','#4db7c9','#f2f2f2'],d:'黑底上滿版的眼睛與伸出的手。文字只佔左下角一小塊，把畫面全部讓給圖案。',tag:'STATION 03 · 05'},
{n:6,t:'Fake news is not free speech',p:['#ffffff','#2f6fe0','#e23b3b','#f0b030','#464e7e'],d:'借用社群貼文的版型，裡面是站在講台上的小丑。最後一行字就是結論。',tag:'STATION 01 · 04'},
{n:7,t:'colorful country / The beauty of communion',p:['#ffffff','#2d68c4','#d6342f','#f2c230','#1f9a5a'],d:'旗幟的顏色與圓、三角形幾何拼成滿版圖案，孔雀從中浮出。',tag:'STATION 05'}];
function picker(el,cb){stu.forEach((s,i)=>{const b=document.createElement('button');b.innerHTML='<img alt="" src="'+S(s.n)+'">';b.onclick=()=>{$$('button',el).forEach((x,k)=>x.classList.toggle('on',k===i));cb(i)};el.appendChild(b)});$('button',el).click()}
/* 03 */
picker($('#pick3'),i=>{$('#img3').src=S(stu[i].n);$('#blur').value=0;$('#img3').style.filter='';$('#v3').textContent=0});
$('#blur').oninput=e=>{const v=+e.target.value;$('#img3').style.filter='blur('+v+'px)';$('#v3').textContent=v};
/* 04 */
let gi=0,si4=0;
const guides={'無':'','三分法':'<path d="M33.3 0V100M66.6 0V100M0 33.3H100M0 66.6H100" />','中線':'<path d="M50 0V100M0 50H100"/>','對角線':'<path d="M0 0L100 100M100 0L0 100"/>','黃金比例':'<path d="M38.2 0V100M61.8 0V100M0 38.2H100M0 61.8H100"/>'};
picker($('#pick4'),i=>{si4=i;$('#img4').src=S(stu[i].n);$('#read4').textContent=stu[i].d;draw4()});
function draw4(){const k=Object.keys(guides)[gi];$('#ov').innerHTML=guides[k]?'<g fill="none" stroke="#ffd45e" stroke-width=".7" vector-effect="non-scaling-stroke" style="filter:drop-shadow(0 0 1px #000)">'+guides[k].replace(/<path/g,'<path vector-effect="non-scaling-stroke"')+'</g>':''}
const gw=$('#guides');Object.keys(guides).forEach((k,i)=>{const b=document.createElement('button');b.className='pill'+(i===0?' on':'');b.textContent=k;b.onclick=()=>{gi=i;$$('.pill',gw).forEach((x,j)=>x.classList.toggle('on',j===i));draw4()};gw.appendChild(b)});
/* 05 */
picker($('#pick5'),i=>{$('#img5').src=S(stu[i].n);$('#frame5').style.background='';const sw=$('#sw');sw.innerHTML='';stu[i].p.forEach(h=>{const b=document.createElement('button');b.style.background=h;b.textContent=h;b.onclick=()=>{$('#frame5').style.background=h;try{navigator.clipboard&&navigator.clipboard.writeText(h)}catch(e){}};sw.appendChild(b)})});

/* 06 */
const items=[['尺寸','70 × 100 公分，直式。','大小在一開始就決定，不要最後才放大。'],['兩個版本','印刷用 CMYK 與螢幕用 RGB 各存一份。','檔名標清楚 70X100、CMYK、RGB，免得送錯版。'],['解析度','印刷 300 dpi，螢幕 72 dpi。','兩種用途各出一檔。'],['出血','有些比賽要求留出血，有些不要，各存一版。','看主辦單位規定，檔名標「no blood」。'],['文字','標語拼字與標點逐字檢查。','最小的字，也要在三公尺外能被認出。'],['一句話','閉上眼睛，能不能把這張海報講成一句話？','講不出來，就回到第一站。']];
const ck=$('#check');items.forEach((it,i)=>{const li=document.createElement('li');li.innerHTML='<label><input type="checkbox"><span><b>'+it[0]+'</b>　'+it[1]+'<small>'+it[2]+'</small></span></label>';ck.appendChild(li)});
ck.addEventListener('change',()=>{const n=$$('input:checked',ck).length;$('#barFill').style.width=n/items.length*100+'%';const r=$('#ready');r.textContent=n===items.length?'READY TO PRINT ✓':n+' / '+items.length;r.classList.toggle('ok',n===items.length)});
$('#ready').textContent='0 / '+items.length;

/* wall + lightbox */
const pins=$('#pins'),rots=[-3,2,-1.5,3,-2.5,1.5,-1];
stu.forEach((s,i)=>{const b=document.createElement('button');b.className='pin';b.style.setProperty('--r',rots[i]+'deg');b.innerHTML='<img alt="'+s.t+'" src="'+S(s.n)+'"><span>'+String(i+1).padStart(2,'0')+' / '+s.t+'</span>';b.onclick=()=>openLb(i);pins.appendChild(b)});
const lb=$('#lb');function openLb(i){const s=stu[i];$('#lbImg').src=S(s.n);$('#lbT').textContent=s.t;$('#lbP').textContent=s.d;$('#lbTag').textContent=s.tag;lb.classList.add('on')}
$('#lbx').onclick=()=>lb.classList.remove('on');lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});

/* archive */
const mason=$('#mason');for(let n=1;n<=36;n++){const im=new Image();im.src=M(n);im.alt='';im.loading='lazy';im.draggable=false;im.oncontextmenu=e=>e.preventDefault();mason.appendChild(im)}
})();
