{
const $=i=>document.getElementById(i),el=(t,o={},...c)=>{const e=document.createElement(t);for(const k in o)k.startsWith('aria-')||k==='role'?e.setAttribute(k,o[k]):e[k]=o[k];e.append(...c.filter(x=>x!=null));return e};
const TYPES={tee:['T-shirt or long sleeve',10,'top'],polo:['Polo',10,'top'],shirt:['Shirt',20,'top'],knit:['Sweater',30,'top'],hoodie:['Hoodie',35,'top'],jacket:['Jacket or coat',40,'top'],pants:['Pants',5,'bottom'],shorts:['Shorts',5,'bottom'],skirt:['Skirt',5,'bottom'],shoes:['Shoes',2,'shoes'],hat:['Hat',50,'extra'],bag:['Bag',60,'extra']};
const rank=i=>i.kind==='tee'&&i.sleeve==='long'?8:TYPES[i.kind][1],grp=i=>TYPES[i.kind][2];
for(const k in TYPES)$('fk').append(el('option',{value:k,textContent:TYPES[k][0]}));
const ls={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const RUBL='[{"poly":[[0.437,0.034],[0.456,0.075],[0.477,0.123],[0.507,0.164],[0.493,0.213],[0.467,0.278],[0.46,0.31],[0.46,0.383],[0.468,0.481],[0.469,0.545],[0.467,0.643],[0.465,0.773],[0.463,0.903],[0.46,0.992],[0.547,0.992],[0.558,0.911],[0.56,0.838],[0.552,0.74],[0.547,0.643],[0.543,0.545],[0.538,0.448],[0.537,0.318],[0.535,0.205],[0.537,0.148],[0.543,0.12],[0.548,0.075],[0.553,0.029],[0.549,-0.006],[0.488,0.0],[0.435,0.013]]}]',RUBH='[{"poly":[[0.403,0.212],[0.406,0.298],[0.379,0.324],[0.358,0.351],[0.355,0.404],[0.357,0.533],[0.358,0.721],[0.356,0.862],[0.357,0.958],[0.638,0.958],[0.638,0.862],[0.639,0.721],[0.643,0.533],[0.646,0.415],[0.64,0.369],[0.625,0.333],[0.594,0.298],[0.591,0.212],[0.5,0.219]]}]';
const SEED=[{id:'s-polo',src:'polo.webp',name:'Cream ribbed polo',kind:'polo',fit:'regular',sleeve:'short',pattern:'textured',collar:true,cw:.33,opens:false},
{id:'s-knit',src:'knit.webp',name:'Blue cable knit',kind:'knit',fit:'boxy',sleeve:'long',pattern:'textured',collar:false,cw:.3,opens:false},
{id:'s-bandana',src:'bandana.webp',name:'Bandana patchwork shirt',kind:'shirt',fit:'boxy',sleeve:'short',pattern:'print',collar:true,cw:.21,opens:true},
{id:'s-hoodie',src:'hoodie.webp',name:'Dark green hoodie',kind:'hoodie',fit:'boxy',sleeve:'long',pattern:'solid',collar:false,cw:.3,opens:false},
{id:'s-leather',src:'leather.webp',name:'Black leather jacket',kind:'jacket',fit:'boxy',sleeve:'long',pattern:'shiny',collar:true,cw:.3,opens:true,shut:true,src2:'leather-open.webp',rub:RUBL},
{id:'s-zip',src:'ziphood.webp',src2:'ziphood-open.webp',rub:RUBH,name:'Grey zip hoodie',kind:'hoodie',fit:'boxy',sleeve:'long',pattern:'solid',collar:false,cw:.3,opens:true},
{id:'s-cap',src:'cap.webp',name:'Sage canvas cap',kind:'hat',fit:'regular',sleeve:'none',pattern:'solid',collar:false,cw:.3,opens:false},
{id:'s-beanie',src:'beanie.webp',name:'Cream logo beanie',kind:'hat',fit:'regular',sleeve:'none',pattern:'textured',collar:false,cw:.3,opens:false},
{id:'s-tee',src:'whitetee.webp',name:'White tee',kind:'tee',fit:'regular',sleeve:'short',pattern:'solid',collar:false,cw:.3,opens:false},
{id:'s-halfzip',src:'halfzip.webp',name:'Red half-zip knit',kind:'knit',fit:'regular',sleeve:'long',pattern:'textured',collar:true,cw:.2,opens:false},
{id:'s-waffle',src:'waffle.webp',name:'Charcoal waffle long sleeve',kind:'tee',fit:'regular',sleeve:'long',pattern:'textured',collar:false,cw:.3,opens:false},
{id:'s-jeans',src:'jeans.webp',name:'Washed black jeans',kind:'pants',fit:'boxy',leg:'straight',sleeve:'none',pattern:'solid',collar:false,cw:.3,opens:false},
{id:'s-olive',src:'olive.webp',name:'Olive double-knee pants',kind:'pants',sleeve:'none',pattern:'solid',collar:false,cw:.3,opens:false},
{id:'s-cargo',src:'cargo.webp',name:'Black cargo pants',kind:'pants',sleeve:'none',pattern:'solid',collar:false,cw:.3,opens:false},
{id:'s-blue',src:'bluejeans.webp',name:'Blue wide jeans',kind:'pants',sleeve:'none',pattern:'solid',collar:false,cw:.3,opens:false}];
let items=[],looks=[],board=ls.get('fb-board',null)||[{id:'s-jeans'},{id:'s-polo'},{id:'s-knit'}],view2=ls.get('fb-view','flat'),ground=ls.get('fb-ground','#3a3a46'),sel=null,filter='all',hist=[];
const by=id=>items.find(i=>i.id===id);

/* ---------- colour ---------- */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const lab=c=>{const [r,g,b]=c.map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4),l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);return[.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s]};
const lch=h=>{const [L,a,b]=lab(rgb(h));return{L,C:Math.hypot(a,b),h:(Math.atan2(b,a)*180/Math.PI+360)%360}};
const dist=(a,b)=>{const x=lab(rgb(a)),y=lab(rgb(b));return Math.hypot((x[0]-y[0])*.7,x[1]-y[1],x[2]-y[2])};
const neutral=h=>{const c=lch(h);return c.C<(c.L<.5?.018:.045)||c.L<.24||(c.L<.4&&c.C<.08&&c.h>230&&c.h<290)};
const NAMES={black:'#222223',charcoal:'#3c3c3e','dark grey':'#5e5e60',grey:'#8c8c8c','light grey':'#c4c4c4',white:'#fafafa',cream:'#ebe4d4',beige:'#cbb894',taupe:'#8f857a',brown:'#6e4a2f',tan:'#b48a5a',navy:'#1f2d50','denim blue':'#48637f','light denim':'#7d95ad','cobalt blue':'#2648a4','royal blue':'#23438f',blue:'#3f73c4','light blue':'#a3c4e2',teal:'#2b7d7c',green:'#3a8148','dark green':'#234237',sage:'#aab09b',olive:'#808228','faded olive':'#75745f','dark olive':'#4c5232',yellow:'#ead04a',mustard:'#c1962c',orange:'#dd7a2e',red:'#c12a2a',burgundy:'#682230',pink:'#e6a2b6',purple:'#6b479c',lavender:'#b9a8dc'};
const cname=h=>{let b='grey',d=9;for(const k in NAMES){const x=near(lab(rgb(h)),lab(rgb(NAMES[k])));if(x<d)d=x,b=k}return b};
function colours(cv){const n=80,c=el('canvas',{width:n,height:n}),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(cv,0,0,n,n);const d=x.getImageData(0,0,n,n).data,P=[];
 for(let i=0;i<d.length;i+=4)if(d[i+3]>240){const c=[d[i],d[i+1],d[i+2]];P.push([c,lab(c)])}
 if(!P.length)return['#888888'];P.sort((a,b)=>a[1][0]-b[1][0]);P.splice(0,P.length*.12|0);let K=[.08,.3,.5,.7,.92].map(q=>P[P.length*q|0]);
 let G;for(let t=0;t<9;t++){G=K.map(()=>[]);for(const p of P){let b=0,m=9;K.forEach((k,i)=>{const e=Math.hypot(...p[1].map((v,j)=>v-k[1][j]));if(e<m)m=e,b=i});G[b].push(p)}K=K.map((k,i)=>G[i].length?[0,1].map(z=>[0,1,2].map(j=>G[i].reduce((s,p)=>s+p[z][j],0)/G[i].length)):k)}
 const out=[];K.map((k,i)=>[hex(k[0]),G[i].length/P.length]).sort((a,b)=>b[1]-a[1]).forEach(([h,w])=>{const o=out.find(o=>dist(o[0],h)<.1);if(o){const t=o[1]+w,A=rgb(o[0]),B=rgb(h);o[0]=hex(A.map((v,j)=>(v*o[1]+B[j]*w)/t));o[1]=t}else out.push([h,w])});
 return out.sort((a,b)=>b[1]-a[1]).filter(o=>o[1]>.06).slice(0,4).map(o=>o[0])}

/* ---------- shape: neck, torso, extents read from the cutout ---------- */
function shape(cv){const w=cv.width,h=cv.height,d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,on=(x,y)=>d[(y*w+x)*4+3]>120;
 const run=(y,c)=>{let l=c,r=c;while(l>0&&on(l-1,y))l--;while(r<w-1&&on(r+1,y))r++;return[l,r]},ext=y=>{let l=0,r=w-1;while(l<w&&!on(l,y))l++;while(r>0&&!on(r,y))r--;return l<=r?[l,r]:null};
 const top=ext(Math.round(h*.02))||[w*.4,w*.6],c=Math.round((top[0]+top[1])/2),R=[];
 const A=[];for(let q=.66;q<.97;q+=.01){const y=Math.round(h*q);if(!on(c,y))continue;const v=run(y,c),e=ext(y);if(q>.7&&q<.9)R.push(v);if(e&&v[1]-v[0]<(e[1]-e[0])*.93)A.push(v)}
 if(A.length>2){R.length=0;R.push(...A)}
 R.sort((a,b)=>(a[1]-a[0])-(b[1]-b[0]));const t=R[R.length*.35|0]||[w*.25,w*.75],wa=ext(Math.round(h*.04))||[0,w];
 // hood: wide at the top, then a narrow neck above the shoulders
 let hood=0,neck=0,nx=0;{let W=0,m=1e9,my=0,mc=0;for(let y=Math.round(h*.06);y<h*.42;y++){const e=ext(y);if(!e)continue;const d=e[1]-e[0];if(d>W&&m===1e9||d>W&&y<h*.2)W=d;if(y>h*.16&&d<m)m=d,my=y,mc=(e[0]+e[1])/2}if(W>m*1.15&&W<w*.6&&my>h*.19)hood=my/h,neck=m/w,nx=mc/w}
 return{hood,neck,nx,n0:top[0]/w,n1:top[1]/w,t0:t[0]/w,t1:t[1]/w,w0:wa[0]/w,w1:wa[1]/w}}

/* ---------- geometry ---------- */
const CX=500,NECK=170,TW={slim:262,regular:286,boxy:312,baggy:334};
let hatBase=132;const setHat=b=>{hatBase=132;for(const p of b){const i=by(p.id);if(i&&i.cv&&i.kind==='hoodie'&&i.shape.hood)hatBase=Math.min(hatBase,place(i,p).y+4)}};
function place(it,p){const w=it.cv.width,h=it.cv.height,s=it.shape,g=grp(it);let k,x,y;
 if(g==='top'){k=TW[it.fit]/((s.t1-s.t0)*w);x=CX-(s.t0+s.t1)/2*w*k;y=it.kind==='hoodie'&&s.hood?NECK+22-s.hood*h*k:NECK-(it.collar?20:0)}
 else if(g==='bottom'){k={slim:212,regular:228,boxy:240,baggy:250}[it.fit]/((s.w1-s.w0)*w);k=Math.min(k,(it.kind==='pants'?730:430)/h);x=CX-(s.w0+s.w1)/2*w*k;y=505}
 else if(g==='shoes'){k=Math.min(270/w,150/h);x=CX-w*k/2;y=1290-h*k}
 else if(it.kind==='hat'){k=Math.min(150/w,125/h);x=CX-w*k/2;y=hatBase-h*k}
 else{k=Math.min(210/w,300/h);x=CX+190;y=600}
 const z=p.s||1;x+=w*k*(1-z)/2;return{x,y,k:k*z,w:w*k*z,h:h*k*z}}
const hd=i=>i.kind==='hoodie'&&i.shape.hood>0;
const SL={none:0,short:1,long:2};
// decides what each piece shows: sleeves hidden under a cover, collar pulled out, front open
function resolve(b){const L=b.map(p=>({p,it:by(p.id)})).filter(o=>o.it&&o.it.cv);
 return L.map((o,i)=>{const {p,it}=o;if(grp(it)!=='top')return{...o,z:i};
  const under=L.slice(0,i).filter(q=>grp(q.it)==='top'),over=L.slice(i+1).filter(q=>grp(q.it)==='top');
  const cover=over.find(q=>!q.it.opens)||null,open=it.opens&&(p.open??(!it.shut&&under.length>0&&!cover&&rank(it)<=40));
  return{...o,open,tuck:over.some(q=>SL[q.it.sleeve]>=SL[it.sleeve]),cover:over[0]||null,sleeves:SL[it.sleeve]===2&&over.length&&over.every(q=>SL[q.it.sleeve]<2)?over.at(-1):null,out:(it.collar||hd(it))&&!!over.length&&(p.out??(hd(it)||!over[0].it.collar)),canOpen:it.opens,canOut:(it.collar||hd(it))&&!!over.length}})}
