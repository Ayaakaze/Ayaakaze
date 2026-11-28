const $=i=>document.getElementById(i),cv=$('cv'),st=$('st'),mx=document.createElement('canvas').getContext('2d'),dlg=$('dg'),P=new Map();
let x=cv.getContext('2d'),W=1080,H=1080,Z=1,PX=0,PY=0,hand=0,LY=[],S=new Set(),pr=null,gd=[],drag=null,g=null,pan=null,hist=[],hi=-1,N=0,PP=null,CP=null,pd=null,tp=null;
const bg={m:'p',p:'#ffffff',k:null,bl:0,br:100,co:100,sa:100,gr:0,se:0,hu:0,rt:0,sc:100,vg:0,nz:0,pt:'none',pa:30,ps:36,pr:45,pc:'#000000'},IM={},IE={};
const TD={tx:'Teks',fo:'Space Grotesk',z:120,b:1,i:0,al:'center',ls:0,lh:1.2,pd:0,col:'#000000'},SD={col:'#ff6b9d',sc:'#000000',sw:0,pn:6,pi:50,ps:7};
const FX={rx:0,ry:0,o:1,fh:0,fv:0,sw:0,shb:0,shx:0,shy:0,ib:0,ix:0,iy:0,em:0,ex:0,tt:'none',to:.4};
const FN=['Space Grotesk','Archivo Black','Playfair Display','Bebas Neue','Pacifico','Caveat','Georgia','Courier New','Impact'];
const PAL=['#000000','#ffffff','#ff6b9d','#ffe14d','#4dd2ff','#b6ff4d','#c6a6ff','#ff2e7a','#ff9f1c','#2ec4b6','#3a86ff','#8338ec','#ef233c','#06d6a0','#ffd166','#118ab2','#073b4c','#f4a261','#e76f51','#264653','#8d99ae','#edf2f4','#6d6875','#b5838d','#e5989b','#ffb4a2','#a7c957','#386641','#bc4749','#f2e8cf','#6a994e','#bde0fe','#a2d2ff','#cdb4db','#ffc8dd','#7f5539'];
const SHP=['rect','rrect','circle','tri','diamond','star','heart','hex','pent','cross','arrow','line','trap','para','oct','star6','chev','pill','ring','frame','polaroid','ticket','tag','shield'],ELM=['burst','sparkle','bolt','bubble','drop','seal','gear','cloud','moon','leaf','ribbon','star8'],MKS=['circle','rrect','heart','star','hex','diamond','tri','pent','burst','oct','shield','leaf','moon','cloud','flower','star4','scal','pin','egg','lens'];

const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},cl=c=>{const n=mk(c.width,c.height);n.getContext('2d').drawImage(c,0,0);return n},jc=o=>JSON.parse(JSON.stringify(o));
const cL=()=>LY.find(l=>l.id==pr);
const tg=o=>o=='bg'?bg:o=='D'?D:o=='G'?CG.p:o=='pp'?PP&&PP.es:o=='T'?(cL()&&cL().t=='text'?cL():TD):o=='H'?(cL()&&cL().t=='shape'?cL():SD):cL();
const hyp=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),rnd=()=>Math.random().toString(36).slice(2);
const toast=t=>{const e=$('ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
const rd=f=>new Promise(r=>{const a=new FileReader();a.onload=()=>r(a.result);a.readAsDataURL(f)});
const dec=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
const dlf=async(b,n)=>{if(typeof claude!='undefined'){try{const d=await claude.use('downloads');if(!d)return toast('Simpan tidak tersedia di tampilan ini');await d.save({filename:n,data:b});toast('Tersimpan')}catch(e){if(!e||e.code!='declined')toast('Gagal menyimpan')}return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click()};
const mkL=o=>({id:++N,x:W/2,y:H/2,s:1,r:0,vi:1,lk:0,col:'#ff6b9d',sc:'#000000',shc:'#000000',ic:'#000000',ec:'#000000',ea:45,mk:'',...FX,...o});
const cssP=p=>typeof p=='string'?p:`${p.g=='rad'?'radial-gradient(circle':`linear-gradient(${(p.a||0)+90}deg`},${p.s.map(s=>`${s[1]} ${s[0]*100}%`).join(',')})`;
function pnt(c,p,w,h){if(typeof p=='string')return p;const a=(p.a||0)*Math.PI/180,r=Math.hypot(w,h)/2||1,q=p.g=='rad'?c.createRadialGradient(0,0,0,0,0,r):c.createLinearGradient(-Math.cos(a)*r,-Math.sin(a)*r,Math.cos(a)*r,Math.sin(a)*r);p.s.forEach(s=>q.addColorStop(Math.min(1,Math.max(0,s[0])),s[1]));return q}
const fnt=L=>`${L.i?'italic ':''}${L.b?700:400} ${L.z}px "${L.fo}",sans-serif`;
function path(c,k,w,h){c.beginPath();const a=w/2,b=h/2,pl=n=>{for(let i=0;i<n;i++){const t=i*2*Math.PI/n-Math.PI/2;c[i?'lineTo':'moveTo'](Math.cos(t)*a,Math.sin(t)*b)}},pg=v=>v.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));
 if(k=='circle')c.ellipse(0,0,a,b,0,0,7);else if(k=='rect'||k=='line')c.rect(-a,-b,w,h);else if(k=='rrect')c.roundRect?c.roundRect(-a,-b,w,h,Math.min(w,h)*.2):c.rect(-a,-b,w,h);
 else if(k=='tri')pg([[0,-b],[a,b],[-a,b]]);else if(k=='diamond')pl(4);else if(k=='hex')pl(6);else if(k=='pent')pl(5);
 else if(k=='star'){for(let i=0;i<10;i++){const r=i%2?.45:1,t=i*Math.PI/5-Math.PI/2;c[i?'lineTo':'moveTo'](Math.cos(t)*a*r,Math.sin(t)*b*r)}}
 else if(k=='heart'){c.moveTo(0,b*.9);c.bezierCurveTo(-a*1.3,b*.1,-a*.7,-b,0,-b*.35);c.bezierCurveTo(a*.7,-b,a*1.3,b*.1,0,b*.9)}
 else if(k=='cross'){const q=a/3,p=b/3;pg([[-q,-b],[q,-b],[q,-p],[a,-p],[a,p],[q,p],[q,b],[-q,b],[-q,p],[-a,p],[-a,-p],[-q,-p]])}
 else if(k=='arrow')pg([[-a,-b/3],[a/3,-b/3],[a/3,-b],[a,0],[a/3,b],[a/3,b/3],[-a,b/3]]);
 else if(k=='burst'){for(let i=0;i<32;i++){const r=i%2?.78:1,t=i*Math.PI/16;c[i?'lineTo':'moveTo'](Math.cos(t)*a*r,Math.sin(t)*b*r)}}
 else if(k=='sparkle'){for(let i=0;i<8;i++){const r=i%2?.25:1,t=i*Math.PI/4-Math.PI/2;c[i?'lineTo':'moveTo'](Math.cos(t)*a*r,Math.sin(t)*b*r)}}
 else if(k=='bolt')pg([[.2,-1],[-.65,.1],[-.1,.1],[-.25,1],[.65,-.2],[.1,-.2]].map(v=>[v[0]*a,v[1]*b]));
 else if(k=='bubble')pg([[-a,-b],[a,-b],[a,b*.45],[-a*.05,b*.45],[-a*.5,b],[-a*.45,b*.45],[-a,b*.45]]);
 else if(k=='drop'){c.moveTo(0,-b);c.bezierCurveTo(a*1.1,b*.25,a*.75,b,0,b);c.bezierCurveTo(-a*.75,b,-a*1.1,b*.25,0,-b)}
 c.closePath()}
function dim(L){if(L.t!='text')return[L.w,L.h];const ln=L.tx.split('\n');mx.font=fnt(L);mx.letterSpacing=L.ls+'px';return[Math.max(...ln.map(t=>mx.measureText(t).width))+2*L.pd,ln.length*L.z*L.lh+2*L.pd]}
function body(c,L){const[w,h]=dim(L);
 if(L.t=='img'){const m2=()=>{const m=Math.min(w,h),f=L.mk=='rect'||L.mk=='rrect'?[w,h]:[m,m];path(c,L.mk,f[0],f[1])};if(L.mk){c.save();m2();c.clip()}c.drawImage(IE[L.k],-w/2,-h/2,w,h);if(L.mk){c.restore();if(L.sw){m2();c.lineWidth=L.sw;c.strokeStyle=L.sc;c.lineJoin='round';c.stroke()}}}
 else if(L.t=='draw')drawB(c,L,w,h);else if(L.t=='shape'){CURP=L;path(c,L.k,w,h);c.fillStyle=pnt(c,L.col,w,h);c.fill();if(L.sw){c.lineWidth=L.sw;c.strokeStyle=L.sc;c.lineJoin='round';c.stroke()}}
 else{c.font=fnt(L);c.letterSpacing=L.ls+'px';c.textBaseline='middle';c.textAlign=L.al;c.lineJoin='round';const px=L.al=='left'?-w/2+L.pd:L.al=='right'?w/2-L.pd:0,f=pnt(c,L.col,w,h);
  L.tx.split('\n').forEach((t,i)=>{const y=-h/2+L.pd+(i+.5)*L.z*L.lh;if(L.sw){c.lineWidth=L.sw*2;c.strokeStyle=L.sc;c.strokeText(t,px,y)}c.fillStyle=f;c.fillText(t,px,y)})}}
const TX={};function tex(t){if(TX[t])return TX[t];const c=mk(24,24),k=c.getContext('2d');k.fillStyle='#000';
 if(t=='dots'){k.beginPath();k.arc(12,12,5,0,7);k.fill()}else if(t=='stripes')k.fillRect(0,0,24,8);else if(t=='grid'){k.fillRect(0,0,24,3);k.fillRect(0,0,3,24)}else if(t=='check'){k.fillRect(0,0,12,12);k.fillRect(12,12,12,12)}else for(let i=0;i<220;i++){k.globalAlpha=Math.random();k.fillRect(Math.random()*24|0,Math.random()*24|0,2,2)}
 return TX[t]=c}
function inner(k,c,col,b,ox,oy){const t=mk(c.width,c.height),q=t.getContext('2d'),B=c.width*2+200;q.fillStyle='#000';q.fillRect(0,0,c.width,c.height);q.globalCompositeOperation='destination-out';q.drawImage(c,0,0);
 k.save();k.globalCompositeOperation='source-atop';k.shadowColor=col;k.shadowBlur=b;k.shadowOffsetX=B+ox;k.shadowOffsetY=oy;k.drawImage(t,-B,0);k.restore()}
const tn=(c,col)=>{const t=cl(c),q=t.getContext('2d');q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,t.width,t.height);return t};
function fxc(L){const[w,h]=dim(L),m=Math.min(400,40+L.sw*2+L.shb+L.ex),c=mk(Math.ceil(w+2*m),Math.ceil(h+2*m)),k=c.getContext('2d');k.translate(c.width/2,c.height/2);body(k,L);k.setTransform(1,0,0,1,0,0);
 if(L.tt!='none'){k.save();k.globalCompositeOperation='source-atop';k.globalAlpha=L.to;k.fillStyle=k.createPattern(tex(L.tt),'repeat');k.fillRect(0,0,c.width,c.height);k.restore()}
 if(L.ib||L.ix||L.iy)inner(k,c,L.ic,L.ib,L.ix,L.iy);
 if(L.em){inner(k,c,'rgba(255,255,255,.85)',L.em,L.em*.6,L.em*.6);inner(k,c,'rgba(0,0,0,.6)',L.em,-L.em*.6,-L.em*.6)}return c}
function draw(L){if(!L.vi)return;x.save();x.translate(L.x,L.y);x.rotate(L.r*Math.PI/180);x.scale(L.s*Math.cos(L.ry*Math.PI/180)*(L.fh?-1:1),L.s*Math.cos(L.rx*Math.PI/180)*(L.fv?-1:1));x.globalAlpha=L.o;
 const f=L.ib||L.ix||L.iy||L.em||L.ex||L.tt!='none',sh=()=>{if(L.shb||L.shx||L.shy){x.shadowColor=L.shc;x.shadowBlur=L.shb;x.shadowOffsetX=L.shx;x.shadowOffsetY=L.shy}};
 if(f){const c=fxc(L),a=L.ea*Math.PI/180;if(L.ex){const t=tn(c,L.ec);for(let i=L.ex;i>0;i-=2)x.drawImage(t,-c.width/2+Math.cos(a)*i,-c.height/2+Math.sin(a)*i)}sh();x.drawImage(c,-c.width/2,-c.height/2)}else{sh();body(x,L)}x.restore()}
function render(ex){x.clearRect(0,0,W,H);x.save();x.filter=`blur(${bg.bl}px) brightness(${bg.br}%) contrast(${bg.co}%) saturate(${bg.sa}%) grayscale(${bg.gr}%) sepia(${bg.se}%) hue-rotate(${bg.hu}deg)`;
 x.translate(W/2,H/2);x.rotate(bg.rt*Math.PI/180);x.scale(bg.sc/100,bg.sc/100);if(bg.m=='p'){const D2=Math.hypot(W,H);x.fillStyle=pnt(x,bg.p,W,H);x.fillRect(-D2,-D2,2*D2,2*D2)}
 else if(bg.m=='foto'&&IE[bg.k]){const m=IE[bg.k],k=Math.max(W/m.width,H/m.height),w=m.width*k,h=m.height*k;x.drawImage(m,-w/2,-h/2,w,h)}
 x.restore();bgfx();LY.forEach(draw);if(ex)return;const u=W/(cv.getBoundingClientRect().width||W);
 LY.forEach(l=>{if(!S.has(l.id)||!l.vi||DRW())return;const[w,h]=dim(l);x.save();x.translate(l.x,l.y);x.rotate(l.r*Math.PI/180);x.scale(l.s,l.s);x.lineWidth=3*u/l.s;x.setLineDash([8*u/l.s,6*u/l.s]);x.strokeStyle=l.id==pr?'#ff2e7a':'#000';x.strokeRect(-w/2,-h/2,w,h);x.restore()});
 x.save();x.strokeStyle='#ff2e7a';x.lineWidth=2*u;x.setLineDash([10*u,8*u]);gd.forEach(([k,v])=>{x.beginPath();k=='v'?(x.moveTo(v,0),x.lineTo(v,H)):(x.moveTo(0,v),x.lineTo(W,v));x.stroke()});x.restore()}
function fit(){const r=st.getBoundingClientRect();if(r.width<60)return;const k=Math.min((r.width-32)/W,(r.height-(r.height>420?124:76))/H)*Z;cv.style.width=W*k+'px';cv.style.height=H*k+'px';cv.style.transform=`translate(-50%,-50%) translate(${PX}px,${PY}px)`}
const setZ=(v,sm)=>{Z=Math.max(.1,Math.min(8,v));$('zp').value=Math.round(Z*100);if(sm)smooth();fit()};
function size(){cv.width=W;cv.height=H;fit();render()}
/* ---------- icons ---------- */
const IC={home:'<path d="M3 11l9-8 9 8M5 10v11h14V10"/><path class="a" d="M10 21v-6h4v6"/>',inb:'<path d="M12 3v12M7 10l5 5 5-5M4 17v4h16v-4"/>',out:'<path d="M12 15V3M7 8l5-5 5 5M4 17v4h16v-4"/>',
save:'<path class="a" d="M4 4h13l3 3v13H4z"/><path d="M8 4v6h8V4M8 20v-6h8v6"/>',open:'<path class="a" d="M3 6h7l2 3h9v11H3z"/>',layers:'<path class="a" d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
undo:'<path d="M9 5L4 10l5 5M4 10h9a5 5 0 010 10H8"/>',redo:'<path d="M15 5l5 5-5 5M20 10h-9a5 5 0 000 10h5"/>',frame:'<path d="M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5"/><path class="a" d="M8 8h8v8H8z"/>',
text:'<path d="M4 5h16M12 5v15M8 20h8"/>',shape:'<path class="a" d="M3 20l6-12 6 12z"/><circle cx="17" cy="7" r="4"/>',blocks:'<path class="a" d="M3 3h8v8H3z"/><circle cx="17" cy="7" r="4"/><path d="M7 13l4 8H3zM17 13l4 4-4 4-4-4z"/>',
sliders:'<path d="M3 7h18M3 17h18"/><path class="a" d="M8 4h3v6H8zM14 14h3v6h-3z"/>',image:'<path d="M3 4h18v16H3z"/><path class="a" d="M3 17l6-6 5 5 3-3 4 4v3H3z"/><circle cx="16" cy="9" r="1.5"/>',
move:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',
reset:'<path d="M4 5v5h5M5.5 10A8 8 0 1 1 7 18"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',check:'<path d="M4 12l5 5L20 6"/>',link:'<path d="M9 7H6a5 5 0 000 10h3M15 7h3a5 5 0 010 10h-3M8 12h8"/>',
copy:'<path class="a" d="M8 8h12v12H8z"/><path d="M4 16V4h12"/>',trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',up:'<path d="M12 20V5M6 11l6-6 6 6"/>',down:'<path d="M12 4v15M6 13l6 6 6-6"/>',
al:'<path d="M4 3v18M8 7h12v4H8zM8 14h7v4H8z"/>',ac:'<path d="M12 3v18M5 7h14v4H5zM8 14h8v4H8z"/>',ar:'<path d="M20 3v18M4 7h12v4H4zM9 14h7v4H9z"/>',at:'<path d="M3 4h18M7 8v12h4V8zM14 8v7h4V8z"/>',am:'<path d="M3 12h18M7 5v14h4V5zM14 8v8h4V8z"/>',ab:'<path d="M3 20h18M7 4v12h4V4zM14 9v7h4V9z"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM4 20L20 4"/>',lock:'<path class="a" d="M6 11h12v10H6z"/><path d="M8 11V7a4 4 0 018 0v4"/>',unlock:'<path class="a" d="M6 11h12v10H6z"/><path d="M8 11V7a4 4 0 017-2"/>',
zip:'<path class="a" d="M4 7l8-4 8 4v10l-8 4-8-4z"/><path d="M4 7l8 4 8-4M12 11v10"/>',crop:'<path d="M7 3v14h14M3 7h14v14"/>',eraser:'<path class="a" d="M4 16l8-10 8 6-6 8H8z"/><path d="M9 12l7 5"/>',
flh:'<path d="M12 3v18"/><path class="a" d="M8 7L3 12l5 5zM16 7l5 5-5 5z"/>',flv:'<path d="M3 12h18"/><path class="a" d="M7 8l5-5 5 5zM7 16l5 5 5-5z"/>',target:'<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>',arr:'<path d="M5 12h14M13 6l6 6-6 6"/>',
star:'<path d="M12 3l2.8 6 6.2.7-4.6 4.2 1.3 6.1L12 17l-5.7 3 1.3-6.1L3 9.7 9.2 9z"/>',pipet:'<path class="a" d="M15 3l6 6-9 9H6v-6z"/><path d="M4 20l2-2"/>',wand:'<path d="M4 20L15 9M15 9l-2-2 3-3 2 2z"/><path class="a" d="M18 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
tpl:'<path class="a" d="M3 3h18v6H3z"/><path d="M3 13h8v8H3zM15 13h6v8h-6z"/>',book:'<path class="a" d="M3 5h7a2 2 0 012 2v13a2 2 0 00-2-2H3z"/><path d="M21 5h-7a2 2 0 00-2 2v13a2 2 0 012-2h7z"/>',pen:'<path class="a" d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',spark:'<path class="a" d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n}"/></svg>`;
function icons(r=document.body){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),a=[];while(w.nextNode())if(w.currentNode.nodeValue.includes('§'))a.push(w.currentNode);
 a.forEach(n=>{const f=document.createDocumentFragment();n.nodeValue.split(/(§\w+§)/).forEach(s=>{const m=s.match(/^§(\w+)§$/);if(m){const t=document.createElement('template');t.innerHTML=ic(m[1]);f.append(t.content)}else if(s)f.append(s)});n.replaceWith(f)})}
const rec={d:'',beginPath(){this.d=''},moveTo(a,b){this.d+=`M${a} ${b}`},lineTo(a,b){this.d+=`L${a} ${b}`},bezierCurveTo(a,b,c,d,e,f){this.d+=`C${a} ${b} ${c} ${d} ${e} ${f}`},ellipse(a,b,r,s,_x,_y,_z,w){const f=w?1:0;this.d+=`M${a-r} ${b}a${r} ${s} 0 1 ${f} ${2*r} 0a${r} ${s} 0 1 ${f} ${-2*r} 0`},rect(a,b,w,h){this.d+=`M${a} ${b}h${w}v${h}h${-w}z`},closePath(){this.d+='z'}};
const spv=k=>{CURP={};path(rec,k,18,k=='line'?4:k=='wavep'||k=='zigp'?10:18);return `<svg class="ic" viewBox="-12 -12 24 24"><path class="a" d="${rec.d}"/></svg>`};
/* ---------- shapes + textures ext ---------- */
function pgn(c,v){v.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]))}
function rpl(c,a,b,n,o=0){for(let i=0;i<n;i++){const t=i*2*Math.PI/n-Math.PI/2+o;c[i?'lineTo':'moveTo'](Math.cos(t)*a,Math.sin(t)*b)}}
function rst(c,a,b,n,ri){for(let i=0;i<2*n;i++){const r=i%2?ri:1,t=i*Math.PI/n-Math.PI/2;c[i?'lineTo':'moveTo'](Math.cos(t)*a*r,Math.sin(t)*b*r)}}
const _p0=path,SX={
trap:(c,a,b)=>pgn(c,[[-a*.6,-b],[a*.6,-b],[a,b],[-a,b]]),para:(c,a,b)=>pgn(c,[[-a*.6,-b],[a,-b],[a*.6,b],[-a,b]]),
oct:(c,a,b)=>rpl(c,a,b,8,Math.PI/8),star6:(c,a,b)=>rst(c,a,b,6,.55),star8:(c,a,b)=>rst(c,a,b,8,.7),seal:(c,a,b)=>rst(c,a,b,14,.9),
chev:(c,a,b)=>pgn(c,[[-a,-b],[a*.3,-b],[a,0],[a*.3,b],[-a,b],[-a*.3,0]]),ribbon:(c,a,b)=>pgn(c,[[-a,-b*.6],[a,-b*.6],[a*.8,0],[a,b*.6],[-a,b*.6],[-a*.8,0]]),
gear:(c,a,b)=>{const s=Math.PI/6;for(let i=0;i<48;i++){const m=i&3,t=(i>>2)*s+[-.32,-.16,.16,.32][m]*s,r=[.78,1,1,.78][m];c[i?'lineTo':'moveTo'](Math.cos(t)*a*r,Math.sin(t)*b*r)}},
cloud:(c,a,b)=>{c.moveTo(-.55*a,.55*b);c.bezierCurveTo(-1.05*a,.55*b,-1.05*a,-.15*b,-.5*a,-.15*b);c.bezierCurveTo(-.5*a,-.75*b,.25*a,-.9*b,.35*a,-.35*b);c.bezierCurveTo(.95*a,-.5*b,1.1*a,.2*b,.65*a,.3*b);c.bezierCurveTo(a,.7*b,.7*a,.75*b,.55*a,.55*b)},
moon:(c,a,b)=>{c.moveTo(.2*a,-b);c.bezierCurveTo(-1.2*a,-.7*b,-1.2*a,.7*b,.2*a,b);c.bezierCurveTo(-.5*a,.5*b,-.5*a,-.5*b,.2*a,-b)},
leaf:(c,a,b)=>{c.moveTo(-a,b);c.bezierCurveTo(-a,-.6*b,.2*a,-1.1*b,a,-b);c.bezierCurveTo(1.1*a,.2*b,-.2*a,1.1*b,-a,b)},
shield:(c,a,b)=>{c.moveTo(-a,-.7*b);c.lineTo(0,-b);c.lineTo(a,-.7*b);c.lineTo(a,0);c.bezierCurveTo(a,.6*b,.4*a,.9*b,0,b);c.bezierCurveTo(-.4*a,.9*b,-a,.6*b,-a,0)},
ticket:(c,a,b)=>pgn(c,[[-a,-b],[a,-b],[a,-.2*b],[.9*a,0],[a,.2*b],[a,b],[-a,b],[-a,.2*b],[-.9*a,0],[-a,-.2*b]]),tag:(c,a,b)=>pgn(c,[[-a,-b],[.4*a,-b],[a,0],[.4*a,b],[-a,b]]),
pill:(c,a,b,w,h)=>c.roundRect?c.roundRect(-a,-b,w,h,Math.min(w,h)/2):c.rect(-a,-b,w,h),
ring:(c,a,b)=>{c.ellipse(0,0,a,b,0,0,7);c.ellipse(0,0,a*.62,b*.62,0,0,7,true)},
frame:(c,a,b)=>{pgn(c,[[-a,-b],[a,-b],[a,b],[-a,b]]);c.closePath();c.moveTo(-.8*a,-.8*b);c.lineTo(-.8*a,.8*b);c.lineTo(.8*a,.8*b);c.lineTo(.8*a,-.8*b)},
polaroid:(c,a,b)=>{pgn(c,[[-a,-b],[a,-b],[a,b],[-a,b]]);c.closePath();c.moveTo(-.85*a,-.85*b);c.lineTo(-.85*a,.45*b);c.lineTo(.85*a,.45*b);c.lineTo(.85*a,-.85*b)}};
path=function(c,k,w,h){if(!SX[k])return _p0(c,k,w,h);c.beginPath();SX[k](c,w/2,h/2,w,h);c.closePath()};
const _t0=tex;tex=function(t){if(TX[t])return TX[t];if(!['diag','hatch','zig','wave'].includes(t))return _t0(t);const c=mk(24,24),k=c.getContext('2d');k.strokeStyle='#000';k.lineWidth=3;k.beginPath();
 if(t=='diag'||t=='hatch'){k.moveTo(0,24);k.lineTo(24,0);k.moveTo(-6,6);k.lineTo(6,-6);k.moveTo(18,30);k.lineTo(30,18)}if(t=='hatch'){k.moveTo(0,0);k.lineTo(24,24);k.moveTo(-6,18);k.lineTo(6,30);k.moveTo(18,-6);k.lineTo(30,6)}
 if(t=='zig'){k.moveTo(0,18);k.lineTo(6,6);k.lineTo(12,18);k.lineTo(18,6);k.lineTo(24,18)}if(t=='wave'){k.moveTo(0,12);k.bezierCurveTo(6,0,6,0,12,12);k.bezierCurveTo(18,24,18,24,24,12)}k.stroke();return TX[t]=c};
