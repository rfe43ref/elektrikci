// Oto elektrik: kaputu açık araba. Her şey 3D sahnede canlı olur, resimli panel yok.
import * as THREE from 'three';import {yap,MS,PI,tuval} from './kit.js';import {IK,OZEL} from './isler.js';import {bolme,yer} from './bolme.js';import {sema} from './sema.js';const R=Math.random;
const AD=['Akü','Kutup başı','Ana sigorta','Marş rölesi','Marş kablosu','Şasi','Motor şasisi','Yakıt rölesi','Yakıt pompası','Krank sensörü','Ateşleme bobini','Enjektör','Hararet sensörü','Hava akışmetre','Motor yağı','Cam suyu','Antifriz','Fren hidroliği'];
const GRUP=[['Marş',[0,1,2,3,4,6]],['Yakıt ve ateş',[0,7,8,9,10]],['Sensörler',[0,11,12,13]],['Sıvılar',[14,15,16,17]]];
// Arıza kataloğu: hata kodu, belirti, nasıl ölçülür. Numara = bozuk parça
const ARIZA={0:['P0562 Sistem voltajı düşük','Marşta voltaj çöküyor, motor dönmüyor.','Kontak açıkken aküyü ölç: 12 V altı zayıf demektir.'],1:['P0562 Sistem voltajı düşük','Marş basmıyor, ışıklar sönük.','Akü ile kutup başını karşılaştır.'],2:['P0685 Güç devresi açık','Hiçbir şey çalışmıyor.','Sigortanın çıkışında 12 V var mı bak.'],3:['P0615 Marş rölesi devresi','Farlar yanıyor ama marştan tık sesi geliyor.','Röle çıkışını ölç.'],4:['P0615 Marş devresi açık','Farlar yanıyor ama marş dönmüyor.','Röleden sonra gerilim kayboluyor mu bak.'],
 6:['P0606 Şasi hatası','Marş çok ağır dönüyor, motor çalışmıyor.','Kontak açıkken motor şasisini ölç: 0,5 V üstü kötü şasidir.'],7:['P0230 Yakıt pompası devresi','Marş dönüyor, yakıt basıncı 0.','Yakıt rölesi çıkışında 12 V olmalı.'],8:['P0087 Yakıt basıncı çok düşük','Marş dönüyor, yakıt basıncı 0.','Pompaya elektrik geliyorsa kontağı kapatıp ohm ölç: OL ise yanık.'],9:['P0335 Krank sensörü devresi','Marş dönüyor ama motor ateşlemiyor.','Kontak kapalı, ohm: sağlamı 850 Ω gösterir.'],10:['P0351 Ateşleme bobini devresi','Yakıt var ama motor ateşlemiyor.','Kontak kapalı, ohm: sağlam sargı 0,8 Ω.'],
 11:['P0201 1. silindir enjektörü','Motor tekliyor ve titriyor.','Kontak kapalı, ohm: sağlamı 14 Ω.'],12:['P0118 Soğutma suyu sensörü','Fan hiç durmuyor, rölanti yüksek.','Sinyal ucunda volt: sıcak motorda 0,8 V olmalı.'],13:['P0102 Hava akış devresi düşük','Motor çalışıyor ama boğuk, egzozdan siyah duman.','Sinyal ucunda volt: rölantide 1,2 V olmalı.']};
