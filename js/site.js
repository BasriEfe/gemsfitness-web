{
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tl=n=>n.toLocaleString('tr-TR');

/* altıgen tavan: perspektifte ışıklar */
const ceil=$('#ceil');
const VX=800,VY=560,F=900,HGT=520;
let hx=[];
for(let r=0;r<9;r++){const z=1.15+r*.62;for(let c=-9;c<=9;c++){const u=(c+(r%2?.5:0))*1.1;hx.push({u,z,r,c})}}
hx.sort((a,b)=>b.z-a.z);
const proj=(u,z)=>[VX+u*F/z/2.2,VY-HGT/z];
ceil.innerHTML=`<defs><linearGradient id="ln" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#ffe680"/></linearGradient></defs>`+
 '<rect width="1600" height="900" fill="none"/>'+
 hx.map((h,i)=>{const R=.42;const pts=[];for(let k=0;k<6;k++){const a=Math.PI/180*(60*k);pts.push(proj(h.u+R*Math.cos(a),h.z+R*Math.sin(a)*.9))}
  const p=pts.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ');const w=(7/h.z).toFixed(2);const [gx,gy]=proj(h.u,h.z);
  return `<g class="hx" data-d="${(h.r*90+Math.abs(h.c)*35)}"><ellipse cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" rx="${(260/h.z).toFixed(1)}" ry="${(90/h.z).toFixed(1)}" fill="url(#glow)"/><polygon points="${p}" fill="none" stroke="url(#ln)" stroke-width="${w}" stroke-linejoin="round"/></g>`}).join('')+
''; 
ceil.querySelectorAll('.hx').forEach(g=>{g.style.transitionDelay=g.dataset.d+'ms'});
const lit=()=>ceil.querySelectorAll('.hx').forEach(g=>g.classList.add('lit'));
reduce?lit():setTimeout(lit,250);

/* bant */
const words=['Ağırlık','Kardiyo','Fonksiyonel','Kişisel antrenman','QR giriş','Gelişim takibi'];
const seg='<span>'+words.map(w=>esc(w)+'<i></i>').join('')+'</span>';
$('#mq').innerHTML=seg+seg+seg;

/* salon alanları */
const Z=[
 {t:'Serbest ağırlık',d:'Dambıl sırası, bench ve squat istasyonları. Ağır gün için tam donanım.',s:g=>`${[0,1,2,3,4,5].map(i=>`<g transform="translate(${70+i*80},${170-i*0})"><rect x="-6" y="-${30+i*4}" width="12" height="${60+i*8}" rx="4" fill="#ffd400"/><rect x="-26" y="-6" width="52" height="12" rx="5" fill="#d8d3c2"/><rect x="18" y="-${30+i*4}" width="12" height="${60+i*8}" rx="4" fill="#ffd400"/></g>`).join('')}<rect x="30" y="230" width="540" height="14" rx="6" fill="#2b2b2b"/>`},
 {t:'Makine parkuru',d:'Her kas grubuna yönelik makineler, yeni başlayanlar için de güvenli.',s:()=>`<rect x="120" y="60" width="18" height="220" fill="#d8d3c2"/><rect x="380" y="60" width="18" height="220" fill="#d8d3c2"/><rect x="120" y="60" width="278" height="16" fill="#d8d3c2"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="170" y="${150+i*16}" width="70" height="12" rx="3" fill="${i<3?'#ffd400':'#3a3a3a'}"/>`).join('')}<line x1="205" y1="76" x2="205" y2="150" stroke="#888" stroke-width="3"/><rect x="290" y="190" width="70" height="20" rx="8" fill="#ffd400"/><rect x="300" y="210" width="10" height="70" fill="#555"/>`},
 {t:'Kardiyo',d:'Koşu bandı ve bisikletlerle ısın, dayanıklılığını artır.',s:()=>`${[0,1,2].map(i=>`<g transform="translate(${80+i*170},0)"><path d="M0 250 L120 250 L135 200 L20 200 Z" fill="#2c2c2c"/><path d="M10 200 L120 200" stroke="#ffd400" stroke-width="6"/><rect x="100" y="110" width="10" height="92" fill="#d8d3c2"/><rect x="80" y="100" width="50" height="22" rx="6" fill="#ffd400"/></g>`).join('')}`},
 {t:'Fonksiyonel alan',d:'Kettlebell, ip, kutu ve serbest alan. Kondisyon ve mobilite için.',s:()=>`${[0,1,2,3].map(i=>`<g transform="translate(${110+i*110},210)"><circle r="${30-i*2}" fill="#ffd400"/><path d="M-16 -24 Q0 -56 16 -24" fill="none" stroke="#ffd400" stroke-width="9"/></g>`).join('')}<rect x="90" y="250" width="420" height="20" rx="8" fill="#2b2b2b"/><path d="M60 110 C160 60 260 160 360 110 S 520 60 560 110" fill="none" stroke="#d8d3c2" stroke-width="8" stroke-linecap="round"/>`},
 {t:'PT köşesi',d:'Antrenörünle birebir çalıştığın, ölçüm ve programın yapıldığı alan.',s:()=>`<use href="#hexf" x="240" y="60" width="120" height="138"/><rect x="140" y="230" width="320" height="16" rx="8" fill="#2b2b2b"/><rect x="170" y="150" width="60" height="80" rx="10" fill="#d8d3c2"/><rect x="370" y="150" width="60" height="80" rx="10" fill="#d8d3c2"/>`}
];
const hexBg=Array.from({length:7},(_,i)=>`<polygon points="${[0,1,2,3,4,5].map(k=>{const a=Math.PI/3*k-Math.PI/2;return (60+i*80+18*Math.cos(a)).toFixed(1)+','+(36+18*Math.sin(a)).toFixed(1)}).join(' ')}" fill="none" stroke="#fff6cc" stroke-width="2.5" opacity=".7"/>`).join('');
$('#track').innerHTML=Z.map((z,i)=>`<article class="zone"><svg viewBox="0 0 600 300" aria-hidden="true">${hexBg}${z.s()}</svg><div><h3><em>0${i+1}</em>${esc(z.t)}</h3><p>${esc(z.d)}</p></div></article>`).join('');

/* ekip */
const PT=[['Enes Akyürek','EA'],['Emre Gökçe','EG'],['Mehmet Ali Yetindağ','MY'],['Tuğra Özcan','TÖ']];
$('#team').innerHTML=PT.map(([n,m])=>`<article class="pt rv2"><div class="gm"><svg viewBox="0 0 100 115" aria-hidden="true"><use href="#hexf"/></svg><b>${esc(m)}</b></div><h3>${esc(n)}</h3><p>Kişisel antrenör</p></article>`).join('');
document.querySelectorAll('.pt').forEach(c=>{
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');if(!reduce)c.style.transform=`perspective(800px) rotateY(${(x-.5)*10}deg) rotateX(${(.5-y)*10}deg)`});
 c.addEventListener('pointerleave',()=>{c.style.transform=''});
});

/* paketler: üyelik türleri ve PT paketleri */
const UYE=[{ad:'Aylık',ay:1,f:1500},{ad:'3 Aylık',ay:3,f:4000},{ad:'6 Aylık',ay:6,f:7200,top:1},{ad:'Yıllık',ay:12,f:12000}];
const PTP=[{ad:'8 Ders PT',n:8,f:8000},{ad:'12 Ders PT',n:12,f:12000,top:1},{ad:'16 Ders PT',n:16,f:16000}];
const base=UYE[0].f;
const card=(p,kind)=>{
 const per=kind==='uye'?(p.ay>1?`Aylık ${tl(Math.round(p.f/p.ay))} TL · %${Math.round((1-p.f/(base*p.ay))*100)} avantaj`:'Taahhütsüz, aydan aya'):`Ders başı ${tl(p.f/p.n)} TL`;
 const li=kind==='uye'?['Salonun tüm alanları','QR ile giriş ve çıkış','Uygulamadan üyelik takibi',p.ay>=6?'Ölçüm ve gelişim takibi':'Esnek başlangıç']:[`${p.n} birebir ders`,'Kişisel program ve ölçüm','Dersleri uygulamadan takip','Taksitli ödeme seçeneği'];
 return `<article class="plan${p.top?' top':''}">${p.top?'<span class="tag">En çok tercih edilen</span>':''}<h3>${esc(p.ad)}</h3><div class="price">${tl(p.f)}<small>TL</small></div><div class="per">${esc(per)}</div><ul>${li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="btn ${p.top?'y':'o'}" href="#iletisim">Bilgi al</a></article>`};
const show=k=>{$('#plans').innerHTML=(k==='uye'?UYE:PTP).map(p=>card(p,k)).join('');$('#t-uye').setAttribute('aria-selected',k==='uye');$('#t-pt').setAttribute('aria-selected',k==='pt')};
$('#t-uye').addEventListener('click',()=>show('uye'));$('#t-pt').addEventListener('click',()=>show('pt'));
show('uye');

/* telefondaki QR (dekoratif) */
let sd=20251208;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
const N=25;let q='';
for(let y=0;y<N;y++)for(let x=0;x<N;x++){const f=(x<7&&y<7)||(x>=N-7&&y<7)||(x<7&&y>=N-7);if(f){const lx=x<7?x:x-(N-7),ly=y<7?y:y-(N-7);const on=lx==0||ly==0||lx==6||ly==6||(lx>1&&lx<5&&ly>1&&ly<5);if(on)q+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}else if(rnd()>.52)q+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
$('#qr').innerHTML=`<svg viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges" fill="#0a0a0a" aria-hidden="true">${q}</svg>`;

/* konum çizimi */
$('#map').innerHTML=`<rect width="600" height="420" fill="#121212"/>
<path d="M-20 250 L620 210" stroke="#2c2c2c" stroke-width="46"/><path d="M-20 250 L620 210" stroke="#ffd400" stroke-width="2" stroke-dasharray="16 14" opacity=".6"/>
<path d="M300 -20 L330 440" stroke="#242424" stroke-width="26"/>
<rect x="60" y="60" width="200" height="120" rx="10" fill="#1d1d1d" stroke="#333"/><text x="160" y="118" text-anchor="middle" fill="#a9a597" font-family="Barlow Condensed" font-size="20" font-weight="600">Çağdaş Eğitim</text><text x="160" y="142" text-anchor="middle" fill="#a9a597" font-family="Barlow Condensed" font-size="20" font-weight="600">Kurumları</text>
<rect x="370" y="270" width="190" height="110" rx="10" fill="#1d1a0c" stroke="#ffd400" stroke-width="2"/><image href="img/gems-rozet.svg" x="430" y="140" width="72" height="72"/><text x="465" y="335" text-anchor="middle" fill="#ffd400" font-family="Anton" font-size="30">GEM'S</text>
<path d="M465 216 L465 268" stroke="#ffd400" stroke-width="3"/><circle cx="465" cy="268" r="6" fill="#ffd400"/>`;

/* kaydırmaya bağlı: ilerleme, nav, tavan paralaks, bant, yatay salon, sayaçlar */
const nav=$('#nav'),bar=$('#bar'),mq=$('#mq'),pin=$('#pin'),track=$('#track');
const sizePin=()=>{if(innerWidth<=600){pin.style.removeProperty('--pinh');return}const extra=Math.max(0,track.scrollWidth-innerWidth);pin.style.setProperty('--pinh',(innerHeight+extra)+'px')};
let ticking=false;
const frame=()=>{ticking=false;const y=scrollY,H=document.documentElement.scrollHeight-innerHeight;
 bar.style.transform=`scaleX(${H>0?y/H:0})`;nav.classList.toggle('on',y>40);
 if(reduce)return;
 ceil.style.transform=`translateY(${y*.35}px) scale(${1+y*.0003})`;
 mq.style.transform=`translateX(${-((y*.6)%(mq.scrollWidth/3))}px)`;
 if(innerWidth>600){const r=pin.getBoundingClientRect();const extra=Math.max(0,track.scrollWidth-innerWidth);const p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)));track.style.transform=`translateX(${-p*extra}px)`}};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});
const ro=new ResizeObserver(()=>{sizePin();frame()});ro.observe(document.body);
sizePin();frame();

const counters=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target;counters.unobserve(b);if(reduce)return;const n=+b.dataset.n,s=b.dataset.s||'';const t0=performance.now();
 const step=t=>{const k=Math.min(1,(t-t0)/1400);b.textContent=tl(Math.round(n*(1-(1-k)**3)))+s;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
document.querySelectorAll('[data-n]').forEach(b=>counters.observe(b));
}