/* ---------- shapes v0.5 ---------- */
let CURP={};
const PG={kite:[0,-10,7,-2,0,10,-7,-2],rtri:[-10,10,-10,-10,10,10],house:[0,-10,10,-2,10,10,-10,10,-10,-2],arrL:[10,-3,-2,-3,-2,-8,-10,0,-2,8,-2,3,10,3],arrU:[-3,10,-3,-2,-8,-2,0,-10,8,-2,3,-2,3,10],arrD:[-3,-10,-3,2,-8,2,0,10,8,2,3,2,3,-10],
arrLR:[-10,0,-5,-6,-5,-3,5,-3,5,-6,10,0,5,6,5,3,-5,3,-5,6],arrN:[-10,-6,2,-6,2,-10,10,0,2,10,2,6,-10,6,-6,0],homeplate:[-10,-7,4,-7,10,0,4,7,-10,7],chevL:[10,-10,-3,-10,-10,0,-3,10,10,10,3,0],chevD:[-10,-10,-10,3,0,10,10,3,10,-10,0,-3],chevU:[-10,10,-10,-3,0,-10,10,-3,10,10,0,3],
cursor:[-6,-10,-6,8,-2,4,1,10,4,9,1,3,7,3],play:[-6,-10,10,0,-6,10],minus:[-10,-3,10,-3,10,3,-10,3],plus:[-3,-10,3,-10,3,-3,10,-3,10,3,3,3,3,10,-3,10,-3,3,-10,3,-10,-3,-3,-3],
times:[-8,-5,-5,-8,0,-3,5,-8,8,-5,3,0,8,5,5,8,0,3,-5,8,-8,5,-3,0],check:[-10,1,-7,-2,-3,2,7,-8,10,-5,-3,8],banner2:[-10,-6,10,-6,6,0,10,6,-10,6,-6,0],crown:[-10,8,-10,-6,-5,0,0,-8,5,0,10,-6,10,8],
snip:[-10,-10,6,-10,10,-6,10,10,-10,10],bookmark:[-6,-10,6,-10,6,10,0,4,-6,10],battery:[-10,-5,7,-5,7,-2,10,-2,10,2,7,2,7,5,-10,5],tab:[-10,10,-10,-4,-6,-8,-2,-8,2,-4,10,-4,10,10],
lshape:[-10,-10,-3,-10,-3,3,10,3,10,10,-10,10],tshape:[-10,-10,10,-10,10,-3,3,-3,3,10,-3,10,-3,-3,-10,-3],stairs:[-10,10,-10,4,-4,4,-4,-2,2,-2,2,-8,10,-8,10,10],arrowhead:[0,-10,10,10,0,5,-10,10],
flag:[-8,-10,10,-5,-4,0,10,5,-8,2,-8,10,-10,10,-10,-10],trapR:[-10,-10,10,-6,10,6,-10,10],tri2:[-10,-10,10,-10,0,10],speaker:[-10,-3,-4,-3,2,-9,2,9,-4,3,-10,3],
plane:[0,-10,2,-3,10,2,10,4,2,2,2,7,5,9,5,10,0,9,-5,10,-5,9,-2,7,-2,2,-10,4,-10,2,-2,-3],rocket:[0,-10,4,-4,4,4,7,8,3,7,0,10,-3,7,-7,8,-4,4,-4,-4],
mountain:[-10,10,-4,-2,0,3,5,-8,10,10],tree:[0,-10,6,-2,3,-2,8,6,2,6,2,10,-2,10,-2,6,-8,6,-3,-2,-6,-2],gem:[-6,-10,6,-10,10,-3,0,10,-10,-3]};
function grf(c,a,b,n,d){const s=2*Math.PI/n;for(let i=0;i<4*n;i++){const m=i&3,t=(i>>2)*s+[-.32,-.16,.16,.32][m]*s,r=[1-d,1,1,1-d][m];c[i?'lineTo':'moveTo'](Math.cos(t)*a*r,Math.sin(t)*b*r)}}
const NP={hept:7,nona:9,deca:10,dodec:12},SR={star4:[4,.38],star7:[7,.5],star9:[9,.55],star12:[12,.72],star16:[16,.8],sun12:[12,.6]};
for(const k in PG)SX[k]=(c,a,b)=>{const q=PG[k],v=[];for(let i=0;i<q.length;i+=2)v.push([q[i]*a/10,q[i+1]*b/10]);pgn(c,v)};
for(const k in NP)SX[k]=(c,a,b)=>rpl(c,a,b,NP[k]);for(const k in SR)SX[k]=(c,a,b)=>rst(c,a,b,SR[k][0],SR[k][1]);
Object.assign(SX,{
ring:(c,a,b)=>{c.moveTo(a,0);c.ellipse(0,0,a,b,0,0,7);c.moveTo(a*.62,0);c.ellipse(0,0,a*.62,b*.62,0,0,7,true)},
gear:(c,a,b)=>grf(c,a,b,12,.22),gear8:(c,a,b)=>grf(c,a,b,8,.2),gear16:(c,a,b)=>grf(c,a,b,16,.18),hex2:(c,a,b)=>rpl(c,a,b,6,Math.PI/6),pent2:(c,a,b)=>rpl(c,a,b,5,Math.PI),
pause:(c,a,b)=>{pgn(c,[[-.8*a,-b],[-.3*a,-b],[-.3*a,b],[-.8*a,b]]);c.closePath();pgn(c,[[.3*a,-b],[.8*a,-b],[.8*a,b],[.3*a,b]])},
pin:(c,a,b)=>{c.moveTo(0,b);c.bezierCurveTo(-.2*a,.6*b,-a,.2*b,-a,-.3*b);c.bezierCurveTo(-a,-.8*b,-.5*a,-b,0,-b);c.bezierCurveTo(.5*a,-b,a,-.8*b,a,-.3*b);c.bezierCurveTo(a,.2*b,.2*a,.6*b,0,b)},
lens:(c,a,b)=>{c.moveTo(-a,0);c.bezierCurveTo(-.5*a,-1.2*b,.5*a,-1.2*b,a,0);c.bezierCurveTo(.5*a,1.2*b,-.5*a,1.2*b,-a,0)},
petal:(c,a,b)=>{c.moveTo(0,b);c.bezierCurveTo(-1.3*a,.2*b,-.6*a,-b,0,-b);c.bezierCurveTo(.6*a,-b,1.3*a,.2*b,0,b)},
egg:(c,a,b)=>{c.moveTo(0,-b);c.bezierCurveTo(.9*a,-b,a,.5*b,.7*a,.8*b);c.bezierCurveTo(.4*a,1.05*b,-.4*a,1.05*b,-.7*a,.8*b);c.bezierCurveTo(-a,.5*b,-.9*a,-b,0,-b)},
doc:(c,a,b)=>{c.moveTo(-a,-b);c.lineTo(a,-b);c.lineTo(a,.7*b);c.bezierCurveTo(.5*a,.4*b,.5*a,1.05*b,0,.75*b);c.bezierCurveTo(-.5*a,.45*b,-.5*a,1.05*b,-a,.7*b)},
cyl:(c,a,b)=>{c.rect(-a,-.7*b,2*a,1.4*b);c.moveTo(a,-.7*b);c.ellipse(0,-.7*b,a,.3*b,0,0,7);c.moveTo(a,.7*b);c.ellipse(0,.7*b,a,.3*b,0,0,7)},
delay:(c,a,b)=>{c.moveTo(-a,-b);c.lineTo(0,-b);c.bezierCurveTo(.6*a,-b,a,-.5*b,a,0);c.bezierCurveTo(a,.5*b,.6*a,b,0,b);c.lineTo(-a,b)},
thought:(c,a,b)=>{SX.cloud(c,a,b*.8);c.closePath();c.moveTo(-.2*a,.8*b);c.ellipse(-.3*a,.8*b,.1*a,.1*b,0,0,7);c.moveTo(-.44*a,.98*b);c.ellipse(-.5*a,.98*b,.06*a,.06*b,0,0,7)},
bubble2:(c,a,b)=>{c.roundRect?c.roundRect(-a,-b,2*a,1.55*b,Math.min(a,b)*.3):c.rect(-a,-b,2*a,1.55*b);c.moveTo(-.5*a,.5*b);c.lineTo(-.1*a,.55*b);c.lineTo(-.7*a,b)},
flower:(c,a,b)=>{for(let i=0;i<8;i++){const t=i*Math.PI/4,x=Math.cos(t)*.52*a,y=Math.sin(t)*.52*b;c.moveTo(x+.36*a,y);c.ellipse(x,y,.36*a,.36*b,0,0,7)}c.moveTo(.3*a,0);c.ellipse(0,0,.3*a,.3*b,0,0,7)},
scal:(c,a,b)=>{for(let i=0;i<=64;i++){const t=i*Math.PI/32,r=.9+.1*Math.cos(t*10);c[i?'lineTo':'moveTo'](Math.cos(t)*a*r,Math.sin(t)*b*r)}},
semi:(c,a,b)=>{c.moveTo(-a,.5*b);c.bezierCurveTo(-a,-.05*b,-.55*a,-.5*b,0,-.5*b);c.bezierCurveTo(.55*a,-.5*b,a,-.05*b,a,.5*b)},
poly:(c,a,b)=>rpl(c,a,b,CURP.pn||6),starp:(c,a,b)=>rst(c,a,b,CURP.pn||5,(CURP.pi||50)/100),gearp:(c,a,b)=>grf(c,a,b,CURP.pn||12,(CURP.pi||22)/100),
blob:(c,a,b)=>{const n=Math.max(3,CURP.pn||8),r3=rng(CURP.ps||7),q=[];for(let i=0;i<n;i++){const t=i*2*Math.PI/n,r=.62+.38*r3();q.push([Math.cos(t)*a*r,Math.sin(t)*b*r])}c.moveTo((q[0][0]+q[n-1][0])/2,(q[0][1]+q[n-1][1])/2);for(let i=0;i<n;i++){const p=q[i],o=q[(i+1)%n];c.quadraticCurveTo(p[0],p[1],(p[0]+o[0])/2,(p[1]+o[1])/2)}},
wavep:(c,a,b)=>{const n=CURP.pn||4,m=(CURP.pi||50)/100;for(let i=0;i<=40;i++)c[i?'lineTo':'moveTo'](-a+2*a*i/40,-.45*b+Math.sin(i/40*n*2*Math.PI)*.4*b*m);for(let i=40;i>=0;i--)c.lineTo(-a+2*a*i/40,.45*b+Math.sin(i/40*n*2*Math.PI)*.4*b*m)},
zigp:(c,a,b)=>{const n=CURP.pn||4,m=(CURP.pi||50)/100,f=i=>Math.abs((i/40*n*2)%2-1)*2-1;for(let i=0;i<=40;i++)c[i?'lineTo':'moveTo'](-a+2*a*i/40,-.45*b+f(i)*.4*b*m);for(let i=40;i>=0;i--)c.lineTo(-a+2*a*i/40,.45*b+f(i)*.4*b*m)}});
rec.quadraticCurveTo=function(a,b,c,d){this.d+=`Q${a} ${b} ${c} ${d}`};
/* ---------- UI build ---------- */
const R=(l,k,a,b,s=1)=>`<label class="rg"><span>${l}</span><span class="rw"><input type="range" data-b="${k}" min="${a}" max="${b}" step="${s}"><input type="number" class="nm" data-b="${k}" min="${a}" max="${b}" step="${s}"></span></label>`,C=(l,k,g)=>`<div class="cb"><span>${l}</span><button class="sw" data-pk="${k}" data-g="${g?1:0}"></button></div>`;
$('tb').innerHTML=[['bk','§home§','Home'],['fi','§inb§','Impor',1],['ex','§out§','Ekspor'],['sv','§save§','Simpan'],['fp','§open§','Buka',1],['lb','§layers§','Layer'],['un','§undo§','Undo'],['re','§redo§','Redo'],['cz','§frame§','Kanvas']].map(([id,i,t,f])=>f?`<label class="b"><i>${i}</i><small>${t}</small><input type="file" id="${id}" accept="${id=='fi'?'image/*':'.json,.levhyl'}" hidden></label>`:`<button id="${id}"><i>${i}</i><small>${t}</small></button>`).join('');
const PNL={
te:`<textarea data-b="T.tx" placeholder="Ketik teks…"></textarea><div class="row"><button id="ta" class="on">§plus§ Tambah teks</button><label class="b">§text§ Impor font<input type="file" id="ff" accept=".ttf,.otf,.woff,.woff2" hidden></label></div><div class="fg" id="fg"></div><div class="row"><label class="b tg"><input type="checkbox" data-b="T.b" hidden><b>B</b></label><label class="b tg"><input type="checkbox" data-b="T.i" hidden><i>I</i></label><span id="al2" class="row" style="width:auto"><button data-a="left">§al§</button><button data-a="center">§ac§</button><button data-a="right">§ar§</button></span></div>${C('Warna teks','T.col',1)}<div class="gr">${R('Ukuran','T.z',20,400)}${R('Spasi huruf','T.ls',-5,60)}${R('Spasi baris','T.lh',.8,3,.05)}${R('Padding','T.pd',0,120)}</div>`,
sh:`${C('Isi','H.col',1)}${C('Stroke','H.sc')}${R('Tebal stroke','H.sw',0,40)}<div class="shg" id="shg"></div>`,
el:`<div class="row"><label class="b">§zip§ Impor ZIP aset<input type="file" id="fz" accept=".zip" hidden></label></div><b>Elemen bawaan</b><div class="shg" id="emg"></div><b>Aset kamu</b><div id="lib"></div>`,
ob:`<p id="obm" class="msg">Silakan pilih object yang ingin disesuaikan</p><div id="obc" hidden>
<details open><summary>Transform</summary><div class="gr">${R('Ukuran','L.s',.05,4,.01)}${R('Putar 2D°','L.r',-180,180)}${R('Putar 3D X°','L.rx',-75,75)}${R('Putar 3D Y°','L.ry',-75,75)}${R('Opasitas','L.o',0,1,.01)}</div><div class="row"><button id="fh">§flh§ Flip H</button><button id="fv">§flv§ Flip V</button><button id="ei">§crop§ Edit gambar</button></div></details>
<details><summary>Gerak</summary><div class="gr">${R('Posisi X','L.x',-1000,4000)}${R('Posisi Y','L.y',-1000,4000)}</div><div class="row"><div id="tp">Touchpad</div><div id="pad"></div></div><div class="row"><label>Langkah px<input type="number" id="stp" value="10"></label><label class="b tg"><input type="checkbox" id="snp" checked hidden>Snap</label></div></details>
<details id="fb"><summary>Warna &amp; stroke</summary><label id="rcl" class="b tg" hidden><input type="checkbox" data-b="L.rc" hidden>Warnai ulang goresan</label>${C('Isi / warna','L.col',1)}<div id="stk">${C('Stroke','L.sc')}${R('Tebal stroke','L.sw',0,40)}</div></details>
<details><summary>Bayangan</summary>${C('Warna','L.shc')}<div class="gr">${R('Blur','L.shb',0,60)}${R('Offset X','L.shx',-80,80)}${R('Offset Y','L.shy',-80,80)}</div></details>
<details><summary>Bayangan dalam</summary>${C('Warna','L.ic')}<div class="gr">${R('Blur','L.ib',0,60)}${R('Offset X','L.ix',-60,60)}${R('Offset Y','L.iy',-60,60)}</div></details>
<details><summary>Emboss &amp; 3D</summary><div class="gr">${R('Emboss','L.em',0,30)}${R('Kedalaman 3D','L.ex',0,80)}${R('Arah 3D°','L.ea',0,360)}</div>${C('Warna 3D','L.ec')}</details>
<details id="mkd"><summary>Mask foto</summary><div class="shg" id="mkg"></div></details><details><summary>Gaya cepat</summary><div class="row" id="sty"><button data-y="neo">Neo</button><button data-y="stk">Stiker</button><button data-y="emb">Timbul</button><button data-y="clr">Bersih</button></div></details><details><summary>Tekstur</summary><select data-b="L.tt"><option value="none">Tanpa</option><option value="dots">Titik</option><option value="stripes">Garis</option><option value="grid">Kisi</option><option value="check">Papan</option><option value="noise">Noise</option><option value="diag">Diagonal</option><option value="hatch">Silang</option><option value="zig">Zigzag</option><option value="wave">Gelombang</option></select>${R('Intensitas','L.to',0,1,.01)}</details>
<div class="row"><button id="rf">§reset§ Reset efek</button></div></div>`,
bg:`<div class="row" id="bm"><button data-m="p" class="on">Isi</button><button data-m="foto">Foto</button><button data-m="none">Transparan</button></div>${C('Warna / gradien latar','bg.p',1)}<div class="row"><label class="b">§image§ Foto latar<input type="file" id="bf" accept="image/*" hidden></label></div><details open><summary>Filter latar</summary><div class="gr">${R('Blur','bg.bl',0,30)}${R('Terang','bg.br',40,160)}${R('Kontras','bg.co',40,160)}${R('Saturasi','bg.sa',0,200)}${R('Hitam-putih','bg.gr',0,100)}${R('Sepia','bg.se',0,100)}${R('Hue','bg.hu',0,360)}</div></details><div class="row"><button id="rb">§reset§ Reset latar</button></div>`};
PNL.te=`<textarea data-b="T.tx" placeholder="Ketik teks…"></textarea><div class="row"><button id="ta" class="on">§plus§ Tambah teks</button><label class="b">§text§ Impor font<input type="file" id="ff" accept=".ttf,.otf,.woff,.woff2" hidden></label></div>
<input id="fq" class="sr" placeholder="Cari font… (189 font bebas pakai)"><div class="row" id="fc">${['Semua','Sans','Serif','Display','Tulisan','Mono','Milikmu'].map((c,i)=>`<button data-c2="${c}" class="${i?'':'on'}">${c}</button>`).join('')}</div><div class="fg" id="fg"></div>
<div class="row"><label class="b tg"><input type="checkbox" data-b="T.b" hidden><b>B</b></label><label class="b tg"><input type="checkbox" data-b="T.i" hidden><i>I</i></label><span id="al2" class="row" style="width:auto;margin:0"><button data-a="left">§al§</button><button data-a="center">§ac§</button><button data-a="right">§ar§</button></span></div>${C('Warna teks','T.col',1)}<div class="gr">${R('Ukuran','T.z',20,400)}${R('Spasi huruf','T.ls',-5,60)}${R('Spasi baris','T.lh',.8,3,.05)}${R('Padding','T.pd',0,120)}</div>`;
PNL.bg=`<details open><summary>Isi latar</summary><div class="row" id="bm"><button data-m="p" class="on">Isi</button><button data-m="foto">Foto</button><button data-m="none">Transparan</button></div>${C('Warna / gradien','bg.p',1)}<div class="row"><label class="b">§image§ Foto latar<input type="file" id="bf" accept="image/*" hidden></label></div></details>
<details><summary>Transform</summary><div class="gr">${R('Rotasi °','bg.rt',-180,180)}${R('Zoom %','bg.sc',50,300)}</div></details>
<details><summary>Efek</summary><div class="gr">${R('Vignette','bg.vg',0,100)}${R('Noise / grain','bg.nz',0,100)}${R('Blur','bg.bl',0,30)}</div></details>
<details><summary>Pola</summary><select data-b="bg.pt"><option value="none">Tanpa pola</option><option value="stripes">Stripes</option><option value="dots">Titik</option><option value="grid">Grid</option><option value="check">Papan catur</option><option value="zig">Zigzag</option></select>${C('Warna pola','bg.pc')}<div class="gr">${R('Opasitas','bg.pa',0,100)}${R('Ukuran','bg.ps',8,200)}${R('Sudut °','bg.pr',0,180)}</div></details>
<details><summary>Warna &amp; cahaya</summary><div class="gr">${R('Terang','bg.br',40,160)}${R('Kontras','bg.co',40,160)}${R('Saturasi','bg.sa',0,200)}${R('Hitam-putih','bg.gr',0,100)}${R('Sepia','bg.se',0,100)}${R('Hue','bg.hu',0,360)}</div></details>
<div class="row"><button id="rb">§reset§ Reset latar</button></div>`;
PNL.dr=`<div class="row" id="dm"><button data-d2="pen" class="on">§pen§ Pena</button><button data-d2="er">§eraser§ Eraser</button></div>
<div id="dpn"><div id="dbs"></div>${C('Warna pena','D.col')}<div class="gr">${R('Ukuran pena','D.z',1,120)}${R('Opasitas','D.o',5,100)}${R('Penghalus garis','D.sm',0,90)}</div></div>
<div id="der" hidden><div class="gr">${R('Ukuran eraser','D.ez',2,200)}${R('Kehalusan tepi','D.es',0,100)}</div></div>
<div class="row"><button id="du">§undo§ Goresan</button><button id="dr2">§redo§ Goresan</button><button id="dn2">§plus§ Layer baru</button><button id="dc">§trash§ Bersihkan</button></div>
<small>Menggambar di layer gambar yang terpilih (atau dibuat otomatis). Hasilnya bisa diatur lagi di tab Objek: ukuran, putar, bayangan, efek, dan warnai ulang.</small>`;
$('set').innerHTML=Object.entries(PNL).map(([k,v])=>`<div id="p-${k}" hidden>${v}</div>`).join('');
$('rl').innerHTML=[['te','§text§','Teks'],['sh','§shape§','Shape'],['el','§blocks§','Elemen'],['dr','§pen§','Gambar'],['ob','§sliders§','Objek'],['bg','§image§','Latar']].map(([k,i,t])=>`<button data-d="${k}"><i>${i}</i><small>${t}</small></button>`).join('');
$('shg').innerHTML=SHP.map(k=>`<button data-k="${k}">${spv(k)}</button>`).join('');$('emg').innerHTML=ELM.map(k=>`<button data-k="${k}">${spv(k)}</button>`).join('');
$('pal').innerHTML=PAL.map(c=>`<button data-c="${c}" style="background:${c}"></button>`).join('');
$('pe').innerHTML=`<div class="row" id="pem"><button data-e="hapus" class="on">Hapus</button><button data-e="warna">Warna</button></div><div class="row" id="pes">${['circle','rect','diamond','star'].map((k,i)=>`<button data-s="${k}" class="${i?'':'on'}">${spv(k)}</button>`).join('')}</div><div class="gr">${R('Ukuran','pp.size',6,300)}${R('Kehalusan','pp.sf',0,100)}</div>${C('Warna','pp.col')}`;
function openDock(id,f){const d=$('dk'),same=!f&&d.classList.contains('o')&&d.dataset.o==id,bs=[...document.querySelectorAll('#rl button')],a=bs.map(b=>b.getBoundingClientRect()),h0=d.offsetHeight;d.classList.toggle('o',!same);d.dataset.o=id;bs.forEach(b=>b.classList.toggle('on',!same&&b.dataset.d==id));document.querySelectorAll('#set>div').forEach(p=>p.hidden=p.id!='p-'+id);fonts();
 const E={duration:380,easing:'cubic-bezier(.2,.9,.2,1)'};bs.forEach((b,i)=>{const r=b.getBoundingClientRect(),dx=a[i].left-r.left,dy=a[i].top-r.top;if(dx||dy)b.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],E)});d.animate([{height:h0+'px'},{height:d.offsetHeight+'px'}],E)}