// En az bir, en çok iki sıvı eksik gelir
const kar4=()=>{const a=[14,15,16,17].sort(()=>R()-.5);return a.slice(0,1+(R()*2|0))};
export function oto(sahne,c,kur,zemin){const E=kur(sahne,'Oto servis',[0,0,10,9],'aksam'),{kok,kutu,nok}=E,b=yap();E.kapi=[.27,1,7.4];E.kapiZ=.27;E.bas={x:5,z:7.1,h:0};
 zemin(E,10,9,5,4.5,tuval(512,512,g=>{g.fillStyle='#6f7274';g.fillRect(0,0,512,512);for(let i=0;i<6000;i++){g.fillStyle=i%2?'#00000016':'#ffffff12';g.fillRect(R()*512,R()*512,3,3)}for(let i=0;i<9;i++){const x=R()*512,y=R()*512,r=10+R()*34,q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,'rgba(10,10,12,.5)');q.addColorStop(1,'rgba(10,10,12,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.strokeStyle='#d9a520';g.lineWidth=7;g.strokeRect(150,60,212,330)},1,1),{roughness:.55});
 const dv=tuval(256,256,g=>{g.fillStyle='#8a5a48';g.fillRect(0,0,256,256);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){const v=.8+R()*.35;g.fillStyle=`rgb(${150*v|0},${88*v|0},${68*v|0})`;g.fillRect(x*34+(y%2)*17,y*16,32,14)}},5,1.6);
 for(const [w,x,z,ry] of [[10,5,0,0],[10,5,9,PI],[9,0,4.5,PI/2],[9,10,4.5,-PI/2]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,3.2),MS({map:dv,bumpMap:dv,bumpScale:1.2,roughness:.92}));m.position.set(x,1.6,z);m.rotation.y=ry;m.yer=1;kok.add(m)}
 // Gövde: yan profilden kabartmalı kalıp, vernikli boya
 const boya=new THREE.MeshPhysicalMaterial({color:[0xb3202a,0x1d4f9c,0x1f7a5a,0xd9a016][R()*4|0],roughness:.32,metalness:.35,clearcoat:1,clearcoatRoughness:.08}),cam=new THREE.MeshPhysicalMaterial({color:0x0d1a22,roughness:.05,metalness:.6,clearcoat:1});
 const prof=(pt,w,mat,x=5)=>{const s=new THREE.Shape();pt.forEach(([z,y],i)=>i?s.lineTo(-z,y):s.moveTo(-z,y));const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:3});g.translate(0,0,-w/2);const m=new THREE.Mesh(g,mat);m.rotation.y=PI/2;m.position.x=x;kok.add(m);return m};
 prof([[1.15,.38],[3.55,.38],[3.55,.98],[2.95,1.0],[1.9,.98],[1.2,.9]],1.7,boya);
 prof([[1.55,.98],[1.9,1.45],[2.75,1.45],[3.25,1.0]],1.46,boya);prof([[1.72,1.05],[1.98,1.38],[2.68,1.38],[3.04,1.05]],1.585,cam);
 for(const s of [-1,1])prof([[3.55,.38],[5.0,.38],[5.05,.62],[4.95,.93],[3.55,.98]],.13,boya,5+s*.83);
 prof([[4.93,.4],[5.02,.4],[5.05,.6],[4.97,.84],[4.93,.84]],1.56,boya);
 const kp=yap().k(1.7,.05,1.35,0,0,.68,0x1b1f22,.02).m(),kpu=new THREE.Mesh(new THREE.BoxGeometry(1.74,.03,1.37),boya);kpu.position.set(0,.04,.68);const kpg=new THREE.Group();kpg.add(kp,kpu);kpg.position.set(5,1.02,3.56);kpg.rotation.x=-1.9;kok.add(kpg);
 const BL=bolme(kok,boya);
 b.k(1.1,.42,.06,5,.64,4.86,0x23282b,.02).k(1.62,.16,.1,5,.45,5.06,0x1b1f22,.05).k(.7,.14,.03,5,.62,5.075,0x0d0f10,.02).k(.34,.09,.02,5,.46,5.12,0xf4f5f4,.01);for(let i=0;i<4;i++)b.k(.66,.008,.012,5,.575+i*.032,5.095,0x9aa0a3,.003);
 const teker=(x,z)=>{const g=new THREE.TorusGeometry(.27,.11,14,28);g.rotateY(PI/2);b.g(g,x,.38,z,0x15171a);const j=new THREE.CylinderGeometry(.19,.19,.14,20);j.rotateZ(PI/2);b.g(j,x,.38,z,0xc7cdd0);for(let i=0;i<5;i++){const a=i*PI*2/5;b.k(.03,.3,.05,x+(x<5?-.075:.075),.38,z,0x8b9497,.01,a)}};for(const x of [4.12,5.88]){teker(x,1.75);teker(x,4.4)}
 for(const x of [3.96,6.04])b.k(.2,.12,.18,x,1.08,3.3,0x23282b,.05).k(.12,.04,.06,x+(x<5?.12:-.12),1.05,3.3,0x23282b,.015);for(const x of [4.5,5.5])b.k(.26,.1,.05,x,.72,1.1,0xb3141c,.03);
 // Atölye eşyaları
 b.k(2,.08,.7,1.6,.92,.45,0x8a6240,.02).k(1.9,.8,.6,1.6,.45,.45,0x2f5560,.04).k(1,1.5,.5,8.6,.75,.35,0xb3141c,.05);for(let i=0;i<6;i++)b.k(.9,.02,.02,8.6,.25+i*.22,.61,0xc7cdd0,.008);for(let i=0;i<4;i++){const g=new THREE.TorusGeometry(.27,.11,12,22);g.rotateX(PI/2);b.g(g,9.3,.11+i*.22,7.9,0x15171a)}for(let i=0;i<7;i++)b.k(.05,.3+R()*.2,.03,.9+i*.24,1.6,.04,0x9aa0a3,.012);
 kutu.push([3.95,1.0,6.05,5.2],[.55,0,2.65,.85],[8,0,9.2,.7],[8.9,7.5,9.8,8.3]);
 // Parçalar: her biri kendi grubu, onarımda yerinden çıkıp yenisi oturur
 const parca=(x,y,z,m)=>{m.position.set(x,y,z);m.y0=y;kok.add(m);return m};
 const P=[parca(...yer(588,.9,296),yap().k(.3,.14,.175,0,-.04,0,0x1c2f86,.02).k(.31,.025,.185,0,.04,0,0x2a3f9e,.01).k(.29,.012,.02,0,.058,.05,0x14215e,.004).s(.017,.02,.035,-.11,.07,-.04,0xc9d0d2).s(.017,.02,.035,.11,.07,-.04,0xc9d0d2).k(.045,.02,.04,-.11,.06,-.04,0xc2342a,.006).m({roughness:.38})),
  parca(...yer(540,.99,268),yap().k(.06,.04,.05,0,0,0,0xc9a14c,.01).s(.01,.01,.06,0,.02,0,0x8b9497).k(.025,.022,.1,0,.005,-.06,0xc2342a,.008).m({metalness:.7,roughness:.35})),
  parca(...yer(543,.985,52),yap().k(.05,.04,.035,0,-.015,0,0xe0c21f,.008).k(.008,.012,.02,-.012,.01,0,0xc4cacc,.001).k(.008,.012,.02,.012,.01,0,0xc4cacc,.001).m({roughness:.4})),
  parca(...yer(556,.965,172),yap().k(.065,.06,.075,0,0,0,0x23282b,.012).k(.04,.004,.05,0,.033,0,0xf4f5f4,.001).m({roughness:.4}))];
 const kablo=(pts,renk,r=.016)=>{const C=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),m=new THREE.Mesh(new THREE.TubeGeometry(C,30,r,8),MS({color:renk,roughness:.45}));m.C=C;kok.add(m);return m};
 BL.model(ak=>{const p=P[0];p.geometry.dispose();p.geometry=new THREE.BufferGeometry();p.add(ak)});
 const kb=BL.boru([[522,305,.96],[486,322,.99],[450,300,.93],[418,268,.86]],9,0xc2342a,.4);P.push(kb);kb.y0=0;
 BL.boru([[532,262,.99],[505,230,1.0],[508,140,.99],[530,70,.98]],5,0xc2342a,.4);BL.boru([[548,62,.99],[580,100,1.0],[574,150,.99],[558,172,.98]],4,0xc2342a,.4);BL.boru([[642,268,.99],[672,240,.99],[684,180,.95],[672,112,.96]],7,0x14171a,.45);
 const fan=new THREE.Group();for(let i=0;i<6;i++){const k=yap().k(.055,.17,.012,0,.09,0,0x2b3338,.005).m();k.rotation.z=i*PI/3;fan.add(k)}fan.position.set(5,.64,4.82);kok.add(fan);
 const titre=BL.motor;
 // Farlar
 const isM=tuval(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.3,'rgba(255,255,255,.25)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)});
 const olu=R()*2|0,F=[4.34,5.66].map((x,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.11,20,14),new THREE.MeshPhysicalMaterial({color:0xdfe8ea,roughness:.05,clearcoat:1,emissive:0xfff2c0,emissiveIntensity:0}));m.scale.set(1.3,.8,.6);m.position.set(x,.72,5.07);const h=new THREE.Sprite(new THREE.SpriteMaterial({map:isM,color:0xfff2c0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));h.position.set(x,.72,5.16);h.scale.setScalar(.75);const l=new THREE.SpotLight(0xfff0c8,0,7,.55,.6,1.2);l.position.set(x,.72,5.14);l.target.position.set(x,.15,8.4);kok.add(m,h,l,l.target);return{m,h,l,sag:i!==olu}});
 // Test arabası: ölçü aleti ve canlı osiloskop
 const ar=yap().k(.62,.05,.42,0,.78,0,0x59646a,.015).k(.62,.05,.42,0,.3,0,0x59646a,.015);for(const x of [-.28,.28])for(const z of [-.18,.18])ar.s(.02,.02,.8,x,.4,z,0x8b9497).s(.04,.04,.03,x,.02,z,0x15171a);ar.k(.6,.44,.1,0,1.06,-.1,0x23282b,.04).k(.12,.06,.12,.2,.83,.08,0xf5b921,.02);const arm=ar.m({roughness:.5});arm.position.set(6.7,0,4.9);arm.rotation.y=-.35;kok.add(arm);
 const cv=document.createElement('canvas');cv.width=384;cv.height=272;const g=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;const ek=new THREE.Mesh(new THREE.PlaneGeometry(.53,.375),new THREE.MeshBasicMaterial({map:tx}));ek.position.set(0,1.06,-.047);arm.add(ek);
 const dug=new THREE.Mesh(new THREE.CylinderGeometry(.055,.06,.05,20),MS({color:0xcf3f2e,roughness:.35}));dug.position.set(-.17,.83,.09);arm.add(dug);
 const etk=tuval(256,96,q=>{}),es=new THREE.Sprite(new THREE.SpriteMaterial({map:etk,transparent:true,depthTest:false}));es.scale.set(.34,.128,1);es.visible=false;es.renderOrder=9;kok.add(es);
 const yazE=(v,x,y,z)=>{const q=etk.image.getContext('2d');q.clearRect(0,0,256,96);q.fillStyle=v?'#f5b921':'#2b3338';q.beginPath();q.roundRect(6,6,244,84,22);q.fill();q.fillStyle=v?'#101418':'#ff8a70';q.font='800 56px system-ui,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(v?'12,6 V':'0,0 V',128,52);etk.needsUpdate=true;es.position.set(x,y+.26,z);es.visible=true;es.sure=3};
 const YOL=Object.keys(ARIZA).map(Number),ar1=YOL[R()*YOL.length|0],bozuk=new Set([ar1]);window.__ot=()=>({bozuk:[...bozuk],olu,az:window.__az?.()});
 let cev=0,t=0,son='—',ciz=0,anim=null,amp=0,dumanT=0;const kiv=[],dm=[],yok=i=>!bozuk.has(i);
 const zincir=i=>![...bozuk].some(j=>j>=1&&j<=4&&j<=i),guc=()=>zincir(2),donus=()=>cev&&zincir(4)&&yok(0),calisir=()=>!!(donus()&&[6,7,8,9,10].every(yok)),farYan=()=>cev&&zincir(2);
 const devir=()=>!cev?0:calisir()?(bozuk.has(11)?650:bozuk.has(13)?700:bozuk.has(12)?1250:850):donus()?(bozuk.has(6)?110:230):0,yakit=()=>cev&&guc()&&yok(7)&&yok(8)?3.8:0,saglam=()=>calisir()&&!bozuk.size;
 // Gerilim: kontak açıkken (marş denenirken) şasiye göre
 const V=i=>{if(i===0)return bozuk.has(0)?(cev?7.2:11.4):calisir()?14.2:12.6;if(i>=1&&i<=4)return zincir(i)?V(0):0;if(i===5)return 0;if(i===6)return bozuk.has(6)&&cev?.8:0;if(!cev||!guc())return 0;
  if(i===7)return yok(7)?V(0):0;if(i===8)return yok(7)?V(0):0;if(i===9)return .3;if(i===10||i===11)return V(0);if(i===12)return bozuk.has(12)?5:.8;return bozuk.has(13)?0:1.2};
 const OHM={6:'0.1 Ω',7:'80 Ω',8:'1.5 Ω',9:'850 Ω',10:'0.8 Ω',11:'14.2 Ω',12:'300 Ω',13:'2.1 kΩ'};
 const RES=(a,b)=>{if(cev)return'KONTAK!';const l=Math.min(a,b),h=Math.max(a,b);if(h<=4)return[...bozuk].some(k=>k>l&&k<=h)?'OL Ω':'0.3 Ω';const x=l===5?h:h===5?l:null;if(x==null||!(x in OHM))return'OL Ω';return bozuk.has(x)?(x===6?'8.4 Ω':'OL Ω'):OHM[x]};
 const kv=(x,y,z)=>{if(c.SAKIN)return;for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.008,5,4),new THREE.MeshBasicMaterial({color:0xffd060}));m.position.set(x,y,z);m.v=[(R()-.5)*1.6,R()*1.8,(R()-.5)*1.6];m.s=.5;kok.add(m);kiv.push(m)}};
 const bitti=()=>{if(!E.tam&&saglam()&&F[olu].sag&&!az.size){E.tam=1;c.Z.para();c.msg('Araba sağlam: motor çalışıyor, iki far da yanıyor!',4)}};
 const YER=[[612,1.0,300],[540,1.04,268],[543,1.02,52],[556,1.02,172],[486,1.02,322],[672,1.0,112],[118,1.0,272],[506,.98,106],[606,.98,116],[150,.98,326],[244,1.07,170],[192,1.0,258],[446,1.02,214],[516,1.06,196],[397,1.03,218],[252,.97,340],[55,.97,322],[132,.98,78]].map(([u,y,v])=>yer(u,y,v));
 for(const i of [7,8,9,10,12,13]){const [x,y,z]=YER[i],m=yap().k(.07,.045,.055,0,-.025,0,i<9?0x2f5560:0x2b3138,.012).k(.028,.02,.034,0,.004,0,[0xe0c21f,0xd8641f,0x2f9a58,0xc2342a,0x35a0d8,0x8a5ad0][i%6],.008).m({roughness:.45});parca(x,y,z,m);P[i]=m}
 {const [x,y,z]=YER[6];P[6]=BL.boru([[118,272,.98],[96,300,.95],[100,345,.9],[80,365,.86]],6,0x2a2f33,.4);P[6].y0=0;yap().s(.016,.016,.02,x,y-.02,z,0xc9a14c).s(.016,.016,.02,...yer(672,.97,112),0xc9a14c);P[11]=parca(YER[11][0],YER[11][1],YER[11][2],yap().s(.018,.018,.05,0,-.025,0,0x2f9a58).k(.03,.02,.035,0,.008,0,0x17191c,.006).m());P[0].y0=P[0].position.y;kok.add(yap().s(.02,.022,.025,...yer(672,.975,112),0xc9a14c).s(.02,.022,.025,x,y-.015,z,0xc9a14c).m({metalness:.7,roughness:.35}))}
 const degis=i=>{if(anim)return;if(cev)return c.carpil('Kontak açıkken parça sökülmez! Önce kontağı kapat.');const m=P[i],sag=!bozuk.has(i);c.Z.vida?.();anim={m,t:0,son:()=>{bozuk.delete(i);c.Z.tak();kv(...YER[i]);if(sag){c.J.c++;c.msg(AD[i]+' zaten sağlamdı. Boşa değiştirdin!',3)}else c.msg(AD[i]+' yenilendi.');son='—';c.tazele()}}};
 const FIIL=['Aküyü değiştir','Temizle ve sık','Sigortayı değiştir','Röleyi değiştir','Kabloyu değiştir','','Şasi kablosunu değiştir','Yakıt rölesini değiştir','Pompayı değiştir','Krank sensörünü değiştir','Bobini değiştir','Enjektörü değiştir','Hararet sensörünü değiştir','Akışmetreyi değiştir'];
 const par=YER.map(([x,y,z],i)=>({t:'o'+i,i,x,y,z,hd:()=>['olcu',AD[i]],ey:()=>i>13?[['ayar','Seviyeye bak',()=>bak(i)],['ayar',AD[i]+' ekle',()=>sivi(i)]]:i===5?[]:[['ayar',FIIL[i],()=>degis(i)]]}));
 window.__t={bozuk,V,RES,calisir,par:()=>par,marsa:()=>nok.find(q=>q.t==='kontak').ey()[0][2](),tik:s=>E.tik(s),grup:GRUP};
 const SIVI={14:0xd9a016,15:0x35a0d8,16:0xd85a9a,17:0xe8d8a0},az=new Set(kar4());let dok=null;
 
 const sivi=i=>{if(anim||dok)return;const [x,y,z]=YER[i];const g2=new THREE.Group(),sise=yap().s(.075,.075,.22,0,0,0,SIVI[i]).s(.03,.075,.06,0,.14,0,SIVI[i]).s(.022,.022,.05,0,.19,0,0x14171a).m({roughness:.3});g2.add(sise);const su=new THREE.Mesh(new THREE.CylinderGeometry(.012,.016,.22,8),new THREE.MeshBasicMaterial({color:SIVI[i],transparent:true,opacity:.85}));su.position.set(x,y+.13,z);g2.position.set(x+.2,y+.36,z);g2.rotation.z=.3;kok.add(g2,su);su.visible=false;c.Z.sprey?.();dok={t:0,g2,su,i,fazla:!az.has(i)}};
 const bak=i=>{const t2=AD[i]+(az.has(i)?': AZALMIŞ':': tam');c.msg(t2,2);c.Z.bip(.08,az.has(i)?420:1500);E.bakildi=1};
 window.__az=()=>[...az];
 const far=F[olu];window.__az=()=>[...az];nok.push({t:'far',x:olu?5.66:4.34,y:.72,z:5.12,hd:()=>far.sag?null:['ampul','Far ampulü'],ey:()=>far.sag?[]:[['ampul','Ampulü değiştir',()=>{if(cev)return c.carpil('Kontak açıkken ampul değişmez!');far.sag=1;c.Z.tak();kv(far.m.position.x,.72,5.16);c.msg('Yeni far ampulü takıldı.');c.tazele()}]]});
 nok.push({t:'kontak',x:6.64,y:.85,z:5.06,hd:()=>['guc',cev?'Kontağı kapat':'Marşa bas'],ey:()=>[['guc',cev?'Kontağı kapat':'Marşa bas',()=>{cev=cev?0:1;E.denendi=1;c.Z.tik();if(cev){if(donus())c.Z.mars?.();const a=[...bozuk][0];c.msg(a!=null?ARIZA[a][1]:F[olu].sag?'Motor çalışıyor!':'Motor çalışıyor ama bir far yanmıyor.',3);bitti()}else c.msg('Kontak kapalı, güvenli.');c.tazele()}]]});
 E.tik=dt=>{t+=dt;const run=calisir();if(dok){dok.t+=dt;const k=dok.t;dok.g2.rotation.z=.3+Math.min(1,k*2.5)*1.9*(k>1.5?Math.max(0,1-(k-1.5)*3):1);dok.su.visible=k>.4&&k<1.5;dok.su.scale.x=dok.su.scale.z=1+Math.sin(k*30)*.2;if(k>1.9){const d0=dok;dok=null;for(const m of [d0.g2,d0.su]){m.traverse(o=>{if(o.geometry){o.geometry.dispose();o.material.dispose()}});m.removeFromParent()}if(d0.fazla){c.J.c++;c.msg(AD[d0.i]+' zaten tamdı, taşırdın!',3)}else{az.delete(d0.i);c.msg(AD[d0.i]+' tamamlandı.',2)}c.Z.tak();c.tazele()}}if(anim){anim.t+=dt*1.6;const k=Math.min(1,anim.t);anim.m.position.y=anim.m.y0+Math.sin(k*PI)*.28;if(k>=1){const s=anim.son;anim.m.position.y=anim.m.y0;anim=null;s()}}
  P[1].rotation.z=bozuk.has(1)?.16:0;amp+=((run?1:0)-amp)*Math.min(1,dt*3);const sicak=cev&&guc()&&bozuk.has(12);fan.rotation.z+=dt*(sicak?38:amp*22);
  const sl=c.SAKIN?0:amp*(bozuk.has(11)?.022:.006);titre.position.set(5.22+Math.sin(t*61)*sl,.78+Math.sin(t*47)*sl,4.45);titre.rotation.z=Math.sin(t*(bozuk.has(11)?23:55))*sl*4;
  if(run&&bozuk.has(13)&&!c.SAKIN&&(dumanT-=dt)<=0){dumanT=.09;const m=new THREE.Mesh(new THREE.SphereGeometry(.07,7,6),new THREE.MeshBasicMaterial({color:0x14161a,transparent:true,opacity:.7,depthWrite:false}));m.position.set(4.5,.38,1.0);m.s=1.4;kok.add(m);dm.push(m)}
  for(let i=dm.length-1;i>=0;i--){const m=dm[i];m.s-=dt;m.position.z-=dt*.7;m.position.y+=dt*.35;m.scale.multiplyScalar(1+dt*1.3);m.material.opacity=Math.max(0,m.s*.5);if(m.s<=0){m.removeFromParent();m.geometry.dispose();m.material.dispose();dm.splice(i,1)}}
  F.forEach(f=>{const on=farYan()&&f.sag;f.m.material.emissiveIntensity=on?(bozuk.has(0)?.5:2.2):0;f.h.visible=!!on;f.l.intensity=on?(bozuk.has(0)?3:14):0});dug.position.y=cev?.815:.835;dug.material.emissive.setHex(cev?0x661408:0);
  c.Z.motor?.(run?.07:0);
  for(let i=kiv.length-1;i>=0;i--){const m=kiv[i];m.s-=dt;m.v[1]-=5*dt;m.position.x+=m.v[0]*dt;m.position.y+=m.v[1]*dt;m.position.z+=m.v[2]*dt;if(m.s<=0){m.removeFromParent();m.geometry.dispose();m.material.dispose();kiv.splice(i,1)}}
  E.ust?.ciz();
  ciz-=dt;if(ciz<=0){ciz=.08;g.fillStyle='#071014';g.fillRect(0,0,384,272);g.strokeStyle='#1d3a38';g.lineWidth=1;for(let x=0;x<=384;x+=48){g.beginPath();g.moveTo(x,100);g.lineTo(x,272);g.stroke()}for(let y=100;y<=272;y+=34){g.beginPath();g.moveTo(0,y);g.lineTo(384,y);g.stroke()}
   g.fillStyle=son.startsWith('0')?'#ff8a70':'#7df08a';g.font='800 62px ui-monospace,monospace';g.textAlign='center';g.fillText(son,192,66);g.fillStyle='#9fb8c0';g.font='600 20px system-ui,sans-serif';g.fillText(devir()+' dev/dk',192,92);
   g.strokeStyle='#f5d021';g.lineWidth=4;g.beginPath();for(let x=0;x<=384;x+=4){const q=x*.07+t*9,v=run?Math.sin(q*2)*22+Math.sin(q*5)*9+(R()-.5)*6:donus()?(Math.sin(q*.6)>.3?-26:8)+(R()-.5)*5:cev?(R()-.5)*3:0;x?g.lineTo(x,186-v):g.moveTo(x,186-v)}g.stroke();tx.needsUpdate=true}
  bitti()};E.tik(0);
 E.ust=ustGorunum(E,c,nok,{kaput:kpg,par,V,RES,calisir,devir,yakit,far:()=>farYan(),kontak:()=>cev,yaz:v=>son=v,kod:()=>[...bozuk].map(i=>ARIZA[i]),mil:()=>!!cev&&bozuk.size>0,ipucu:()=>{const a=[...bozuk][0];if(a==null)return'Arıza kalmadı.';if(!E.ipucu){E.ipucu=1;c.J.c++}return ARIZA[a][2]}});
 E.adim=()=>[[E.denendi,'Marşa basıp arızayı gör'],[!bozuk.size,'Hata kodunu oku, ölçüp arızayı onar'],[!az.size,'Sıvılara bak, eksikleri doldur'],[F[olu].sag,'Yanmayan farın ampulünü değiştir'],[E.tam&&cev,'Motoru sağlam çalıştır'],[0,'Kamyonete dön']];
 const pl=new THREE.PointLight(0xffe4bc,9,11,1.5);pl.position.set(5,3,5.4);const pl2=new THREE.PointLight(0x9cc4ff,4,9,1.6);pl2.position.set(1.5,2.6,2);kok.add(pl,pl2);
 kok.add(b.m({roughness:.55,metalness:.15}));E.golge();return E}
