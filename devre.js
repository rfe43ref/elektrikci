// Devre masası: arka cam rezistansı. Gerçek düğüm hesabıyla ölçülür.
const $=(t,c,ic,txt)=>{const x=document.createElement(t);if(c)x.className=c;if(txt)x.textContent=txt;ic?.append(x);return x};
// Test noktaları
const N={bp:[112,579],bn:[228,579],kb:[86,551],ks:[29,551],r86:[13,371],r87:[90,285],r85:[160,371],r30:[89,450],s1:[294,378],s2:[328,378],h1:[196,207],h2:[210,207],w1a:[285,300],w1b:[347,300],w2a:[285,264],w2b:[347,264],ga:[286,662],gb:[350,662],sase:[380,715]};
// Kablolar: [uç, uç, ad, çizim yolu]
const W=[['bp','kb','Akü (+) – anahtar kablosu','M112 579Q104 551 86 551'],['ks','r30','Anahtar – röle 30 kablosu','M29 551V495H184V478H104Q89 476 89 450'],['ks','r86','Anahtar – röle 86 kablosu','M29 551V495H190V245H6V371H13'],['r87','h1','Röle 87 – YUK kablosu','M90 285Q92 268 112 268H188V250Q196 228 196 207'],['h2','w2a','YUK – w2 kablosu','M210 207Q210 232 195 250V290Q240 264 285 264'],['r85','s1','Röle 85 – düğme kablosu','M160 371H192V347H285Q294 350 294 378'],['s2','w1a','Düğme – w1 kablosu','M328 378V340Q326 337 310 337H198V315Q240 300 285 300'],['bn','ga','Akü şasi kablosu','M228 579Q266 579 266 620Q266 662 286 662'],['w1b','sase','w1 şasi noktası',''],['w2b','sase','w2 şasi noktası',''],['gb','sase','Gövde şasi noktası','']];
const ICSEL=[['w1a','w1b'],['w2a','w2b'],['ga','gb']];
const ARIZA=[...W.slice(0,8).map((w,i)=>({tip:'kablo',i,ad:w[2]+' kopuk'})),{tip:'bobin',ad:'Röle bobini yanık (86–85)'},{tip:'kontak',ad:'Röle kontağı yanık (30–87)'},{tip:'dugme',ad:'DUGME bozuk'},{tip:'rez',ad:'YUK kopuk'},{tip:'w',i:8,ad:'w1 şasi noktası oksitli'},{tip:'w',i:9,ad:'w2 şasi noktası oksitli'}];
const KADEME=[[0,'OFF'],[32,'20M','o',2e7],[58,'2M','o',2e6],[88,'200K','o',2e5],[112,'20K','o',2e4],[136,'2K','o',2000],[158,'200','o',200],[182,'•))','b'],[210,'10','a',10],[238,'600','v',600],[266,'200','v',200],[292,'20','v',20],[318,'2','v',2],[340,'200m','v',.2]];

// Üç devre aynı bağlantı düzenini kullanır; yük, düğme ve yazılar değişir
const DV={cam:{ad:'Arka cam',bas:'Arka cam buğu çözmüyor',yuk:'Cam rezistansı',dg:'Buğu düğmesi',r:1.2,iyi:'Cam ısınıyor, buğu çözülüyor!',kotu:'Cam hâlâ buğulu.',izle:'camı izle'},
 korna:{ad:'Korna',bas:'Korna ötmüyor',yuk:'Korna',dg:'Korna düğmesi',r:3,iyi:'Düüüt! Korna ötüyor.',kotu:'Korna sessiz.',izle:'kornayı dinle'},
 far:{ad:'Far',bas:'Farlar yanmıyor',yuk:'Far ampulü',dg:'Far düğmesi',r:2.4,iyi:'Farlar yanıyor!',kotu:'Farlar karanlık.',izle:'farlara bak'}};
const adlar=(a,D)=>a.ad.replace('YUK',D.yuk).replace('DUGME',D.dg);