$('rl').onclick=e=>{const b=e.target.closest('button');if(b)openDock(b.dataset.d)};
function fonts(){const T=tg('T');$('fg').innerHTML=FN.map(f=>`<button data-f="${esc(f)}" class="${T.fo==f?'on':''}" style="font-family:'${esc(f)}'">Aa<small>${esc(f)}</small></button>`).join('')}
$('fg').onclick=e=>{const b=e.target.closest('button');if(!b)return;const f=b.dataset.f,T=tg('T');T.fo=f;TD.fo=f;lf(f).then(()=>render());fonts();if(T!==TD)snap()};
/* ---------- state ---------- */
function snap(){hist=hist.slice(0,hi+1);hist.push(JSON.stringify({W,H,bg,LY}));if(hist.length>60)hist.shift();hi=hist.length-1;auto()}
function load(s){const o=JSON.parse(s);W=o.W;H=o.H;Object.assign(bg,o.bg);LY=o.LY;S=new Set([...S].filter(i=>LY.some(l=>l.id==i)));if(!S.has(pr))pr=null;size();ui()}
function sync(){document.querySelectorAll('[data-b]').forEach(el=>{const[o,k]=el.dataset.b.split('.'),T=tg(o);if(T&&T[k]!==undefined){if(el.type=='checkbox')el.checked=!!T[k];else if(el!==document.activeElement||el.type=='range')el.value=T[k]}});
 document.querySelectorAll('[data-pk]').forEach(b=>{const[o,k]=b.dataset.pk.split('.'),T=tg(o);if(T)b.style.background=cssP(T[k])})}
function lyr(){$('ll').innerHTML=[...LY].reverse().map(l=>`<div class="li ${S.has(l.id)?'on':''}"><input type=checkbox data-c="${l.id}" ${S.has(l.id)?'checked':''}><span data-p="${l.id}">${{img:'§image§',shape:'§shape§',text:'§text§',draw:'§pen§'}[l.t]} ${l.t=='text'?esc(l.tx.slice(0,14)):l.t}</span><button data-e="${l.id}">${l.vi?'§eye§':'§eyeoff§'}</button><button data-k="${l.id}">${l.lk?'§lock§':'§unlock§'}</button></div>`).join('')||'Belum ada layer';icons($('ll'))}
function ui(){sync();lyr();const L=cL();$('obm').hidden=!!L;$('obc').hidden=!L;if(L){$('fb').hidden=L.t=='img';$('ei').hidden=L.t!='img';$('mkd').hidden=L.t!='img';$('stk').hidden=L.t=='draw';$('rcl').hidden=L.t!='draw'}fonts()}
function add(o){const l=mkL(o);LY.push(l);S=new Set([l.id]);pr=l.id;snap();ui();render();popIn(l)}
async function addImg(u,o){const k=rnd(),im=await dec(u),w=im.width||150,h=im.height||150;IM[k]=u;IE[k]=im;add({t:'img',k,w,h,s:Math.min(1,W*.8/w,H*.8/h),...o})}
document.addEventListener('input',e=>{const el=e.target,b=el.dataset&&el.dataset.b;if(!b)return;const[o,k]=b.split('.'),T=tg(o);if(!T)return;if(el.type=='number'&&el.value==='')return;T[k]=el.type=='range'?+el.value:el.type=='number'?Math.min(+el.max,Math.max(+el.min,+el.value)):el.type=='checkbox'?+el.checked:el.value;document.querySelectorAll('[data-b="'+b+'"]').forEach(o=>{if(o!==el&&o.type!='checkbox')o.value=T[k]});
 if(o=='T')TD[k]=T[k];if(o=='H')SD[k]=T[k];if(k=='fo')document.fonts.load(`40px "${el.value}"`).then(()=>render());o=='pp'?ppr():o=='G'?cgQ():render()});
document.addEventListener('change',e=>{const b=e.target.dataset&&e.target.dataset.b;if(b&&b[0]!='p'&&b[0]!='D'&&b[0]!='G')snap()});
/* ---------- color sheet ---------- */
function cpo(p,al){const[o,k]=p.split('.'),T=tg(o);if(!T)return;CP={o,k,T,al:!!+al,si:0};$('cs').hidden=false;cpr()}
function cpr(){const{T,k,al,o}=CP,p=T[k],gr=typeof p!='string';$('cm').hidden=!al;[...$('cm').children].forEach(b=>b.classList.toggle('on',(b.dataset.m=='g')==gr));$('gb').hidden=!gr;
 const col=gr?p.s[Math.min(CP.si,p.s.length-1)][1]:p;$('hx').value=col;$('nc').value=/^#[0-9a-f]{6}$/i.test(col)?col:'#000000';
 if(gr){$('gp').style.background=cssP({g:'lin',a:0,s:p.s});$('gt').textContent=p.g=='rad'?'Radial':'Linear';$('ga').value=p.a||0;$('gs').innerHTML=p.s.map((s,i)=>`<button data-i="${i}" class="${i==CP.si?'on':''}" style="background:${s[1]}">${Math.round(s[0]*100)}%</button>`).join('');$('gq').value=p.s[CP.si][0]*100}
 if(o=='T'&&T!==TD)TD[k]=jc(T[k]);if(o=='H'&&T!==SD)SD[k]=jc(T[k]);favR();$('ey').hidden=o=='pp';sync();o=='pp'?ppr():render()}