function part(it,kind){it.parts??={};if(it.parts[kind])return it.parts[kind];const s=it.cv,w=s.width,h=s.height,q=it.shape,c=el('canvas',{width:w,height:h}),x=c.getContext('2d',{willReadFrequently:true});x.beginPath();
 const nc=(q.n0+q.n1)/2,mid=(q.t0+q.t1)/2;
 if(kind.includes('low'))x.rect((q.t0+.02)*w,h*.35,(q.t1-q.t0-.04)*w,h);else if(kind.includes('tuck')){const a=(q.t0+.02)*w,b=(q.t1-.02)*w;const H=it.kind==='hoodie'?q.hood*h:0,u=H?nc*w-.13*w:q.n0*w,v=H?nc*w+.13*w:q.n1*w;x.moveTo(u,H);x.lineTo(v,H);x.lineTo(b,H+h*.3);x.lineTo(b,h);x.lineTo(a,h);x.lineTo(a,H+h*.3)}else x.rect(0,0,w,h);
 x.clip();
 if(kind.includes('L')||kind.includes('R')){x.beginPath();const m=nc*.6+mid*.4;kind.includes('L')?x.rect(0,0,m*w,h):x.rect(m*w,0,w,h);x.clip()}
 if(kind==='collar'&&hd(it)){const H=q.hood*h;x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w,H);x.lineTo((nc+.15)*w,H);x.quadraticCurveTo(nc*w,H+h*.09,(nc-.15)*w,H);x.lineTo(0,H);x.closePath();x.clip()}
 else if(kind==='collar'){const cw=it.cw||.3,H=Math.min(.3,cw*.62*w/h),l=nc-cw/2,r=nc+cw/2;x.beginPath();x.moveTo(q.n0*w-3,-2);x.lineTo(q.n1*w+3,-2);x.lineTo(r*w,H*h);x.lineTo((nc+cw*.21)*w,H*h);x.lineTo(nc*w,H*1.42*h);x.lineTo((nc-cw*.21)*w,H*h);x.lineTo(l*w,H*h);x.closePath();x.clip()}
 x.drawImage(s,0,0);return it.parts[kind]=c}
// long sleeves under a short-sleeve top: find where each sleeve leaves the body
function sleeves(it){if(it.slv)return it.slv;const c=it.cv,w=c.width,h=c.height,d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,on=(x,y)=>x>=0&&x<w&&d[(y*w+x)*4+3]>120,q=it.shape,m=Math.round((q.t0+q.t1)/2*w);
 return it.slv=[-1,1].map(s=>{const e0=(s<0?q.t0:q.t1)*w,edge=new Float32Array(h).fill(-1);let yg=-1,n=0;
  for(let y=Math.round(h*.25);y<h;y++){let x=m;while(on(x+s,y))x+=s;edge[y]=x;if(yg<0){let far=0;for(let k=x+s*3;k>=0&&k<w;k+=s)if(on(k,y)){far=1;break}n=far?n+1:0;if(n>3)yg=y-3}}
  if(yg>0)for(let y=yg+1;y<h;y++)if(Math.abs(edge[y]-edge[y-1])>5)edge[y]=edge[y-1];
  const y0=h*.22,xg=yg<0?e0:edge[yg],line=y=>yg>0&&y>=yg?edge[y]:y<=y0||yg<0?e0:e0+(xg-e0)*(y-y0)/(yg-y0),mid=[];let far=[m,0],low=[m,0];
  for(let y=0;y<h;y++){let a=0,t=0;for(let x=s<0?0:w-1;(x-line(y))*s>0;x-=s)if(on(x,y)){a+=x;t++;if((x-far[0])*s>0)far=[x,y];if(y>low[1])low=[x,y]}if(t>3)mid.push([a/t,y]);else if(mid.length>h*.1)break}
  return{s,line,mid,cuff:[(far[0]+low[0])/2,(far[1]+low[1])/2],piv:[e0,h*.14]}})}
function sleeveCut(it,i,rad){const key='s'+i+Math.round(rad/6);it.parts??={};if(it.parts[key])return it.parts[key];const v=sleeves(it)[i],c=el('canvas',{width:it.cv.width,height:it.cv.height}),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(it.cv,0,0);const D=x.getImageData(0,0,c.width,c.height);
 for(let y=0;y<c.height;y++){const l=v.line(y);for(let k=0;k<c.width;k++)if((k-l)*v.s<=3||Math.hypot(k-v.piv[0],y-v.piv[1])<rad)D.data[(y*c.width+k)*4+3]=0}const W=c.width,H=c.height,seen=new Uint8Array(W*H),q=[];for(const m of v.mid){const j=m[1]*W+Math.round(m[0]);if(D.data[j*4+3]>120&&Math.hypot(m[0]-v.piv[0],m[1]-v.piv[1])>rad+4){seen[j]=1;q.push(j);break}}
 while(q.length){const j=q.pop(),k=j%W;for(const n of[k?j-1:-1,k<W-1?j+1:-1,j-W,j+W])if(n>=0&&n<W*H&&!seen[n]&&D.data[n*4+3]>0)seen[n]=1,q.push(n)}
 for(let j=0;j<W*H;j++)if(!seen[j])D.data[j*4+3]=0;
 x.putImageData(D,0,0);return it.parts[key]=c}
function bodyCut(it,g,cg,cov){const a=Math.max(it.shape.t0*it.cv.width+4,(cg.x+cov.shape.t0*cg.w+7-g.x)/g.k),b=Math.min(it.shape.t1*it.cv.width-4,(cg.x+cov.shape.t1*cg.w-7-g.x)/g.k),key='b'+Math.round(a/3)+'_'+Math.round(b/3);it.parts??={};if(it.parts[key])return it.parts[key];
 const q=it.shape,w=it.cv.width,h=it.cv.height,c=el('canvas',{width:w,height:h}),x=c.getContext('2d',{willReadFrequently:true});if(b>a){x.beginPath();x.moveTo(q.n0*w,0);x.lineTo(q.n1*w,0);x.lineTo(b,h*.34);x.lineTo(b,h);x.lineTo(a,h);x.lineTo(a,h*.34);x.clip();x.drawImage(it.cv,0,0)}return it.parts[key]=c}
function under(o,g){const cov=o.sleeves.it,cg=place(cov,o.sleeves.p),out=[{...g,o,c:bodyCut(o.it,g,cg,cov),r:0}];sleeves(o.it).forEach((v,i)=>{const P=[g.x+v.piv[0]*g.k,g.y+v.piv[1]*g.k];let ang=0,rad=0,sx=0,sy=0;
  if(SL[cov.sleeve]){const k=sleeves(cov)[i].cuff,K=[cg.x+k[0]*cg.k,cg.y+k[1]*cg.k],d=Math.hypot(K[0]-P[0],K[1]-P[1]);let best=1e9,M=null;for(const m of v.mid){const q=[g.x+m[0]*g.k,g.y+m[1]*g.k],e=Math.abs(Math.hypot(q[0]-P[0],q[1]-P[1])-d);if(e<best)best=e,M=q}
   if(M){ang=Math.atan2(K[1]-P[1],K[0]-P[0])-Math.atan2(M[1]-P[1],M[0]-P[0]);ang=Math.atan2(Math.sin(ang),Math.cos(ang));ang=Math.max(-.4,Math.min(.4,ang));const a=M[0]-P[0],b=M[1]-P[1],c=Math.cos(ang),n=Math.sin(ang);sx=K[0]-P[0]-a*c+b*n;sy=K[1]-P[1]-a*n-b*c}rad=d*.55/g.k}
  out.push({...g,x:g.x+sx,y:g.y+sy,o,c:sleeveCut(o.it,i,rad),r:ang||1e-6,px:P[0]+sx,py:P[1]+sy})});return out}
// the hood's opening, in neck widths from the centre of the neck; a collar worn under a hoodie shows only in here
const HOLE=[[-.63,-.21],[-.55,-.266],[-.25,-.25],[0,-.255],[.28,-.25],[.57,-.27],[.63,-.22],[.54,-.154],[.38,-.09],[.17,-.01],[.075,.075],[0,.181],[-.095,.075],[-.21,-.016],[-.35,-.085],[-.51,-.128]];
const inHood=(o,c)=>{const g=place(c.it,c.p),u=c.it.shape.neck*g.w,X=g.x+c.it.shape.nx*g.w,Y=g.y+c.it.shape.hood*g.h,q=place(o.it,o.p);return{...q,y:Y-.2*u,x:q.x+(X-(q.x+(o.it.shape.n0+o.it.shape.n1)/2*q.w)),o,c:part(o.it,'collar'),r:0,hole:HOLE.map(([a,b])=>[X+a*u,Y+b*u])}};
// rub = areas marked as inside (brush strokes or polygons, as fractions). They are drawn behind the clothes underneath.
function split(b,rub){if(!rub?.length)return{cv:b,back:null};const w=b.width,h=b.height,mk=()=>{const c=el('canvas',{width:w,height:h});return[c,c.getContext('2d',{willReadFrequently:true})]},[m,x]=mk();x.lineCap=x.lineJoin='round';
 for(const s of rub){x.beginPath();(s.poly||s.p).forEach(([u,v],i)=>i?x.lineTo(u*w,v*h):x.moveTo(u*w,v*h));if(s.poly){x.closePath();x.fill()}else{x.lineWidth=s.r*2*w;if(s.p.length<2)x.lineTo(s.p[0][0]*w+.1,s.p[0][1]*h);x.stroke()}}
 const[f,a]=mk(),[k,c]=mk();a.drawImage(b,0,0);a.globalCompositeOperation='destination-out';a.drawImage(m,0,0);c.drawImage(b,0,0);c.globalCompositeOperation='destination-in';c.drawImage(m,0,0);return{cv:f,back:k}}
// open photo under another layer: keep the body, hide the sleeves (and the hood, which is drawn on top)
function openTuck(it){it.parts??={};if(it.parts.ot)return it.parts.ot;const s=it.cv2,w=s.width,h=s.height,d=it.base2.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,A=[],B=[];
 for(let y=Math.round(h*.72);y<h*.93;y++){const R=[];let a=-1;for(let x=0;x<=w;x++){const v=x<w&&d[(y*w+x)*4+3]>120;if(v&&a<0)a=x;if(!v&&a>=0){if(x-a>w*.03)R.push([a,x]);a=-1}}if(R.length>2)A.push(R[1][0]),B.push(R.at(-2)[1])}
 const md=(V,q)=>V.length?V.sort((p,z)=>p-z)[V.length>>1]:q,a=md(A,w*.24)+3,b=md(B,w*.76)-3,H=hd(it)?h*it.shape.hood:0,c=el('canvas',{width:w,height:h}),x=c.getContext('2d',{willReadFrequently:true}),n=w*(H?.13:.09);x.beginPath();x.moveTo(w/2-n,H);x.lineTo(w/2+n,H);x.lineTo(b,H+h*.3);x.lineTo(b,h);x.lineTo(a,h);x.lineTo(a,H+h*.3);x.clip();x.drawImage(s,0,0);return it.parts.ot=c}
// near the neck, a layer under an open piece shows only through its opening
function through(c,it,g,Cv){const q=openPlace(Cv.it,place(Cv.it,Cv.p)),B=Cv.it.back,key='th'+Cv.it.id+[(q.x-g.x)/g.k,(q.y-g.y)/g.k,q.w/g.k,c.width].map(v=>Math.round(v/2)).join('_')+(c===it.cv2?'':'t');it.parts??={};if(it.parts[key]&&it.parts[key].back===B)return it.parts[key];
 const w=c.width,h=c.height,m=el('canvas',{width:w,height:h}),a=m.getContext('2d');a.drawImage(B,(q.x-g.x)/g.k,(q.y-g.y)/g.k,q.w/g.k,q.h/g.k);const y0=Math.max(0,(q.y+q.h*.4-g.y)/g.k);a.fillRect(0,y0,w,h);const o=el('canvas',{width:w,height:h}),x=o.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0);x.globalCompositeOperation='destination-in';x.drawImage(m,0,0);o.back=B;return it.parts[key]=o}
// a real photo of the piece worn open: same height as the closed one, centred on the same body line
const openPlace=(it,g)=>{const c=it.cv2,k=g.h/c.height;return{...g,k,w:c.width*k,x:g.x+(it.shape.t0+it.shape.t1)/2*g.w-c.width*k/2}};
function pieces(b){setHat(b);const R=resolve(b),out=[];R.forEach((o,i)=>{const g=place(o.it,o.p),Cv=o.cover&&R.find(z=>z.p===o.cover.p),t=o.tuck?(Cv&&!Cv.open&&(hd(Cv.it)||Cv.it.kind==='jacket'||!o.out)?'tucklow':'tuck'):'';
  if(o.sleeves)out.push(...under(o,g));else
  if(o.open&&o.it.cv2){const q=openPlace(o.it,g);if(o.it.back)out.unshift({...q,o,c:o.it.back,r:0});const c=o.tuck?openTuck(o.it):o.it.cv2;out.push({...q,o,c:o.tuck&&Cv?.open&&Cv.it.back?through(c,o.it,q,Cv):c,r:0})}else if(o.open){const a=26;out.push({...g,x:g.x-a,o,c:part(o.it,t+'L'),r:.035,px:g.x+g.w*.36},{...g,x:g.x+a,o,c:part(o.it,t+'R'),r:-.035,px:g.x+g.w*.64})}else{const c=part(o.it,t||'full');out.push({...g,o,c:o.tuck&&Cv?.open&&Cv.it.back?through(c,o.it,g,Cv):c,r:0})}
  R.slice(0,i).filter(q=>q.out&&q.cover?.p===o.p).forEach(q=>{if(hd(o.it)){if(!o.open)out.push(inHood(q,o))}else{out.push({...place(q.it,q.p),o:q,c:part(q.it,'collar'),r:0,soft:1});if(hd(q.it)&&!q.open)R.slice(0,i).filter(z=>z.out&&z.cover?.p===q.p).forEach(z=>out.push(inHood(z,q)))}})});return out}
