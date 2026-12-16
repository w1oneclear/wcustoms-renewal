/* 사이버 스타일 썸네일 (벡터) : window.CYBER(style, seed) → SVG 문자열 */
(()=>{
const R=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const W=640,H=400;
function wrap(id,body,bg){return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<filter id="${id}g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="${id}G" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
<linearGradient id="${id}a" x1="0" x2="1"><stop offset="0" stop-color="#3b2bff" stop-opacity="0"/><stop offset=".45" stop-color="#4b5bff"/><stop offset=".8" stop-color="#9b6bff"/><stop offset="1" stop-color="#ff6ad5" stop-opacity="0"/></linearGradient>
<linearGradient id="${id}c" x1="0" x2="1"><stop offset="0" stop-color="#00e5ff" stop-opacity="0"/><stop offset=".5" stop-color="#2ee6ff"/><stop offset="1" stop-color="#4b7bff" stop-opacity="0"/></linearGradient>
<radialGradient id="${id}r" cx=".7" cy=".35" r=".7"><stop offset="0" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[0]}"/></radialGradient>
</defs><rect width="${W}" height="${H}" fill="url(#${id}r)"/>${body}</svg>`}
const S=[
// 0 neon ribbons
(id,r)=>{let b='';for(let k=0;k<14;k++){const y0=260+k*6+r()*10,y1=60+k*9;b+=`<path d="M-40 ${y0} C 180 ${y0-150+k*4}, 320 ${y1+180}, 700 ${y1}" fill="none" stroke="url(#${id}a)" stroke-width="${k%4?1.2:2.6}" opacity="${.35+k/28}"/>`}
 return wrap(id,`<ellipse cx="420" cy="170" rx="200" ry="70" fill="#3b2bff" opacity=".35" filter="url(#${id}G)" transform="rotate(-20 420 170)"/><g filter="url(#${id}g)">${b}</g>`,['#02030a','#0a0c2e'])},
// 1 circuit board
(id,r)=>{let b='',d='';const cx=430,cy=210;for(let k=0;k<26;k++){const a=k/26*Math.PI*2,len=80+r()*220;let x=cx+Math.cos(a)*40,y=cy+Math.sin(a)*28,p=`M${x.toFixed(0)} ${y.toFixed(0)}`;
 const x2=cx+Math.cos(a)*len*0.6,y2=cy+Math.sin(a)*len*0.45;p+=` L${x2.toFixed(0)} ${y.toFixed(0)} L${(x2+Math.cos(a)*len*0.4).toFixed(0)} ${y2.toFixed(0)}`;
 b+=`<path d="${p}" fill="none" stroke="#2ee6ff" stroke-width="1.4" opacity="${.35+r()*.6}"/>`;d+=`<circle cx="${(x2+Math.cos(a)*len*0.4).toFixed(0)}" cy="${y2.toFixed(0)}" r="${2+r()*2.5}" fill="#9ff4ff"/>`}
 let grid='';for(let x=0;x<W;x+=32)grid+=`<path d="M${x} 0V${H}" stroke="#1a5a8a" stroke-width=".5" opacity=".35"/>`;for(let y=0;y<H;y+=32)grid+=`<path d="M0 ${y}H${W}" stroke="#1a5a8a" stroke-width=".5" opacity=".35"/>`;
 return wrap(id,`${grid}<ellipse cx="${cx}" cy="${cy}" rx="160" ry="110" fill="#00b8ff" opacity=".25" filter="url(#${id}G)"/><g filter="url(#${id}g)">${b}${d}<rect x="${cx-46}" y="${cy-32}" width="92" height="64" rx="10" fill="#06223f" stroke="#5ff0ff" stroke-width="2"/><rect x="${cx-30}" y="${cy-18}" width="60" height="36" rx="6" fill="none" stroke="#5ff0ff" stroke-width="1.2" opacity=".7"/></g>`,['#020814','#062a46'])},
// 2 digital globe with trade routes
(id,r)=>{const cx=440,cy=220,R0=150;let g='';for(let k=-3;k<=3;k++){const ry=Math.abs(Math.cos(k/4*Math.PI/2))*R0;g+=`<ellipse cx="${cx}" cy="${cy+k*R0/4*0.95}" rx="${(Math.sqrt(1-(k/4)**2)*R0).toFixed(0)}" ry="${(Math.sqrt(1-(k/4)**2)*R0*0.18).toFixed(0)}" fill="none" stroke="#2ee6ff" stroke-width=".8" opacity=".45"/>`}
 for(let k=0;k<6;k++)g+=`<ellipse cx="${cx}" cy="${cy}" rx="${(R0*Math.abs(Math.cos(k/6*Math.PI))).toFixed(0)}" ry="${R0}" fill="none" stroke="#2ee6ff" stroke-width=".8" opacity=".35"/>`;
 let p='',n='';const pts=[];for(let k=0;k<9;k++){const a=r()*Math.PI*2,rr=R0*Math.sqrt(r())*.92;pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.9])}
 for(let k=0;k<8;k++){const[a,b]=[pts[k],pts[(k*3+2)%9]];const mx=(a[0]+b[0])/2,my=Math.min(a[1],b[1])-60-r()*50;p+=`<path d="M${a[0].toFixed(0)} ${a[1].toFixed(0)} Q${mx.toFixed(0)} ${my.toFixed(0)} ${b[0].toFixed(0)} ${b[1].toFixed(0)}" fill="none" stroke="url(#${id}c)" stroke-width="2"/>`}
 pts.forEach(q=>n+=`<circle cx="${q[0].toFixed(0)}" cy="${q[1].toFixed(0)}" r="3.5" fill="#fff"/><circle cx="${q[0].toFixed(0)}" cy="${q[1].toFixed(0)}" r="9" fill="none" stroke="#5ff0ff" opacity=".6"/>`);
 return wrap(id,`<circle cx="${cx}" cy="${cy}" r="${R0+20}" fill="#0078ff" opacity=".28" filter="url(#${id}G)"/><circle cx="${cx}" cy="${cy}" r="${R0}" fill="#03162e" stroke="#2ee6ff" stroke-width="1.5" opacity=".9"/><g filter="url(#${id}g)">${g}${p}${n}</g>`,['#01040c','#04203f'])},
// 3 holographic port: perspective floor + wireframe container towers
(id,r)=>{let f='';const hx=W/2,hy=170;for(let k=-12;k<=12;k++)f+=`<path d="M${hx} ${hy} L${hx+k*90} ${H}" stroke="#2ee6ff" stroke-width=".7" opacity=".35"/>`;for(let k=1;k<9;k++){const y=hy+(H-hy)*(k/8)**1.8;f+=`<path d="M0 ${y.toFixed(0)}H${W}" stroke="#2ee6ff" stroke-width=".7" opacity="${.15+k*.04}"/>`}
 let t='';for(let k=0;k<7;k++){const x=300+k*46+r()*10,h=60+r()*150,w=30,y=hy+40+k*8;t+=`<g opacity="${.55+r()*.45}"><rect x="${x.toFixed(0)}" y="${(y-h).toFixed(0)}" width="${w}" height="${h.toFixed(0)}" fill="#0a3a6a" fill-opacity=".35" stroke="#5ff0ff" stroke-width="1.2"/>`;for(let j=12;j<h;j+=14)t+=`<path d="M${x.toFixed(0)} ${(y-j).toFixed(0)}h${w}" stroke="#5ff0ff" stroke-width=".6" opacity=".6"/>`;t+='</g>'}
 return wrap(id,`<ellipse cx="460" cy="190" rx="220" ry="90" fill="#00a2ff" opacity=".3" filter="url(#${id}G)"/>${f}<g filter="url(#${id}g)">${t}<path d="M120 120 C 260 60, 420 80, 600 40" fill="none" stroke="url(#${id}a)" stroke-width="2.5"/></g>`,['#010612','#05264a'])}
];
let n=0;window.CYBER=(style,seed)=>S[style%S.length]('cy'+(n++),R(seed||7+style*131));
})();