const cpc=c=>{const p=CP.T[CP.k];if(typeof p=='string')CP.T[CP.k]=c;else p.s[CP.si][1]=c;cpr()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(b)cpo(b.dataset.pk,b.dataset.g)});
$('pal').onclick=e=>{const c=e.target.dataset.c;if(c)cpc(c)};
$('hx').oninput=e=>{let v=e.target.value.trim();if(v[0]!='#')v='#'+v;if(/^#[0-9a-f]{6}$/i.test(v))cpc(v)};$('nc').oninput=e=>cpc(e.target.value);
$('cm').onclick=e=>{const m=e.target.dataset.m;if(!m)return;const p=CP.T[CP.k];if(m=='g'&&typeof p=='string')CP.T[CP.k]={g:'lin',a:0,s:[[0,p],[1,'#ffffff']]};if(m=='s'&&typeof p!='string')CP.T[CP.k]=p.s[0][1];CP.si=0;cpr()};
$('gt').onclick=()=>{const p=CP.T[CP.k];p.g=p.g=='rad'?'lin':'rad';cpr()};$('ga').oninput=e=>{CP.T[CP.k].a=+e.target.value;cpr()};$('gq').oninput=e=>{CP.T[CP.k].s[CP.si][0]=+e.target.value/100;cpr()};
$('g1').onclick=()=>{const p=CP.T[CP.k];p.s.push([.5,'#ffffff']);CP.si=p.s.length-1;cpr()};$('g2').onclick=()=>{const p=CP.T[CP.k];if(p.s.length>2){p.s.splice(CP.si,1);CP.si=0;cpr()}};
$('gs').onclick=e=>{const i=e.target.dataset.i;if(i!=null){CP.si=+i;cpr()}};
$('cx').onclick=()=>{$('cs').hidden=true;if(CP.o!='pp')snap();CP=null};
/* ---------- stage: object + camera ---------- */
const pt=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
function inB(l,p){const[w,h]=dim(l),a=-l.r*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=p.x-l.x,dy=p.y-l.y;return Math.abs((dx*c-dy*s)/l.s)<=w/2&&Math.abs((dx*s+dy*c)/l.s)<=h/2}
const hit=p=>{for(let i=LY.length;i--;){const l=LY[i];if(l.vi&&!l.lk&&inB(l,p)&&(l.t!='draw'||alphaAt(l,p)))return l}},mv=(dx,dy)=>LY.forEach(l=>{if(S.has(l.id)&&!l.lk){l.x+=dx;l.y+=dy}});
st.onpointerdown=e=>{if(e.target.closest('.ov'))return;if(EYE){const p=pt(e);render(1);const d=x.getImageData(Math.max(0,Math.min(W-1,p.x|0)),Math.max(0,Math.min(H-1,p.y|0)),1,1).data;render();EYE=0;$('cs').hidden=false;cpc('#'+[...d].slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join(''));return}st.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY,p:pt(e)});
 if(P.size>1){const[a,b]=[...P.values()],L=!hand&&!DRW()&&cL();g={d:hyp(a,b)||1,z:Z,L:L?{s:L.s,r:L.r,a:ang(a,b)}:null};drag=pan=null;LV=null;return}
 if(hand){pan={x:e.clientX,y:e.clientY,px:PX,py:PY};return}if(DRW()){strokeStart(P.get(e.pointerId).p,e);return}
 const p=P.get(e.pointerId).p,L=hit(p);if(L){if(!S.has(L.id)||S.size<2)S=new Set([L.id]);pr=L.id;drag={dx:L.x-p.x,dy:L.y-p.y,m:0}}else{S=new Set();pr=null;drag=null}ui();render()};
st.onpointermove=e=>{const q=P.get(e.pointerId);if(!q)return;q.x=e.clientX;q.y=e.clientY;q.p=pt(e);
 if(g&&P.size>1){const[a,b]=[...P.values()],d=hyp(a,b);if(g.L){const L=cL();L.s=Math.max(.05,g.L.s*d/g.d);L.r=g.L.r+(ang(a,b)-g.L.a)*180/Math.PI;render()}else setZ(g.z*d/g.d)}
 else if(pan){PX=pan.px+e.clientX-pan.x;PY=pan.py+e.clientY-pan.y;fit()}else if(LV){strokeMove(q.p,e)}
 else if(drag){const L=cL();if(!L)return;const p=q.p;let nx=p.x+drag.dx,ny=p.y+drag.dy;gd=[];
  if($('snp').checked){const u=10*W/cv.getBoundingClientRect().width,xs=[W/2],ys=[H/2];LY.forEach(o=>{if(!S.has(o.id)&&o.vi){xs.push(o.x);ys.push(o.y)}});
   const f=(v,a,k)=>{const t=a.find(z=>Math.abs(z-v)<u);if(t!==undefined){gd.push([k,t]);return t}return v};nx=f(nx,xs,'v');ny=f(ny,ys,'h')}
  mv(nx-L.x,ny-L.y);drag.m=1;render()}};
st.onpointerup=st.onpointercancel=e=>{P.delete(e.pointerId);if(!P.size){strokeEnd();if((drag&&drag.m)||(g&&g.L))snap();g=drag=pan=null;gd=[]}else g=null;ui();render()};
st.onwheel=e=>{e.preventDefault();setZ(Z*(e.deltaY<0?1.1:.9))};
$('zi').onclick=()=>setZ(Z+.25,1);$('zo').onclick=()=>setZ(Z-.25,1);$('zp').onchange=e=>setZ((+e.target.value||100)/100,1);$('zr').onclick=()=>{PX=PY=0;setZ(1,1)};
$('hn').onclick=()=>{hand=!hand;$('hn').classList.toggle('on',!!hand);st.style.cursor=hand?'grab':''};
/* ---------- add / chooser ---------- */
const ask=h=>{dlg.innerHTML=h+'<div class="row"><button data-q="1">Tutup</button></div>';icons(dlg);dlg.showModal()};
$('fb2').onclick=()=>ask('<b>Tambah apa?</b><div class="cc2"><button data-ad="te">§text§<br>Teks</button><button data-ad="sh">§shape§<br>Shape</button><button data-ad="el">§blocks§<br>Elemen</button><button data-ad="fi">§image§<br>Foto</button><button data-ad="tp">§tpl§<br>Template</button><button data-ad="dr">§pen§<br>Gambar</button></div>');
$('ta').onclick=()=>add({t:'text',...jc(TD),tx:TD.tx||'Teks'});
$('al2').onclick=e=>{const a=e.target.dataset.a;if(a){const T=tg('T');T.al=a;TD.al=a;render();snap()}};
$('shg').onclick=e=>{const k=e.target.dataset.k;if(k)add({t:'shape',k,w:k=='line'?520:300,h:k=='line'?14:300,...jc(SD)})};
$('emg').onclick=$('shg').onclick;
$('fi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{prep(await rd(f))}catch(_){toast('Gambar tidak bisa dibuka')}};
const pick=(id,cb)=>{const r=$(id);r.onclick=e=>{const b=e.target.closest('button');if(!b)return;[...r.children].forEach(c=>c.classList.toggle('on',c==b));cb(b)}};
pick('bm',b=>{bg.m=b.dataset.m;snap();render()});
$('bf').onchange=async e=>{const f=e.target.files[0];if(!f)return;const u=await rd(f),k=rnd();IM[k]=u;IE[k]=await dec(u);bg.k=k;bg.m='foto';[...$('bm').children].forEach(c=>c.classList.toggle('on',c.dataset.m=='foto'));snap();render();e.target.value=''};
$('fh').onclick=()=>{const L=cL();if(L){L.fh=+!L.fh;snap();render()}};$('fv').onclick=()=>{const L=cL();if(L){L.fv=+!L.fv;snap();render()}};
$('ei').onclick=()=>{const L=cL();if(L&&L.t=='img')prep(IM[L.k],L)};
$('rf').onclick=()=>{const L=cL();if(L){Object.assign(L,FX);snap();ui();render()}};
$('rb').onclick=()=>{Object.assign(bg,{m:'p',p:'#ffffff',bl:0,br:100,co:100,sa:100,gr:0,se:0,hu:0,rt:0,sc:100,vg:0,nz:0,pt:'none',pa:30,ps:36,pr:45,pc:'#000000'});[...$('bm').children].forEach(c=>c.classList.toggle('on',c.dataset.m=='p'));snap();ui();render()};
/* ---------- image prep (crop + eraser) ---------- */
const ppc=$('pc'),pq=e=>{const r=ppc.getBoundingClientRect();return{x:(e.clientX-r.left)*ppc.width/r.width,y:(e.clientY-r.top)*ppc.height/r.height}};
async function prep(u,L){const im=await dec(u),m=Math.min(1,2048/Math.max(im.width,im.height)),c=mk(Math.round(im.width*m),Math.round(im.height*m));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
 PP={c,u:[],r:[],m:'crop',rc:null,ra:0,L,es:{size:50,sf:40,mode:'hapus',col:'#ffffff',sh:'circle',tol:30,all:0}};$('pp').hidden=false;$('pok').textContent=L?'Simpan':'Tambah';ppr();sync()}
function ppr(){if(!PP)return;const c=PP.c,k=ppc.getContext('2d');ppc.width=c.width;ppc.height=c.height;k.drawImage(c,0,0);
 if(PP.rc){const[a,b,w,h]=PP.rc;k.fillStyle='rgba(0,0,0,.5)';k.fillRect(0,0,c.width,b);k.fillRect(0,b+h,c.width,c.height-b-h);k.fillRect(0,b,a,h);k.fillRect(a+w,b,c.width-a-w,h);k.strokeStyle='#ff2e7a';k.lineWidth=c.width/150;k.strokeRect(a,b,w,h)}
 $('pe').hidden=PP.m!='era';$('pr').hidden=PP.m!='crop';$('pw2').hidden=PP.m!='wand'}
const ppu=()=>{PP.u.push(cl(PP.c));if(PP.u.length>8)PP.u.shift();PP.r=[]};
function pst(p){const c=PP.c.getContext('2d'),e=PP.es,r=e.size*PP.c.width/ppc.getBoundingClientRect().width,sb=e.sf/100*r/2,d=Math.max(2,r-sb),h=e.mode=='hapus';
 c.save();c.translate(p.x,p.y);c.globalCompositeOperation=h?'destination-out':'source-over';c.fillStyle=c.shadowColor=h?'#000':e.col;c.shadowBlur=sb;path(c,e.sh,d,d);c.fill();c.restore();ppr()}
ppc.onpointerdown=e=>{ppc.setPointerCapture(e.pointerId);const p=pq(e);pd=p;if(PP.m=='era'){ppu();pst(p)}else if(PP.m=='wand')wand(p);else PP.rc=[p.x,p.y,0,0]};
ppc.onpointermove=e=>{if(!pd)return;const p=pq(e);if(PP.m=='wand')return;if(PP.m=='era'){const n=Math.ceil(hyp(pd,p)/Math.max(2,PP.es.size*.1));for(let i=1;i<=n;i++)pst({x:pd.x+(p.x-pd.x)*i/n,y:pd.y+(p.y-pd.y)*i/n});pd=p}
 else{const w=p.x-pd.x;let h=p.y-pd.y;if(PP.ra)h=(h<0?-1:1)*Math.abs(w)/PP.ra;PP.rc=[Math.min(pd.x,pd.x+w),Math.min(pd.y,pd.y+h),Math.abs(w),Math.abs(h)];ppr()}};
ppc.onpointerup=()=>{pd=null};
pick('pm',b=>{PP.m=b.dataset.m;ppr()});pick('pem',b=>PP.es.mode=b.dataset.e);pick('pes',b=>PP.es.sh=b.dataset.s);
$('pr').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id=='pk'){if(PP.rc&&PP.rc[2]>4&&PP.rc[3]>4){ppu();const[a,y,w,h]=PP.rc.map(Math.round),n=mk(w,h);n.getContext('2d').drawImage(PP.c,a,y,w,h,0,0,w,h);PP.c=n;PP.rc=null;ppr()}return}
 const r=+b.dataset.r;PP.ra=r;if(r){const c=PP.c;let w=c.width,h=w/r;if(h>c.height){h=c.height;w=h*r}PP.rc=[(c.width-w)/2,(c.height-h)/2,w,h]}else PP.rc=null;ppr()};
$('pu').onclick=()=>{if(PP.u.length){PP.r.push(cl(PP.c));PP.c=PP.u.pop();PP.rc=null;ppr()}};$('pr2').onclick=()=>{if(PP.r.length){PP.u.push(cl(PP.c));PP.c=PP.r.pop();PP.rc=null;ppr()}};
$('pcx').onclick=()=>{$('pp').hidden=true;PP=null};
$('pok').onclick=async()=>{const c=PP.c,u=c.toDataURL('image/png'),L=PP.L,k=rnd();IM[k]=u;IE[k]=await dec(u);$('pp').hidden=true;PP=null;
 if(L){L.k=k;L.w=c.width;L.h=c.height;snap();ui();render()}else add({t:'img',k,w:c.width,h:c.height,s:Math.min(1,W*.8/c.width,H*.8/c.height)})};
/* ---------- layers, move, canvas, files ---------- */
$('ll').onclick=e=>{const d=e.target.dataset,f=id=>LY.find(l=>l.id==id);
 if(d.c){S.has(+d.c)?S.delete(+d.c):S.add(+d.c);pr=+d.c}else if(d.p){S=new Set([+d.p]);pr=+d.p}else if(d.e){const l=f(d.e);l.vi=!l.vi;snap()}else if(d.k){const l=f(d.k);l.lk=!l.lk;snap()}else return;ui();render()};
$('lb').onclick=()=>$('ly').classList.toggle('on');$('lc').onclick=()=>$('ly').classList.remove('on');
$('rm').onclick=()=>{LY=LY.filter(l=>!S.has(l.id));S=new Set();pr=null;snap();ui();render()};
$('dp').onclick=()=>{const n=LY.filter(l=>S.has(l.id)).map(l=>({...jc(l),id:++N,x:l.x+30,y:l.y+30}));if(!n.length)return;LY.push(...n);S=new Set(n.map(l=>l.id));pr=n[n.length-1].id;snap();ui();render()};
const mvl=d=>()=>{const a=LY.slice(),s=l=>S.has(l.id);if(d>0){for(let i=a.length-2;i>=0;i--)if(s(a[i])&&!s(a[i+1]))[a[i],a[i+1]]=[a[i+1],a[i]]}else{for(let i=1;i<a.length;i++)if(s(a[i])&&!s(a[i-1]))[a[i],a[i-1]]=[a[i-1],a[i]]}LY=a;snap();ui();render()};$('up').onclick=mvl(1);$('dn').onclick=mvl(-1);
$('mg').onclick=async()=>{const a=LY.filter(l=>S.has(l.id)&&l.vi);if(a.length<2)return toast('Pilih minimal 2 layer');const c=mk(W,H),o=x,at=LY.indexOf(a[a.length-1]);x=c.getContext('2d');a.forEach(draw);x=o;
 const u=c.toDataURL(),k=rnd();IM[k]=u;IE[k]=await dec(u);const n=mkL({t:'img',k,w:W,h:H});LY=LY.filter(l=>!S.has(l.id));LY.splice(Math.max(0,at-a.length+1),0,n);S=new Set([n.id]);pr=n.id;snap();ui();render()};
$('al').onclick=e=>{const a=e.target.dataset.a;if(!a)return;LY.forEach(l=>{if(!S.has(l.id))return;const[w,h]=dim(l),sw=w*l.s/2,sh=h*l.s/2;if(a=='l')l.x=sw;if(a=='c')l.x=W/2;if(a=='r')l.x=W-sw;if(a=='t')l.y=sh;if(a=='m')l.y=H/2;if(a=='b')l.y=H-sh});snap();render()};
const tpe=$('tp');tpe.onpointerdown=e=>{tpe.setPointerCapture(e.pointerId);tp={x:e.clientX,y:e.clientY}};
tpe.onpointermove=e=>{if(!tp)return;const k=W/cv.getBoundingClientRect().width;mv((e.clientX-tp.x)*k,(e.clientY-tp.y)*k);tp={x:e.clientX,y:e.clientY};render()};tpe.onpointerup=()=>{if(tp)snap();tp=null};
$('pad').innerHTML=[-135,-90,-45,180,null,0,135,90,45].map((a,i)=>`<button data-d="${i%3-1},${(i/3|0)-1}">${a===null?ic('target'):`<span style="display:inline-block;transform:rotate(${a}deg)">${ic('arr')}</span>`}</button>`).join('');
$('pad').onclick=e=>{const d=e.target.dataset.d,L=cL();if(!d||!L)return;const[a,b]=d.split(',').map(Number),s=+$('stp').value||10;if(!a&&!b)mv(W/2-L.x,H/2-L.y);else mv(a*s,b*s);snap();render()};
$('un').onclick=()=>{if(hi>0)load(hist[--hi])};$('re').onclick=()=>{if(hi<hist.length-1)load(hist[++hi])};
$('cz').onclick=()=>ask(`<b>Ukuran kanvas</b><div class="row">${[['1:1',1080,1080],['4:5',1080,1350],['9:16',1080,1920],['16:9',1920,1080],['A4',2480,3508],['Thumb',1280,720],['Banner',1500,500]].map(a=>`<button data-w="${a[1]}" data-h="${a[2]}">${a[0]}</button>`).join('')}</div><div class="row"><input id="cw" type="number" value="${W}"> × <input id="ch" type="number" value="${H}"> px <button id="ok" class="on">Pakai</button></div><div class="row">Rasio <input id="rw" type="number" value="3"> : <input id="rh" type="number" value="4"> <button id="rt" class="on">Pakai</button></div>`);
$('ex').onclick=()=>ask('<b>Ekspor</b><div class="row"><button data-x="png">PNG</button><button data-x="jpeg">JPG</button></div>');
dlg.onclick=e=>{const d=e.target.dataset,i=e.target.id;
 if(d.q)dlg.close();else if(d.tpl!=null){useTpl(+d.tpl);dlg.close()}else if(d.ad){dlg.close();d.ad=='fi'?$('fi').click():d.ad=='tp'?tplD():openDock(d.ad,1)}
 else if(d.x){render(1);cv.toBlob(b=>{dlf(b,'levhyl.'+(d.x=='jpeg'?'jpg':'png'));render()},'image/'+d.x,.92);dlg.close()}
 else if(d.w){W=+d.w;H=+d.h;size();snap();dlg.close()}
 else if(i=='ok'){W=Math.min(6000,Math.max(16,+$('cw').value||W));H=Math.min(6000,Math.max(16,+$('ch').value||H));size();snap();dlg.close()}
 else if(i=='rt'){const a=+$('rw').value,b=+$('rh').value;if(a>0&&b>0){a>=b?(H=1080,W=Math.round(1080*a/b)):(W=1080,H=Math.round(1080*b/a));size();snap();dlg.close()}}};