function view(b,W,H){setHat(b);const L=b.map(p=>by(p.id)).filter(Boolean),low=L.some(i=>['bottom','shoes'].includes(grp(i))),hat=L.some(i=>i.kind==='hat'),y0=hat?hatBase-140:L.some(i=>i.kind==='hoodie')?25:low?120:85,y1=low?1310:800,s=Math.min(W/(resolve(b).some(o=>o.sleeves)?820:low?700:600),H/(y1-y0));return{s,x:W/2-CX*s,y:(H-(y1-y0)*s)/2-y0*s,low}}
function draw(cv,b,o={}){const W=cv.width,H=cv.height,x=cv.getContext('2d'),v=view(b,W,H);x.setTransform(1,0,0,1,0,0);x.fillStyle=o.bg||ground;x.fillRect(0,0,W,H);x.imageSmoothingQuality='high';
 const dark=lch(o.bg||ground).L<.5;x.setTransform(v.s,0,0,v.s,v.x,v.y);
 if(o.ghost&&!v.low){x.save();x.strokeStyle=x.fillStyle=dark?'#ffffff70':'#00000055';x.lineWidth=2.5;x.setLineDash([9,9]);x.beginPath();x.moveTo(385,520);x.lineTo(615,520);x.lineTo(655,1230);x.lineTo(525,1230);x.lineTo(500,690);x.lineTo(475,1230);x.lineTo(345,1230);x.closePath();x.stroke();x.font='600 21px "Schibsted Grotesk",sans-serif';x.textAlign='center';x.fillText('Add pants',500,678);x.restore()}
 for(const q of pieces(b)){x.save();const f=v.s;if(q.hole){const pth=()=>{x.beginPath();q.hole.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath()};pth();x.clip();x.shadowColor='#000a';x.shadowBlur=9*f;x.shadowOffsetY=2*f;x.drawImage(q.c,q.x,q.y,q.w,q.h);x.shadowColor='#000';x.shadowBlur=8*f;x.shadowOffsetY=0;x.strokeStyle='#0006';x.lineWidth=2;pth();x.stroke();x.restore();continue}x.shadowColor=q.soft?'#0005':'#0000004d';x.shadowBlur=(q.soft?7:16)*f;x.shadowOffsetY=(q.soft?2:7)*f;if(q.r){const py=q.py??q.y+30;x.translate(q.px,py);x.rotate(q.r);x.translate(-q.px,-py)}x.drawImage(q.c,q.x,q.y,q.w,q.h);x.restore()}
 if(o.sel&&by(o.sel)){const p=b.find(p=>p.id===o.sel);if(p){let g=place(by(o.sel),p);if(by(o.sel).cv2&&resolve(b).find(q=>q.p===p)?.open)g=openPlace(by(o.sel),g);x.strokeStyle=dark?'#9ba4ff':'#2246b5';x.lineWidth=2/v.s*devicePixelRatio;x.setLineDash([]);x.strokeRect(g.x-6,g.y-6,g.w+12,g.h+12)}}return v}
const L0=b=>b.some(p=>by(p.id));

/* ---------- styling rules ---------- */
const main=i=>i.colors[0]||'#888888';
// color dictionary: is this pair printed together on a page?
const LAB=PALETTES.map(p=>p.c.map(h=>lab(rgb(h)))),near=(a,b)=>Math.hypot((a[0]-b[0])*.6,(a[1]-b[1])*1.8,(a[2]-b[2])*1.8),close=(a,b)=>near(lab(rgb(a)),lab(rgb(b)))<.07,memo=new Map();
function match(cols,tol=.075){const T=cols.map(h=>lab(rgb(h))),out=[];LAB.forEach((P,i)=>{const used=new Set();let e=0,n=0;for(const t of T){let b=-1,m=tol;P.forEach((c,j)=>{const d=near(t,c);if(!used.has(j)&&d<m)m=d,b=j});if(b>=0){used.add(b);e+=m;n++}}if(n)out.push({i,n,e:e/n,used})});return out.sort((a,b)=>b.n-a.n||a.e-b.e)}
function booked(a,b){const k=a+b;if(!memo.has(k)){const m=match([a,b],.06)[0];memo.set(k,m?.n===2?PALETTES[m.i].n:'')}return memo.get(k)}
function pair(a,b){const A=main(a),B=main(b),x=lch(A),y=lch(B),na=neutral(A),nb=neutral(B);let s,w;
 const echo=(p,q)=>p.colors.length>1&&p.colors.slice(1).some(c=>dist(c,main(q))<.1);
 if(na&&nb){const d=Math.abs(x.L-y.L);s=d>.18?.88:d<.06?.62:.74;w=d>.18?'neutral with clear light and dark contrast':'neutral on neutral, close in shade'}
 else if(na||nb){s=.9;w='a color against a neutral'}
 else{let d=Math.abs(x.h-y.h);d=Math.min(d,360-d);const m=Math.min(x.C,y.C)<.09?.15:0;if(d<35)s=.85,w='two shades of the same family';else if(d>145)s=.75+m,w='opposite colors, a strong contrast';else s=.45+m*1.5,w='two unrelated colors'}
 if(echo(a,b)||echo(b,a)){s=Math.min(1,s+.12);w+=', and one piece picks up a color in the other'}
 const bk=booked(A,B);if(bk){s=Math.min(1,Math.max(s,.8)+.05);w+=`. Your color dictionary pairs them too, on the ${bk} page`}
 if(a.pattern==='print'&&b.pattern==='print')s-=.35;return{s,w}}
// ---- honest review: start from full marks, take points off for each real problem, and say what it is
let votes={};const setKey=L=>L.map(i=>i.id).sort().join('+'),shiny=i=>i.pattern==='shiny'||/leather|patent|satin/i.test(i.name)&&grp(i)==='top';
const levels=[[.93,'Great match'],[.75,'Works'],[.6,'Not quite'],[-9,'Does not match']],level=s=>levels.find(l=>s>=l[0])[1];
// how much of the outfit each piece takes up: measured on the current board, estimated for ideas
const guessShare=L=>{const T=L.filter(i=>grp(i)==='top'),w=L.map(i=>{const g=grp(i);if(g==='bottom')return i.kind==='pants'?36:24;if(g==='shoes')return 6;if(g==='extra')return 6;const n=T.length,k=T.indexOf(i);if(k===n-1)return n>1&&i.opens&&!i.shut?36:46;return k===n-2?(T[n-1].opens&&!T[n-1].shut?14:6):2}),t=w.reduce((a,x)=>a+x,0);return w.map(x=>x/t)};
function realShare(b,L){const W=140,H=180,c=el('canvas',{width:W,height:H}),x=c.getContext('2d',{willReadFrequently:true}),v=view(b,W,H);x.imageSmoothingEnabled=false;x.setTransform(v.s,0,0,v.s,v.x,v.y);
 for(const q of pieces(b)){const n=L.indexOf(q.o.it);if(n<0)continue;const w=Math.max(1,Math.ceil(q.w*v.s)),h=Math.max(1,Math.ceil(q.h*v.s)),t=el('canvas',{width:w,height:h}),y=t.getContext('2d');y.drawImage(q.c,0,0,w,h);y.globalCompositeOperation='source-in';y.fillStyle=`rgb(${(n+1)*20},0,0)`;y.fillRect(0,0,w,h);x.save();if(q.hole){x.beginPath();q.hole.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.clip()}if(q.r){const py=q.py??q.y+30;x.translate(q.px,py);x.rotate(q.r);x.translate(-q.px,-py)}x.drawImage(t,q.x,q.y,q.w,q.h);x.restore()}
 const d=x.getImageData(0,0,W,H).data,N=L.map(()=>0);let t=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){const n=Math.round(d[i]/20)-1;if(n>=0&&n<N.length)N[n]++,t++}return t?N.map(n=>n/t):guessShare(L)}
function rate(b,plain,real){const L=b.map(p=>by(p.id)).filter(Boolean),T=L.filter(i=>grp(i)==='top'),bad=[],good=[];if(!L.length)return{s:0,L,T,bad,good};
 const sh=real?realShare(b,L):guessShare(L),X=L.map((i,n)=>({i,a:sh[n],...lch(main(i))})),nm=x=>x.i.name.replace(/^./,c=>c.toLowerCase()),no=(p,why,fix)=>bad.push({p,why,fix}),yes=(p,why)=>good.push({p,why});
 const strong=X.filter(x=>x.C>=.07&&!neutral(main(x.i))),small=x=>['extra','shoes'].includes(grp(x.i)),vivid=strong.filter(x=>!small(x)),accent=strong.filter(small),denim=x=>x.h>225&&x.h<275&&x.C<.09,muted=X.filter(x=>x.C>=.022&&x.C<.07&&x.L>.42&&x.L<.8&&!denim(x)&&grp(x.i)!=='extra'),light=X.filter(x=>x.L>=.8&&grp(x.i)!=='extra'),dark=X.filter(x=>x.L<.42&&x.C<.02);
 if(L.length>1){
  // colour
  if(vivid.length&&!light.length&&dark.length){const v=vivid[0],deep=v.L<.42;no(deep?.17:.08,`${cap(cname(main(v.i)))} next to ${cname(main(dark[0].i))} looks heavy, and nothing light breaks it up.`,'Add something white or cream.')}
  if(vivid.length&&muted.length&&!light.length)no(.11,`The strong ${cname(main(vivid[0].i))} and the washed-out ${cname(main(muted[0].i))} pull against each other.`,'A white or cream layer between them calms it down.');
  for(let i=0;i<vivid.length;i++)for(let j=i+1;j<vivid.length;j++){let d=Math.abs(vivid[i].h-vivid[j].h);d=Math.min(d,360-d);if(d>30)no(d>140?.16:.24,`${cap(cname(main(vivid[i].i)))} and ${cname(main(vivid[j].i))} are both loud, so they fight for attention.`,'Keep one and make the other neutral.')}
  const fam=[];for(const v of strong){const f=fam.find(f=>{let d=Math.abs(f[0].h-v.h);d=Math.min(d,360-d);return d<=30});f?f.push(v):fam.push([v])}
  const same=new Set();for(const f of fam){const part=f.reduce((n,x)=>n+x.a,0),pc=Math.round(part*100),nmC=cname(main([...f].sort((p,q)=>q.a-p.a)[0].i));
   if(f.length>1){f.slice(1).forEach(x=>same.add(x));if(part>.25)no(part>.7?.34:part>.4?.26:.16,`Too much ${nmC}: about ${pc}% of the outfit, on ${join(f.map(nm))}.`,`Keep ${nmC} on one piece and make the other white, black, grey or cream.`);else yes(.04,`${nmC} repeated in a small amount (${pc}%)`)}
   else if(part>.62)no(.1,`${cap(nmC)} covers about ${pc}% of the outfit, which is a lot for a strong color.`,'Open it over something plain, or balance it with a longer neutral layer.')}
  const loud=X.filter(x=>vivid.includes(x)&&!same.has(x)||x.i.pattern==='print'||shiny(x.i));if(loud.length>1)no(.12*(loud.length-1),`Too many statement pieces: ${join(loud.map(nm))}.`,'Let one stand out and keep the rest plain.');
  const Ls=X.map(x=>x.L),span=Math.max(...Ls)-Math.min(...Ls);
  if(span<.13&&!vivid.length)no(.13,'Everything is about the same shade, so it looks flat.','Add one lighter or darker piece.');
  for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++){const a=X[i],c=X[j];if([a,c].every(x=>grp(x.i)!=='extra'&&x.C>=.022&&!denim(x)&&!vivid.includes(x))&&Math.abs(a.L-c.L)<.09){let d=Math.abs(a.h-c.h);d=Math.min(d,360-d);if(d>35&&d<150)no(.1,`${cap(cname(main(a.i)))} and ${cname(main(c.i))} are close in shade but not the same color, so it looks like a near miss.`,'Make the gap bigger, or match them properly.')}}
  if(span>.4&&light.length)yes(.04,'clear light and dark contrast');const pr=X.filter(x=>x.i.pattern==='print');if(pr.length===1&&!strong.length&&loud.length===1&&X.length>2)yes(.05,'one print with plain pieces around it');if(!vivid.length&&accent.length===1)yes(.04,`a small pop of ${cname(main(accent[0].i))}`);if(accent.length>1&&fam.length>1)no(.1,'The accessories bring in different strong colors.','Pick one accent color.');if(vivid.length&&accent.length&&fam.length>1&&accent.length<2)no(.1,`${cap(nm(accent[0]))} adds a second strong color.`,'Match it to a neutral instead.');if(vivid.length===1&&light.length&&loud.length===1)yes(.05,`one strong color with calm pieces around it`);
  let bk='';for(let i=0;i<L.length&&!bk;i++)for(let j=i+1;j<L.length&&!bk;j++)if(!neutral(main(L[i]))||!neutral(main(L[j])))bk=booked(main(L[i]),main(L[j]));if(bk)yes(.03,`a pairing from your color dictionary (${bk} page)`)}
 // layering
 let lb=0;for(let i=1;i<T.length;i++){const a=T[i-1],c=T[i];if(a.collar&&c.collar&&c.kind!=='jacket')lb+=.26,no(.26,`Two collars fight: ${nm({i:a})} and ${nm({i:c})}.`,'Swap the inner one for a plain tee.');if(thick(a,c))lb+=.26,no(.26,`The ${nm({i:a})} is too thick to go under the ${nm({i:c})}.`,'Put the thicker piece on the outside.')}
 // fit
 const B=L.find(i=>grp(i)==='bottom'),top=T.at(-1);if(B&&top){if(top.fit==='slim'&&B.fit==='slim')no(.1,'Slim on slim looks tight all over.','Loosen one of them.');if(top.fit==='baggy'&&B.leg==='flare')no(.08,'An oversized top hides the shape of flared pants.','Go shorter or slimmer on top.')}
 if(T.length>1&&!lb)yes(.03,'layers that sit well together');
 bad.sort((a,b)=>b.p-a.p);let v=.88-bad.reduce((a,x)=>a+x.p,0)+Math.min(.12,good.reduce((a,x)=>a+x.p,0));const V=votes[setKey(L)];
 if(!plain&&Object.keys(votes).length){let n=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)n+=liked(L[i].id,L[j].id);v+=Math.max(-.12,Math.min(.12,n));if(V)v=V>0?1.05:.3}
 return{sh,s:Math.min(plain||!V?1:1.05,v),L,T,bad,good,lb,vote:V}}