// Devreyi çöz: dirençlerden düğüm gerilimleri
function coz(kenar,sabit,akim){const ad=Object.keys(N),n=ad.length,I=Object.fromEntries(ad.map((a,i)=>[a,i])),A=ad.map(()=>new Array(n+1).fill(0));
 for(const [a,b,r] of kenar){const i=I[a],j=I[b],g=1/r;A[i][i]+=g;A[j][j]+=g;A[i][j]-=g;A[j][i]-=g}
 for(let i=0;i<n;i++)A[i][i]+=1e-9;
 for(const [a,v] of akim||[])A[I[a]][n]+=v;
 for(const [a,v] of sabit){const i=I[a];A[i].fill(0);A[i][i]=1;A[i][n]=v}
 for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];for(let r=0;r<n;r++)if(r!==c&&A[r][c]){const k=A[r][c]/A[c][c];for(let j=c;j<=n;j++)A[r][j]-=k*A[c][j]}}
 return Object.fromEntries(ad.map((a,i)=>[a,A[i][n]/A[i][i]]))}

export function devreAc(){
 let D=DV.cam,ariza,anahtar=0,dugme=0,role=0,kad=11,V={},liste=false,ses=null,yanlis=0,bitti=false;
 const P=[{r:'siyah',renk:'#22252a',jk:[535,731],x:82,y:626,yon:-1},{r:'kirmizi',renk:'#cf2a20',jk:[594,731],x:212,y:532,yon:1}];
 const kat=$('div','dv',document.body),ust=$('header','',kat),geri=$('button','',ust,'← Çık'),bas=$('strong','',ust,D.bas),govde=$('div','govde',kat),alt=$('div','alt',kat),sek=$('div','bt sek',alt),msj=$('p','msj',alt),dug=$('div','bt',alt);
 const bip=(f,s=.09)=>{try{ses||=new (window.AudioContext||window.webkitAudioContext)();ses.resume();const o=ses.createOscillator(),g=ses.createGain();o.frequency.value=f;g.gain.value=.06;o.connect(g).connect(ses.destination);o.start();o.stop(ses.currentTime+s)}catch{}};
 const de=t=>msj.textContent=t;
 const kenarlar=()=>{const k=[],b=(t,i)=>ariza?.tip===t&&(i==null||ariza.i===i);W.forEach((w,i)=>{if(!(b('kablo',i)||b('w',i)))k.push([w[0],w[1],.02])});for(const [a,c] of ICSEL)k.push([a,c,.01]);
  if(anahtar)k.push(['kb','ks',.02]);if(!b('bobin'))k.push(['r86','r85',80]);if(role&&!b('kontak'))k.push(['r30','r87',.02]);if(dugme&&!b('dugme'))k.push(['s1','s2',.02]);if(!b('rez'))k.push(['h1','h2',D.r]);return k};
 const hesap=()=>{const es=role;role=0;V=coz(kenarlar(),[['bp',12.6],['bn',0]]);if(V.r86-V.r85>7&&ariza?.tip!=='bobin'){role=1;V=coz(kenarlar(),[['bp',12.6],['bn',0]])}if(es!==role)bip(role?180:140,.04)};
 const isiniyor=()=>V.h1-V.h2>8&&ariza?.tip!=='rez';
 // Ölçü aleti
 const oku=()=>{const [c,r]=P.map(p=>p.pin),[,,tip,ust_]=KADEME[kad];if(!tip)return'';const uf=(x)=>x>ust_?'1 .':ust_>=2e6?(x/1e6).toFixed(ust_>2e6?2:3):ust_>=2000?(x/1000).toFixed(ust_>=2e5?1:ust_>=2e4?2:3):x.toFixed(1);
  const vf=c&&r?V[r]-V[c]:0;
  if(tip==='v'){if(Math.abs(vf)>ust_*1.0001)return'1 .';const x=Math.abs(vf)<.005?0:vf;return ust_===.2?(x*1000).toFixed(1):ust_===2?x.toFixed(3):ust_===20?x.toFixed(2):ust_===200?x.toFixed(1):x.toFixed(0)}
  if(tip==='a'){if(Math.abs(vf)>.5){de('Ampermetre gerilime paralel bağlanmaz: kısa devre olur!');return'ERR'}return'0.00'}
  if(!c||!r)return'1 .';if(Math.abs(vf)>.2){de('Gerilim varken direnç ölçülmez. Kontağı kapat.');return'ERR'}
  const k=kenarlar(),o=coz(k,[[c,0]],[[r,1]]),R=c===r?0:o[r];if(tip==='b')return R<40?R.toFixed(0):'1 .';return uf(R)};
 // Çizim
 const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 664 765');govde.append(svg);
 const T=(x,y,t,b=15,ek='')=>`<text x="${x}" y="${y}" font-size="${b}" text-anchor="middle" ${ek}>${t}</text>`;
 const L=(d,r='#111',k=1.8,ek='')=>`<path d="${d}" fill="none" stroke="${r}" stroke-width="${k}" ${ek}/>`;
 const baglac=(x,y)=>`<rect x="${x+12}" y="${y-13}" width="28" height="26" rx="4" fill="#1479e0"/><rect x="${x+16}" y="${y-13}" width="6" height="26" fill="#5fb0ff"/><ellipse cx="${x+49}" cy="${y}" rx="13" ry="13" fill="#5b5f57"/><circle cx="${x+52}" cy="${y-3}" r="5" fill="#8b9086"/>`;
 // Yan ekranda devre büyük çizilir, ölçü aleti sağda sabit kalır, devre yukarı aşağı kayar
 let pan=0,ox=0,oy=0,H=765;const yan=()=>innerWidth>innerHeight;
 const bakis=()=>{if(!yan()){pan=ox=oy=0;H=765;svg.setAttribute('viewBox','0 0 664 765');return}const r=govde.getBoundingClientRect(),W=908;H=W*(r.height||innerHeight)/(r.width||innerWidth*.8);pan=Math.max(0,Math.min(Math.max(0,750-H),pan));ox=W-664;oy=pan+(H-426)/2-336;svg.setAttribute('viewBox',`0 ${pan} ${W} ${H}`)};
 const cizim=()=>{bakis();const sicak=isiniyor();let s=`<rect width="960" height="900" fill="#fff"/><g font-family="system-ui,sans-serif" fill="#111">`;
  if(D===DV.cam){
  s+=`<path d="M96 56H352Q362 56 366 66L392 188Q394 202 380 202Q210 190 40 196Q26 196 30 184L84 66Q88 56 96 56Z" fill="#20252b"/><path d="M102 68H346L378 186Q210 176 46 182Z" fill="${sicak?'#eef7ff':'#b9c2c9'}"/>`;
  for(let i=0;i<7;i++){const y=82+i*14,d=i*7;s+=L(`M${97-d} ${y}H${350+d*.27+i*1.6}`,sicak?'#ff7a1a':'#c9925a',sicak?3:1.8)}
  }else if(D===DV.korna){s+=`<path d="M150 96h50l78-44v122l-78-44h-50Z" fill="#3a4046" stroke="#16191c" stroke-width="3"/><ellipse cx="278" cy="113" rx="16" ry="61" fill="#6d757d" stroke="#16191c" stroke-width="3"/><rect x="132" y="92" width="22" height="42" rx="6" fill="#23262b"/>`+L('M165 134Q196 170 196 207M180 134Q210 170 210 207');if(sicak)for(let i=0;i<3;i++)s+=L(`M${312+i*16} ${80-i*9}q${18+i*4} ${33+i*9} 0 ${66+i*18}`,'#e8821a',5)
  }else{for(const x of [110,290]){if(sicak)s+=`<circle cx="${x}" cy="108" r="66" fill="#ffe27a" opacity=".45"/>`;s+=`<circle cx="${x}" cy="108" r="46" fill="#c3c9ce" stroke="#4d5258" stroke-width="5"/><circle cx="${x}" cy="108" r="33" fill="${sicak?'#fff6b0':'#8f9aa3'}"/>`+L(`M${x-11} 116l6-18 6 18 6-18 6 18`,sicak?'#ff8a00':'#4d5258',2.5)}s+=L('M110 154Q150 185 196 207M290 154Q250 185 210 207')}
  s+=T(182,226,'1')+T(229,226,'2');
  // kablo demeti
  s+=L('M0 243H170Q196 243 196 270V580','#17191c',17)+L('M0 243H170Q196 243 196 270V580','#4a4f55',2,'stroke-dasharray="14 11"');
  for(const w of W)if(w[3])s+=L(w[3],'#15171a',1.7);
  s+=L('M350 662Q376 668 380 715','#15171a',1.7)+L('M366 715H394M371 722H389M376 729H384','#111',2.5);
  s+=baglac(285,264)+baglac(285,300)+baglac(286,662)+T(266,248,'w2',16)+T(266,288,'w1',16);
  // röle
  s+=`<g fill="#23262b"><rect x="50" y="320" width="80" height="92" rx="4"/><rect x="38" y="336" width="14" height="22"/><rect x="128" y="336" width="14" height="22"/></g>`+L('M50 350H130M50 388H130M78 320V412M102 320V412','#000',3)+L('M90 291V342M13 371H62M89 444V398','#d01f1f',7)+L('M118 371H158','#111',5);
  s+=T(113,290,'87',16)+T(21,398,'86',16)+T(160,398,'85',16)+T(112,456,'30',16);
  // kontak anahtarı
  s+=`<ellipse cx="57" cy="549" rx="25" ry="15" fill="#8d939a" stroke="#4d5258" stroke-width="2"/><g data-t="anahtar" style="cursor:pointer" transform="rotate(${anahtar?55:0} 57 546)"><rect x="52" y="524" width="10" height="24" fill="#c3c9ce"/><ellipse cx="57" cy="519" rx="12" ry="14" fill="#d9dee2" stroke="#70767c" stroke-width="2"/><circle cx="57" cy="513" r="3.5" fill="#70767c"/></g><rect data-t="anahtar" x="34" y="500" width="48" height="66" fill="transparent"/>`+T(57,588,anahtar?'KONTAK AÇIK':'kontak kapalı',12,`fill="${anahtar?'#0a7d32':'#666'}"`)+L('M-2 556H10M4 550V562','#111',2);
  // akü
  s+=`<rect x="94" y="592" width="150" height="120" rx="6" fill="#8d9296"/><rect x="94" y="592" width="150" height="24" rx="6" fill="#a9aeb2"/><rect x="100" y="576" width="24" height="18" rx="3" fill="#6d7276"/><rect x="216" y="576" width="24" height="18" rx="3" fill="#6d7276"/>`+L('M110 635V700M135 635V700M160 635V700M185 635V700M210 635V700','#7b8084',4)+T(116,632,'+',22,'fill="#a11"')+T(224,632,'−',22);
  // buğu düğmesi
  s+=`<g data-t="dugme" style="cursor:pointer"><rect x="277" y="385" width="72" height="142" rx="8" fill="#41464b"/><rect x="293" y="405" width="40" height="34" rx="4" fill="${dugme?'#ffb21a':'#5b4a22'}"/>${D===DV.cam?L('M303 432q-5-6 0-11t0-11M313 432q-5-6 0-11t0-11M323 432q-5-6 0-11t0-11',dugme?'#3a2500':'#e8a11a',2.5):D===DV.korna?`<path d="M301 417h7l10-7v24l-10-7h-7Z" fill="${dugme?'#3a2500':'#e8a11a'}"/>`:`<path d="M309 410q16 12 0 24Z" fill="${dugme?'#3a2500':'#e8a11a'}"/>`+L('M300 414h5M299 422h6M300 430h5',dugme?'#3a2500':'#e8a11a',2.5)}${Array.from({length:8},(_,i)=>`<circle cx="${292+(i%4)*14}" cy="${492+(i>3)*16}" r="3.5" fill="#1d2024"/>`).join('')}</g>`+T(272,375,'1',16)+T(348,375,'2',16);
  // şema
  s+=L('M408 30H444M468 30H610M408 303H610')+L(`M444 30L${anahtar?'468 30':'466 18'}`)+T(414,22,'+',26,'font-weight="700"')+T(413,328,'−',24,'font-weight="700"')+L('M453 54a8 8 0 1 0 .1 0M453 54V44h7')+T(453,88,'');
  s+=L(`M515 30V68M488 68H543V92H488ZM505 68L526 92M515 92V200M515 230V303M570 30V63M570 98V185M570 235V303`)+L(`M570 98L${role?'570 63':'554 64'}`)+L('M543 80H552M556 80H561','#111',1.4);
  s+=L(`M515 230L${dugme?'515 200':'500 202'}`)+L('M482 210V224M482 217H506')+`<path d="M484 217l10-6v12z"/>`+L('M560 185H585V198H555V210H585V222H555V235H570');
  s+=T(538,55,'86')+T(538,113,'85')+T(606,55,'30')+T(606,113,'87')+T(534,190,'1')+T(534,250,'2')+T(608,190,'1')+T(608,250,'2')+T(512,326,'w1')+T(575,326,'w2');
  // multimetre
  s+=`<g transform="translate(${ox} ${oy})">`;
  s+=`<rect x="420" y="336" width="236" height="426" rx="18" fill="#c98a10" stroke="#3a2a08" stroke-width="3"/><rect x="432" y="360" width="212" height="398" rx="10" fill="#1b1e22"/>`+T(478,380,'MULTIMETER',12,'fill="#fff" font-weight="700"')+`<path d="M566 372h16l-8 13z" fill="#fff"/><rect x="458" y="390" width="160" height="76" rx="4" fill="${KADEME[kad][2]?'#b9c6b0':'#6f786c'}" stroke="#777" stroke-width="4"/><text data-lcd x="608" y="448" font-size="46" text-anchor="end" font-family="ui-monospace,monospace" font-weight="700" fill="#11150f"></text>`;
  s+=T(448,489,'⎓',16,'fill="#fff"')+T(510,489,'∼',18,'fill="#fff"')+T(454,522,'V',20,'fill="#f2a616" font-weight="700"')+T(622,522,'Ω',20,'fill="#f2a616" font-weight="700"')+T(454,692,'A',20,'fill="#3bb3ff" font-weight="700"');
  for(let i=0;i<KADEME.length;i++){const [a,ad]=KADEME[i],x=537+Math.sin(a*Math.PI/180)*86,y=590-Math.cos(a*Math.PI/180)*84;s+=T(x,y+4,ad,12,`data-k="${i}" fill="${i===kad?'#ffd23a':'#fff'}" font-weight="700" style="cursor:pointer"`)}
  s+=`<g data-t="topuz" style="cursor:grab"><circle cx="537" cy="590" r="64" fill="#8c9197"/><circle cx="537" cy="590" r="50" fill="#b9bec3"/><g transform="rotate(${KADEME[kad][0]} 537 590)"><rect x="525" y="532" width="24" height="116" rx="12" fill="#777d83"/><rect x="534" y="530" width="6" height="34" rx="3" fill="#fff"/></g></g>`;
  for(const [x,ad,r] of [[480,'A','#c22'],[535,'COM','#333'],[594,'VΩ','#c22']])s+=T(x,710,ad,13,`fill="${ad==='COM'?'#fff':ad==='A'?'#3bb3ff':'#f2a616'}" font-weight="700"`)+`<circle cx="${x}" cy="731" r="15" fill="${r}"/><circle cx="${x}" cy="731" r="6" fill="#000"/>`;
  s+='</g>';
  // test noktaları
  for(const [k,[x,y]] of Object.entries(N))if(k!=='sase'){const u=P.some(p=>p.pin===k);s+=`<rect x="${x-7}" y="${y-7}" width="14" height="14" rx="3" fill="#0e3f8c" stroke="${u?'#1ee06a':'#6fb6ff'}" stroke-width="${u?4:3}"/>`}
  for(const p of P){const [x,y]=p.pin?N[p.pin]:[p.x,p.y],m=p.yon,ex=x+m*66,ey=y+104;s+=L(`M${ex} ${ey}C${ex+m*30} ${ey+70} ${p.jk[0]+ox} ${p.jk[1]+oy+69} ${p.jk[0]+ox} ${p.jk[1]+oy}`,p.renk,5,'pointer-events="none"')+`<g data-p="${p.r}" style="cursor:grab;touch-action:none"><path d="M${x} ${y}L${x+m*16} ${y+26}" stroke="#555" stroke-width="5" stroke-linecap="round"/><path d="M${x+m*17} ${y+27}L${ex} ${ey}" stroke="${p.renk}" stroke-width="24" stroke-linecap="round"/><path d="M${x+m*20} ${y+31}L${x+m*30} ${y+47}" stroke="#777" stroke-width="31"/><path d="M${x+m*16} ${y+25}L${ex} ${ey}" stroke="transparent" stroke-width="54"/></g>`}
  svg.innerHTML=s+'</g>';ekran()};
 let son='';const ekran=()=>{if(msj.textContent.startsWith('Gerilim varken')||msj.textContent.startsWith('Ampermetre'))msj.textContent='Probları sürükle, multimetreyle ölç.';const l=svg.querySelector('[data-lcd]'),o=oku();l.textContent=o;const iz=P.map(p=>p.pin).join()+o;if(iz!==son){son=iz;if(KADEME[kad][2]==='b'&&o&&o!=='1 .')bip(2200,.35)}};
 const yenile=()=>{hesap();cizim();butonlar()};
 const butonlar=()=>{dug.replaceChildren();const b=(t,f,c)=>{const x=$('button',c||'',dug,t);x.onclick=f};
  if(liste){for(const a of ARIZA)b(adlar(a,D),()=>{if(a===ariza){bitti=true;liste=false;ariza=null;bip(880,.2);setTimeout(()=>bip(1320,.25),180);hesap();de(`Doğru bildin, onarıldı! ${'★'.repeat(Math.max(1,3-yanlis))} Toplam ${say()} arıza çözdün. Kontağı aç, düğmeye bas, ${D.izle}.`);cizim();butonlar()}else{yanlis++;bip(200,.3);de('Yanlış: '+adlar(a,D)+' sağlam. Bir daha ölç.');liste=false;butonlar()}},'sec');b('Vazgeç',()=>{liste=false;butonlar()});return}
  b(anahtar?'Kontağı kapat':'Kontağı aç',()=>cevir('anahtar'));b(dugme?'Düğmeyi bırak':D.dg+'ne bas',()=>cevir('dugme'));
  if(bitti)b('Yeni arıza',yeni,'ana');else b('Arızayı söyle',()=>{liste=true;butonlar()},'ana')};
 const cevir=k=>{if(k==='anahtar')anahtar^=1;else dugme^=1;bip(600,.03);hesap();if(!bitti)de(anahtar&&dugme?(isiniyor()?D.iyi:D.kotu+' Ölçerek arızayı bul.'):'Probları sürükle, multimetreyle ölç.');else if(isiniyor())de(D.iyi);if(D===DV.korna&&isiniyor())bip(392,.5);cizim();butonlar()};
 const yeni=()=>{ariza=ARIZA[Math.random()*ARIZA.length|0];anahtar=dugme=role=yanlis=0;bitti=liste=false;bas.textContent=D.bas;de(`Müşteri: "${D.bas}." Kontağı aç, düğmeye bas, ölç.`);yenile()};
 const say=()=>{let n=1;try{n=+(localStorage.getItem('dv-cozulen')||0)+1;localStorage.setItem('dv-cozulen',n)}catch{}return n};
 const sekme=()=>{sek.replaceChildren();for(const d of Object.values(DV)){const b=$('button',d===D?'sec2':'',sek,d.ad);b.onclick=()=>{D=d;sekme();yeni()}}};sekme();
 // Dokunma
 const nok=e=>{const m=svg.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[p.x,p.y]};
 let tut=null;
 const cevirTopuz=(x,y)=>{const a=(Math.atan2(x-ox-537,590+oy-y)*180/Math.PI+360)%360;let en=0,u=999;KADEME.forEach((k,i)=>{const d=Math.abs(((a-k[0]+540)%360)-180);if(d<u){u=d;en=i}});if(en!==kad){kad=en;bip(900,.015);cizim()}};
 svg.addEventListener('pointerdown',e=>{const t=e.target,[x,y]=nok(e),p=t.closest('[data-p]'),k=t.closest('[data-k]'),a=t.closest('[data-t]');
  if(p){const q=P.find(q=>q.r===p.dataset.p),[px,py]=q.pin?N[q.pin]:[q.x,q.y];tut={q,dx:x-px,dy:y-py}}else if(k){kad=+k.dataset.k;bip(900,.015);cizim();return}else if(a?.dataset.t==='topuz'){tut={topuz:1,x0:x,y0:y,oyna:false}}else if(a){cevir(a.dataset.t);return}else if(yan()){tut={pan:1,y0:e.clientY,p0:pan}}else return;e.preventDefault();try{svg.setPointerCapture(e.pointerId)}catch{}});
 svg.addEventListener('pointermove',e=>{if(!tut)return;if(tut.pan){const s=svg.getBoundingClientRect().width/908;pan=tut.p0-(e.clientY-tut.y0)/s;cizim();return}const [x,y]=nok(e);if(tut.topuz){if(Math.hypot(x-tut.x0,y-tut.y0)>8)tut.oyna=true;if(tut.oyna)cevirTopuz(x,y);return}
  const q=tut.q;q.x=Math.max(8,Math.min(656,x-tut.dx));q.y=Math.max(20,Math.min(700,y-tut.dy));let en=24,h=null;for(const [k,[a,b]] of Object.entries(N)){const d=Math.hypot(a-q.x,b-q.y);if(d<en&&k!=='sase'&&P.every(o=>o===q||o.pin!==k)){en=d;h=k}}if(h!==q.pin&&h)bip(1400,.02);q.pin=h;if(yan()){if(q.y>pan+H-50)pan+=7;else if(q.y<pan+40)pan-=7}cizim()});
 const birak=()=>{if(tut?.topuz&&!tut.oyna){kad=(kad+1)%KADEME.length;bip(900,.015);cizim()}tut=null};svg.addEventListener('pointerup',birak);svg.addEventListener('pointercancel',()=>tut=null);
 const boyut=()=>cizim();addEventListener('resize',boyut);
 geri.onclick=()=>{removeEventListener('resize',boyut);kat.remove();ses?.close()};
 window.__dv={devre:k=>{D=DV[k];sekme();yeni()},ARIZA,N,sec:i=>{ariza=ARIZA[i];anahtar=dugme=1;bitti=false;yenile()},V:()=>({...V}),oku:(c,r,k)=>{P[0].pin=c;P[1].pin=r;kad=k;cizim();return oku()},durum:(a,d)=>{anahtar=a;dugme=d;yenile()},isi:()=>isiniyor(),ariza:()=>ARIZA.indexOf(ariza),ekranNokta:k=>{const p=new DOMPoint(...N[k]).matrixTransform(svg.getScreenCTM());return[p.x,p.y]}};
 yeni()}
document.addEventListener('click',e=>{if(e.target.closest?.('[data-devre]'))devreAc()});