$('sv').onclick=()=>{const u={};LY.forEach(l=>l.t=='img'&&(u[l.k]=IM[l.k]));bg.k&&(u[bg.k]=IM[bg.k]);dlf(new Blob([JSON.stringify({v:2,W,H,bg,LY,IM:u,N})]),'proyek.levhyl.json');toast('Menyiapkan file…')};
$('fp').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text());for(const k in o.IM){IM[k]=o.IM[k];IE[k]=await dec(o.IM[k])}N=Math.max(N,o.N||0);W=o.W;H=o.H;Object.assign(bg,o.bg);if(o.bg&&o.bg.m=='warna')bg.m='p';LY=o.LY.map(l=>({...mkL({}),...l}));S=new Set();pr=null;size();snap();ui();ensureF();toast('Proyek dibuka')}catch(_){toast('File proyek tidak valid')}e.target.value=''};
async function unzip(buf){const v=new DataView(buf),u=new Uint8Array(buf),out={};let e=u.length-22;while(e>0&&v.getUint32(e,true)!=0x06054b50)e--;let n=v.getUint16(e+10,true),o=v.getUint32(e+16,true);
 for(;n--;){const m=v.getUint16(o+10,true),cs=v.getUint32(o+20,true),nl=v.getUint16(o+28,true),el=v.getUint16(o+30,true),cl2=v.getUint16(o+32,true),lo=v.getUint32(o+42,true),nm=new TextDecoder().decode(u.subarray(o+46,o+46+nl));o+=46+nl+el+cl2;
  const s=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),d=u.subarray(s,s+cs);if(nm.endsWith('/'))continue;
  out[nm]=m?await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer():d.slice().buffer}return out}
const DB=new Promise(r=>{try{const q=indexedDB.open('levhyl',2);q.onupgradeneeded=()=>{const d=q.result;if(!d.objectStoreNames.contains('a'))d.createObjectStore('a',{autoIncrement:true});if(!d.objectStoreNames.contains('p'))d.createObjectStore('p')};q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch(_){r(null)}});
const dbPut=async v=>{const d=await DB;d&&d.transaction('a','readwrite').objectStore('a').add(v)};
const dbAll=async()=>{const d=await DB;return d?new Promise(r=>{const q=d.transaction('a').objectStore('a').getAll();q.onsuccess=()=>r(q.result);q.onerror=()=>r([])}):[]};
const MT={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml'};
async function reg(r){const ext=r.n.split('.').pop().toLowerCase();
 if(r.f=='fonts'){const n=r.n.replace(/\.\w+$/,'');try{const F=new FontFace(n,r.b);await F.load();document.fonts.add(F);if(!FN.includes(n))FN.push(n);FLP[n]=Promise.resolve();fonts()}catch(_){}}
 else{const bl=new Blob([r.b],{type:MT[ext]||'image/png'}),b=document.createElement('button');b.innerHTML=`<img src="${URL.createObjectURL(bl)}" alt="">`;b.title=r.f+'/'+r.n;b.onclick=async()=>addImg(await rd(bl));$('lib').append(b)}}
$('fz').onchange=async e=>{try{const z=await unzip(await e.target.files[0].arrayBuffer());let n=0;
 for(const p in z){const f=p.split('/').map(s=>s.toLowerCase()).find(s=>['element','shape','fonts'].includes(s)),nm=p.split('/').pop();if(!f||!/\.(png|jpe?g|webp|gif|svg|ttf|otf|woff2?)$/i.test(nm))continue;const r={f,n:nm,b:z[p]};await dbPut(r);await reg(r);n++}toast(n+' aset dimuat')}catch(_){toast('ZIP gagal dibaca')}e.target.value=''};
$('ff').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const r={f:'fonts',n:f.name,b:await f.arrayBuffer()};await dbPut(r);await reg(r);toast('Font dipasang')};
function show(v){document.querySelectorAll('.view').forEach(e=>e.classList.toggle('on',e.id==v));fit();render()}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));document.querySelectorAll('.off').forEach(b=>b.onclick=()=>toast('Segera hadir'));$('bk').onclick=async()=>{show('home');await saveLast();lastCard()};
function smooth(){cv.classList.add('t');clearTimeout(smooth.t);smooth.t=setTimeout(()=>cv.classList.remove('t'),440)}
let FAV=[],EYE=0,LAST=null,asT=0;try{FAV=JSON.parse(localStorage.getItem('lv_fav')||'[]')}catch(_){}
const curC=()=>{const p=CP.T[CP.k];return typeof p=='string'?p:p.s[Math.min(CP.si,p.s.length-1)][1]};
function favR(){$('fav').innerHTML=FAV.map(c=>`<button data-c="${c}" style="background:${c}"></button>`).join('');$('fs').classList.toggle('on',FAV.includes(curC()))}
$('fav').onclick=$('pal').onclick;
$('fs').onclick=()=>{const c=curC(),i=FAV.indexOf(c);i<0?FAV.unshift(c):FAV.splice(i,1);FAV=FAV.slice(0,18);try{localStorage.setItem('lv_fav',JSON.stringify(FAV))}catch(_){}favR()};
$('ey').onclick=()=>{EYE=1;$('cs').hidden=true;toast('Ketuk kanvas untuk mengambil warna')};
const proj=()=>{const u={};LY.forEach(l=>l.t=='img'&&(u[l.k]=IM[l.k]));bg.k&&(u[bg.k]=IM[bg.k]);return{v:3,W,H,bg,LY,IM:u,N}};
async function openP(o){for(const k in o.IM){IM[k]=o.IM[k];IE[k]=await dec(o.IM[k])}W=o.W;H=o.H;Object.assign(bg,o.bg);if(bg.m=='warna')bg.m='p';LY=o.LY.map(l=>({...mkL({}),...l}));N=Math.max(N,o.N||0,...LY.map(l=>l.id));S=new Set();pr=null;hist=[];hi=-1;size();snap();ui();ensureF()}
function auto(){clearTimeout(asT);asT=setTimeout(saveLast,900)}
async function saveLast(){const d=await DB;if(!d||!LY.length)return;render(1);const t=mk(240,Math.max(40,Math.round(240*H/W)));t.getContext('2d').drawImage(cv,0,0,t.width,t.height);render();d.transaction('p','readwrite').objectStore('p').put({...proj(),ts:Date.now(),th:t.toDataURL('image/jpeg',.6)},'last')}
async function lastCard(){const d=await DB;if(!d)return;const q=d.transaction('p').objectStore('p').get('last');q.onsuccess=()=>{LAST=q.result;$('lp').hidden=!LAST;if(LAST){$('lt').src=LAST.th;$('lm').textContent=new Date(LAST.ts).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'})}}}
$('lp').onclick=async()=>{if(LAST){show('ed');await openP(LAST)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveLast()});
const tT=(tx,x,y,z,col='#000000',o={})=>mkL({t:'text',tx,x,y,z,col,fo:'Archivo Black',b:0,i:0,al:'center',ls:0,lh:1.15,pd:0,...o}),tS=(k,x,y,w,h,col,o={})=>mkL({t:'shape',k,x,y,w,h,col,...o});
const NEO={sw:8,sc:'#000000',shb:0,shx:12,shy:12,shc:'#000000'};
const TPL=[
{n:'Promo Top-Up',W:1080,H:1350,bg:'#ffe14d',f:()=>[tS('rect',540,170,1080,260,'#000000'),tT('PROMO TOP-UP',540,170,110,'#ffe14d'),tS('burst',540,600,560,560,'#ff6b9d',NEO),tT('DISKON\n50%',540,600,130),tT('Diamond · Voucher · PPOB',540,1000,56),tS('rrect',540,1170,780,150,'#4dd2ff',NEO),tT('ORDER SEKARANG',540,1170,64)]},
{n:'Thumbnail',W:1280,H:720,bg:{g:'lin',a:20,s:[[0,'#c6a6ff'],[1,'#4dd2ff']]},f:()=>[tS('burst',1030,190,320,320,'#ffe14d',NEO),tT('NEW!',1030,190,90),tT('JUDUL\nVIDEO',470,370,190,'#ffffff',{sw:10,sc:'#000000',shx:12,shy:12,shb:0,shc:'#000000'})]},
{n:'Story Quote',W:1080,H:1920,bg:'#ff6b9d',f:()=>[tS('rrect',540,960,900,900,'#ffffff',NEO),tT('Tulis\nkutipanmu\ndi sini.',540,960,100),tT('@levhyl',540,1560,52)]},
{n:'Daftar Harga',W:1080,H:1350,bg:'#fff8e7',f:()=>[tS('rect',540,150,1080,240,'#b6ff4d',{sw:8,sc:'#000000'}),tT('DAFTAR HARGA',540,150,100),...[0,1,2,3].flatMap(i=>[tS('rrect',540,420+i*230,880,180,['#ffe14d','#4dd2ff','#ff6b9d','#c6a6ff'][i],NEO),tT('Paket '+(i+1)+'  Rp 0'+(i+1)+'.000',540,420+i*230,56)])]}];
function tplD(){ask('<b>Template</b><div class="cc2">'+TPL.map((t,i)=>`<button data-tpl="${i}">${t.n}<small>${t.W}×${t.H}</small></button>`).join('')+'</div>')}
function useTpl(i){const t=TPL[i];W=t.W;H=t.H;bg.m='p';bg.p=jc(t.bg);LY=t.f();S=new Set();pr=null;size();snap();ui();toast('Template dipakai · Undo untuk kembali')}
const STY={neo:{sw:8,sc:'#000000',shb:0,shx:12,shy:12,shc:'#000000'},stk:{sw:14,sc:'#ffffff',shb:8,shx:0,shy:8,shc:'#00000066'},emb:{em:14,shb:10,shx:0,shy:8,shc:'#00000055'},clr:{sw:0,shb:0,shx:0,shy:0,em:0,ib:0,ix:0,iy:0,ex:0}};
$('sty').onclick=e=>{const y=e.target.dataset.y,L=cL();if(y&&L){Object.assign(L,STY[y]);snap();ui();render()}};
$('mkg').innerHTML=['',...MKS].map(k=>`<button data-m2="${k}">${k?spv(k):ic('x')}</button>`).join('');
$('mkg').onclick=e=>{const b=e.target.closest('button'),L=cL();if(b&&L){L.mk=b.dataset.m2;snap();render()}};
function wand(p){const c=PP.c,k=c.getContext('2d'),w=c.width,h=c.height,x0=p.x|0,y0=p.y|0;if(x0<0||y0<0||x0>=w||y0>=h)return;const d=k.getImageData(0,0,w,h),a=d.data,i0=(y0*w+x0)*4,t=[a[i0],a[i0+1],a[i0+2]],tol=PP.es.tol*4.4,dist=i=>Math.hypot(a[i]-t[0],a[i+1]-t[1],a[i+2]-t[2]);
 ppu();const rm=i=>{const q=dist(i);if(q<=tol)a[i+3]=q<tol*.7?0:a[i+3]*(q-tol*.7)/(tol*.3)};
 if(PP.es.all){for(let i=0;i<a.length;i+=4)rm(i)}else{const seen=new Uint8Array(w*h),s=[y0*w+x0];while(s.length){const n=s.pop();if(seen[n])continue;seen[n]=1;const i=n*4;if(dist(i)>tol)continue;rm(i);const px=n%w,py=n/w|0;if(px>0)s.push(n-1);if(px<w-1)s.push(n+1);if(py>0)s.push(n-w);if(py<h-1)s.push(n+w)}}
 k.putImageData(d,0,0);ppr()}
$('pw2').innerHTML=`<div class="row" id="pwa"><button data-w="0" class="on">Area terhubung</button><button data-w="1">Semua warna mirip</button></div><div class="gr">${R('Toleransi','pp.tol',0,100)}</div><small>Ketuk warna pada gambar untuk menghapusnya.</small>`;pick('pwa',b=>PP.es.all=+b.dataset.w);
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
let IP=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();IP=e;$('inst').hidden=false});$('inst').onclick=async()=>{if(IP){IP.prompt();await IP.userChoice;IP=null;$('inst').hidden=true}};
/* ===== v0.4: fonts, bg fx, draw, ux ===== */
const FC={Sans:'Inter,Poppins,Montserrat,Roboto,Open Sans,Lato,Nunito,Raleway,Work Sans,DM Sans,Manrope,Outfit,Urbanist,Sora,Lexend,Rubik,Karla,Mulish,Quicksand,Barlow,Archivo,Fira Sans,IBM Plex Sans,Source Sans 3,Noto Sans,PT Sans,Ubuntu,Cabin,Josefin Sans,Jost,Figtree,Plus Jakarta Sans,Be Vietnam Pro,Red Hat Display,Syne,Epilogue,Albert Sans,Public Sans,Heebo,Assistant,Hind,Titillium Web,Exo 2,Kanit,Prompt,Sarabun,Signika,Catamaran,Maven Pro,Varela Round,Comfortaa,Questrial,Chivo,Overpass,Dosis,Asap,Libre Franklin,Hanken Grotesk,Bricolage Grotesque,Space Grotesk',
Serif:'Playfair Display,Merriweather,Lora,Libre Baskerville,Cormorant Garamond,EB Garamond,Crimson Text,PT Serif,Noto Serif,Source Serif 4,DM Serif Display,DM Serif Text,Bitter,Roboto Slab,Zilla Slab,Arvo,Vollkorn,Spectral,Cinzel,Abril Fatface,Bodoni Moda,Fraunces,Gelasio,Rozha One,Yeseva One,Old Standard TT,Libre Caslon Text,Prata,Cardo',
Display:'Bebas Neue,Anton,Archivo Black,Oswald,Black Ops One,Bungee,Bungee Inline,Fredoka,Lilita One,Luckiest Guy,Righteous,Russo One,Staatliches,Teko,Alfa Slab One,Bangers,Chewy,Concert One,Monoton,Orbitron,Press Start 2P,Rubik Mono One,Shrikhand,Titan One,Ultra,Rubik Glitch,Rubik Bubbles,Rubik Wet Paint,Fascinate,Faster One,Bowlby One,Passion One,Sigmar One,Modak,Gloock,Climate Crisis,Lobster,Lobster Two,Paytone One,Baloo 2,Changa One,Squada One,Wallpoet,Audiowide,Michroma,Syncopate,Special Elite,Oi,Londrina Solid,Knewave,Unbounded',
Tulisan:'Pacifico,Caveat,Dancing Script,Satisfy,Great Vibes,Sacramento,Kaushan Script,Indie Flower,Shadows Into Light,Amatic SC,Patrick Hand,Permanent Marker,Courgette,Cookie,Yellowtail,Allura,Parisienne,Marck Script,Homemade Apple,Reenie Beanie,Rock Salt,Covered By Your Grace,Nanum Pen Script,Gaegu,Handlee,Architects Daughter,Kalam,Bad Script,Playball,Tangerine,Italianno,Alex Brush,Pinyon Script,Mr Dafoe,Fuzzy Bubbles,Sedgwick Ave Display,Gochi Hand',
Mono:'JetBrains Mono,Fira Code,Source Code Pro,Roboto Mono,Space Mono,IBM Plex Mono,Inconsolata,DM Mono,VT323,Share Tech Mono,Courier Prime,Major Mono Display'};
const FA=Object.entries(FC).flatMap(([c,s])=>s.split(',').map(n=>({n,c}))),FLP={};let FCUR='Semua';
['Space Grotesk','Archivo Black','Playfair Display','Bebas Neue','Pacifico','Caveat','Georgia','Courier New','Impact'].forEach(n=>FLP[n]=Promise.resolve());
function lf(n){if(!FLP[n]){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+n.replace(/ /g,'+')+'&display=swap';FLP[n]=new Promise(r=>{l.onload=l.onerror=r});document.head.append(l)}return FLP[n].then(()=>document.fonts.load(`40px "${n}"`))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){lf(e.target.dataset.f);io.unobserve(e.target)}}),{rootMargin:'160px'});
fonts=function(){const T=tg('T'),q=$('fq').value.toLowerCase(),key=FCUR+'|'+q+'|'+FN.length;
 if($('fg').dataset.k!=key){$('fg').dataset.k=key;$('fg').innerHTML=[...FA,...FN.slice(9).map(n=>({n,c:'Milikmu'}))].filter(f=>(FCUR=='Semua'||f.c==FCUR)&&f.n.toLowerCase().includes(q)).map(f=>`<button data-f="${esc(f.n)}" style="font-family:'${esc(f.n)}',sans-serif">Aa<small>${esc(f.n)}</small></button>`).join('')||'<small>Tidak ada font cocok</small>';[...$('fg').children].forEach(b=>b.dataset.f&&io.observe(b))}
 [...$('fg').children].forEach(b=>b.classList.toggle('on',b.dataset.f==T.fo))};
$('fq').oninput=()=>fonts();pick('fc',b=>{FCUR=b.dataset.c2;fonts()});
const ensureF=()=>Promise.all(LY.filter(l=>l.t=='text'&&l.fo).map(l=>lf(l.fo))).then(()=>render()),_ld=load;load=function(s){_ld(s);ensureF()};
/* background fx */
const NZ=(()=>{const c=mk(128,128),k=c.getContext('2d'),d=k.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}k.putImageData(d,0,0);return c})(),PT={};
function ptex(t,s,col){const key=t+s+col;if(PT[key])return PT[key];const c=mk(s,s),k=c.getContext('2d');k.fillStyle=k.strokeStyle=col;k.lineWidth=Math.max(1,s/8);
 if(t=='stripes')k.fillRect(0,0,s,s/2);else if(t=='dots'){k.beginPath();k.arc(s/2,s/2,s/5,0,7);k.fill()}else if(t=='grid'){k.fillRect(0,0,s,k.lineWidth);k.fillRect(0,0,k.lineWidth,s)}else if(t=='check'){k.fillRect(0,0,s/2,s/2);k.fillRect(s/2,s/2,s/2,s/2)}else{k.beginPath();k.moveTo(0,s*.75);k.lineTo(s/2,s*.25);k.lineTo(s,s*.75);k.stroke()}
 return PT[key]=c}
function bgfx(){const D2=Math.hypot(W,H);
 if(bg.pt!='none'){x.save();x.translate(W/2,H/2);x.rotate(bg.pr*Math.PI/180);x.globalAlpha=bg.pa/100;x.fillStyle=x.createPattern(ptex(bg.pt,Math.max(6,bg.ps),bg.pc),'repeat');x.fillRect(-D2,-D2,2*D2,2*D2);x.restore()}
 if(bg.nz){x.save();x.globalAlpha=bg.nz/100*.5;x.fillStyle=x.createPattern(NZ,'repeat');x.fillRect(0,0,W,H);x.restore()}
 if(bg.vg){const q=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,D2*.6);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,`rgba(0,0,0,${bg.vg/100})`);x.fillStyle=q;x.fillRect(0,0,W,H)}}