// what the wearer said before nudges pairs that keep showing up in outfits they like or dislike
function liked(a,b){let g=0,n=0;for(const k in votes){const q=k.split('+');if(q.includes(a)&&q.includes(b))votes[k]>0?g++:n++}return g?Math.min(.06,g*.03):n>1?-.04*Math.min(3,n-1):0}
// the single change from the closet that helps most
function better(L){const now=rate(L.map(i=>({id:i.id})),0).s;let best=null;const tr=(l,text)=>{const o=l.sort((a,b)=>rank(a)-rank(b)),R=o.filter(i=>grp(i)==='top');if(!R.length||new Set(R.map(rank)).size<R.length)return;const s=rate(o.map(i=>({id:i.id}))).s;if(!best||s>best.s+.004)best={s,l:o,text}};
 const rest=items.filter(i=>i.cv&&!L.includes(i));for(const x of L){for(const y of rest)if(grp(x)===grp(y)&&grp(x)!=='extra')tr([...L.filter(i=>i!==x),y],`Swap the ${x.name} for the ${y.name}.`)}
 for(const y of rest)if(grp(y)==='top'&&L.filter(i=>grp(i)==='top').length<3)tr([...L,y],`Add the ${y.name}.`);for(const x of L)if(['top','extra'].includes(grp(x)))tr(L.filter(i=>i!==x),`Take off the ${x.name}.`);
 return best&&best.s>now+.05?best:null}
const thick=(a,b)=>rank(a)>=30&&rank(a)>rank(b);
const join=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
function notes(){const N=$('notes'),r=rate(board,0,1);theory(r);const {L,T}=r;N.replaceChildren();const add=(h,t,sw)=>N.append(el('div',{},el('h3',{textContent:h}),sw?el('div',{className:'sw'},...sw.map(c=>{const i=el('i',{title:cname(c)});i.style.background=c;return i})):null,el('p',{textContent:t})));
 if(!L.length){$('verdict').textContent='Empty board';add('Start an outfit','Tap a top and some pants in your closet.');return}
 const lv=L.length<2?'Add another piece':r.vote>0?'You like this one':r.vote<0?'You said no to this':r.lb?'Fix the layering':level(r.s);$('verdict').textContent=lv;$('verdict').dataset.v=L.length<2?'':r.s>=.93?'great':r.s>=.75?'ok':'bad';
 const cols=[...new Map(L.map(i=>[cname(main(i)),main(i)])).values()];let t;
 if(L.length>1){const box=el('div',{id:'review'},el('h3',{textContent:{'Great match':'This works well','Works':r.bad.some(x=>x.p>=.05)?'This works, with a note':'This works','Not quite':'Honestly, not quite','Does not match':'Honestly, this does not match','Fix the layering':'The layering is off','You like this one':'You like this one','You said no to this':'You said no to this'}[lv]}));
  const real=r.bad.filter(x=>x.p>=.05);if(real.length)box.append(el('ul',{},...real.slice(0,3).map(x=>el('li',{textContent:x.why+(x.fix?' '+x.fix:'')}))));else box.append(el('p',{textContent:r.good.length?`It has ${join(r.good.map(x=>x.why))}.`:'Nothing clashes. It is safe, not exciting.'}));
  if(r.s<.85){const b=better(L);if(b)box.append(el('p',{style:'margin-top:6px'},el('b',{textContent:'Try this: '}),b.text+' '),el('button',{textContent:'Show me',style:'margin-top:6px',onclick(){keep();board=b.l.map(i=>({...(board.find(p=>p.id===i.id)||{id:i.id})}));sel=null;changed()}}))}
  const vb=(v,tx)=>el('button',{textContent:tx,'aria-pressed':r.vote===v,onclick(){const k=setKey(L);if(votes[k]===v){delete votes[k];drop('r-'+k)}else{votes[k]=v;store({id:'r-'+k,type:'rate',v,t:Date.now()})}notes();showIdeas()}});box.append(el('div',{className:'row',style:'margin-top:10px'},el('span',{className:'mut',textContent:'What do you think?'}),vb(1,'Looks good'),vb(-1,'Looks off')));N.append(box)}
 t=L.length<2?`${L[0].name} is mostly ${cname(main(L[0]))}. ${neutral(main(L[0]))?'It is a neutral, so almost any color works with it.':'It is a strong color, so start with white, cream or black around it.'}`:`${cap(join(cols.map(cname)))}.`;
 if(L.length<2)add('Color',t,cols);else{const m=new Map();L.forEach((i,n)=>{const k=cname(main(i)),o=m.get(k)||{c:main(i),v:0};o.v+=r.sh[n];m.set(k,o)});const P=[...m].sort((a,b)=>b[1].v-a[1].v).filter(p=>p[1].v>=.005);
  N.append(el('div',{},el('h3',{textContent:'Color balance'}),el('div',{className:'mix'},...P.map(([k,o])=>{const i=el('i',{title:k});i.style.background=o.c;i.style.flexGrow=o.v;return i})),el('p',{textContent:P.map(([k,o])=>`${cap(k)} ${Math.max(1,Math.round(o.v*100))}%`).join(', ')+'.'})))}
 const B=L.find(i=>grp(i)==='bottom'),top=T.at(-1),wide=f=>f==='boxy'||f==='baggy';
 t=top?(B?(wide(top.fit)&&wide(B.fit)?'Loose on loose. Good for a relaxed shape, but keep the top short or half-tuck it.':wide(top.fit)?'Wide on top and slimmer below, an easy balanced shape.':wide(B.fit)?'Neat on top with volume below. This makes legs look longer.':'Close to the body all over. Clean, though a little volume would add shape.'):`The ${FITN(top.fit,top.kind)} top wants ${wide(top.fit)?'straight or wide pants':'straight pants'}.`):'Add a top to judge the shape.';
 if(B?.leg)t+=` ${B.name}: ${FITN(B.fit,B.kind)} fit, ${LEG[B.leg]} leg.${{tapered:' Shows off the shoes, so any pair works.',straight:' Goes with nearly any shoe.',bootcut:' Made to sit over boots or chunky shoes.',flare:' Balance the wide hem with a fitted or short top.',wide:' Keep the top short or tucked so the legs look long.'}[B.leg]}`;add('Fit',t);dict(L);
 t='';const R=resolve(board).filter(o=>grp(o.it)==='top');
 if(T.length<2)t=T.length?`One layer. To add another, try something ${T[0].kind==='jacket'?'like a plain tee, knit or hoodie underneath':rank(T[0])>=30?'with a collar underneath':'over it'}.`:'No tops yet.';
 else{const s=[];R.forEach((o,i)=>{const n=R[i+1];if(o.out)s.push(hd(o.cover.it)?(R.find(z=>z.p===o.cover.p)?.open?`${o.it.name} shows under the open hoodie.`:`Collar of the ${o.it.name} shows inside the hood.`):`${hd(o.it)?'Hood':'Collar'} of the ${o.it.name} sits outside the ${o.cover.it.name}.`);if(o.open)s.push(`${o.it.name} is worn open.`);else if(o.it.kind==='jacket'&&o.canOpen)s.push(`${o.it.name} is worn closed, so it hides what is under it. Tap Worn open to show the layers.`);if(n){if(o.it.collar&&n.it.collar&&n.it.kind!=='jacket')s.push(`Two collars fight. Swap the ${o.it.name} for a plain tee.`);if(o.sleeves?.p===n.p)s.push(`Long sleeves show under the ${n.it.name}.`);if(thick(o.it,n.it))s.push(`The ${o.it.name} is thick, so it can bunch up under the ${n.it.name}. A thin long sleeve sits flatter.`);if(o.it.pattern==='print'&&!o.open&&!n.it.opens)s.push(`Only let the collar and a bit of hem of the ${o.it.name} show.`)}});t=s.join(' ')||'Light to heavy, so it will sit well.'}
 add('Layering',t);
 const miss=[];if(!B)miss.push('pants');if(!L.some(i=>grp(i)==='shoes'))miss.push('shoes');if(miss.length)add('To finish it','Add '+join(miss)+'.')}
// Color Theory card: the match, and the color dictionary page nearest to the outfit
function theory(r){const two=r.L.length>1,c=r.L.map(main),pg=c.length?PALETTES[match(c,.09)[0]?.i]:null;
 $('pageN').textContent=pg?pg.n+' palette':'';$('palette').hidden=!pg;$('pct').hidden=!two;$('pct').textContent=Math.round(Math.max(0,Math.min(1,r.s))*100)+'% match';$('pct').dataset.v=r.s>=.93?'great':r.s>=.75?'ok':'bad';
 $('palette').replaceChildren(...(pg?pg.c:[]).map(h=>{const i=el('i',{title:cname(h)});i.style.background=h;return i}))}
function dict(L){const cols=[...new Set(L.map(main))],M=match(cols,.085),box=el('div',{},el('h3',{textContent:'From your color dictionary'})),seen=new Set();let k=0;
 const has=m=>items.some(i=>!L.includes(i)&&PALETTES[m.i].c.some((c,j)=>!m.used.has(j)&&close(c,main(i))));M.forEach(m=>m.own=has(m));M.sort((a,b)=>b.n-a.n||b.own-a.own||a.e-b.e);
 for(const m of M){if(seen.has(PALETTES[m.i].n))continue;if(k>2||m.n<Math.min(2,cols.length)&&k)break;const P=PALETTES[m.i],rest=P.c.filter((c,j)=>!m.used.has(j)),names=[...new Set(rest.map(cname))].filter(n=>!cols.some(c=>cname(c)===n)),key=names.join();if(!names.length||seen.has(key))continue;seen.add(key);seen.add(P.n);k++;
  const own=items.find(i=>!L.includes(i)&&rest.some(c=>close(c,main(i))));
  box.append(el('div',{className:'sw'},...P.c.map(c=>{const i=el('i',{title:cname(c)});i.style.background=c;return i})),el('p',{textContent:`${P.n} page: add ${names.length>1?names.slice(0,-1).join(', ')+' or '+names.at(-1):names[0]}.${own?` Your ${own.name} fits.`:''}`}))}
 if(!k)box.append(el('p',{textContent:'No page has a color close enough to these.'}));$('notes').append(box)}
const cap=s=>s[0].toUpperCase()+s.slice(1);
function ideas(){const A=items.filter(i=>i.cv),must=$('use').checked&&sel?sel:null,g=n=>A.filter(i=>grp(i)===n).sort((a,b)=>(b.id===must)-(a.id===must)).slice(0,20),T=g('top').sort((a,b)=>rank(a)-rank(b));let C=[];
 const ok=(a,b)=>rank(a)<rank(b);for(let i=0;i<T.length;i++){C.push([T[i]]);for(let j=0;j<T.length;j++)if(ok(T[i],T[j])){C.push([T[i],T[j]]);for(const k of T)if(ok(T[j],k)&&rank(k)===40)C.push([T[i],T[j],k])}}
 const sc=l=>rate(l.map(i=>({id:i.id}))).s,topn=(l,n)=>l.map(x=>[x,sc(x)]).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]);
 const mt=must&&by(must);if(mt&&grp(mt)==='top')C=C.filter(l=>l.includes(mt));C=topn(C,40);
 for(const n of['bottom','shoes']){let l=g(n);if(!l.length)continue;if(mt&&grp(mt)===n)l=[mt];C=topn(C.flatMap(c=>l.map(i=>[i,...c])),160)}
 if(mt&&grp(mt)==='extra')C=C.map(c=>[...c,mt]);
 const pool=C.map(c=>[c,sc(c)]).filter(c=>c[1]>=.75),used={},out=[];while(pool.length&&out.length<8){let bi=0,bs=-9;pool.forEach((c,i)=>{const v=c[1]-c[0].reduce((n,x)=>n+(used[x.id]||0)*(must===x.id?0:.035),0)-(c[0].length<3?.02:0);if(v>bs)bs=v,bi=i});const c=pool.splice(bi,1)[0][0];c.forEach(x=>used[x.id]=(used[x.id]||0)+1);out.push(c)}const H=g('extra').filter(i=>i.kind==='hat'),hu={};if(H.length&&!(mt&&grp(mt)==='extra')){let n=0;out.forEach(c=>{if(c.some(i=>i.kind==='hoodie')||n++%2)return;const o=H.map(h=>[h,sc([...c,h])-(hu[h.id]||0)*.2,sc([...c,h])]).sort((p,q)=>q[1]-p[1])[0];if(o[2]>=sc(c)-.02&&o[2]>=.75)c.push(o[0]),hu[o[0].id]=(hu[o[0].id]||0)+1})}return out.map(c=>[c,sc(c)]).sort((p,q)=>q[1]-p[1]).map(c=>c[0])}