// Teşhis ekranı: dik tepeden bakış, solda alet menüsü, sağ üstte yakınlaştırma, altta anahtar
const ANAHTAR='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4a5 5 0 0 0-4.6 6.9L4 17.3V20h2.700l6.400-6.400A5 5 0 0 0 20 9l-3 3-3-1-1-3 3-3z"/></svg>';
function ustGorunum(E,c,nok,d){const kat=document.createElement('div');kat.className='oto';document.body.append(kat);
 const el=(tag,sinif,t,ic=kat)=>{const x=document.createElement(tag);x.className=sinif;if(t)x.textContent=t;ic.append(x);return x};
 const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');kat.append(svg);
 const ac=el('button','eg','Motora bak'),mm=el('div','mm'),ekr=el('div','ekr','0.00 V',mm),kad=el('button','kad','DC volt (V)',mm);
 const skop=el('canvas','skop','',mm);skop.width=240;skop.height=110;const sg=skop.getContext('2d');
 const pan=el('div','pan'),bar=el('div','cubuk'),menu=el('nav','cek'),ham=el('button','ham','Aletler'),zum=el('div','zum'),ing=el('button','ing');ing.innerHTML=ANAHTAR;ing.setAttribute('aria-label','Onarım düğmeleri');
 let ipm='',ohm=false,sec=null,son='',psn='',okuma='',bekle=0,alet='mm',cek=false,onar=true,yak=.76,ilk=true,iz0=[];const v=new THREE.Vector3(),iz=(x,y,z)=>{v.set(x,y,z).project(c.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
 const tazele=()=>{son='';psn='';ciz()};
 for(const q of [menu,ham,zum,ing])q.addEventListener('click',e=>{if(e.target.closest('button'))c.Z.klik()});
 kad.onclick=()=>{ohm=!ohm;kad.textContent=ohm?'Direnç (Ω)':'DC volt (V)';c.Z.tik();ciz()};
 for(const [k,i,t] of [['gos','guc','Gösterge paneli'],['kod','simsek','Arıza tespit cihazı'],['mm','olcu','Multimetre'],['osi','ayar','Osiloskop'],['sema','simsek','Devre şeması'],['is','klasor','İş emri'],['yuru','evim','Yürüyerek bak']]){const b=el('button','','',menu);b.dataset.al=k;b.innerHTML=(IK[i]||'')+`<span>${t}</span>`;b.onclick=()=>{cek=false;c.Z.tik();if(k==='yuru')gec(false);else alet=k;tazele()}}
 ham.onclick=()=>{cek=!cek;c.Z.tik();ciz()};ing.onclick=()=>{onar=!onar;c.Z.tik();ciz()};
 for(const [t,n,a] of [['+',-.12,'Yakınlaştır'],['−',.12,'Uzaklaştır']]){const b=el('button','',t,zum);b.setAttribute('aria-label',a);b.onclick=()=>{yak=Math.max(.52,Math.min(1.16,yak+n*1.3));c.Z.tik();ciz()}}
 // Ölçüm noktaları sistemlere ayrılır; akü ve şasi her zaman görünür
 let grup=0;const gr=el('div','grup');GRUP.forEach(([t],n)=>{el('button','',t,gr).onclick=()=>{grup=n;sec=null;P.forEach(p=>{if(p.pin!=null&&p.pin!==0&&p.pin!==5){p.pin=null;p.x=null}});c.Z.tik();tazele()}});
 const nk=d.par;
 const sc=q=>{sec=q;onar=true;c.Z.tik();ciz()};
 const pin=nk.map((q,i)=>{const b=el('button','pin');el('span','',AD[i],b);b.setAttribute('aria-label',AD[i]);b.onclick=()=>{if(i!==5)sc(q)};return{q,b,x:0,y:0}});
 const far=nok.find(q=>q.t==='far'),fb=el('button','et far','Far ampulü');fb.onclick=()=>sc(far);
 const P=['kirmizi','siyah'].map(r=>{const b=el('div','prob '+r),yol=document.createElementNS(NS,'path');b.setAttribute('role','img');b.setAttribute('aria-label',r==='kirmizi'?'Kırmızı prob':'Siyah prob');svg.append(yol);const p={b,yol,pin:null,x:null,y:0,tut:null};
  b.onpointerdown=e=>{e.preventDefault();p.tut=[e.clientX-p.x,e.clientY-p.y];try{b.setPointerCapture(e.pointerId)}catch{}};
  b.onpointermove=e=>{if(!p.tut)return;p.x=Math.max(14,Math.min(innerWidth-14,e.clientX-p.tut[0]));p.y=Math.max(8,Math.min(innerHeight-70,e.clientY-p.tut[1]));let en=36,h=null;pin.forEach((q,i)=>{const u=Math.hypot(q.x-p.x,q.y-p.y);if(u<en&&q.g&&P.every(o=>o===p||o.pin!==i)){en=u;h=i}});if(h!==p.pin){p.pin=h;if(h!=null){c.Z.tak();if(r==='kirmizi'&&h!==5){sec=pin[h].q;onar=true}}}ciz()};
  b.onpointerup=b.onpointercancel=()=>{p.tut=null;ciz()};return p});
 const gerilim=()=>{const [a,b]=[P[0].pin,P[1].pin];if(a==null||b==null)return null;return d.V(a)-d.V(b)};
 const olc=()=>{const [a,b]=[P[0].pin,P[1].pin];if(a==null||b==null)return ohm?'OL Ω':'0.00 V';
  if(!ohm){const f=gerilim();return(f?f+(Math.random()*.04-.02):0).toFixed(2)+' V'}
  return d.RES(a,b)};
 const dalga=()=>{const f=gerilim()||0,t=performance.now()/1000;sg.fillStyle='#071014';sg.fillRect(0,0,240,110);sg.strokeStyle='#1d3a38';sg.lineWidth=1;for(let x=0;x<=240;x+=30){sg.beginPath();sg.moveTo(x,0);sg.lineTo(x,110);sg.stroke()}for(let y=5;y<=110;y+=25){sg.beginPath();sg.moveTo(0,y);sg.lineTo(240,y);sg.stroke()}
  sg.strokeStyle='#f5d021';sg.lineWidth=2.5;sg.beginPath();for(let x=0;x<=240;x+=3){const r=d.calisir()&&f?Math.sin(x*.21+t*14)*.45+Math.sin(x*.63+t*29)*.2:0,y=80-(f+r+(Math.random()-.5)*.12)*5;x?sg.lineTo(x,y):sg.moveTo(x,y)}sg.stroke();sg.fillStyle='#7df08a';sg.font='700 13px ui-monospace,monospace';sg.fillText(f.toFixed(2)+' V',6,104)};
 const gec=a=>{U.acik=a;sec=null;cek=false;P.forEach(p=>{p.x=null;p.pin=null;p.tut=null});d.kaput.visible=!a;document.body.classList.toggle('ust',a)};
 ac.onclick=()=>{gec(true);c.Z.tik();tazele()};
 const goster=(x,a)=>{x.style.display=a?'':'none'};
 const kontak=()=>nok.find(q=>q.t==='kontak');
 const panel=()=>{const ad=E.adim().slice(0,-1),im=alet+[grup,P[0].pin,P[1].pin,d.devir(),d.yakit(),d.mil(),d.kod().length,ipm,d.kontak(),d.calisir(),d.far(),far.hd()?1:0,E.tam,...ad.map(a=>+!!a[0])].join();if(im===psn)return;psn=im;pan.replaceChildren();
  if(alet==='gos'){el('b','','Gösterge paneli',pan);const g=el('div','gost','',pan);for(const [t,v] of [['DEVİR',d.devir()],['YAKIT BAR',d.yakit().toFixed(1)]]){const k=el('div','','',g);el('small','',t,k);el('strong','',String(v),k)}el('p',d.mil()?'mil on':'mil','Motor arıza lambası',pan);for(const [t,a] of [['Kontak',d.kontak()],['Motor',d.calisir()],['Farlar',d.far()&&!far.hd()]])el('p',a?'lamba on':'lamba',t,pan);const k=kontak().ey()[0];el('button','anahtar',k[1],pan).onclick=()=>{kontak().ey()[0][2]();tazele()}}
  if(alet==='kod'){el('b','','Arıza tespit cihazı',pan);const L=d.kontak()?d.kod():[];if(!d.kontak())el('p','sikayet','Kod okumak için önce marşa bas.',pan);else if(!L.length)el('p','sikayet','Kayıtlı arıza yok.',pan);for(const [k,belirti] of L){el('p','kod',k,pan);el('p','',belirti,pan)}el('button','anahtar','İpucu göster (1 yıldız)',pan).onclick=()=>{ipm=d.ipucu();tazele()};if(ipm&&L.length)el('p','sikayet',ipm,pan)}
  if(alet==='sema'){el('b','','Devre şeması',pan);const s=el('div','sm','',pan),g=el('div','gsec','',pan);s.innerHTML=sema(Math.min(grup,2),[P[0].pin,P[1].pin]);GRUP.slice(0,3).forEach(([t],n)=>{el('button',n===Math.min(grup,2)?'sec':'',t,g).onclick=()=>{grup=n;sec=null;tazele()}})}
  if(alet==='is'){el('b','','İş emri: '+OZEL[12].ad,pan);el('p','sikayet',OZEL[12].k,pan);for(const [ok,t] of ad)el('p',ok?'madde ok':'madde',t,pan);if(E.tam)el('button','anahtar','Aracı teslim et',pan).onclick=()=>{const k=c.teslim;gec(false);k()}}};
 const ciz=()=>{const kapali=document.getElementById('hud').hidden||!document.getElementById('is').hidden;kat.hidden=kapali;if(kapali)return;if(ilk){ilk=false;gec(true)}const on=U.acik;goster(ac,!on);
  const olc0=on&&(alet==='mm'||alet==='osi'),olcum=olc0&&grup!==3;for(const x of [menu,ham,zum,ing,bar,pan,...pin.map(q=>q.b)])goster(x,on);goster(menu,on&&cek);goster(mm,olcum);goster(svg,olcum);for(const p of P)goster(p.b,olcum);goster(pan,on&&alet!=='mm'&&alet!=='osi');goster(gr,olc0);[...gr.children].forEach((b,n)=>b.classList.toggle('sec',n===grup));goster(bar,on&&onar);fb.hidden=!on||!far.hd();if(!on){son='';return}
  goster(skop,alet==='osi');goster(ekr,alet==='mm');goster(kad,alet==='mm');ing.classList.toggle('acik',onar);
  const serbest=olc0;pin.forEach((q,i)=>{[q.x,q.y]=iz(q.q.x,q.q.y,q.q.z);q.b.style.left=q.x+'px';q.b.style.top=q.y+'px';q.g=(i===5&&grup!==3)||GRUP[grup][1].includes(i);goster(q.b,serbest&&q.g);q.b.classList.toggle('sec',q.q===sec);q.b.classList.toggle('dk',P.some(p=>p.pin===i))});
  if(!fb.hidden){const [x,y]=iz(far.x,far.y,far.z);const dk=innerWidth<innerHeight;fb.style.left=(dk?Math.max(62,Math.min(innerWidth-62,x+(far.x<5?-58:58))):128)+'px';if(!dk)fb.style.left='250px';fb.style.top=(dk?Math.max(130,Math.min(innerHeight-270,y+4)):28)+'px';fb.classList.toggle('sec',sec===far);goster(fb,serbest)}
  if(olcum){const m=mm.getBoundingClientRect(),dik=innerHeight>innerWidth;
   P.forEach((p,i)=>{if(p.x==null){p.x=dik?innerWidth*(i?.72:.28):m.right+34+i*46;p.y=dik?innerHeight*.22:innerHeight*.5}if(p.pin!=null&&!p.tut){p.x=pin[p.pin].x;p.y=pin[p.pin].y}p.b.style.left=p.x+'px';p.b.style.top=p.y+'px';
    const x0=m.left+m.width*(i?.62:.38),y0=m.bottom-4,x1=p.x,y1=p.y+84;p.yol.setAttribute('d',`M${x0} ${y0}C${x0} ${y0+110} ${x1} ${y1+80} ${x1} ${y1}`);p.yol.setAttribute('class',i?'siyah':'kirmizi')});
   if(alet==='osi')dalga();const t=performance.now();if(t>bekle){bekle=t+300;const o=olc();if(o!==okuma){if(P.every(p=>p.pin!=null)&&o.slice(0,2)!==okuma.slice(0,2))c.Z.bip(.08,o.startsWith('0.00')||o.startsWith('OL')?420:1500);okuma=o}ekr.textContent=o;d.yaz(o.replace('.',','))}}
  panel();if(sec&&!sec.hd())sec=null;const L=[...(sec?sec.ey().filter(a=>a[0]!=='olcu'):[]),...kontak().ey()],im=(sec?sec.t:'')+L.map(a=>a[1]).join();if(im===son)return;son=im;bar.replaceChildren();
  for(const a of L){const b=el('button','',a[1],bar);b.onclick=()=>{[...(sec?sec.ey():[]),...kontak().ey()].find(x=>x[1]===a[1])?.[2]();ciz()}}};
 // Dik ekranda boş yeri parmakla kaydırınca motor sağa sola gider
 let panX=0,pk=null;const pm=()=>innerWidth<innerHeight?.1+Math.max(0,.8*(1-yak/.76)):.12;
 const pb=e=>{if(U.acik&&(e.target===kat||e.target.tagName==='CANVAS'&&!kat.contains(e.target)))pk=[e.clientX,panX,e.pointerId]},ph=e=>{if(pk&&e.pointerId===pk[2])panX=pk[1]-(e.clientX-pk[0])*1.6*(yak/.76)/innerWidth},pu=()=>pk=null;
 const PO=[['pointerdown',pb],['pointermove',ph],['pointerup',pu],['pointercancel',pu]];for(const [t,f] of PO)addEventListener(t,f);
 const U={acik:false,ciz,kamera(cam){const dik=cam.aspect<1,w=innerWidth,h=innerHeight,p=dik?w/1.6:Math.min(w/1.95,h/1.02),d=h/p/(2*Math.tan(cam.fov*PI/360))*yak/.76;panX=Math.max(-pm(),Math.min(pm(),panX));cam.position.set(5+panX,.95+d,dik?4.43:4.37);cam.rotation.set(-PI/2,0,0)},sil(){for(const [t,f] of PO)removeEventListener(t,f);kat.remove();document.body.classList.remove('ust')}};
 window.__pin=()=>pin.map(q=>[q.x,q.y]);window.__prob=()=>P.map(p=>[p.x,p.y,p.pin]);
 const eski=E.sil;E.sil=()=>{U.sil();eski()};return U}