/* draw */
const D={m:'pen',b:'pen',z:12,o:100,sm:30,col:'#000000',ez:40,es:30};let LV=null;const DCa={};
const BR=[['pen','Pena'],['mk','Marker'],['hl','Stabilo'],['pc','Pensil'],['sp','Semprot'],['ca','Kaligrafi'],['dt','Titik'],['ds','Putus'],['nn','Neon'],['rb','Pelangi']];
function rng(sd){let a=sd|0||1;return()=>{a=(a*1664525+1013904223)|0;return((a>>>0)%1e6)/1e6}}
function paintS(c,s){const p=s.p;if(!p.length)return;c.save();c.lineCap=c.lineJoin='round';const e=s.e,B=e?'pen':s.b,z=s.z,R2=rng(s.sd);c.globalCompositeOperation=e?'destination-out':'source-over';c.strokeStyle=c.fillStyle=e?'#000':s.c;c.lineWidth=z;c.globalAlpha=B=='hl'?s.o*.45:s.o;
 if(e&&s.sf){c.shadowColor='#000';c.shadowBlur=z*s.sf/100}
 const line=()=>{c.beginPath();c.moveTo(p[0][0],p[0][1]);if(p.length<3)p.forEach(q=>c.lineTo(q[0],q[1]));else{for(let i=1;i<p.length-1;i++)c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);c.lineTo(p[p.length-1][0],p[p.length-1][1])}c.stroke()};
 if(p.length==1){c.beginPath();c.arc(p[0][0],p[0][1],z/2,0,7);c.fill()}
 else if(B=='mk'){c.lineCap='square';c.lineWidth=z*1.2;line()}else if(B=='hl'){c.lineCap='butt';c.lineWidth=z*1.8;line()}
 else if(B=='pc'){for(let k=0;k<3;k++){c.save();c.translate((R2()-.5)*z*.35,(R2()-.5)*z*.35);c.globalAlpha=s.o*.4;c.lineWidth=z*.5;line();c.restore()}}
 else if(B=='sp'){const n=Math.max(8,z|0);for(let i=0;i<p.length;i++)for(let k=0;k<n;k++){const a=R2()*6.283,r=Math.sqrt(R2())*z;c.fillRect(p[i][0]+Math.cos(a)*r,p[i][1]+Math.sin(a)*r,1.4,1.4)}}
 else if(B=='ca'){for(let i=1;i<p.length;i++){const[x0,y0]=p[i-1],[x1,y1]=p[i],n=Math.max(1,Math.hypot(x1-x0,y1-y0)/1.5|0);for(let k=0;k<=n;k++){c.beginPath();c.ellipse(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n,z/2,z/6,-Math.PI/4,0,7);c.fill()}}}
 else if(B=='dt'){let acc=0;const sp=z*1.7;for(let i=1;i<p.length;i++){const[x0,y0]=p[i-1],[x1,y1]=p[i],d=Math.hypot(x1-x0,y1-y0);let t=sp-acc;while(t<=d){c.beginPath();c.arc(x0+(x1-x0)*t/d,y0+(y1-y0)*t/d,z/2,0,7);c.fill();t+=sp}acc=(acc+d)%sp}}
 else if(B=='ds'){c.setLineDash([z*2,z*1.4]);line()}else if(B=='nn'){c.shadowColor=s.c;c.shadowBlur=z*1.8;line();c.shadowBlur=0;c.strokeStyle='#ffffff';c.lineWidth=z*.4;line()}
 else if(B=='rb'){for(let i=1;i<p.length;i++){c.strokeStyle=`hsl(${(i*5+s.sd)%360},90%,55%)`;c.beginPath();c.moveTo(p[i-1][0],p[i-1][1]);c.lineTo(p[i][0],p[i][1]);c.stroke()}}
 else line();c.restore()}
$('dbs').innerHTML=BR.map(([k,n])=>`<button data-br="${k}" class="${k=='pen'?'on':''}"><canvas width="72" height="30"></canvas><small>${n}</small></button>`).join('');
[...$('dbs').children].forEach((b,i)=>{const pts=[];for(let t=0;t<=20;t++)pts.push([8+t*2.8,15+Math.sin(t/3)*7]);paintS(b.firstChild.getContext('2d'),{b:BR[i][0],c:'#ff2e7a',z:7,o:1,e:0,sd:7,p:pts})});
$('dbs').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('dbs').children].forEach(c=>c.classList.toggle('on',c==b));D.b=b.dataset.br};
pick('dm',b=>{D.m=b.dataset.d2;$('dpn').hidden=D.m=='er';$('der').hidden=D.m!='er'});
const sig=L=>L.st.length+':'+(L.st.length?L.st[L.st.length-1].i:''),DL=()=>{const L=cL();return L&&L.t=='draw'?L:null};
function DRW(){return $('dk').classList.contains('o')&&$('dk').dataset.o=='dr'}
function dcache(L){let d=DCa[L.id];if(!d||d.w!=L.w||d.h!=L.h)d=DCa[L.id]={c:mk(L.w,L.h),sig:null,w:L.w,h:L.h};
 if(d.sig!==sig(L)){const k=d.c.getContext('2d');k.clearRect(0,0,d.c.width,d.c.height);L.st.forEach(s=>paintS(k,s));d.sig=sig(L)}return d}
function lcz(l,p){const[w,h]=dim(l),a=-l.r*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=p.x-l.x,dy=p.y-l.y;return{x:(dx*c-dy*s)/l.s+w/2,y:(dx*s+dy*c)/l.s+h/2}}
function alphaAt(l,p){const q=lcz(l,p);try{return dcache(l).c.getContext('2d').getImageData(q.x|0,q.y|0,1,1).data[3]>8}catch(_){return false}}
function drawB(c,L,w,h){const d=dcache(L);let src=d.c;if(L.rc){src=cl(d.c);const q=src.getContext('2d');q.globalCompositeOperation='source-in';q.translate(w/2,h/2);q.fillStyle=pnt(q,L.col,w,h);q.fillRect(-w/2,-h/2,w,h)}
 c.drawImage(src,-w/2,-h/2);if(LV&&LV.L===L&&!LV.s.e){c.save();c.translate(-w/2,-h/2);paintS(c,LV.s);c.restore()}}
function drawLayer(){let L=cL();if(L&&L.t=='draw'&&!L.lk&&L.vi)return L;L=mkL({t:'draw',w:W,h:H,st:[],rd:[],rc:0});LY.push(L);S=new Set([L.id]);pr=L.id;ui();return L}
function strokeStart(p){const er=D.m=='er',L=er?DL():drawLayer();if(!L){toast('Pilih layer gambar dulu');return}const q=lcz(L,p),s={i:rnd(),b:D.b,c:D.col,z:(er?D.ez:D.z)/L.s,o:er?1:D.o/100,e:er?1:0,sf:er?D.es:0,sd:Math.random()*1e6|0,p:[[+q.x.toFixed(1),+q.y.toFixed(1)]]};
 LV={L,s,m:[q.x,q.y]};if(er){const d=dcache(L);L.st.push(s);paintS(d.c.getContext('2d'),s);d.sig=sig(L)}render()}
function strokeMove(p){const{L,s,m}=LV,q=lcz(L,p),k=1-D.sm/100*.92;m[0]+=(q.x-m[0])*k;m[1]+=(q.y-m[1])*k;const l=s.p[s.p.length-1];if(Math.hypot(m[0]-l[0],m[1]-l[1])<1.2/L.s)return;s.p.push([+m[0].toFixed(1),+m[1].toFixed(1)]);
 if(s.e){const d=dcache(L);paintS(d.c.getContext('2d'),{...s,p:s.p.slice(-3)});d.sig=sig(L)}render()}