/* ---------- mannequin ---------- */
// Each zone is a CSS box on the .preview-stage (see .zone rules). f = how many board units fill that box, x/y = the board point at its top centre.
const ZONE={hat:{f:200},top:{f:567,x:CX,y:NECK},bottom:{f:460,x:CX,y:505},shoes:{f:270,x:CX,y:1140},bag:{f:210,x:CX+295,y:600}},zoneOf=i=>i.kind==='hat'||i.kind==='bag'?i.kind:grp(i);
// what to draw, back to front. The order comes from the Layers list only.
// hats are sized to the head with the brim at the brow; pants are lengthened to the ankle, mostly in height so they don't get much wider
const HAT={w:70,brow:58},ANKLE=157;
function fitDoll(g){const it=g.q.o.it,s=g.q.o.p.s||1;if(g.z==='hat'){g.h*=HAT.w*s/g.w;g.w=HAT.w*s;g.l=50-g.w/2;g.t=HAT.brow-g.h}else if(it.kind==='pants'){const k=Math.max(1,Math.min(1.4,ANKLE*s/g.h)),x=k**.45;g.h*=k;g.w*=x;g.l=50+(g.l-50)*x}return g}
function dolls(b){return pieces(b).map(q=>{const z=zoneOf(q.o.it),Z=ZONE[z],y0=z==='hat'?hatBase-125:Z.y,x0=Z.x??CX,pc=v=>v/Z.f*100;return fitDoll({q,z,l:50+pc(q.x-x0),t:pc(q.y-y0),w:pc(q.w),h:pc(q.h),r:q.r,ox:(q.px-q.x)/q.w*100,oy:((q.py??q.y+30)-q.y)/q.h*100,hole:q.hole?.map(([x,y])=>[(x-q.x)/q.w*100,(y-q.y)/q.h*100])})})}
// sleeves laid out very wide would leave the frame, so the whole figure steps back a little
const ZW={hat:25,top:82,bottom:62,shoes:40,bag:30},stepBack=D=>D.some(g=>g.q.o.sleeves)?.85:Math.min(1,49/Math.max(49,...D.filter(g=>g.z!=='bag').map(g=>{const k=ZW[g.z]/100;return Math.max((50-g.l)*k,(g.l+g.w-50)*k)})));
const copies=new WeakMap(),copyOf=c=>{let d=copies.get(c);if(!d){const k=Math.min(1,560/Math.max(c.width,c.height));d=el('canvas',{width:Math.max(1,Math.round(c.width*k)),height:Math.max(1,Math.round(c.height*k))});const x=d.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,d.width,d.height);copies.set(c,d)}return d};
function dress(){const D=dolls(board);$('doll').style.transform=`scale(${stepBack(D)})`;$('garments').replaceChildren(...D.map((g,i)=>{const c=copyOf(g.q.c);c.className='garment';c.style.cssText=`left:${g.l}%;top:${g.t}%;width:${g.w}%;height:${g.h}%;`+(g.r?`transform:rotate(${g.r}rad);transform-origin:${g.ox}% ${g.oy}%;`:'')+(g.hole?`clip-path:polygon(${g.hole.map(p=>p.map(v=>v.toFixed(2)+'%').join(' ')).join()});`:'');const z=el('div',{className:'zone '+g.z},c);z.style.zIndex=i+1;z.dataset.id=g.q.o.p.id;return z}));const n=hoodAt(D);if(n>=0){const t=document.createElement('template');t.innerHTML=`<svg class="mq-head" viewBox="0 0 100 200" aria-hidden="true" style="z-index:${n+1}"><g fill="url(#mqA)"><path d="${HEAD}"/><ellipse cx="50" cy="24.8" rx="7.8" ry="10.2" stroke="#fff" stroke-opacity=".09" stroke-width=".5"/></g></svg>`;$('garments').children[n].after(t.content)}}
// the same picture on a canvas, for sharing
async function drawDoll(cv,b){const x=cv.getContext('2d'),D=dolls(b),H=cv.height*.94*stepBack(D),W=H/2,X=(cv.width-W)/2,Y=(cv.height-H)/2,A={hat:[.065,.5,.25],top:[.19,.5,.82],bottom:[.45,.5,.62],shoes:[.88,.5,.4],bag:[.47,.88,.3]};x.fillStyle=backdrop();x.fillRect(0,0,cv.width,cv.height);x.imageSmoothingQuality='high';
 const svg=$('mannequin').cloneNode(true);svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width',Math.round(W));svg.setAttribute('height',Math.round(H));const m=el('img',{src:'data:image/svg+xml,'+encodeURIComponent(svg.outerHTML)});await m.decode();x.drawImage(m,X,Y,W,H);
 const n=hoodAt(D);for(const[i,g]of D.entries()){const[t,l,w]=A[g.z],zw=w*W,zx=X+l*W-zw/2,zy=Y+t*H,gx=zx+g.l/100*zw,gy=zy+g.t/100*zw,gw=g.w/100*zw,gh=g.h/100*zw;x.save();if(g.hole){x.beginPath();g.hole.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](gx+a/100*gw,gy+b/100*gh));x.clip()}x.shadowColor='#00000073';x.shadowBlur=W*.04;x.shadowOffsetY=W*.024;if(g.r){const px=gx+g.ox/100*gw,py=gy+g.oy/100*gh;x.translate(px,py);x.rotate(g.r);x.translate(-px,-py)}x.drawImage(g.q.c,gx,gy,gw,gh);x.restore();if(i===n){x.save();x.translate(X,Y);x.scale(W/100,W/100);const f=x.createLinearGradient(30,14,62,196);f.addColorStop(0,'#3A3A46');f.addColorStop(1,'#262630');x.fillStyle=f;x.fill(new Path2D(HEAD));x.beginPath();x.ellipse(50,24.8,7.8,10.2,0,0,7);x.fill();x.restore()}}}
// the default background is a little darker behind the dark mannequin, so its outline still reads
const backdrop=()=>view2==='mannequin'&&ground==='#3a3a46'?'#18181d':ground;
// index of the last hoodie piece: the head goes right in front of it
const hoodAt=D=>D.findLastIndex(g=>hd(g.q.o.it)&&!g.hole&&!g.q.soft&&g.z==='top');
const HEAD='M46 32V41Q50 44.5 54 41V32Z';
function setView(v){view2=v;ls.set('fb-view',v);const m=v==='mannequin';$('viewF').setAttribute('aria-pressed',!m);$('viewM').setAttribute('aria-pressed',m);cv.hidden=m;$('doll').hidden=!m;paint()}

/* ---------- rendering ---------- */
const cv=$('cv');let queued=0;
const paint=()=>{if(queued)return;queued=requestAnimationFrame(()=>{queued=0;$('stage').style.setProperty('--board',backdrop());if(view2==='mannequin')return dress();const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;const w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h)cv.width=w,cv.height=h;draw(cv,board,{ghost:1,sel})})};
const ro=new ResizeObserver(paint);ro.observe($('stage'));
function keep(){hist.push(JSON.stringify(board));if(hist.length>60)hist.shift()}
function changed(){ls.set('fb-board',board);$('stage').dataset.empty=!board.length;$('undo').disabled=!hist.length;paint();notes();layers();closet();$('claude').hidden=true}
function put(id){const it=by(id);if(!it)return;keep();const g=grp(it);board=board.filter(p=>{const q=by(p.id);return q&&p.id!==id&&!(g==='bottom'&&grp(q)==='bottom')&&!(g==='shoes'&&grp(q)==='shoes')&&!(g!=='bottom'&&g!=='shoes'&&rank(q)===rank(it))});
 let i=board.findIndex(p=>rank(by(p.id))>rank(it));if(i<0)i=board.length;board.splice(i,0,{id});sel=id;changed()}
// Layers list: front piece first. Drag the handle (or focus it and use the arrow keys) to change the order.
function layers(){const B=$('layers');B.replaceChildren();if(!board.length)B.append(el('p',{className:'mut',textContent:'Tap clothes below to wear them.'}));
 [...resolve(board)].reverse().forEach(o=>{const {p,it}=o,grip=el('button',{className:'grip',textContent:'⋮⋮','aria-label':`Move ${it.name}. Drag, or use the up and down arrow keys.`}),chip=(t,on,f)=>el('button',{className:'chip',textContent:t,'aria-pressed':!!on,onclick(){keep();f();changed()}});
 const d=el('div',{className:'lay'+(sel===p.id?' sel':'')},grip,el('img',{src:it.url,alt:'',draggable:false}),el('button',{className:'nm',textContent:it.name,onclick(){sel=sel===p.id?null:p.id;changed()}}),el('button',{className:'off',textContent:'×','aria-label':'Take off '+it.name,onclick(){keep();board=board.filter(q=>q!==p);if(sel===p.id)sel=null;changed()}}));d.dataset.id=p.id;
 const opt=el('div',{className:'opt'});if(o.canOut)opt.append(chip(hd(it)?'Hood out':o.cover&&hd(o.cover.it)?'Show collar':'Collar out',o.out,()=>p.out=!o.out));if(o.canOpen)opt.append(chip('Worn open',o.open,()=>p.open=!o.open));
 if(sel===p.id){const r=el('input',{type:'range',min:.7,max:1.35,step:.01,value:p.s||1,id:'size'});r.onpointerdown=r.onkeydown=()=>keep();r.oninput=()=>{p.s=+r.value;paint();ls.set('fb-board',board)};opt.append(el('label',{},'Size',r))}
 if(opt.childNodes.length)d.append(opt);reorder(grip,d,p.id);B.append(d)})}
// Pointer Events, because HTML5 drag and drop does not work with touch in Android WebView.
// The held card never leaves the page (that would end the touch); its neighbours move around it.
function reorder(grip,card,id){let y=0,on=false,moved=false;const B=$('layers');
 const save=()=>{const ids=[...B.querySelectorAll('.lay')].map(c=>c.dataset.id).reverse(),kept=ids.map(i=>board.find(p=>p.id===i));board=[...board.filter(p=>!ids.includes(p.id)),...kept];ls.set('fb-board',board);paint()};
 const swap=n=>{const up=n===card.previousElementSibling,a=card.offsetTop;if(!moved)keep();moved=true;up?card.after(n):card.before(n);y+=card.offsetTop-a;save()};
 const end=()=>{if(!on)return;on=false;card.classList.remove('held');card.style.transform='';if(moved)changed()};
 grip.onpointerdown=e=>{if(e.button||on)return;e.preventDefault();grip.setPointerCapture(e.pointerId);on=true;moved=false;y=e.clientY;card.classList.add('held')};
 grip.onpointermove=e=>{if(!on)return;for(let k=0;k<20;k++){const d=e.clientY-y,p=card.previousElementSibling,n=card.nextElementSibling;if(p&&d<0&&card.offsetTop+d<p.offsetTop+p.offsetHeight/2)swap(p);else if(n&&d>0&&card.offsetTop+card.offsetHeight+d>n.offsetTop+n.offsetHeight/2)swap(n);else break}card.style.transform=`translateY(${e.clientY-y}px)`};
 grip.onpointerup=grip.onpointercancel=grip.onlostpointercapture=end;
 grip.onkeydown=e=>{const n=e.key==='ArrowUp'?card.previousElementSibling:e.key==='ArrowDown'?card.nextElementSibling:null;if(!/^Arrow(Up|Down)$/.test(e.key))return;e.preventDefault();if(!n)return;moved=false;swap(n);changed();B.querySelector(`[data-id="${id}"] .grip`)?.focus()}}
const FL={all:'All',top:'Tops',bottom:'Bottoms',shoes:'Shoes',extra:'Hats & Bags'};
for(const k in FL)$('filters').append(el('button',{textContent:FL[k],'aria-pressed':k==='all',onclick(){filter=k;[...$('filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',Object.keys(FL)[i]===k));closet(1)}}));
let closetKey='';
function closet(force){const l=items.filter(i=>i.cv&&(filter==='all'||grp(i)===filter)),key=l.map(i=>i.id+i.name).join()+filter;if(!force&&key===closetKey){for(const e of $('items').querySelectorAll('.pick'))e.setAttribute('aria-pressed',board.some(p=>p.id===e.dataset.id));return}closetKey=key;
 const B=$('items');B.replaceChildren(...l.map(it=>{const b=el('button',{className:'pick','aria-pressed':board.some(p=>p.id===it.id),'aria-label':'Put on '+it.name},el('img',{src:it.url,alt:'',draggable:false}));b.dataset.id=it.id;b.onclick=()=>{if(board.some(p=>p.id===it.id)){keep();board=board.filter(p=>p.id!==it.id);if(sel===it.id)sel=null;changed()}else put(it.id)};return el('div',{className:'it'},b,el('button',{className:'ed',textContent:it.name,onclick:()=>edit(it)}))}));
 if(!l.length)B.append(el('p',{className:'mut',textContent:'Nothing here yet. Use Add clothes to upload a photo.'}))}
function toBoard(e){const r=cv.getBoundingClientRect(),d=cv.width/r.width,v=view(board,cv.width,cv.height);return{x:((e.clientX-r.left)*d-v.x)/v.s,y:((e.clientY-r.top)*d-v.y)/v.s}}
function hit(m){for(const q of pieces(board).reverse()){let mx=m.x,my=m.y;if(q.r){const py=q.py??q.y+30,a=mx-q.px,b=my-py,c=Math.cos(q.r),s=Math.sin(q.r);mx=q.px+a*c+b*s;my=py-a*s+b*c}const x=(mx-q.x)/q.w*q.c.width|0,y=(my-q.y)/q.h*q.c.height|0;if(x>=0&&y>=0&&x<q.c.width&&y<q.c.height&&q.c.getContext('2d').getImageData(x,y,1,1).data[3]>60)return q.o.p}}
cv.onclick=e=>{sel=hit(toBoard(e))?.id||null;changed()};
cv.onkeydown=e=>{const p=board.find(p=>p.id===sel);if(p&&(e.key==='Delete'||e.key==='Backspace')){e.preventDefault();keep();board=board.filter(q=>q!==p);sel=null;changed()}};
const thumb=(b,bg)=>{const c=el('canvas',{width:336,height:420});draw(c,b,{bg:bg||'#3a3a46'});return c};
function showIdeas(){const l=ideas();$('ideas').replaceChildren(...l.map(c=>{const tops=c.filter(i=>grp(i)==='top'),b=c.map(i=>i.shut&&tops.length>1&&!tops.some(hd)?{id:i.id,open:true}:{id:i.id});return el('div',{className:'idea'},el('button',{className:'go','aria-label':'Wear '+c.map(i=>i.name).join(', '),onclick(){keep();board=b.map(p=>({...p}));sel=null;changed();$('stage').scrollIntoView({block:'nearest'})}},thumb(b)),el('p',{textContent:c.map(i=>i.name).join(' + ')}))}));if(!l.length)$('ideas').append(el('p',{className:'mut',textContent:$('use').checked&&sel?'Nothing in your closet really works with that piece.':'Nothing in your closet really goes together yet. Add more clothes.'}))}
function showLooks(){$('looks').replaceChildren(...looks.map(k=>{const miss=k.board.some(p=>!by(p.id));return el('div',{className:'idea'},el('button',{className:'go','aria-label':'Open '+k.name,onclick(){keep();board=k.board.filter(p=>by(p.id)).map(p=>({...p}));sel=null;changed();$('stage').scrollIntoView({block:'nearest'})}},thumb(k.board)),el('div',{className:'row',style:'justify-content:space-between;flex-wrap:nowrap'},el('p',{textContent:k.name+(miss?' (piece removed)':'')}),el('button',{className:'quiet',textContent:'×','aria-label':'Delete '+k.name,onclick(){looks=looks.filter(x=>x!==k);drop(k.id);showLooks()}})))}));if(!looks.length)$('looks').append(el('p',{className:'mut',textContent:'Looks you save show up here.'}))}
$('viewF').onclick=()=>setView('flat');$('viewM').onclick=()=>setView('mannequin');setView(view2==='mannequin'?view2:'flat');
$('doll').onclick=e=>{for(const z of [...$('garments').querySelectorAll('.zone')].reverse()){const c=z.firstChild,r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*c.width|0,y=(e.clientY-r.top)/r.height*c.height|0;if(x>=0&&y>=0&&x<c.width&&y<c.height&&c.getContext('2d').getImageData(x,y,1,1).data[3]>60){sel=z.dataset.id;changed();return}}sel=null;changed()};
[['#3a3a46','Slate'],['#d3d2cd','Light grey'],['#ffffff','White'],['#161616','Black']].forEach(([c,n])=>{const i=el('i');i.style.background=c;$('dots').append(el('button',{'aria-label':n+' board','aria-pressed':c===ground,onclick(e){ground=c;ls.set('fb-ground',c);[...$('dots').children].forEach(x=>x.setAttribute('aria-pressed',x===e.currentTarget));paint()}},i))});
$('undo').onclick=()=>{if(hist.length){board=JSON.parse(hist.pop());sel=null;changed()}};
$('fit').onclick=()=>{keep();board=board.filter(p=>by(p.id)).map(p=>({id:p.id})).sort((a,b)=>rank(by(a.id))-rank(by(b.id)));changed()};
$('clear').onclick=()=>{if(board.length){keep();board=[];sel=null;changed()}};
$('use').onchange=showIdeas;
$('save').onclick=()=>{if(!board.length)return;const n=Math.max(0,...looks.map(k=>+/^Look (\d+)$/.exec(k.name)?.[1]||0))+1,k={id:'l'+Date.now().toString(36),type:'look',name:'Look '+n,board:board.map(p=>({...p})),t:Date.now()};looks.unshift(k);store(k);showLooks();const b=$('save');b.textContent='Saved';setTimeout(()=>b.textContent='Save Look',1400)};

/* ---------- cutout + editor ---------- */
function cut(src,tol){const w=src.width,h=src.height,x=src.getContext('2d',{willReadFrequently:true}),D=x.getImageData(0,0,w,h),d=D.data,N=w*h,bg=new Uint8Array(N);
 const cs=[0,w-1,(h-1)*w,N-1].map(i=>[d[i*4],d[i*4+1],d[i*4+2],d[i*4+3]]),clear=cs.filter(c=>c[3]<20).length>1,m=[0,1,2].map(j=>cs.map(c=>c[j]).sort((a,b)=>a-b)[1]);
 const is=i=>{i*=4;return clear?d[i+3]<40:Math.max(Math.abs(d[i]-m[0]),Math.abs(d[i+1]-m[1]),Math.abs(d[i+2]-m[2]))<=tol},q=new Int32Array(N);let a=0,b=0;const push=i=>{if(!bg[i]&&is(i))bg[i]=1,q[b++]=i};
 for(let i=0;i<w;i++)push(i),push((h-1)*w+i);for(let i=0;i<h;i++)push(i*w),push(i*w+w-1);while(a<b){const i=q[a++],c=i%w;if(c)push(i-1);if(c<w-1)push(i+1);if(i>=w)push(i-w);if(i<N-w)push(i+w)}
 const er=new Uint8Array(N);let l=w,r=0,t=h,u=0;for(let y=1;y<h-1;y++)for(let c=1;c<w-1;c++){const i=y*w+c;if(!bg[i]&&!(bg[i-1]|bg[i+1]|bg[i-w]|bg[i+w])){er[i]=1}}
 for(let y=1;y<h-1;y++)for(let c=1;c<w-1;c++){const i=y*w+c;const s=er[i]*4+er[i-1]+er[i+1]+er[i-w]+er[i+w];const v=er[i]?s/8:0;d[i*4+3]=Math.min(d[i*4+3],v*255);if(v&&er[i-1]&&er[i+1]&&er[i-w]&&er[i+w]){if(c<l)l=c;if(c>r)r=c;if(y<t)t=y;if(y>u)u=y}}
 if(r-l<20||u-t<20)return null;const o=el('canvas',{width:w,height:h});o.getContext('2d').putImageData(D,0,0);const cw=r-l+1,ch=u-t+1,k=Math.min(1,760/Math.max(cw,ch)),f=el('canvas',{width:Math.round(cw*k),height:Math.round(ch*k)}),fx=f.getContext('2d',{willReadFrequently:true});fx.imageSmoothingQuality='high';fx.drawImage(o,l,t,cw,ch,0,0,f.width,f.height);f.box=[l,t,cw,ch];return f}
function auto(c){const w=c.width,h=c.height,x=c.getContext('2d',{willReadFrequently:true}),n=Math.max(8,w*.03|0),V=[];for(const [a,b]of[[0,0],[w-n,0],[0,h-n],[w-n,h-n]]){const d=x.getImageData(a,b,n,n).data;for(let i=0;i<d.length;i+=4)V.push((d[i]+d[i+1]+d[i+2])/3)}V.sort((a,b)=>a-b);const m=V[V.length>>1],q=V.map(v=>Math.abs(v-m)).sort((a,b)=>a-b)[V.length*.98|0];const D=x.getImageData(0,0,w,h).data,L=[];for(let i=0;i<D.length;i+=44){const v=m<128?Math.max(D[i],D[i+1],D[i+2]):Math.min(D[i],D[i+1],D[i+2]);if(D[i+3]>200&&Math.abs(v-m)>14)L.push(v)}L.sort((a,b)=>a-b);const f=L[L.length>>1]??128,tight=Math.abs(f-m)<80;return Math.round(Math.min(40,Math.max(tight?5:14,q*1.6+4)))}
// pants: widths of one leg at the knee and hem, compared with the waist
// tops: a real chest width against a tee that fits (unit does not matter), else body width against length in the photo
const EASE={knit:1.04,hoodie:1.08,jacket:1.12},byChest=(c,ref,k)=>{const q=c/ref/(EASE[k]||1);return q<.95?'slim':q<=1.06?'regular':q<=1.16?'boxy':'baggy'};
let ref=0;
const LEG={tapered:'tapered',straight:'straight',bootcut:'bootcut',flare:'flared',wide:'wide'},FITN=(f,k)=>f==='boxy'&&TYPES[k][2]==='bottom'?'relaxed':f==='baggy'&&TYPES[k][2]==='top'?'oversized':f;
function legs(cv){const w=cv.width,h=cv.height,d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,on=(x,y)=>d[(y*w+x)*4+3]>120;
 const row=y=>{const R=[];let a=-1;for(let x=0;x<=w;x++){const v=x<w&&on(x,y);if(v&&a<0)a=x;if(!v&&a>=0){if(x-a>w*.06)R.push(x-a);a=-1}}return R},avg=(a,b)=>{const V=[];for(let y=Math.round(h*a);y<h*b;y++){const R=row(y);if(R.length===2)V.push((R[0]+R[1])/2)}V.sort((p,q)=>p-q);return V[V.length>>1]};
 const W=[];for(let y=Math.round(h*.03);y<h*.08;y++){const R=row(y);if(R.length)W.push(Math.max(...R))}W.sort((p,q)=>p-q);const waist=W[W.length>>1];let c=0;for(let y=Math.round(h*.15);y<h*.7&&!c;y++)if(row(y).length===2&&row(Math.min(h-1,y+6)).length===2)c=y/h;
 if(!c||!waist)return null;const kn=c+(1-c)*.45,knee=avg(kn-.03,kn+.03)/waist,hem=avg(.93,.975)/waist;if(!(knee&&hem))return null;
 const q=hem/knee,fit=knee<.485?'slim':knee<.56?'regular':knee<.65?'boxy':'baggy',leg=q<.87?'tapered':q>1.3?'flare':q>1.1?'bootcut':knee>=.65?'wide':'straight';return{knee,hem,fit,leg}}
// Crops the empty border off a cut-out photo. white:true also counts near-white as empty; it is off by default because it would eat white clothes.
async function trimTransparentPNG(dataUrl,{white=false,alpha=8}={}){const img=el('img',{src:dataUrl});await img.decode();const w=img.naturalWidth,h=img.naturalHeight,c=el('canvas',{width:w,height:h}),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0);const d=x.getImageData(0,0,w,h).data;let minX=w,minY=h,maxX=-1,maxY=-1;
 for(let py=0,i=0;py<h;py++)for(let px=0;px<w;px++,i+=4){if(d[i+3]<=alpha||white&&d[i]>245&&d[i+1]>245&&d[i+2]>245)continue;if(px<minX)minX=px;if(px>maxX)maxX=px;if(py<minY)minY=py;if(py>maxY)maxY=py}
 if(maxX<0||maxX-minX+1===w&&maxY-minY+1===h)return dataUrl;const o=el('canvas',{width:maxX-minX+1,height:maxY-minY+1});o.getContext('2d').drawImage(c,-minX,-minY);return o.toDataURL('image/png')}