function strokeEnd(){if(!LV)return;const{L,s}=LV;LV=null;if(!s.e){const d=dcache(L);paintS(d.c.getContext('2d'),s);L.st.push(s);d.sig=sig(L)}L.rd=[];snap();ui();render()}
$('du').onclick=()=>{const L=DL();if(L&&L.st.length){L.rd.push(L.st.pop());snap();render()}};$('dr2').onclick=()=>{const L=DL();if(L&&L.rd&&L.rd.length){L.st.push(L.rd.pop());snap();render()}};
$('dn2').onclick=()=>{S=new Set();pr=null;drawLayer();snap();render()};$('dc').onclick=()=>{const L=DL();if(L){L.st=[];L.rd=[];snap();render()}};
const _od=openDock;openDock=function(id,f){_od(id,f);st.style.cursor=DRW()?'crosshair':hand?'grab':''};
/* ux */
function popIn(L){const s=L.s;let t0=0;L.s=s*.55;const f=t=>{t0=t0||t;const p=Math.min(1,(t-t0)/320),c1=1.7,e=1+(c1+1)*Math.pow(p-1,3)+c1*Math.pow(p-1,2);L.s=s*(.55+.45*e);render();if(p<1)requestAnimationFrame(f);else{L.s=s;render()}};requestAnimationFrame(f)}
document.addEventListener('click',e=>{const s=e.target.closest('summary');if(!s)return;e.preventDefault();const d=s.parentElement,E={duration:320,easing:'cubic-bezier(.2,.9,.2,1)'},hh=o=>o.firstElementChild.offsetHeight;
 if(d.open)d.animate([{height:d.offsetHeight+'px'},{height:hh(d)+'px'}],E).onfinish=()=>d.removeAttribute('open');
 else{[...d.parentElement.children].forEach(o=>{if(o!==d&&o.tagName=='DETAILS'&&o.open)o.animate([{height:o.offsetHeight+'px'},{height:hh(o)+'px'}],E).onfinish=()=>o.removeAttribute('open')});d.setAttribute('open','');const h=d.offsetHeight;d.animate([{height:hh(d)+'px'},{height:h+'px'}],E)}},true);
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('button,.b,summary')&&navigator.vibrate)navigator.vibrate(6)},true);
/* ===== v0.5 ===== */
Object.assign(IC,{reset:'<path d="M4 4v6h6"/><path d="M4.6 14a8 8 0 1 0 2-7.9L4 10"/>',pipet:'<path class="a" d="M14 7l3 3-8.5 8.5H5.5v-3z"/><path d="M17 4l3 3-2.5 2.5-3-3z"/><path d="M4 21l1.5-2.5"/>',
wand:'<path d="M4 20L14 10"/><path class="a" d="M15 4l1.2 2.8L19 8l-2.8 1.2L15 12l-1.2-2.8L11 8l2.8-1.2z"/><path d="M19 15l.7 1.3 1.3.7-1.3.7L19 19l-.7-1.3-1.3-.7 1.3-.7z"/>',
mask:'<path d="M3 3h18v18H3z"/><circle class="a" cx="12" cy="12" r="6"/>',text:'<path d="M5 6V4h14v2M12 4v16M8.5 20h7"/>',
sliders:'<path d="M3 6h9M17 6h4M3 12h4M12 12h9M3 18h12M20 18h1"/><circle class="a" cx="14.5" cy="6" r="2.2"/><circle class="a" cx="9.5" cy="12" r="2.2"/><circle class="a" cx="17.5" cy="18" r="2.2"/>',
pen:'<path class="a" d="M4 20l1.2-4.8L16 4.4a2 2 0 0 1 2.8 0l.8.8a2 2 0 0 1 0 2.8L8.8 18.8z"/><path d="M14 7l3 3"/>',eraser:'<path class="a" d="M9 20L3.8 14.8a2 2 0 0 1 0-2.8L12 3.8a2 2 0 0 1 2.8 0l5.4 5.4a2 2 0 0 1 0 2.8L12 20"/><path d="M8 20h12M7 9l8 8"/>'});
document.body.insertAdjacentHTML('afterbegin',`<svg aria-hidden="true" style="position:absolute;width:0;height:0">${Object.entries(IC).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${v.replace(/class="a"/g,'style="fill:var(--y)"')}</symbol>`).join('')}</svg>`);
/* fonts */
const MORE={Sans:'Abel,Actor,Advent Pro,Afacad,Alata,Alef,Alegreya Sans,Alexandria,Almarai,Amaranth,Anek Latin,Antic,Archivo Narrow,Arimo,Armata,Asap Condensed,Atkinson Hyperlegible,Average Sans,Barlow Condensed,Barlow Semi Condensed,Basic,Belleza,BenchNine,Biryani,Blinker,Cabin Condensed,Cairo,Cambay,Candal,Carme,Carlito,Chakra Petch,Changa,Cuprum,Commissioner,Didact Gothic,Encode Sans,Encode Sans Condensed,Encode Sans Expanded,Encode Sans Semi Condensed,Exo,Expletus Sans,Farro,Federo,Fira Sans Condensed,Fira Sans Extra Condensed,Gabarito,Gafata,Geologica,Gothic A1,Gudea,Hammersmith One,Hind Madurai,Hind Siliguri,Hind Vadodara,IBM Plex Sans Condensed,Imprima,Inria Sans,Instrument Sans,Inter Tight,Istok Web,Jaldi,Kantumruy Pro,Kumbh Sans,Lexend Deca,Lexend Exa,Lexend Giga,Lexend Mega,Lexend Peta,Lexend Tera,Lexend Zetta,Livvic,M PLUS 1p,M PLUS Rounded 1c,Mada,Magra,Manjari,Marmelad,Marvel,Metrophobic,Mina,Mitr,Molengo,Montserrat Alternates,Mukta,Mukta Mahee,Mukta Malar,Mukta Vaani,Nanum Gothic,Nobile,Noto Sans Display,Noto Sans Mono,Noto Sans JP,Noto Sans KR,Nunito Sans,Oxygen,Palanquin,Pathway Gothic One,Philosopher,Play,Pontano Sans,Port Lligat Sans,Proza Libre,PT Sans Caption,PT Sans Narrow,Quattrocento Sans,Rajdhani,Rambla,Rationale,Red Hat Text,Reem Kufi,Roboto Condensed,Roboto Flex,Rosario,Ruda,Ruluko,Sansita,Sarala,Scada,Secular One,Shanti,Signika Negative,Sintony,Smooch Sans,Sofia Sans,Sofia Sans Condensed,Sofia Sans Extra Condensed,Sofia Sans Semi Condensed,Spinnaker,Spline Sans,Strait,Sulphur Point,Tajawal,Tauri,Telex,Tenor Sans,Truculenta,Ubuntu Condensed,Varta,Viga,Wix Madefor Display,Wix Madefor Text,Yantramanav,Yanone Kaffeesatz,Zen Kaku Gothic New,Zen Maru Gothic,Zen Kaku Gothic Antique',
Serif:'Alegreya,Alike,Amiri,Andada Pro,Antic Didone,Aleo,Almendra,Arapey,Artifika,Averia Serif Libre,Bellefair,Belgrano,Besley,Brygada 1918,Buenard,Cambo,Cantata One,Caudex,Chonburi,Cormorant,Cormorant Infant,Cormorant SC,Cormorant Upright,Crete Round,Crimson Pro,Cutive,Domine,Donegal One,Eczar,Enriqueta,Fanwood Text,Fjord One,Forum,Frank Ruhl Libre,Gilda Display,Glegoo,Gentium Book Plus,Gentium Plus,Habibi,Headland One,Inknut Antiqua,Instrument Serif,Joan,Judson,Junge,Kameron,Kreon,Kurale,Ledger,Libre Bodoni,Linden Hill,Literata,Lusitana,Lustria,Marcellus,Martel,Mate,Mate SC,Montaga,Neuton,Newsreader,Noticia Text,Noto Serif Display,Ovo,Petrona,Playfair,Playfair Display SC,Poly,Pridi,Quattrocento,Radley,Rasa,Rufina,Sahitya,Sorts Mill Goudy,STIX Two Text,Suranna,Trirong,Unna,Vidaloka,Volkhov,Yrsa,Young Serif,Taviraj,Tinos,Slabo 27px,Rokkitt,Sanchez,Josefin Slab,Copse,Coustard,Bree Serif,Holtwood One SC,Zen Antique,Zen Old Mincho',
Display:'Aclonica,Akronim,Alegreya SC,Aladin,Almendra Display,Angkor,Arbutus,Astloch,Atomic Age,Averia Libre,Bahiana,Barriecito,Barrio,Baumans,Bigshot One,Bilbo Swash Caps,Boogaloo,Bubblegum Sans,Bubbler One,Butcherman,Butterfly Kids,Cabin Sketch,Carter One,Caesar Dressing,Cherry Bomb One,Cherry Cream Soda,Chelsea Market,Chicle,Cinzel Decorative,Coiny,Corben,Creepster,Croissant One,Dela Gothic One,Diplomata,Dokdo,Eater,Elsie,Emilys Candy,Emblema One,Erica One,Federant,Fontdiner Swanky,Freckle Face,Fredericka the Great,Frijole,Fruktur,Gorditas,Goblin One,Griffy,Gugi,Gravitas One,Henny Penny,Iceberg,Iceland,Inclusive Sans,Irish Grover,Jolly Lodger,Jim Nightshade,Joti One,Jua,Kavoon,Kenia,Kranky,Kumar One,Kumar One Outline,League Gothic,Leckerli One,Lemon,Lemonada,Libre Barcode 39,Life Savers,Lily Script One,Limelight,Macondo,Mansalva,Mclaren,Meddon,MedievalSharp,Metal Mania,Miltonian,Mystery Quest,New Rocker,Nosifer,Nova Square,Offside,Oleo Script,Oldenburg,Overlock,Peralta,Piedra,Pirata One,Plaster,Poller One,Purple Purse,Ranchers,Revalia,Ribeye,Risque,Rubik Beastly,Rubik Burned,Rubik Dirt,Rubik Distressed,Rubik Doodle Shadow,Rubik Iso,Rubik Maze,Rubik Microbe,Rubik Moonrocks,Rubik Pixels,Rubik Puddles,Rubik Spray Paint,Rubik Storm,Rubik Vinyl,Ruslan Display,Sancreek,Sarina,Seaweed Script,Shojumaru,Sirin Stencil,Slackey,Smokum,Snowburst One,Sonsie One,Spicy Rice,Stalinist One,Stint Ultra Condensed,Stoke,Supermercado One,Trade Winds,Trochut,Vampiro One,Vast Shadow,Wendy One,Yusei Magic,Reggae One,RocknRoll One,Potta One,Train One,Stick',
Tulisan:'Aguafina Script,Amita,Arizonia,Bilbo,Bonbon,Calligraffitti,Carattere,Charm,Charmonman,Clicker Script,Condiment,Damion,Dekko,Delius,Delius Swash Caps,Dr Sugiyama,Eagle Lake,Engagement,Euphoria Script,Fondamento,Gloria Hallelujah,Grand Hotel,Gwendolyn,Hachi Maru Pop,Herr Von Muellerhoff,Hurricane,Inspiration,Itim,Julee,Kristi,La Belle Aurore,League Script,Liu Jian Mao Cao,Loved by the King,Lovers Quarrel,Meow Script,Merienda,Merienda One,Miss Fajardose,Monsieur La Doulaise,Montez,Mrs Saint Delafield,Niconne,Norican,Nothing You Could Do,Oleo Script Swash Caps,Over the Rainbow,Qwigley,Qwitcher Grypen,Ruthie,Sassy Frass,Send Flowers,Shadows Into Light Two,Sofia,Solitreo,Splash,Square Peg,Sunshiney,Swanky and Moo Moo,The Girl Next Door,Vibur,Waiting for the Sunrise,Walter Turncoat,Water Brush,Whisper,Yesteryear,Zeyada,Rancho,Rochester,Neucha,Just Another Hand,Just Me Again Down Here,Kirang Haerang,Hi Melody,Poor Story,Sue Ellen Francisco,Annie Use Your Telescope,Cedarville Cursive,Crafty Girls,Dawning of a New Day,Give You Glory,Beth Ellen,Babylonica,Birthstone,Birthstone Bounce,Caramel,Estonia,Explora,Fleur De Leah,Island Moments,Kolker Brush,Licorice,Love Light,Luxurious Script,Mea Culpa,Moon Dance,My Soul,Ole,Oooh Baby,Passions Conflict,Puppies Play,Romanesco,Ruge Boogie,Sevillana,Smooch,Stalemate,Updock,Vujahday Script,Waterfall,Wind Song,Imperial Script,Ephesis,Grape Nuts,Gluten,Comforter,Comforter Brush',
Mono:'Anonymous Pro,B612 Mono,Cousine,Cutive Mono,Fira Mono,Fragment Mono,Geist Mono,Nanum Gothic Coding,Nova Mono,Overpass Mono,PT Mono,Red Hat Mono,Reddit Mono,Sono,Spline Sans Mono,Syne Mono,Ubuntu Mono,Xanh Mono,Azeret Mono,Martian Mono,Oxygen Mono,Chivo Mono,Kode Mono,Sometype Mono,Victor Mono,Lekton,M PLUS 1 Code'};
for(const k in MORE)FC[k]+=','+MORE[k];
FA.length=0;FA.push(...Object.entries(FC).flatMap(([c,s])=>[...new Set(s.split(','))].map(n=>({n,c}))));$('fq').placeholder=`Cari font… (${FA.length} font bebas pakai)`;$('fg').dataset.k='';
/* shapes + elements panels */
const SG={'Dasar':'rect rrect circle tri tri2 rtri trapR diamond kite pent pent2 hex hex2 hept oct nona deca dodec pill ring semi trap para house snip frame polaroid lshape tshape stairs line','Bintang & lencana':'star star4 star6 star7 star8 star9 star12 star16 burst seal sparkle sun12 scal gear gear8 gear16 crown shield flower','Panah':'arrow arrL arrU arrD arrLR arrN homeplate chev chevL chevD chevU cursor play pause arrowhead','Simbol':'cross plus minus times check heart bolt drop moon cloud thought bubble bubble2 pin bookmark flag battery tag ticket ribbon banner2 leaf lens petal egg speaker plane rocket mountain tree gem','Diagram':'doc cyl delay tab','Generator':'poly starp gearp blob wavep zigp'};
const EL='flower sun12 scal burst seal sparkle star4 crown pin bookmark thought cloud moon leaf lens petal egg bolt drop ribbon banner2 flag shield gear tag ticket';
const grid=(t,l)=>`<b>${t}</b><div class="shg">${l.split(' ').map(k=>`<button data-k="${k}" title="${k}">${spv(k)}</button>`).join('')}</div>`;
$('p-sh').innerHTML=`${C('Isi','H.col',1)}${C('Stroke','H.sc')}${R('Tebal stroke','H.sw',0,40)}`+Object.entries(SG).map(([t,l])=>grid(t,l)+(t=='Generator'?`<div class="gr">${R('Jumlah sisi / titik','H.pn',3,24)}${R('Rasio dalam / amplitudo','H.pi',5,95)}${R('Seed acak (blob)','H.ps',1,999)}</div>`:'')).join('');
$('emg').innerHTML=EL.split(' ').map(k=>`<button data-k="${k}" title="${k}">${spv(k)}</button>`).join('');
const addShape=e=>{const b=e.target.closest('button');if(!b||!b.dataset.k)return;const k=b.dataset.k,wd=['line','wavep','zigp'].includes(k);add({t:'shape',k,w:k=='line'?520:wd?560:300,h:k=='line'?14:wd?170:300,...jc(SD)})};
$('p-sh').onclick=addShape;$('emg').onclick=addShape;
/* brush engine v2 */
Object.assign(D,{sp:100,sc:0,tp:0,dy:'none',bm:'source-over',sy:'0',sh:'free'});
const BR2=[['pen','Pena'],['ink','Tinta'],['br','Kuas'],['mk','Marker'],['hl','Stabilo'],['pc','Pensil'],['ch','Kapur'],['cr','Krayon'],['wc','Cat air'],['ab','Airbrush'],['sp','Semprot'],['ca','Kaligrafi'],['dt','Titik'],['ds','Putus'],['nn','Neon'],['rb','Pelangi'],['st','Bintang'],['hr','Hati'],['sk','Kilau'],['cf','Konfeti']];
const BD={pen:{z:10},ink:{z:10,tp:40,dy:'speed'},br:{z:22,o:90,tp:30,dy:'speed'},mk:{z:16,o:90},hl:{z:18,o:60},pc:{z:5,o:85},ch:{z:18,o:80,sp:35},cr:{z:16,o:90,sp:25},wc:{z:38,o:40},ab:{z:48,o:30,sp:14},sp:{z:34},ca:{z:14},dt:{z:8,sp:200},ds:{z:6},nn:{z:8},rb:{z:10},st:{z:26,sp:160,sc:15},hr:{z:26,sp:170,sc:15},sk:{z:26,sp:150,sc:25},cf:{z:14,sp:160,sc:60}};
function p1(c,s){const p=s.p,n=p.length;if(!n)return;const e=s.e,B=e?'pen':s.b,z=s.z,R2=rng(s.sd),sp=Math.max(1,z*(s.sp||100)/100),sc=(s.sc||0)/100*z,col=e?'#000':s.c,tp=(s.tp||0)/100;
 const pr=i=>p[i][2]==null?1:p[i][2],tf=i=>!tp||n<3?1:Math.min(1,.12+.88*Math.min(1,Math.min(i,n-1-i)/(n*tp*.5))),
 dyn=i=>{if(s.dy=='pressure')return .25+.9*pr(i);if(s.dy=='speed'){const q=p[Math.max(0,i-1)],v=Math.hypot(p[i][0]-q[0],p[i][1]-q[1]);return Math.max(.35,Math.min(1.15,1.25-v/(z*.9+1)))}return 1},
 ha=(h,a)=>{const v=parseInt(h.slice(1,7),16);return `rgba(${v>>16},${v>>8&255},${v&255},${a})`};
 c.save();c.lineCap=c.lineJoin='round';c.globalCompositeOperation=e?'destination-out':(s.bm||'source-over');c.strokeStyle=c.fillStyle=col;c.lineWidth=z;c.globalAlpha=s.o*(B=='hl'?.5:1);
 if(e&&s.sf){c.shadowColor='#000';c.shadowBlur=z*s.sf/100}
 const line=()=>{c.beginPath();c.moveTo(p[0][0],p[0][1]);if(s.pl||n<3)p.forEach(q=>c.lineTo(q[0],q[1]));else{for(let i=1;i<n-1;i++)c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);c.lineTo(p[n-1][0],p[n-1][1])}c.stroke()};
 const rib=k=>{const Lf=[],Rg=[],wd=i=>z*k*tf(i)*dyn(i)/2;for(let i=0;i<n;i++){const a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;const w=wd(i);Lf.push([p[i][0]-dy*w,p[i][1]+dx*w]);Rg.push([p[i][0]+dy*w,p[i][1]-dx*w])}
  c.beginPath();Lf.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));for(let i=n-1;i>=0;i--)c.lineTo(Rg[i][0],Rg[i][1]);c.closePath();c.fill();[0,n-1].forEach(i=>{c.beginPath();c.arc(p[i][0],p[i][1],wd(i),0,7);c.fill()})};
 const walk=cb=>{let acc=0;cb(p[0][0],p[0][1]);for(let i=1;i<n;i++){const[x0,y0]=p[i-1],[x1,y1]=p[i],d=Math.hypot(x1-x0,y1-y0);let t=sp-acc;while(t<=d){cb(x0+(x1-x0)*t/d,y0+(y1-y0)*t/d);t+=sp}acc=(acc+d)%sp}},jit=()=>(R2()-.5)*2*sc;
 if(n==1&&['pen','ink','br','mk','hl','pc','wc','ds','nn','rb','ca'].includes(B)){c.beginPath();c.arc(p[0][0],p[0][1],z/2,0,7);c.fill()}
 else if(B=='ink')rib(1);else if(B=='br'){c.shadowColor=col;c.shadowBlur=z*.22;rib(1)}
 else if(B=='pen'){(s.dy&&s.dy!='none')||tp?rib(1):line()}
 else if(B=='mk'){c.lineCap='square';c.lineWidth=z*1.2;line()}else if(B=='hl'){c.lineCap='butt';c.lineWidth=z*1.8;line()}
 else if(B=='pc'){for(let k=0;k<3;k++){c.save();c.translate((R2()-.5)*z*.35,(R2()-.5)*z*.35);c.globalAlpha=s.o*.4;c.lineWidth=z*.5;line();c.restore()}}
 else if(B=='wc'){c.shadowColor=col;c.shadowBlur=z*.3;[1,.72,.45].forEach(k=>{c.globalAlpha=s.o*.16;c.lineWidth=z*k;line()})}
 else if(B=='ab')walk((x,y)=>{const g=c.createRadialGradient(x,y,0,x,y,z/2);g.addColorStop(0,ha(col,.22*s.o));g.addColorStop(1,ha(col,0));c.globalAlpha=1;c.fillStyle=g;c.fillRect(x-z/2,y-z/2,z,z)});
 else if(B=='sp'){const k2=Math.max(8,z|0);for(let i=0;i<n;i++)for(let k=0;k<k2;k++){const a=R2()*6.283,r=Math.sqrt(R2())*z;c.fillRect(p[i][0]+Math.cos(a)*r,p[i][1]+Math.sin(a)*r,1.4,1.4)}}
 else if(B=='ca'){for(let i=1;i<n;i++){const[x0,y0]=p[i-1],[x1,y1]=p[i],m=Math.max(1,Math.hypot(x1-x0,y1-y0)/1.5|0);for(let k=0;k<=m;k++){c.beginPath();c.ellipse(x0+(x1-x0)*k/m,y0+(y1-y0)*k/m,z/2,z/6,-Math.PI/4,0,7);c.fill()}}}
 else if(B=='dt')walk((x,y)=>{c.beginPath();c.arc(x+jit(),y+jit(),z/2,0,7);c.fill()});
 else if(B=='ch')walk((x,y)=>{for(let k=0;k<7;k++){c.globalAlpha=s.o*(.3+R2()*.5);const a=R2()*6.283,r=Math.sqrt(R2())*z/2;c.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r,1+R2()*3,1+R2()*3)}});
 else if(B=='cr'){c.globalAlpha=s.o*.4;c.lineWidth=z*.5;line();c.globalAlpha=s.o;walk((x,y)=>{for(let k=0;k<9;k++){const a=R2()*6.283,r=Math.sqrt(R2())*z/2;c.beginPath();c.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,.5+R2()*1.4,0,7);c.fill()}})}
 else if(B=='ds'){c.setLineDash([z*2,z*1.4]);line()}else if(B=='nn'){c.shadowColor=col;c.shadowBlur=z*1.8;line();c.shadowBlur=0;c.strokeStyle='#ffffff';c.lineWidth=z*.4;line()}
 else if(B=='rb'){for(let i=1;i<n;i++){c.strokeStyle=`hsl(${(i*5+s.sd)%360},90%,55%)`;c.beginPath();c.moveTo(p[i-1][0],p[i-1][1]);c.lineTo(p[i][0],p[i][1]);c.stroke()}}
 else if(B=='st'||B=='hr'||B=='sk'||B=='cf')walk((x,y)=>{const q=z*(.7+.6*R2());c.save();c.translate(x+jit(),y+jit());c.rotate(R2()*6.283);if(B=='cf'){c.fillStyle=`hsl(${R2()*360},85%,58%)`;if(R2()<.5)c.fillRect(-q/3,-q/5,q*.66,q*.4);else{c.beginPath();c.arc(0,0,q/4,0,7);c.fill()}}else{path(c,B=='st'?'star':B=='hr'?'heart':'sparkle',q,q);c.fill()}c.restore()});
 else line();c.restore()}
paintS=function(c,s){const m=s.sy||'0',w=s.cw||0,h=s.ch||0;if(m=='0'||!w)return p1(c,s);
 if(m=='mx'){p1(c,s);c.save();c.translate(w,0);c.scale(-1,1);p1(c,s);c.restore()}else if(m=='my'){p1(c,s);c.save();c.translate(0,h);c.scale(1,-1);p1(c,s);c.restore()}
 else{const n=+m;for(let k=0;k<n;k++){c.save();c.translate(w/2,h/2);c.rotate(k*2*Math.PI/n);c.translate(-w/2,-h/2);p1(c,s);c.restore()}}};
strokeStart=function(p,e){const er=D.m=='er',L=er?DL():drawLayer();if(!L){toast('Pilih layer gambar dulu');return}const q=lcz(L,p),f=e&&e.pointerType=='pen'?e.pressure:1,
 s={i:rnd(),b:D.b,c:D.col,z:(er?D.ez:D.z)/L.s,o:er?1:D.o/100,e:er?1:0,sf:er?D.es:0,sd:Math.random()*1e6|0,sp:D.sp,sc:D.sc,tp:D.tp,dy:D.dy,bm:D.bm,sy:D.sy,cw:L.w,ch:L.h,pl:D.sh!='free'?1:0,p:[[+q.x.toFixed(1),+q.y.toFixed(1),+f.toFixed(2)]]};
 LV={L,s,m:[q.x,q.y],a:[q.x,q.y]};if(er){const d=dcache(L);L.st.push(s);paintS(d.c.getContext('2d'),s);d.sig=sig(L)}render()};
strokeMove=function(p,e){const{L,s,m}=LV,q=lcz(L,p);
 if(D.sh!='free'&&!s.e){const a=LV.a,b=[q.x,q.y];let v;if(D.sh=='line')v=[a,b];else if(D.sh=='rect')v=[a,[b[0],a[1]],b,[a[0],b[1]],a];else{const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2,rx=Math.abs(b[0]-a[0])/2,ry=Math.abs(b[1]-a[1])/2;v=[];for(let i=0;i<=48;i++){const t=i*Math.PI/24;v.push([cx+Math.cos(t)*rx,cy+Math.sin(t)*ry])}}
  s.p=v.map(u=>[+u[0].toFixed(1),+u[1].toFixed(1),1]);render();return}
 const k=1-D.sm/100*.92;m[0]+=(q.x-m[0])*k;m[1]+=(q.y-m[1])*k;const l=s.p[s.p.length-1];if(Math.hypot(m[0]-l[0],m[1]-l[1])<1.2/L.s)return;
 const f=D.dy=='pressure'&&e&&e.pointerType!='mouse'?e.pressure||1:1;s.p.push([+m[0].toFixed(1),+m[1].toFixed(1),+f.toFixed(2)]);
 if(s.e){const d=dcache(L);paintS(d.c.getContext('2d'),{...s,p:s.p.slice(-3)});d.sig=sig(L)}render()};
const SEL=(l,k,o)=>`<label class="rg"><span>${l}</span><select data-b="${k}">${o.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`,SHS=SEL('Bentuk goresan','D.sh',[['free','Bebas'],['line','Garis lurus'],['rect','Persegi'],['ellipse','Lingkaran / oval']]);
$('p-dr').innerHTML=`<div class="row" id="dm"><button data-d2="pen" class="on">§pen§ Pena</button><button data-d2="er">§eraser§ Eraser</button></div>
<div id="dpn"><div id="dbs"></div>${C('Warna','D.col')}<div class="gr">${R('Ukuran','D.z',1,150)}${R('Opasitas','D.o',5,100)}${R('Penghalus','D.sm',0,90)}${R('Jarak stamp %','D.sp',20,400)}${R('Sebaran %','D.sc',0,100)}${R('Ujung meruncing %','D.tp',0,100)}</div>
<div class="gr">${SEL('Dinamika','D.dy',[['none','Tetap'],['pressure','Tekanan pena'],['speed','Kecepatan']])}${SEL('Mode campur','D.bm',[['source-over','Normal'],['multiply','Multiply'],['screen','Screen'],['overlay','Overlay'],['darken','Darken'],['lighten','Lighten'],['color-dodge','Dodge'],['difference','Difference']])}${SEL('Simetri','D.sy',[['0','Mati'],['mx','Cermin kiri-kanan'],['my','Cermin atas-bawah'],['4','Radial 4'],['6','Radial 6'],['8','Radial 8'],['12','Radial 12']])}${SHS}</div></div>
<div id="der" hidden><div class="gr">${R('Ukuran eraser','D.ez',2,250)}${R('Kehalusan tepi','D.es',0,100)}</div></div>
<div class="row"><button id="du">§undo§ Goresan</button><button id="dr2">§redo§ Goresan</button><button id="dn2">§plus§ Layer baru</button><button id="dc">§trash§ Bersihkan</button></div>
<small>Gambar di layer gambar yang terpilih (dibuat otomatis jika belum ada). Hasilnya bisa diatur di tab Objek: ukuran, putar, bayangan, efek, dan warnai ulang.</small>`;
$('dbs').innerHTML=BR2.map(([k,n])=>`<button data-br="${k}" class="${k==D.b?'on':''}"><canvas width="72" height="30"></canvas><small>${n}</small></button>`).join('');
[...$('dbs').children].forEach((b,i)=>{const k=BR2[i][0],d=BD[k]||{},pts=[];for(let t=0;t<=20;t++)pts.push([8+t*2.8,15+Math.sin(t/3)*7,.4+.6*Math.abs(Math.sin(t/4))]);paintS(b.firstChild.getContext('2d'),{b:k,c:'#ff2e7a',z:Math.min(9,d.z||8)*.5+3,o:1,e:0,sd:7,sp:d.sp,sc:d.sc,tp:d.tp,dy:d.dy,p:pts})});
$('dbs').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('dbs').children].forEach(c=>c.classList.toggle('on',c==b));D.b=b.dataset.br;Object.assign(D,{sp:100,sc:0,tp:0,dy:'none',o:100,z:12},BD[D.b]||{});sync()};
pick('dm',b=>{D.m=b.dataset.d2;$('dpn').hidden=D.m=='er';$('der').hidden=D.m!='er'});
$('du').onclick=()=>{const L=DL();if(L&&L.st.length){L.rd.push(L.st.pop());snap();render()}};$('dr2').onclick=()=>{const L=DL();if(L&&L.rd&&L.rd.length){L.st.push(L.rd.pop());snap();render()}};
$('dn2').onclick=()=>{S=new Set();pr=null;drawLayer();snap();render()};$('dc').onclick=()=>{const L=DL();if(L){L.st=[];L.rd=[];snap();render()}};
let CUR2=null;st.addEventListener('pointermove',e=>{if(DRW()){CUR2=pt(e);if(!LV)render()}});st.addEventListener('pointerleave',()=>{CUR2=null;render()});st.addEventListener('pointerup',e=>{if(e.pointerType!='mouse'){CUR2=null;render()}});
const _r1=render;render=function(ex){_r1(ex);if(!ex&&DRW()&&CUR2){const u=W/(cv.getBoundingClientRect().width||W);x.save();x.beginPath();x.arc(CUR2.x,CUR2.y,Math.max(2*u,(D.m=='er'?D.ez:D.z)/2),0,7);x.lineWidth=2*u;x.strokeStyle='#ff2e7a';x.stroke();x.restore()}};
/* fx: pop, burst */
function burst(px,py,n=10){const cs=['#ffe14d','#ff6b9d','#4dd2ff','#b6ff4d','#c6a6ff'];for(let i=0;i<n;i++){const s=document.createElement('span'),a=Math.PI*2*i/n+Math.random()*.5,d=40+Math.random()*50;s.className='pt';s.style.cssText=`left:${px}px;top:${py}px;background:${cs[i%5]};--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;--r:${Math.random()*360}deg`;document.body.append(s);setTimeout(()=>s.remove(),750)}}
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.fab,.card,#ta,#pok,#cx,.cc2 button,#rl button');if(b)burst(e.clientX,e.clientY,b.matches('.fab,.card')?12:7)},true);
const _pi=popIn;popIn=function(L){_pi(L);const r=cv.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,8)};
/* ===== v0.6: Color Grading ===== */
(()=>{const n={sun:'<circle class="a" cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',palette:'<path class="a" d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z"/><circle cx="8" cy="11" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="16" cy="11" r="1.2"/>',curve:'<path d="M3 3v18h18"/><path d="M5 19c6 0 4-12 14-14"/>',grain:'<path d="M5 5h.01M12 4h.01M19 6h.01M8 10h.01M16 11h.01M4 14h.01M11 15h.01M19 16h.01M7 19h.01M14 20h.01"/>'};Object.assign(IC,n);document.querySelector('body>svg').insertAdjacentHTML('beforeend',Object.entries(n).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${v.replace(/class="a"/g,'style="fill:var(--y)"')}</symbol>`).join(''))})();
const CGD={ex:0,br:0,co:0,hi:0,sh:0,sa:0,vi:0,tm:0,tn:0,hu:0,fa:0,gr:0,vg:0},dc=()=>({m:[[0,0],[255,255]],r:[[0,0],[255,255]],g:[[0,0],[255,255]],b:[[0,0],[255,255]]});
const CG={src:null,full:null,p:{...CGD},cv:dc(),ch:'m',sel:-1,cmp:0};let cgq=0;
const CGP=[['Asli',{}],['Neo Pop',{sa:25,co:15,vi:20,tm:8,hi:-10}],['Film',{co:8,fa:14,sa:-10,tm:10,gr:18,vg:12},{m:[[0,10],[64,56],[192,204],[255,250]]}],['Teal Orange',{sa:15,co:12},{r:[[0,0],[100,86],[200,216],[255,255]],b:[[0,24],[128,126],[255,228]]}],['Noir',{sa:-100,co:25,gr:12,vg:25}],['Pudar',{fa:30,co:-10,sa:-15}],['Vivid',{sa:35,vi:30,co:12}],['Dingin',{tm:-35,tn:-5,co:5}],['Hangat',{tm:35,ex:10}],['Moody',{ex:-12,co:20,sh:-20,sa:-20,vg:30,tm:-10}],['Pastel',{ex:15,co:-20,sa:-15,fa:18}],['Cyber',{tm:-20,tn:25,sa:30,co:20},{r:[[0,0],[128,142],[255,255]],b:[[0,26],[128,152],[255,255]]}],['Retro',{fa:25,tm:25,sa:-15,gr:25,vg:20}],['Golden Hour',{tm:40,ex:8,co:10,hi:-15,vg:8}]];
function lut(pts){const n=pts.length,xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),d=[],m=[];for(let i=0;i<n-1;i++)d.push((ys[i+1]-ys[i])/(xs[i+1]-xs[i]||1));m.push(d[0]);for(let i=1;i<n-1;i++)m.push(d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2);m.push(d[n-2]);
 for(let i=0;i<n-1;i++){if(d[i]==0){m[i]=m[i+1]=0}else{const a=m[i]/d[i],b=m[i+1]/d[i],s=a*a+b*b;if(s>9){const t=3/Math.sqrt(s);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}}
 const L=new Uint8ClampedArray(256);let k=0;for(let x=0;x<256;x++){while(k<n-2&&x>xs[k+1])k++;const h=xs[k+1]-xs[k]||1,t=(x-xs[k])/h,t2=t*t,t3=t2*t;L[x]=(2*t3-3*t2+1)*ys[k]+(t3-2*t2+t)*h*m[k]+(-2*t3+3*t2)*ys[k+1]+(t3-t2)*h*m[k+1]}return L}
function proc(c,p,cv,seed){const w=c.width,h=c.height,k=c.getContext('2d'),d=k.getImageData(0,0,w,h),a=d.data,LM=lut(cv.m),LR=lut(cv.r),LG=lut(cv.g),LB=lut(cv.b),
 ex=Math.pow(2,p.ex/50),br=p.br*1.5,co=1+p.co/100,sa=1+p.sa/100,vi=p.vi/100,tr=1+p.tm*.004,tb=1-p.tm*.004,tg2=1-p.tn*.004,tpr=1+p.tn*.002,fa=p.fa/100,gr=p.gr*2.2,vg=p.vg/100,hu=p.hu*Math.PI/180,ch=Math.cos(hu),sh2=Math.sin(hu),cx=w/2,cy=h/2,md=cx*cx+cy*cy;
 let rs=seed||1;const rn=()=>{rs=(rs*1664525+1013904223)|0;return((rs>>>0)/4294967296)-.5};
 for(let i=0,y=0;y<h;y++)for(let x=0;x<w;x++,i+=4){let r=a[i]*ex*tr*tpr,g=a[i+1]*ex*tg2,b=a[i+2]*ex*tb*tpr;
  r+=br;g+=br;b+=br;r=(r-128)*co+128;g=(g-128)*co+128;b=(b-128)*co+128;
  const L=Math.max(0,Math.min(1,(.299*r+.587*g+.114*b)/255)),m=p.hi*L*L*.8+p.sh*(1-L)*(1-L)*.8;r+=m;g+=m;b+=m;
  const gy=.299*r+.587*g+.114*b,mx=Math.max(r,g,b),mn=Math.min(r,g,b),s=sa*(1+vi*(1-(mx-mn)/255));r=gy+(r-gy)*s;g=gy+(g-gy)*s;b=gy+(b-gy)*s;
  if(hu){const R0=r,G0=g,B0=b;r=R0*(.213+ch*.787-sh2*.213)+G0*(.715-ch*.715-sh2*.715)+B0*(.072-ch*.072+sh2*.928);g=R0*(.213-ch*.213+sh2*.143)+G0*(.715+ch*.285+sh2*.14)+B0*(.072-ch*.072-sh2*.283);b=R0*(.213-ch*.213-sh2*.787)+G0*(.715-ch*.715+sh2*.715)+B0*(.072+ch*.928+sh2*.072)}
  if(fa){r=r*(1-fa*.3)+fa*40;g=g*(1-fa*.3)+fa*40;b=b*(1-fa*.3)+fa*40}
  r=r<0?0:r>255?255:r;g=g<0?0:g>255?255:g;b=b<0?0:b>255?255:b;r=LR[LM[r|0]];g=LG[LM[g|0]];b=LB[LM[b|0]];
  if(vg){const dx=x-cx,dy=y-cy,f=1-vg*Math.pow((dx*dx+dy*dy)/md,1.2);r*=f;g*=f;b*=f}
  if(gr){const n=rn()*gr;r+=n;g+=n;b+=n}
  a[i]=r;a[i+1]=g;a[i+2]=b}
 k.putImageData(d,0,0);return c}
function cgFit(){const r=$('cgs').getBoundingClientRect(),c=$('cgc');if(r.width<60||!c.width)return;const k=Math.min((r.width-28)/c.width,(r.height-28)/c.height);c.style.width=c.width*k+'px';c.style.height=c.height*k+'px'}
function cgRender(){if(!CG.src)return;const c=$('cgc'),s=CG.src;c.width=s.width;c.height=s.height;const k=c.getContext('2d');if(CG.cmp)k.drawImage(s,0,0);else{const t=cl(s);proc(t,CG.p,CG.cv,1);k.drawImage(t,0,0)}cgFit()}
function cgQ(){if(!cgq)cgq=requestAnimationFrame(()=>{cgq=0;cgRender()})}
function cgOut(){const o=cl(CG.full);proc(o,CG.p,CG.cv,1);return o}
function cgExport(f){if(!CG.full)return toast('Pilih foto dulu');cgOut().toBlob(b=>dlf(b,'levhyl-grading.'+(f=='jpeg'?'jpg':'png')),'image/'+f,.93)}
const mkcv=c=>Object.assign(dc(),jc(c||{}));
function cgThumbs(){$('cgpr').innerHTML=CGP.map(([n],i)=>`<button data-i="${i}"><canvas width="72" height="54"></canvas><small>${n}</small></button>`).join('');
 [...$('cgpr').children].forEach((b,i)=>{const t=b.firstChild,k=t.getContext('2d'),s=Math.max(72/CG.src.width,54/CG.src.height),w=CG.src.width*s,h=CG.src.height*s;k.drawImage(CG.src,(72-w)/2,(54-h)/2,w,h);proc(t,{...CGD,...CGP[i][1]},mkcv(CGP[i][2]),1)})}
function cgApply(i){CG.p={...CGD,...CGP[i][1]};CG.cv=mkcv(CGP[i][2]);sync();cvDraw();cgQ()}
function cvDraw(){const c=$('cgv'),k=c.getContext('2d'),pts=CG.cv[CG.ch];k.fillStyle='#fff';k.fillRect(0,0,256,256);k.strokeStyle='#ddd';k.lineWidth=1;for(let i=1;i<4;i++){k.beginPath();k.moveTo(i*64,0);k.lineTo(i*64,256);k.moveTo(0,i*64);k.lineTo(256,i*64);k.stroke()}
 const L=lut(pts);k.strokeStyle={m:'#000',r:'#e63946',g:'#2a9d8f',b:'#3a86ff'}[CG.ch];k.lineWidth=3;k.beginPath();for(let x=0;x<256;x++)k[x?'lineTo':'moveTo'](x,255-L[x]);k.stroke();
 pts.forEach((q,i)=>{k.fillStyle=i==CG.sel?'#ff2e7a':'#ffe14d';k.strokeStyle='#000';k.lineWidth=3;k.fillRect(q[0]-6,249-q[1],12,12);k.strokeRect(q[0]-6,249-q[1],12,12)})}
$('cgt').innerHTML='<button id="cgh"><i>§home§</i><small>Home</small></button><label class="b"><i>§image§</i><small>Foto</small><input type="file" id="cgf" accept="image/*" hidden></label><button id="cge"><i>§out§</i><small>Ekspor</small></button><button id="cgz"><i>§reset§</i><small>Reset</small></button><button id="cgk"><i>§layers§</i><small>Ke Editor</small></button>';
$('cgr').innerHTML=[['pr','spark','Preset'],['lt','sun','Cahaya'],['cl','palette','Warna'],['cu','curve','Kurva'],['fx','grain','Efek']].map(([k,i,t])=>`<button data-d="${k}"><i>§${i}§</i><small>${t}</small></button>`).join('');
$('cgp').innerHTML=[['pr','<div id="cgpr"></div><small>Ketuk preset untuk menerapkan, lalu atur lagi di tab lain.</small>'],['lt',`<div class="gr">${R('Exposure','G.ex',-100,100)}${R('Kecerahan','G.br',-100,100)}${R('Kontras','G.co',-100,100)}${R('Highlight','G.hi',-100,100)}${R('Shadow','G.sh',-100,100)}</div>`],
['cl',`<div class="gr">${R('Saturasi','G.sa',-100,100)}${R('Vibrance','G.vi',-100,100)}${R('Suhu','G.tm',-100,100)}${R('Tint','G.tn',-100,100)}${R('Hue °','G.hu',-180,180)}</div>`],
['cu','<div class="row" id="cch"><button data-c3="m" class="on">Master</button><button data-c3="r">R</button><button data-c3="g">G</button><button data-c3="b">B</button></div><canvas id="cgv" width="256" height="256"></canvas><div class="row"><button id="cdel">§trash§ Hapus titik</button><button id="crs">§reset§ Reset kurva</button></div><small>Ketuk untuk menambah titik, seret untuk mengubah.</small>'],
['fx',`<div class="gr">${R('Fade','G.fa',0,100)}${R('Grain','G.gr',0,100)}${R('Vignette','G.vg',0,100)}</div>`]].map(([k,v])=>`<div id="g-${k}" hidden>${v}</div>`).join('');
function dockG(id){const d=$('cgd'),same=d.classList.contains('o')&&d.dataset.o==id,bs=[...$('cgr').children],a=bs.map(b=>b.getBoundingClientRect()),h0=d.offsetHeight;d.classList.toggle('o',!same);d.dataset.o=id;bs.forEach(b=>b.classList.toggle('on',!same&&b.dataset.d==id));[...$('cgp').children].forEach(p=>p.hidden=p.id!='g-'+id);
 const E={duration:380,easing:'cubic-bezier(.2,.9,.2,1)'};bs.forEach((b,i)=>{const r=b.getBoundingClientRect(),dx=a[i].left-r.left,dy=a[i].top-r.top;if(dx||dy)b.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],E)});d.animate([{height:h0+'px'},{height:d.offsetHeight+'px'}],E);if(id=='cu')cvDraw()}
$('cgr').onclick=e=>{const b=e.target.closest('button');if(b)dockG(b.dataset.d)};
$('cgpr').onclick=e=>{const b=e.target.closest('button');if(b)cgApply(+b.dataset.i)};
$('cgf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const im=await dec(await rd(f)),sc=m=>{const k=Math.min(1,m/Math.max(im.width,im.height)),c=mk(Math.max(1,Math.round(im.width*k)),Math.max(1,Math.round(im.height*k)));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c};
 CG.full=sc(3000);CG.src=sc(900);CG.p={...CGD};CG.cv=dc();$('cgc').hidden=false;$('cgm').hidden=true;$('cgb').hidden=false;cgThumbs();cgRender();sync()}catch(_){toast('Gambar tidak bisa dibuka')}};
$('cgz').onclick=()=>{CG.p={...CGD};CG.cv=dc();sync();cvDraw();cgQ()};
$('cge').onclick=()=>ask('<b>Ekspor hasil grading</b><div class="row"><button data-cgx="png">PNG</button><button data-cgx="jpeg">JPG</button></div>');
{const _dc=dlg.onclick;dlg.onclick=e=>{const d=e.target.dataset;if(d.cgx){cgExport(d.cgx);dlg.close();return}_dc(e)}}
$('cgk').onclick=()=>{if(!CG.full)return toast('Pilih foto dulu');const u=cgOut().toDataURL('image/jpeg',.92);show('ed');addImg(u)};
$('cgh').onclick=()=>show('home');
$('cgs').onpointerdown=e=>{if(CG.src&&!e.target.closest('label,button')){CG.cmp=1;cgRender()}};$('cgs').onpointerup=$('cgs').onpointercancel=$('cgs').onpointerleave=()=>{if(CG.cmp){CG.cmp=0;cgRender()}};
$('cch').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...$('cch').children].forEach(c=>c.classList.toggle('on',c==b));CG.ch=b.dataset.c3;CG.sel=-1;cvDraw()};
$('crs').onclick=()=>{CG.cv[CG.ch]=[[0,0],[255,255]];CG.sel=-1;cvDraw();cgQ()};
$('cdel').onclick=()=>{const p=CG.cv[CG.ch];if(CG.sel>0&&CG.sel<p.length-1){p.splice(CG.sel,1);CG.sel=-1;cvDraw();cgQ()}};
{const cvc=$('cgv'),cp=e=>{const r=cvc.getBoundingClientRect();return[Math.max(0,Math.min(255,(e.clientX-r.left)*256/r.width)),Math.max(0,Math.min(255,255-(e.clientY-r.top)*256/r.height))]};let dg=0;
 cvc.onpointerdown=e=>{cvc.setPointerCapture(e.pointerId);const q=cp(e),p=CG.cv[CG.ch];let i=p.findIndex(v=>Math.hypot(v[0]-q[0],v[1]-q[1])<16);if(i<0){i=p.findIndex(v=>v[0]>q[0]);p.splice(i,0,[q[0],q[1]])}CG.sel=i;dg=1;cvDraw();cgQ()};
 cvc.onpointermove=e=>{if(!dg||CG.sel<0)return;const q=cp(e),p=CG.cv[CG.ch],i=CG.sel;p[i][1]=q[1];if(i>0&&i<p.length-1)p[i][0]=Math.max(p[i-1][0]+4,Math.min(p[i+1][0]-4,q[0]));cvDraw();cgQ()};cvc.onpointerup=()=>{dg=0}}
new ResizeObserver(cgFit).observe($('cgs'));
{const _sh=show;show=function(v){_sh(v);if(v=='cg')cgFit()}}
new ResizeObserver(fit).observe(st);size();snap();ui();icons();lastCard();dbAll().then(a=>a.forEach(reg));document.fonts.ready.then(()=>render());