let queue=[],E=null;
$('add').onclick=()=>$('file').click();
const take=fs=>{queue.push(...[...fs].filter(f=>f.type.startsWith('image/')||/\.(jpe?g|png|webp|heic)$/i.test(f.name)));if(!$('dlg').open)next()};
$('file').onchange=e=>{take(e.target.files);e.target.value=''};
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer?.files.length)take(e.dataTransfer.files)});
async function bitmap(blob){const u=URL.createObjectURL(blob);try{const i=el('img',{src:u});await i.decode();return i}finally{setTimeout(()=>URL.revokeObjectURL(u),4000)}}
const raster1=img=>{const k=Math.min(1,1024/Math.max(img.naturalWidth,img.naturalHeight)),c=el('canvas',{width:Math.round(img.naturalWidth*k),height:Math.round(img.naturalHeight*k)});c.getContext('2d',{willReadFrequently:true}).drawImage(img,0,0,c.width,c.height);return c},raster=async f=>raster1(await bitmap(f));
async function next(){const f=queue.shift();if(!f){$('dlg').close();return}let img;const it={id:'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),type:'item',name:'',kind:'tee',fit:'regular',sleeve:'short',pattern:'solid',collar:false,cw:.32,opens:false,colors:[],t:Date.now()};
 try{img=await bitmap(f)}catch{open(it,null);$('err').textContent=`${f.name} could not be read. Try a JPG or PNG.`;return}
 const c=raster1(img);
 it.name=/^(img|photo|image|dsc|screenshot|pxl|\d)/i.test(f.name)?'':f.name.replace(/\.\w+$/,'').replace(/[_-]+/g,' ').slice(0,50);$('tol').value=auto(c);open(it,c);guess()}
function open(it,src){E={it,src,cv:src?null:it.cv,isNew:!by(it.id),tab:'c',shape:it.shape,cols:it.colors,tol:+$('tol').value,op:it.base2?{src:null,base:it.base2,...split(it.base2,rubOf(it)),rub:[...rubOf(it)],tol:14}:null,dirty:false};$('err').textContent='';$('dlgT').textContent=E.isNew?'Add a piece'+(queue.length?` (${queue.length} more after this)`:''):'Edit piece';$('dx').textContent=queue.length?'Skip':'Cancel';$('del').hidden=E.isNew;$('tag').hidden=!canTag;$('tag').textContent='Fill this in with Claude';$('tag').disabled=false;fill(it);recut();if(!$('dlg').open)$('dlg').showModal()}
const edit=it=>open(it,null);
function fill(i){$('fn').value=i.name;$('fk').value=i.kind;$('fch').value=i.chest||'';$('frf').value=ref||'';$('ff').value=i.fit;$('fl').value=i.leg||'straight';$('fs').value=i.sleeve;$('fp').value=i.pattern;$('fc').checked=i.collar;$('fo').checked=i.opens;$('fz').checked=!!i.shut;$('fw').value=(i.cw||.32)*100;vis()}
function chest(set){const k=$('fk').value,c=+$('fch').value,R=+$('frf').value,m=$('chT');
 if(c>0&&R>0){const f=byChest(c,R,k),d=Math.round((c/R-1)*100);if(set)$('ff').value=f;m.textContent=`${d===0?'Same width as':Math.abs(d)+'% '+(d>0?'wider':'narrower')+' than'} your good-fitting tee, so this is ${FITN(f,k)}${EASE[k]?' for something worn over a tee':''}.`}
 else m.textContent='A photo cannot show how big a top is. To get the fit, lay it flat and measure armpit to armpit, then do the same with a tee that fits you well. Use the same unit for both.'}
$('fch').oninput=$('frf').oninput=()=>chest(1);
function vis(){const t=TYPES[$('fk').value][2]==='top',P=$('fk').value==='pants';$('flL').hidden=!P;$('ffL').hidden=!['top','bottom'].includes(TYPES[$('fk').value][2]);$('fbx').textContent=FITN('boxy',$('fk').value);$('fbg').textContent=FITN('baggy',$('fk').value);$('chL').hidden=!t;if(t)chest(0);const lm=P&&E?.cv?legs(E.cv):null;$('fm').hidden=!P;$('fm').textContent=lm?`Measured from the photo: ${FITN(lm.fit,'pants')}, ${LEG[lm.leg]} leg. The knee is ${Math.round(lm.knee*100)}% and the hem ${Math.round(lm.hem*100)}% of the waist width.`:'Could not measure the legs. Leave a gap between them in the photo.';for(const i of['fsL','fcL','foL'])$(i).hidden=!t;$('fzL').hidden=!t||!$('fo').checked;$('fwL').hidden=!t||!$('fc').checked;if(E&&(!t||!$('fo').checked)&&E.tab==='o')tab('c');else side()}
$('fk').onchange=()=>{const k=$('fk').value;if(k==='pants'&&E?.cv){const m=legs(E.cv);if(m)$('ff').value=m.fit,$('fl').value=m.leg}$('fc').checked=k==='polo'||k==='shirt'||k==='jacket';$('fo').checked=k==='shirt'||k==='jacket';if(['knit','hoodie','jacket'].includes(k))$('fs').value='long';vis()};$('fc').onchange=$('fo').onchange=vis;$('fw').oninput=()=>pv();
// two photos for anything that opens: closed is the main one, open is optional
const rubOf=i=>{try{return typeof i.rub==='string'?JSON.parse(i.rub):i.rub||[]}catch{return[]}};
const two=()=>!$('foL').hidden&&$('fo').checked;
function tab(t){E.tab=t;$('tol').value=t==='c'?E.tol:E.op?.tol??14;side()}
function side(){if(!E)return;const o=E.tab==='o',P=E.op;$('tabs').hidden=!two();$('tabC').setAttribute('aria-pressed',!o);$('tabO').setAttribute('aria-pressed',o);$('tabO').textContent=P?'Open photo':'Open photo (add)';
 $('tolL').hidden=o?!P?.src:!E.src;$('tip').hidden=o||!E.src;$('addP').hidden=o?!!P:!!E.cv||!!E.src;$('addP').textContent=o?'Add open photo':'Add closed photo';$('opB').hidden=!o||!P;$('unrub').disabled=!P?.rub.length;$('swap').hidden=o||!two()||!E.src||!!P;
 $('opT').hidden=!o;$('opT').textContent=P?'Drag over everything inside the jacket: the lining, the label and the back of the collar. That part goes behind your shirt.':'Lay it open the way you wear it, with the same framing as the closed photo. Without this photo, the app splits the closed one down the middle.';$('pv').style.touchAction=o&&P?'none':'auto';$('pv').style.cursor=o&&P?'crosshair':'default';pv()}
$('tabC').onclick=()=>tab('c');$('tabO').onclick=()=>tab('o');
function rubbed(){const P=E.op;Object.assign(P,split(P.base,P.rub));E.dirty=true}
const pvBox=()=>{const c=E.op.base,k=Math.min(450/c.width,450/c.height);return{w:c.width*k,h:c.height*k}};
let rub=null;const rubAt=e=>{const r=$('pv').getBoundingClientRect(),m=Math.min(r.width,r.height),X=(e.clientX-r.left-(r.width-m)/2)/m*480,Y=(e.clientY-r.top-(r.height-m)/2)/m*480,b=pvBox();return[(X-240+b.w/2)/b.w,(Y-240+b.h/2)/b.h]};
$('pv').onpointerdown=e=>{if(E?.tab!=='o'||!E.op)return;$('pv').setPointerCapture(e.pointerId);rub={r:$('brush').value/100,p:[rubAt(e)]};E.op.rub.push(rub);rubbed();side()};
$('pv').onpointermove=e=>{if(rub){rub.p.push(rubAt(e));rubbed();pv()}};$('pv').onpointerup=$('pv').onpointercancel=()=>{rub=null};
$('unrub').onclick=()=>{E.op.rub.pop();rubbed();side()};$('rmO').onclick=()=>{E.op=null;E.dirty=true;side()};
$('addP').onclick=()=>$('file2').click();
$('file2').onchange=async e=>{const f=e.target.files[0],me=E;e.target.value='';if(!f||!E)return;let c;try{c=await raster(f)}catch{$('err').textContent='That photo could not be read. Try a JPG or PNG.';return}if(E!==me)return;$('err').textContent='';
 if(E.tab==='o'){E.op={src:c,tol:auto(c),rub:[],base:null,cv:null};E.dirty=true;$('tol').value=E.op.tol}else{E.src=c;E.tol=auto(c);$('tol').value=E.tol}recut();side()};
$('swap').onclick=()=>{E.op={src:E.src,tol:E.tol,rub:[],base:E.cv,cv:E.cv};E.dirty=true;E.src=E.cv=null;$('ok').disabled=true;side();$('err').textContent='Now add the closed photo.'};
function recut(){if(E.tab==='o'){const P=E.op;if(!P?.src)return;P.tol=+$('tol').value;const b=cut(P.src,P.tol);$('err').textContent=b?'':'The whole photo was removed. Lower the strength.';if(b){P.base=b;rubbed()}else if(!P.base)E.op=null;pv();return}
 E.tol=+$('tol').value;if(E.src)E.cv=cut(E.src,+$('tol').value);if(E.cv){E.shape=shape(E.cv);E.cols=E.src?colours(E.cv):E.it.colors}$('ok').disabled=!E.cv;if(E.src)$('err').textContent=E.cv?'':'The whole photo was removed. Lower the strength.';$('fsw').replaceChildren(...(E.cv?E.cols:[]).map(c=>{const i=el('i',{title:cname(c)});i.style.background=c;return i}));pv()}
let tt;$('tol').oninput=()=>{clearTimeout(tt);tt=setTimeout(recut,60)};
function pv(){const c=$('pv'),x=c.getContext('2d');x.clearRect(0,0,480,480);if(E?.tab==='o'){const o=E.op?.cv;if(o){const b=pvBox();if(E.op.back){x.globalAlpha=.28;x.drawImage(E.op.back,240-b.w/2,240-b.h/2,b.w,b.h);x.globalAlpha=1}x.drawImage(o,240-b.w/2,240-b.h/2,b.w,b.h)}return}if(!E?.cv)return;const k=Math.min(450/E.cv.width,450/E.cv.height),w=E.cv.width*k,h=E.cv.height*k,X=240-w/2,Y=240-h/2;x.drawImage(E.cv,X,Y,w,h);
 if(!$('fwL').hidden&&E.shape){const s=E.shape,n=(s.n0+s.n1)/2,cw=$('fw').value/100,H=Math.min(.3,cw*.62*w/h);x.strokeStyle='#2246b5';x.lineWidth=3;x.beginPath();x.moveTo(X+s.n0*w,Y);x.lineTo(X+(n-cw/2)*w,Y+H*h);x.lineTo(X+n*w,Y+H*1.42*h);x.lineTo(X+(n+cw/2)*w,Y+H*h);x.lineTo(X+s.n1*w,Y);x.stroke()}}
function guess(){if(!E.cv)return;const r=E.cv.height/E.cv.width,i=E.it;const fw=60,fc=el('canvas',{width:fw,height:fw}),fx=fc.getContext('2d');fx.drawImage(E.cv,0,0,fw,fw);const fd=fx.getImageData(0,0,fw,fw).data;let solid=0;for(let j=3;j<fd.length;j+=4)solid+=fd[j]>120;solid/=fw*fw;
 if(r>1.25)i.kind='pants';else if(r<.62)i.kind='shoes';else if(r<1.15&&solid>.76){let one=0,all=0;for(let y=Math.round(fw*.7);y<fw*.93;y++){let n=0,p=0;for(let x=0;x<fw;x++){const v=fd[(y*fw+x)*4+3]>120;if(v&&!p)n++;p=v}all++;one+=n===1}if(one>all*.9)i.kind='hat'}
 if(i.kind==='tee'){const w=E.cv.width,h=E.cv.height,d=E.cv.getContext('2d').getImageData(0,Math.round(h*.8),w,1).data;const at=q=>d[(w*q|0)*4+3]>100;let n=0;for(let q=.02;q<.16;q+=.02)n+=at(q)+at(1-q);if(n>5){i.kind='knit';i.sleeve='long'}}
 if(i.kind==='pants'){i.pattern='solid';const m=legs(E.cv);if(m)i.fit=m.fit,i.leg=m.leg}else{if(E.shape.hood&&i.kind!=='hat'){i.kind='hoodie';i.sleeve='long'}const n=70,c=el('canvas',{width:n,height:n}),x=c.getContext('2d');x.drawImage(E.cv,0,0,n,n);const d=x.getImageData(0,0,n,n).data,V=[];for(let j=0;j<d.length;j+=4)if(d[j+3]>240)V.push(lab([d[j],d[j+1],d[j+2]])[0]);const m=V.reduce((a,b)=>a+b,0)/V.length,sd=Math.sqrt(V.reduce((a,b)=>a+(b-m)**2,0)/V.length);if(E.cols.length>2||sd>.085)i.pattern='print'};fill(i)}
$('ok').onclick=async()=>{const i=E.it;Object.assign(i,{type:'item',kind:$('fk').value,fit:$('ff').value,leg:$('fk').value==='pants'?$('fl').value:undefined,chest:TYPES[$('fk').value][2]==='top'&&+$('fch').value>0?+$('fch').value:undefined,sleeve:$('fs').value,pattern:$('fp').value,collar:$('fc').checked,opens:$('fo').checked,shut:$('fo').checked&&$('fz').checked,cw:$('fw').value/100,colors:E.cols,shape:E.shape,cv:E.cv,parts:null,slv:null});if(TYPES[i.kind][2]!=='top')i.collar=i.opens=false;i.name=$('fn').value.trim()||cap(cname(main(i)))+' '+TYPES[i.kind][0].toLowerCase();
 if(E.dirty){if(E.op?.cv){const P=E.op,same=P.base===i.base2;i.base2=P.base;i.cv2=P.cv;i.back=P.back;i.rub=JSON.stringify(P.rub.map(s=>({...s,...(s.p?{p:s.p.map(a=>a.map(v=>+v.toFixed(3)))}:{})})));if(!same){delete i.asset2;delete i.src2;i.img2=await new Promise(r=>P.base.toBlob(r,'image/webp',.88))}}else for(const k of['asset2','src2','base2','cv2','back','rub','img2'])delete i[k]}
 if(E.isNew){const full=E.cv.toDataURL('image/png'),tight=await trimTransparentPNG(full);if(tight!==full){const g=el('img',{src:tight});await g.decode();E.cv=i.cv=raster1(g);i.shape=E.shape=shape(i.cv)}i.img=await new Promise(r=>E.cv.toBlob(r,'image/webp',.88));i.url=URL.createObjectURL(i.img);items.unshift(i)}
 const nr=+$('frf').value;if(nr>0&&nr!==ref){ref=nr;store({id:'me',type:'me',ref})}
 store(i);refresh();next()};
$('dx').onclick=next;$('dlg').oncancel=e=>{e.preventDefault();next()};
$('del').onclick=()=>{const i=E.it;items=items.filter(x=>x!==i);board=board.filter(p=>p.id!==i.id);if(sel===i.id)sel=null;if(i.src)store({id:i.id,type:'hide'});else drop(i.id);refresh();next()};
const refresh=()=>{closet(1);changed();showIdeas();showLooks()};

/* ---------- storage: this browser first, then the viewer's private space when available ---------- */
let idb=null,cloud=null;
const tx=(m,f)=>new Promise((r,j)=>{if(!idb)return r();const t=idb.transaction('kv',m),q=f(t.objectStore('kv'));t.oncomplete=()=>r(q?.result);t.onerror=()=>j(t.error)});
const META=['id','type','name','kind','fit','leg','chest','ref','sleeve','pattern','collar','cw','opens','shut','colors','shape','t','asset','asset2','src','src2','rub','v','style','board'];
const meta=r=>JSON.parse(JSON.stringify(Object.fromEntries(META.filter(k=>r[k]!==undefined).map(k=>[k,r[k]]))));
const local=(r,synced)=>tx('readwrite',s=>s.put({...meta(r),img:r.img,img2:r.img2,synced:!!synced},r.id)).catch(()=>{$('where').textContent='Could not save on this device'});
let chain=Promise.resolve();
const up=r=>chain=chain.then(async()=>{if(!cloud)return;if(r.type==='item'&&r.img&&!r.asset){if(!cloud.assets)return;r.asset=(await cloud.assets.upload(r.img)).id}if(r.type==='item'&&r.img2&&!r.asset2){if(!cloud.assets)return;r.asset2=(await cloud.assets.upload(r.img2)).id}await cloud.db.doc(cloud.path+'/'+r.id).set(meta(r));await local(r,1)}).catch(()=>{$('where').textContent='Saved on this device only'});
function store(r){local(r);up(r)}
function drop(id){tx('readwrite',s=>s.delete(id)).catch(()=>{});chain=chain.then(()=>cloud?.db.doc(cloud.path+'/'+id).delete()).catch(()=>{})}
async function hydrate(i){try{let b=i.img;if(!b)b=await(await fetch(i.asset?'/_blob/'+i.asset:i.src)).blob();if(!i.src)i.img=b;const g=await bitmap(b),c=el('canvas',{width:g.naturalWidth,height:g.naturalHeight});c.getContext('2d',{willReadFrequently:true}).drawImage(g,0,0);i.cv=c;i.shape=shape(c);if(!i.fit){const m=legs(c);i.fit=m?.fit||'regular';if(m)i.leg=m.leg}if(!i.colors?.length)i.colors=colours(c);i.url=URL.createObjectURL(b);if(i.img2||i.asset2||i.src2)try{const f=i.img2||await(await fetch(i.asset2?'/_blob/'+i.asset2:i.src2)).blob(),q=await bitmap(f),d=el('canvas',{width:q.naturalWidth,height:q.naturalHeight});d.getContext('2d',{willReadFrequently:true}).drawImage(q,0,0);if(!i.src2)i.img2=f;i.base2=d;Object.assign(i,(({cv,back})=>({cv2:cv,back}))(split(d,rubOf(i))))}catch{}return i}catch{return null}}
async function load(rows){votes=Object.fromEntries(rows.filter(r=>r.type==='rate'&&r.v).map(r=>[r.id.slice(2),r.v]));ref=+rows.find(r=>r.id==='me')?.ref||ref;const hide=new Set(rows.filter(r=>r.type==='hide').map(r=>r.id)),R=rows.filter(r=>r.type==='item'&&TYPES[r.kind]),seeds=SEED.filter(s=>!hide.has(s.id)&&!R.some(r=>r.id===s.id)).map(s=>({...s,type:'item',t:0}));
 const have=new Map(items.map(i=>[i.id,i]));items=(await Promise.all([...R,...seeds].map(r=>have.get(r.id)||hydrate(r)))).filter(Boolean).sort((a,b)=>b.t-a.t);looks=rows.filter(r=>r.type==='look'&&Array.isArray(r.board)).sort((a,b)=>b.t-a.t);refresh()}
/* ---------- phone: files, backup, back button ---------- */
const CAP=window.capacitorExports,phone=!!CAP?.Capacitor?.isNativePlatform?.(),plug=n=>CAP.registerPlugin(n);
const NAT=phone?{fs:plug('Filesystem'),share:plug('Share'),app:plug('App')}:null;
const b64=blob=>new Promise((r,j)=>{const f=new FileReader();f.onload=()=>r(String(f.result).split(',')[1]||'');f.onerror=()=>j(f.error);f.readAsDataURL(blob)});
// hands a finished file to the person: the Android share sheet on the phone, a normal download in a browser
async function handOver(blob,name){if(!NAT){const u=URL.createObjectURL(blob),a=el('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),9000);return}
 const step=768*1024;let uri='';for(let o=0;o<blob.size||!o;o+=step){const data=await b64(blob.slice(o,o+step)),q={path:name,directory:'CACHE',data};if(o)await NAT.fs.appendFile(q);else uri=(await NAT.fs.writeFile(q)).uri}
 await NAT.share.share({title:name,files:[uri],dialogTitle:'Save or send'})}
const cancelled=e=>/cancel/i.test(e?.message||'');
async function backup(){const rows=await tx('readonly',s=>s.getAll())||[],out=[];for(const r of rows){const o=meta(r);delete o.asset;delete o.asset2;for(const k of['img','img2'])if(r[k])o[k]='data:'+(r[k].type||'image/webp')+';base64,'+await b64(r[k]);out.push(o)}
 const d=new Date(),day=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(v=>String(v).padStart(2,'0')).join('-');
 return{name:`my-closet-backup-${day}.json`,blob:new Blob([JSON.stringify({app:'my-closet',version:1,saved:Date.now(),board,records:out})],{type:'application/json'}),n:out.filter(r=>r.type==='item').length}}
const unpack=async u=>{const m=/^data:(image\/(?:webp|png|jpeg));base64,([A-Za-z0-9+/=]+)$/.exec(u||'');if(!m)return;const t=atob(m[2]),a=new Uint8Array(t.length);for(let i=0;i<t.length;i++)a[i]=t.charCodeAt(i);return new Blob([a],{type:m[1]})};
async function restore(file){let d;try{d=JSON.parse(await file.text())}catch{throw Error('That file is not a My Closet backup.')}if(d?.app!=='my-closet'||!Array.isArray(d.records))throw Error('That file is not a My Closet backup.');
 const seed=new Map(SEED.map(s=>[s.id,s])),put=[];for(const r of d.records){if(!r||typeof r.id!=='string'||!['item','look','rate','hide','me'].includes(r.type))continue;const o=meta(r);for(const k of['asset','asset2'])delete o[k];
  if(r.type==='item'){if(!TYPES[r.kind])continue;const S0=seed.get(r.id);if(S0)o.src=S0.src;else delete o.src;if(o.src2!==S0?.src2)delete o.src2;o.img=await unpack(r.img);o.img2=await unpack(r.img2);if(!o.img&&!o.src)continue}put.push(o)}
 for(const o of put)await tx('readwrite',s=>s.put({...o,synced:false},o.id));items=[];await load(await tx('readonly',s=>s.getAll())||[]);if(Array.isArray(d.board)&&d.board.length){keep();board=d.board.filter(p=>p&&by(p.id));changed()}for(const o of put)up(by(o.id)||o);return put.filter(o=>o.type==='item').length}
{const say=(t,bad)=>{$('bkM').textContent=t;$('bkM').style.color=bad?'var(--bad)':''},when=()=>{const t=ls.get('fb-backup',0);$('bkW').textContent=t?'Last backup: '+new Date(t).toLocaleDateString():'You have not made a backup yet.'};
 $('bk').onclick=()=>{say('');when();$('bkD').showModal()};$('bkX').onclick=()=>$('bkD').close();$('bkIn').onclick=()=>$('bkF').click();
 $('bkOut').onclick=async()=>{const b=$('bkOut');b.disabled=true;say('Packing your closet...');try{const f=await backup();await handOver(f.blob,f.name);ls.set('fb-backup',Date.now());when();say(`Backup ready: ${f.n} ${f.n===1?"piece":"pieces"} you added or edited, ${(f.blob.size/1048576).toFixed(1)} MB. Keep it somewhere other than this phone.`)}catch(e){say(cancelled(e)?'Backup was not saved.':'The backup did not work. Try again.',1)}b.disabled=false};
 $('bkF').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;say('Restoring...');try{const n=await restore(f);say(`Restored ${n} ${n===1?"piece":"pieces"}. Anything you added since is still here.`)}catch(x){say(/backup/.test(x?.message)?x.message:'That file could not be restored.',1)}}}
if(phone){navigator.storage?.persist?.().catch(()=>{});document.documentElement.classList.add('phone');
 NAT.app.addListener('backButton',()=>{if($('bkD').open)$('bkD').close();else if($('dlg').open)next();else if(scrollY>40)scrollTo({top:0,behavior:'smooth'});else NAT.app.minimizeApp()})}
const picture=async()=>{const c=el('canvas',{width:1200,height:1500});if(view2==='mannequin')await drawDoll(c,board);else draw(c,board);return new Promise(r=>c.toBlob(r,'image/png'))};
$('pic').onclick=async()=>{if(!board.length)return;try{await handOver(await picture(),'outfit.png')}catch(e){if(!cancelled(e))$('where').textContent='Could not share the picture'}};
let canTag=false,sample=null;
async function boot(){try{idb=await new Promise((r,j)=>{const q=indexedDB.open('fitboard',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>j()})}catch{}
 let rows=[];try{rows=await tx('readonly',s=>s.getAll())||[]}catch{}await load(rows);document.fonts?.ready.then(paint);
 const C=window.claude;if(!C?.use)return;
 C.use('downloads').then(d=>{if(d&&!phone){$('pic').onclick=async()=>{try{await d.save({filename:'outfit.png',data:await picture()})}catch{}}}}).catch(()=>{});
 C.use('sample').then(async s=>{if(!s)return;sample=s;$('ask').hidden=false;canTag=!!(await s.limits().catch(()=>null))?.images;if(E&&$('dlg').open)$('tag').hidden=!canTag}).catch(()=>{});
 try{const [db,user,assets]=await Promise.all(['db','user','assets'].map(n=>C.use(n).catch(()=>null)));const id=await user?.id();if(!db||!id)return;const path='data/users/'+id,sn=await db.collection(path).get();if(sn.metadata?.fromCache)return;
  const remote=sn.docs.map(d=>({...JSON.parse(JSON.stringify(d.data())),id:d.id})),ids=new Set(remote.map(r=>r.id));cloud={db,assets,path};
  const mine=(await tx('readonly',s=>s.getAll()).catch(()=>[]))||[],gone=mine.filter(r=>r.synced&&!ids.has(r.id)),fresh=mine.filter(r=>!r.synced);for(const g of gone)tx('readwrite',s=>s.delete(g.id)).catch(()=>{});items=items.filter(i=>!gone.some(g=>g.id===i.id));
  const imgs=new Map(mine.map(r=>[r.id,r])),all=[...remote.filter(r=>!fresh.some(f=>f.id===r.id)).map(r=>({...r,img:imgs.get(r.id)?.img,img2:imgs.get(r.id)?.asset2===r.asset2?imgs.get(r.id)?.img2:undefined})),...fresh];
  await load(all);for(const r of all)if(!fresh.includes(r))local(by(r.id)||r,1);for(const f of fresh)up(by(f.id)||f)}catch{}}

/* ---------- Claude ---------- */
const why=e=>e?.code==='rate_limited'?'Claude is busy or your limit is reached. Try again later.':e?.code==='not_granted'?'Claude is not allowed on this page.':'That did not work. Try again.';
$('ask').onclick=async()=>{const o=$('claude'),b=$('ask');if(!board.length)return;b.disabled=true;o.hidden=false;o.textContent='Thinking...';const d=i=>`${i.name} (${TYPES[i.kind][0]}, ${FITN(i.fit,i.kind)} fit${i.leg?', '+LEG[i.leg]+' leg':''}, ${i.sleeve} sleeves, ${i.pattern}, colors ${i.colors.map(cname).join('/')})`;
 try{await sample(`You are a frank, friendly stylist.\nWearing, inside to outside: ${board.map(p=>d(by(p.id))).join('; ')}.\nRest of closet: ${items.filter(i=>!board.some(p=>p.id===i.id)).slice(0,40).map(d).join('; ')||'nothing'}.\nIn under 90 words of plain text, no markdown: does the color, fit and layering work, one exact change to make (use closet pieces when possible), and the one item worth buying next. Be honest if it does not work.`,{onText:({text})=>o.textContent=text})}catch(e){o.textContent=e?.text||why(e)}b.disabled=false};
$('tag').onclick=async()=>{const b=$('tag'),me=E;if(!E.cv)return;b.disabled=true;b.textContent='Looking...';try{const c=el('canvas',{width:E.cv.width,height:E.cv.height}),x=c.getContext('2d');x.fillStyle='#d3d2cd';x.fillRect(0,0,c.width,c.height);x.drawImage(E.cv,0,0);const img=await new Promise(r=>c.toBlob(r,'image/jpeg',.88));
 const t=await sample.json(`The image is one piece of clothing laid flat. Reply with only JSON: {"name": short plain name with color, max 5 words, "kind": one of ${Object.keys(TYPES).join('|')}, "fit": slim|regular|boxy|baggy, "sleeve": none|short|long, "pattern": solid|textured|shiny (leather, satin)|print, "collar": boolean (fold-over collar), "collarWidth": width of the open collar as a fraction of image width 0.15-0.5, "opens": boolean (full front opening)}`,{images:img});if(E!==me)return;
 const v=(k,s)=>s.includes(t[k])?t[k]:null;if(t.name)$('fn').value=String(t.name).slice(0,50);if(TYPES[t.kind])$('fk').value=t.kind;const f=v('fit',Object.keys(TW));if(f)$('ff').value=f;const s=v('sleeve',Object.keys(SL));if(s)$('fs').value=s;const p=v('pattern',['solid','textured','shiny','print']);if(p)$('fp').value=p;$('fc').checked=t.collar===true;$('fo').checked=t.opens===true;if(+t.collarWidth>=.15&&+t.collarWidth<=.5)$('fw').value=t.collarWidth*100;vis();b.textContent='Filled in. Check it over.'}catch(e){if(E===me){$('err').textContent=why(e);b.disabled=false;b.textContent='Fill this in with Claude'}}};
$('undo').disabled=true;boot();
}
